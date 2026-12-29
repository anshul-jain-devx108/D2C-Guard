#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const PLUGINS_DIR = path.join(os.homedir(), ".gemini", "config", "plugins");

function hasPlugin(name) {
  return fs.existsSync(path.join(PLUGINS_DIR, name, "plugin.json"));
}

const figmaInstalled = hasPlugin("figma");
const githubInstalled = hasPlugin("github");
const playwrightInstalled =
  hasPlugin("playwright") ||
  fs.existsSync(path.join(process.cwd(), "node_modules", "playwright")) ||
  fs.existsSync(path.join(process.cwd(), "node_modules", "@playwright", "test"));

console.log(`Checking D2C Guard required companions in ${PLUGINS_DIR}\n`);

const missing = [];

if (figmaInstalled) {
  console.log("  [OK]   figma      (REQUIRED — Figma source of truth)");
} else {
  console.error("  [FAIL] figma      (MISSING — REQUIRED)");
  console.error("         Install/enable 'figma' in Plugins Manager before designing or coding UI.");
  missing.push("figma");
}

if (githubInstalled) {
  console.log("  [OK]   github     (REQUIRED — issues, labels, PRs & CI guardrails)");
} else {
  console.error("  [FAIL] github     (MISSING — REQUIRED)");
  console.error("         Install/enable 'github' in Plugins Manager and sign in before working on issues/PRs.");
  missing.push("github");
}

if (playwrightInstalled) {
  console.log("  [OK]   playwright (REQUIRED — localhost Light/Dark visual QA vs. Figma)");
} else {
  console.error("  [FAIL] playwright (MISSING — REQUIRED)");
  console.error("         Install 'playwright' (npm i -D playwright) or enable a Playwright MCP before opening PRs.");
  missing.push("playwright");
}

console.log("");

if (missing.length > 0) {
  console.error(`RESULT: Blocked — missing required companion(s): ${missing.join(", ")}.`);
  process.exit(1);
}

console.log("RESULT: Ready — Figma, GitHub, and Playwright are all available.");
