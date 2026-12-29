#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const cwd = process.cwd();
const manifestPath = path.join(cwd, "design-system", "sync-manifest.json");
const componentDirs = [
  path.join(cwd, "src", "components", "ui"),
  path.join(cwd, "src", "components", "shared"),
];

if (!fs.existsSync(manifestPath)) {
  console.log("No design-system/sync-manifest.json found.");
  console.log("Tip: Create one to track Figma ↔ Code sync (see skills/figma-code-sync/SKILL.md).");
  process.exit(0);
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch (err) {
  console.error(`Invalid JSON in ${manifestPath}: ${err.message}`);
  process.exit(1);
}

const entries = Array.isArray(manifest.components) ? manifest.components : [];
const mappedPaths = new Set();
let issues = 0;

console.log(`Checking ${entries.length} component(s) in design-system/sync-manifest.json\n`);

for (const entry of entries) {
  const relCode = String(entry.codePath || "").replace(/\\/g, "/");
  mappedPaths.add(relCode);
  const absCode = path.join(cwd, relCode);

  if (!relCode || !fs.existsSync(absCode)) {
    console.error(`  [DRIFT] ${entry.name || "Unnamed"}: codePath missing (${relCode || "empty"})`);
    issues++;
    continue;
  }

  if (!entry.figmaUrl || !/figma\.com\/(design|file)\//i.test(entry.figmaUrl)) {
    console.error(`  [DRIFT] ${entry.name}: missing valid figmaUrl`);
    issues++;
    continue;
  }

  if (!entry.figmaVersion || !entry.lastSynced) {
    console.warn(`  [WARN]  ${entry.name}: missing figmaVersion or lastSynced`);
    continue;
  }

  const stat = fs.statSync(absCode);
  const lastSyncedMs = Date.parse(entry.lastSynced);
  if (!Number.isNaN(lastSyncedMs) && stat.mtimeMs > lastSyncedMs + 86400000) {
    console.warn(
      `  [STALE] ${entry.name}: ${relCode} modified after lastSynced (${entry.lastSynced}) — verify Figma sync`
    );
    issues++;
  } else {
    console.log(`  [OK]    ${entry.name} (${entry.figmaVersion}) -> ${relCode}`);
  }
}

// Check for unmapped component files
for (const dir of componentDirs) {
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir)) {
    if (!/\.(tsx|jsx)$/.test(file)) continue;
    const rel = path.relative(cwd, path.join(dir, file)).replace(/\\/g, "/");
    if (!mappedPaths.has(rel)) {
      console.warn(`  [UNMAPPED] ${rel} is not listed in design-system/sync-manifest.json`);
    }
  }
}

console.log("");
if (issues > 0) {
  console.error(`RESULT: ${issues} potential Figma ↔ Code drift issue(s) found.`);
  process.exit(1);
}
console.log("RESULT: Sync manifest looks clean.");
