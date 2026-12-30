#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { loadConfig } from "./lib/config.mjs";
import {
  isDesignFile,
  isLockfile,
  isScreenFile,
} from "./lib/scope-rules.mjs";

function parseArgs(argv, defaultBase) {
  let base = defaultBase;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--base" && argv[i + 1]) base = argv[++i];
  }
  return { base };
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function matchesPrefix(filePath, list) {
  const norm = String(filePath || "").replace(/\\/g, "/").replace(/^\.\//, "");
  return list.some((prefix) => {
    const clean = String(prefix || "").replace(/\\/g, "/").replace(/^\.\//, "");
    return clean && norm.startsWith(clean);
  });
}

const config = loadConfig(process.cwd());
const { base } = parseArgs(process.argv.slice(2), config.branches.base);
const branch = git(["branch", "--show-current"]);
const filesOutput = git(["diff", "--name-only", `${base}...HEAD`]);
const files = filesOutput ? filesOutput.split(/\r?\n/).filter(Boolean) : [];

const designFiles = files.filter(
  (f) => isDesignFile(f) || matchesPrefix(f, config.paths.design)
);
const screenFiles = files.filter(
  (f) =>
    !designFiles.includes(f) &&
    (isScreenFile(f) || matchesPrefix(f, config.paths.screen))
);

let failed = false;

console.log(`Branch: ${branch} (base: ${base})`);
console.log(
  `Changed files: ${files.length} (design: ${designFiles.length}, screen: ${screenFiles.length})`
);

if (files.length > 0 && designFiles.length === 0 && screenFiles.length === 0) {
  console.warn(
    "\nWARN: No files matched known Design System or Feature Screen paths (src/components/ui|shared, src/features|pages|screens|views|routes, src/app/**/page.*). Confirm this is an infra/docs PR or customize scripts/lib/scope-rules.mjs."
  );
}

if (config.gates.scopeSeparation !== false && designFiles.length > 0 && screenFiles.length > 0) {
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
    console.error(
      `\nFAIL: Design-only branch should start with 'ds/feat-' or 'ds/fix-'. Got: '${branch}'`
    );
    failed = true;
  }
}

if (screenFiles.length > 0 && designFiles.length === 0) {
  if (!/^(feat|fix)\//.test(branch)) {
    console.error(
      `\nFAIL: Screen-only branch should start with 'feat/' or 'fix/'. Got: '${branch}'`
    );
    failed = true;
  }
}

const numstat = git(["diff", "--numstat", `${base}...HEAD`]);
let changedLines = 0;
for (const line of numstat.split(/\r?\n/)) {
  if (!line) continue;
  const [add, del, file] = line.split("\t");
  if (!file || isLockfile(file)) continue;
  changedLines += (Number(add) || 0) + (Number(del) || 0);
}

console.log(`Changed lines (excluding lockfiles): ${changedLines}`);
if (changedLines > config.maxPrLines) {
  console.warn(
    `WARN: Large PR (${changedLines} > ${config.maxPrLines} lines). Consider splitting for faster review.`
  );
}

if (failed) process.exit(1);
console.log("\nPASS: Local PR scope check passed.");
