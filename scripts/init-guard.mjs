#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_ROOT = path.resolve(__dirname, "..", "templates", "github");
const REPO_TEMPLATE_ROOT = path.resolve(__dirname, "..", "templates", "repo");
const CONFIG_TEMPLATE_PATH = path.resolve(__dirname, "..", "templates", "d2c-guard.config.json");

function parseArgs(argv) {
  const opts = {
    target: process.cwd(),
    owner: "",
    figma: "",
    repo: "",
    labels: false,
    withDocs: false,
    withConfig: false,
    force: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--target" && argv[i + 1]) opts.target = path.resolve(argv[++i]);
    else if (arg === "--owner" && argv[i + 1]) opts.owner = argv[++i];
    else if (arg === "--figma" && argv[i + 1]) opts.figma = argv[++i];
    else if (arg === "--repo" && argv[i + 1]) opts.repo = argv[++i];
    else if (arg === "--labels") opts.labels = true;
    else if (arg === "--with-docs") opts.withDocs = true;
    else if (arg === "--with-config") opts.withConfig = true;
    else if (arg === "--force") opts.force = true;
    else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node init-guard.mjs [--target <dir>] [--owner @handle] [--figma <url>] [--with-docs] [--with-config] [--labels --repo owner/name] [--force]"
      );
      process.exit(0);
    }
  }
  return opts;
}

function copyTemplates(srcDir, destDir, opts, copied = []) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const srcPath = path.join(srcDir, entry.name);
    const destPath = path.join(destDir, entry.name);
    if (entry.isDirectory()) {
      copyTemplates(srcPath, destPath, opts, copied);
    } else {
      if (fs.existsSync(destPath) && !opts.force) {
        console.log(`SKIP (exists): ${path.relative(opts.target, destPath)}`);
        continue;
      }
      let content = fs.readFileSync(srcPath, "utf8");
      if (opts.owner) {
        const handle = opts.owner.startsWith("@") ? opts.owner : `@${opts.owner}`;
        content = content.replaceAll("@owner", handle);
      }
      if (opts.figma && entry.name === "config.yml") {
        content = content.replaceAll("https://www.figma.com", opts.figma);
      }
      fs.writeFileSync(destPath, content, "utf8");
      copied.push(path.relative(opts.target, destPath));
    }
  }
  return copied;
}

const LABELS = [
  ["design-system", "df9332", "Design system components, primitives & tokens"],
  ["feature-screen", "3b82f6", "Feature pages & screen implementations"],
  ["needs-issue", "b91c1c", "PR is missing a linked Issue (No Issue, No PR)"],
  ["missing-figma", "f59e0b", "Issue or PR is missing a Figma design link"],
  ["large-pr", "7c3aed", "PR exceeds 400 non-lockfile lines — consider splitting"],
  ["allow-mixed-scope", "c85a32", "Emergency bypass for PR scope separation check"],
];

function createLabels(repo) {
  for (const [name, color, description] of LABELS) {
    const args = ["label", "create", name, "--color", color, "--description", description, "--force"];
    if (repo) args.push("-R", repo);
    execFileSync("gh", args, { stdio: "inherit" });
    console.log(`LABEL READY: ${name}`);
  }
}

const opts = parseArgs(process.argv.slice(2));
const destGithub = path.join(opts.target, ".github");
const copied = copyTemplates(TEMPLATE_ROOT, destGithub, opts);

console.log(`Copied ${copied.length} file(s) into ${destGithub}`);
for (const file of copied) console.log(`  + ${file}`);

if (opts.withDocs && fs.existsSync(REPO_TEMPLATE_ROOT)) {
  const docCopied = copyTemplates(REPO_TEMPLATE_ROOT, opts.target, opts);
  console.log(`Copied ${docCopied.length} repo doc file(s) into ${opts.target}`);
  for (const file of docCopied) console.log(`  + ${file}`);
}

if (opts.withConfig && fs.existsSync(CONFIG_TEMPLATE_PATH)) {
  const destConfig = path.join(opts.target, "d2c-guard.config.json");
  if (fs.existsSync(destConfig) && !opts.force) {
    console.log("SKIP (exists): d2c-guard.config.json");
  } else {
    fs.copyFileSync(CONFIG_TEMPLATE_PATH, destConfig);
    console.log("Copied config: d2c-guard.config.json");
  }
}

if (opts.labels) {
  createLabels(opts.repo);
}
