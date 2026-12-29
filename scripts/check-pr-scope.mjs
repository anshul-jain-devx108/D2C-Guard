#!/usr/bin/env node
import { execFileSync } from "node:child_process";

const MAX_LINES = 400;
const LOCKFILE_RE = /(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/i;

function parseArgs(argv) {
  let base = "dev";
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--base" && argv[i + 1]) base = argv[++i];
  }
  return { base };
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function isDesignFile(p) {
  return (
    p.startsWith("src/components/ui/") ||
    p.startsWith("src/components/shared/") ||
    p.startsWith("src/styles/") ||
    p === "src/app/globals.css" ||
    p.startsWith("src/app/design-system/") ||
    /(^|\/)(theme|tokens)\.(ts|tsx|js|jsx|css|json)$/i.test(p)
  );
}

function isScreenFile(p) {
  return (
    p.startsWith("src/features/") ||
    p.startsWith("src/pages/") ||
    (p.startsWith("src/app/") &&
      p.endsWith("/page.tsx") &&
      !p.startsWith("src/app/design-system/")) ||
    p === "src/app/page.tsx"
  );
}

const { base } = parseArgs(process.argv.slice(2));
const branch = git(["branch", "--show-current"]);
const filesOutput = git(["diff", "--name-only", `${base}...HEAD`]);
const files = filesOutput ? filesOutput.split(/\r?\n/).filter(Boolean) : [];

const designFiles = files.filter(isDesignFile);
const screenFiles = files.filter(isScreenFile);

let failed = false;

console.log(`Branch: ${branch} (base: ${base})`);
console.log(`Changed files: ${files.length} (design: ${designFiles.length}, screen: ${screenFiles.length})`);

if (designFiles.length > 0 && screenFiles.length > 0) {
  console.error("\nFAIL: Mixed Design System and Feature Screen changes detected!");
  console.error("  Design files:");
  for (const f of designFiles) console.error(`    - ${f}`);
  console.error("  Screen files:");
  for (const f of screenFiles) console.error(`    - ${f}`);
  console.error("Split into separate PRs (Design first, then Screen).");
  failed = true;
}

if (designFiles.length > 0 && screenFiles.length === 0) {
  if (!/^ds\/(feat|fix)-/.test(branch)) {
    console.error(`\nFAIL: Design-only branch should start with 'ds/feat-' or 'ds/fix-'. Got: '${branch}'`);
    failed = true;
  }
}

if (screenFiles.length > 0 && designFiles.length === 0) {
  if (!/^(feat|fix)\//.test(branch)) {
    console.error(`\nFAIL: Screen-only branch should start with 'feat/' or 'fix/'. Got: '${branch}'`);
    failed = true;
  }
}

const numstat = git(["diff", "--numstat", `${base}...HEAD`]);
let changedLines = 0;
for (const line of numstat.split(/\r?\n/)) {
  if (!line) continue;
  const [add, del, file] = line.split("\t");
  if (!file || LOCKFILE_RE.test(file)) continue;
  changedLines += (Number(add) || 0) + (Number(del) || 0);
}

console.log(`Changed lines (excluding lockfiles): ${changedLines}`);
if (changedLines > MAX_LINES) {
  console.warn(`WARN: Large PR (${changedLines} > ${MAX_LINES} lines). Consider splitting for faster review.`);
}

if (failed) process.exit(1);
console.log("\nPASS: Local PR scope check passed.");
