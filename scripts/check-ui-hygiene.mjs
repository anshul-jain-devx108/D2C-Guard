#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const UI_FILE_RE = /\.(tsx|jsx|ts|js)$/i;
const SKIP_PATH_RE = /(globals\.css|tokens?\.(ts|tsx|js|jsx|css|json)|theme\.(ts|tsx|js|jsx|css|json)|node_modules|\.next)/i;
const IN_SCOPE_RE = /(^|[\\/])src[\\/](components|features|pages|app)[\\/]/i;

const CHECKS = [
  {
    name: "Raw hex color",
    re: /#[0-9a-fA-F]{6}\b/,
    hint: "Use semantic design tokens instead of raw hex colors.",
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

function scanText(text) {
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

// CLI mode: node check-ui-hygiene.mjs --dir src
const dirIdx = process.argv.indexOf("--dir");
if (dirIdx !== -1 && process.argv[dirIdx + 1]) {
  const targetDir = path.resolve(process.argv[dirIdx + 1]);
  const total = scanDirectory(targetDir);
  console.log(`\nScanned ${targetDir}: ${total} hygiene finding(s).`);
  process.exit(total > 0 ? 1 : 0);
}

// Hook mode (PreToolUse stdin -> stdout protojson)
let raw = "";
try {
  raw = fs.readFileSync(0, "utf8");
} catch {
  console.log(JSON.stringify({ decision: "allow" }));
  process.exit(0);
}

try {
  const payload = JSON.parse(raw || "{}");
  const args = payload?.toolCall?.args || {};
  const filePath = String(args.Path || "");

  if (
    !filePath ||
    !UI_FILE_RE.test(filePath) ||
    SKIP_PATH_RE.test(filePath) ||
    !IN_SCOPE_RE.test(filePath)
  ) {
    console.log(JSON.stringify({ decision: "allow" }));
    process.exit(0);
  }

  const pieces = [];
  if (typeof args.Content === "string") pieces.push(args.Content);
  if (typeof args.Replacement === "string") pieces.push(args.Replacement);
  if (Array.isArray(args.Edits)) {
    for (const edit of args.Edits) {
      if (typeof edit?.Replacement === "string") pieces.push(edit.Replacement);
    }
  }

  const findings = scanText(pieces.join("\n"));
  if (findings.length > 0) {
    console.log(
      JSON.stringify({
        decision: "ask",
        reason: `ShipGuard UI hygiene check flagged ${path.basename(filePath)}:\n- ${findings.join("\n- ")}`,
      })
    );
    process.exit(0);
  }
} catch {
  // Fail open on unexpected input
}

console.log(JSON.stringify({ decision: "allow" }));
