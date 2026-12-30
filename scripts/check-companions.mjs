#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { loadConfig } from "./lib/config.mjs";

const PLUGINS_DIR = path.join(os.homedir(), ".gemini", "config", "plugins");

function hasPlugin(name) {
  return fs.existsSync(path.join(PLUGINS_DIR, name, "plugin.json"));
}

function hasSkill(name) {
  const candidates = [
    path.join(process.cwd(), ".agents", "skills", name, "SKILL.md"),
    path.join(process.cwd(), ".claude", "skills", name, "SKILL.md"),
    path.join(process.cwd(), ".cursor", "skills", name, "SKILL.md"),
    path.join(os.homedir(), ".agents", "skills", name, "SKILL.md"),
    path.join(os.homedir(), ".claude", "skills", name, "SKILL.md"),
    path.join(os.homedir(), ".cursor", "skills", name, "SKILL.md"),
    path.join(os.homedir(), ".gemini", "config", "skills", name, "SKILL.md"),
  ];
  return candidates.some((p) => fs.existsSync(p));
}

function usesReact(cwd = process.cwd()) {
  try {
    const pkgPath = path.join(cwd, "package.json");
    if (!fs.existsSync(pkgPath)) return false;
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    return Boolean(
      pkg.dependencies?.react ||
        pkg.devDependencies?.react ||
        pkg.peerDependencies?.react
    );
  } catch {
    return false;
  }
}

const config = loadConfig(process.cwd());
const figmaInstalled = hasPlugin("figma");
const githubInstalled = hasPlugin("github");
const playwrightRequired = config.gates.playwright !== false;
const playwrightInstalled =
  hasPlugin("playwright") ||
  fs.existsSync(path.join(process.cwd(), "node_modules", "playwright")) ||
  fs.existsSync(path.join(process.cwd(), "node_modules", "@playwright", "test"));
const reactDetected = usesReact(process.cwd());
const vercelReactBestPracticesInstalled = hasSkill("vercel-react-best-practices");

console.log(`Checking D2C Guard companions in ${PLUGINS_DIR}\n`);

const missing = [];

if (config.gates.figma === false) {
  console.log("  [SKIP] figma      (disabled via d2c-guard.config.json)");
} else if (figmaInstalled) {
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

if (!playwrightRequired) {
  console.log("  [SKIP] playwright (disabled via d2c-guard.config.json)");
} else if (playwrightInstalled) {
  console.log("  [OK]   playwright (REQUIRED — localhost Light/Dark visual QA vs. Figma)");
} else {
  console.error("  [FAIL] playwright (MISSING — REQUIRED)");
  console.error("         Install 'playwright' (npm i -D playwright) or enable a Playwright MCP before opening PRs.");
  missing.push("playwright");
}

if (!reactDetected) {
  console.log("  [SKIP] vercel-react-best-practices (no 'react' in package.json)");
} else if (vercelReactBestPracticesInstalled) {
  console.log("  [OK]   vercel-react-best-practices (REQUIRED for React — performance rules)");
} else {
  console.error("  [FAIL] vercel-react-best-practices (MISSING — REQUIRED for React)");
  console.error("         Install via: npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices");
  missing.push("vercel-react-best-practices");
}

console.log("");

if (missing.length > 0) {
  console.error(`RESULT: Blocked — missing required companion(s): ${missing.join(", ")}.`);
  process.exit(1);
}

console.log("RESULT: Ready — all required companions are available.");
