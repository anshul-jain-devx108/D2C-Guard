#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadConfig } from "./lib/config.mjs";

const UI_FILE_RE = /\.(tsx|jsx|ts|js|css|scss|sass|less|vue|svelte)$/i;
const STYLE_FILE_RE = /\.(css|scss|sass|less)$/i;
const SKIP_PATH_RE =
  /(?:^|[\\/])(?:globals\.css|tokens?\.(?:ts|tsx|js|jsx|css|json)|theme\.(?:ts|tsx|js|jsx|css|json))(?:$)|(?:^|[\\/])(?:node_modules|\.next|dist|build)(?:[\\/]|$)/i;
const IN_SCOPE_RE = /(^|[\\/])src[\\/](components|features|pages|screens|views|routes|app|styles)[\\/]/i;

const CHECKS = [
  {
    name: "Raw hex color",
    re: /(?<=[:=(\[\s,'"`])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b(?!\s*[{,+~>])/,
    hint: "Use semantic design tokens instead of raw hex colors.",
    stripComments: true,
    ignoreCssSelectors: true,
  },
  {
    name: "Raw rgb()/hsl() color",
    re: /\b(?:rgba?|hsla?)\(\s*[\d.]+/,
    hint: "Use semantic design tokens instead of raw rgb()/hsl() values.",
    stripComments: true,
  },
  {
    name: "Manual dark: color override",
    re: /\bdark:(bg|text|border|ring|fill|stroke)-/,
    hint: "Use semantic CSS variables instead of manual dark: color overrides.",
    stripComments: true,
  },
  {
    name: "Hardcoded mock/dummy data",
    re: /\bconst\s+(MOCK|DUMMY|FAKE|SAMPLE)_[A-Z0-9_]*\s*=\s*[\[{]/,
    hint: "Keep data backend-driven; confirm API contract before mocking.",
    stripComments: true,
  },
  {
    name: "Avoid transition-all / transition: all",
    re: /\btransition(?:-all|:\s*all\b)/,
    hint: "List explicit compositor-friendly properties (e.g., transition-colors, transform, opacity).",
    stripComments: true,
  },
  {
    name: "Viewport disables user zoom",
    re: /\b(?:user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\.0)?)\b/i,
    hint: "Never disable pinch-to-zoom (breaks accessibility).",
    stripComments: true,
  },
  {
    name: "Blocked paste handler",
    re: /onPaste\s*=\s*\{[^}]*preventDefault\s*\(/,
    hint: "Never block pasting into inputs (hurts password managers & usability).",
    stripComments: true,
  },
];

function stripCodeComments(text) {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/(^|[^:])\/\/.*$/gm, "$1");
}

function stripCssSelectorHeads(text) {
  // Replace CSS selector lines/prefixes before '{' so '#add {' or '#bad,' aren't flagged as hex colors.
  return text.replace(/^[^{};]*?(?=\{)/gm, "");
}

export function scanText(text, filePath = "", config = {}) {
  const cleaned = stripCodeComments(text);
  const isCss = STYLE_FILE_RE.test(filePath);
  const cssCleaned = isCss ? stripCssSelectorHeads(cleaned) : cleaned;
  const allowHex = new Set(
    (config.hygiene?.allowHex || []).map((h) => String(h).toLowerCase())
  );

  const findings = [];
  for (const check of CHECKS) {
    const target = check.ignoreCssSelectors ? cssCleaned : check.stripComments ? cleaned : text;
    if (check.name === "Raw hex color" && allowHex.size > 0) {
      const globalRe = new RegExp(check.re.source, "g");
      const bad = [...target.matchAll(globalRe)]
        .map((m) => m[0])
        .find((hex) => !allowHex.has(hex.toLowerCase()));
      if (bad) findings.push(`${check.name} ("${bad}") — ${check.hint}`);
      continue;
    }
    const match = target.match(check.re);
    if (match) {
      findings.push(`${check.name} ("${match[0]}") — ${check.hint}`);
    }
  }
  return findings;
}

export function isIgnoredByConfig(filePath, config, baseDir = process.cwd()) {
  const raw = String(filePath || "");
  const rel = path.isAbsolute(raw) ? path.relative(baseDir, raw) : raw;
  const norm = rel.replace(/\\/g, "/").replace(/^\.\//, "");
  const patterns = config?.hygiene?.ignorePaths || [];
  return patterns.some((prefix) => {
    const clean = String(prefix || "").replace(/\\/g, "/").replace(/^\.\//, "");
    return clean && norm.startsWith(clean);
  });
}

function scanDirectory(dir, config) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      count += scanDirectory(full, config);
    } else if (
      UI_FILE_RE.test(entry.name) &&
      !SKIP_PATH_RE.test(full) &&
      !isIgnoredByConfig(full, config) &&
      IN_SCOPE_RE.test(full)
    ) {
      const content = fs.readFileSync(full, "utf8");
      const findings = scanText(content, full, config);
      if (findings.length > 0) {
        console.log(`\n${full}`);
        for (const f of findings) console.log(`  - ${f}`);
        count += findings.length;
      }
    }
  }
  return count;
}

function extractHookInput(payload) {
  // Claude Code PreToolUse schema: { tool_name: "Write" | "Edit", tool_input: { file_path, content, new_string } }
  if (payload?.tool_input && typeof payload.tool_input === "object") {
    const input = payload.tool_input;
    const pieces = [];
    if (typeof input.content === "string") pieces.push(input.content);
    if (typeof input.new_string === "string") pieces.push(input.new_string);
    return {
      format: "claude",
      filePath: String(input.file_path || ""),
      text: pieces.join("\n"),
    };
  }

  // Antigravity PreToolUse schema: { toolCall: { name: "write_file" | "edit_file", args: { Path, Content, Replacement, Edits } } }
  const args = payload?.toolCall?.args || {};
  const pieces = [];
  if (typeof args.Content === "string") pieces.push(args.Content);
  if (typeof args.Replacement === "string") pieces.push(args.Replacement);
  if (Array.isArray(args.Edits)) {
    for (const edit of args.Edits) {
      if (typeof edit?.Replacement === "string") pieces.push(edit.Replacement);
    }
  }
  return {
    format: "antigravity",
    filePath: String(args.Path || ""),
    text: pieces.join("\n"),
  };
}

function askResponse(format, reason) {
  if (format === "claude") {
    return {
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: reason,
      },
    };
  }
  return { decision: "ask", reason };
}

const isMain =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isMain) {
  // CLI mode: node check-ui-hygiene.mjs --dir src
  const dirIdx = process.argv.indexOf("--dir");
  if (dirIdx !== -1 && process.argv[dirIdx + 1]) {
    const targetDir = path.resolve(process.argv[dirIdx + 1]);
    const config = loadConfig(process.cwd());
    const total = scanDirectory(targetDir, config);
    console.log(`\nScanned ${targetDir}: ${total} hygiene finding(s).`);
    process.exit(total > 0 ? 1 : 0);
  }

  // Hook mode (supports both Antigravity & Claude Code PreToolUse stdin/stdout contracts).
  // IMPORTANT: Never emit "allow" — stay silent (exit 0, empty stdout) when no finding is triggered
  // so normal host permission prompts remain intact for every file (including ~/.zshrc, settings.json, etc.).
  let raw = "";
  try {
    raw = fs.readFileSync(0, "utf8");
  } catch {
    process.exit(0);
  }

  try {
    const payload = JSON.parse(raw || "{}");
    const parsed = extractHookInput(payload);
    const config = loadConfig(process.cwd());

    if (
      !parsed.filePath ||
      !UI_FILE_RE.test(parsed.filePath) ||
      SKIP_PATH_RE.test(parsed.filePath) ||
      isIgnoredByConfig(parsed.filePath, config) ||
      !IN_SCOPE_RE.test(parsed.filePath)
    ) {
      process.exit(0);
    }

    const findings = scanText(parsed.text, parsed.filePath, config);
    if (findings.length > 0) {
      const reason = `D2C Guard UI hygiene check flagged ${path.basename(parsed.filePath)}:\n- ${findings.join("\n- ")}`;
      console.log(JSON.stringify(askResponse(parsed.format, reason)));
    }
  } catch {
    // Fail open silently on unexpected input without overriding host permissions
  }

  process.exit(0);
}
