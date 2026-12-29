#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

let failures = 0;

function pass(msg) {
  console.log(`  [PASS] ${msg}`);
}

function fail(msg) {
  console.error(`  [FAIL] ${msg}`);
  failures++;
}

console.log(`Running D2C Guard self-tests in ${ROOT}\n`);

// 1. Validate manifests
for (const rel of [
  "plugin.json",
  ".claude-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".codex-plugin/plugin.json",
]) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    fail(`Missing manifest: ${rel}`);
    continue;
  }
  try {
    const data = JSON.parse(fs.readFileSync(full, "utf8"));
    if (!data.name || !data.version || !data.description) {
      fail(`Manifest missing required fields: ${rel}`);
    } else {
      pass(`Manifest valid: ${rel} (${data.name}@${data.version})`);
    }
  } catch (err) {
    fail(`Invalid JSON in ${rel}: ${err.message}`);
  }
}

// 2. Validate logo exists
const logoPath = path.join(ROOT, "assets", "logo.svg");
if (fs.existsSync(logoPath) && fs.statSync(logoPath).size > 0) {
  pass("Logo asset present: assets/logo.svg");
} else {
  fail("Missing or empty assets/logo.svg");
}

// 3. Validate JS scripts with node --check
const scriptsDir = path.join(ROOT, "scripts");
for (const file of fs.readdirSync(scriptsDir).filter((f) => f.endsWith(".mjs"))) {
  const full = path.join(scriptsDir, file);
  try {
    execFileSync(process.execPath, ["--check", full], { stdio: "pipe" });
    pass(`Script syntax valid: scripts/${file}`);
  } catch (err) {
    fail(`Script syntax error in scripts/${file}: ${err.message}`);
  }
}

// 4. Validate SKILL.md frontmatter
const skillsDir = path.join(ROOT, "skills");
for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const skillFile = path.join(skillsDir, entry.name, "SKILL.md");
  if (!fs.existsSync(skillFile)) {
    fail(`Missing SKILL.md in skills/${entry.name}`);
    continue;
  }
  const text = fs.readFileSync(skillFile, "utf8");
  const hasFrontmatter = /^---\r?\n[\s\S]*?name:\s*.+\r?\n[\s\S]*?description:\s*.+\r?\n[\s\S]*?---/m.test(
    text
  );
  if (hasFrontmatter) pass(`Skill frontmatter valid: skills/${entry.name}/SKILL.md`);
  else fail(`Invalid frontmatter in skills/${entry.name}/SKILL.md`);
}

// 5. Validate required templates exist
for (const rel of [
  "templates/github/CODEOWNERS",
  "templates/github/pull_request_template.md",
  "templates/github/ISSUE_TEMPLATE/config.yml",
  "templates/github/ISSUE_TEMPLATE/design-component.yml",
  "templates/github/ISSUE_TEMPLATE/feature-screen.yml",
  "templates/github/ISSUE_TEMPLATE/infra-chore.yml",
  "templates/github/workflows/pr-scope-check.yml",
  "templates/github/workflows/issue-figma-check.yml",
  "templates/github/workflows/visual-regression.yml",
  "templates/design-system/COMPONENT_DOC_TEMPLATE.md",
  "templates/design-system/tokens.json",
  "templates/lint/stylelintrc.json",
  "templates/repo/CONTRIBUTING.md",
  "templates/repo/README.md",
  "LICENSE",
  "package.json",
  ".github/workflows/self-test.yml",
  "agents/design-drift-auditor.md",
  "agents/merge-request-reviewer.md",
  "agents/pr-scope-reviewer.md",
  "agents/visual-qa-reviewer.md",
  "rules/AGENTS.md",
  "hooks.json",
]) {
  const full = path.join(ROOT, rel);
  if (fs.existsSync(full) && fs.statSync(full).size > 0) {
    pass(`File present: ${rel}`);
  } else {
    fail(`Missing or empty file: ${rel}`);
  }
}

console.log("");
if (failures > 0) {
  console.error(`RESULT: ${failures} check(s) failed.`);
  process.exit(1);
}
console.log("RESULT: All D2C Guard self-tests passed.");
