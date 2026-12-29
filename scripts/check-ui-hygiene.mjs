#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const UI_FILE_RE = /\.(tsx|jsx|ts|js|css)$/i;
const SKIP_PATH_RE =
  /(globals\.css|tokens?\.(ts|tsx|js|jsx|css|json)|theme\.(ts|tsx|js|jsx|css|json)|node_modules|\.next|dist|build)/i;
const IN_SCOPE_RE = /(^|[\\/])src[\\/](components|features|pages|screens|views|routes|app|styles)[\\/]/i;

const CHECKS = [
  {
    name: "Raw hex color",
    re: /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/,
    hint: "Use semantic design tokens instead of raw hex colors.",
  },
  {
    name: "Raw rgb()/hsl() color",
    re: /\b(?:rgba?|hsla?)\(\s*[\d.]+/,
    hint: "Use semantic design tokens instead of raw rgb()/hsl() values.",
  },
  {
    name: "Manual dark: color override",
    re: /\bdark:(bg|text|border|ring|fill|stroke)-/,
    hint: "Use semantic CSS variables instead of manual dark: color overrides.",
  },
  {
    name: "Hardcoded mock/dummy data",
    re: /\bconst\s+(MOCK|DUMMY|FAKE|SAMPLE)_[A-Z0-9_]*\s*=\s*[\[{]/,
    hint: "Keep data backend-driven; confirm API contract before mocking.",
  },
];

export function scanText(text) {
  const findings = [];
  for (const check of CHECKS) {
    const match = text.match(check.re);
    if (match) {
      findings.push(`${check.name} ("${match[0]}") — ${check.hint}`);
    }
  }
  return findings;
}

function scanDirectory(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      count += scanDirectory(full);
    } else if (
      UI_FILE_RE.test(entry.name) &&
      !SKIP_PATH_RE.test(full) &&
      IN_SCOPE_RE.test(full)
    ) {
      const content = fs.readFileSync(full, "utf8");
      const findings = scanText(content);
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

function allowResponse(format) {
  if (format === "claude") {
    return {
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "allow",
      },
    };
  }
  return { decision: "allow" };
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

// CLI mode: node check-ui-hygiene.mjs --dir src
const dirIdx = process.argv.indexOf("--dir");
if (dirIdx !== -1 && process.argv[dirIdx + 1]) {
  const targetDir = path.resolve(process.argv[dirIdx + 1]);
  const total = scanDirectory(targetDir);
  console.log(`\nScanned ${targetDir}: ${total} hygiene finding(s).`);
  process.exit(total > 0 ? 1 : 0);
}

// Hook mode (supports both Antigravity & Claude Code PreToolUse stdin/stdout contracts)
let raw = "";
try {
  raw = fs.readFileSync(0, "utf8");
} catch {
  console.log(JSON.stringify({ decision: "allow" }));
  process.exit(0);
}

let format = "antigravity";
try {
  const payload = JSON.parse(raw || "{}");
  const parsed = extractHookInput(payload);
  format = parsed.format;

  if (
    !parsed.filePath ||
    !UI_FILE_RE.test(parsed.filePath) ||
    SKIP_PATH_RE.test(parsed.filePath) ||
    !IN_SCOPE_RE.test(parsed.filePath)
  ) {
    console.log(JSON.stringify(allowResponse(format)));
    process.exit(0);
  }

  const findings = scanText(parsed.text);
  if (findings.length > 0) {
    const reason = `D2C Guard UI hygiene check flagged ${path.basename(parsed.filePath)}:\n- ${findings.join("\n- ")}`;
    console.log(JSON.stringify(askResponse(format, reason)));
    process.exit(0);
  }
} catch {
  // Fail open on unexpected input
}

console.log(JSON.stringify(allowResponse(format)));
