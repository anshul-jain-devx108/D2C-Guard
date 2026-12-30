#!/usr/bin/env node
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  DESIGN_PATTERNS,
  FIGMA_LINK_RE,
  ISSUE_KEYWORD_RE,
  LOCKFILE_RE,
  SCREEN_PATTERNS,
  TICKET_URL_RE,
  hasFigmaLink,
  hasValidIssueLink,
  isDesignFile,
  isLockfile,
  isScreenFile,
} from "./lib/scope-rules.mjs";
import { DEFAULT_CONFIG, loadConfig } from "./lib/config.mjs";
import { isIgnoredByConfig, scanText } from "./check-ui-hygiene.mjs";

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

function test(name, fn) {
  try {
    fn();
    pass(name);
  } catch (err) {
    fail(`${name}: ${err.message}`);
  }
}

console.log(`Running D2C Guard tests in ${ROOT}\n`);

// 1. Validate manifests (including Claude Code marketplace.json)
for (const rel of [
  "plugin.json",
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".cursor-plugin/plugin.json",
  ".codex-plugin/plugin.json",
]) {
  const full = path.join(ROOT, rel);
  test(`Manifest valid: ${rel}`, () => {
    const data = JSON.parse(fs.readFileSync(full, "utf8"));
    assert.ok(data.name, "missing name");
    if (rel.endsWith("marketplace.json")) {
      assert.ok(Array.isArray(data.plugins) && data.plugins.length > 0, "missing plugins[]");
    } else {
      assert.ok(data.version && data.description, "missing version/description");
    }
  });
}

// 2. Validate Claude Code & Antigravity hook configs
test("Antigravity hooks.json valid", () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, "hooks.json"), "utf8"));
  assert.ok(data["ui-hygiene-check"]?.PreToolUse?.[0]?.matcher === "write_file|edit_file");
});

test("Claude Code hooks/hooks.json valid", () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, "hooks/hooks.json"), "utf8"));
  const entry = data.hooks?.PreToolUse?.[0];
  assert.equal(entry?.matcher, "Write|Edit");
  assert.ok(entry?.hooks?.[0]?.command?.includes("${CLAUDE_PLUGIN_ROOT}"));
});

// 3. Validate logo & scripts syntax
test("Logo asset present (logo.png or logo.svg)", () => {
  const png = path.join(ROOT, "assets/logo.png");
  const svg = path.join(ROOT, "assets/logo.svg");
  const target = fs.existsSync(png) ? png : svg;
  assert.ok(fs.existsSync(target) && fs.statSync(target).size > 0, "missing logo asset");
});

for (const rel of [
  "scripts/lib/config.mjs",
  "scripts/lib/scope-rules.mjs",
  "scripts/check-companions.mjs",
  "scripts/check-design-drift.mjs",
  "scripts/check-pr-scope.mjs",
  "scripts/check-ui-hygiene.mjs",
  "scripts/init-guard.mjs",
  "scripts/self-test.mjs",
]) {
  test(`Script syntax valid: ${rel}`, () => {
    execFileSync(process.execPath, ["--check", path.join(ROOT, rel)], { stdio: "pipe" });
  });
}

// 4. Validate SKILL.md frontmatter
const skillsDir = path.join(ROOT, "skills");
for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const rel = `skills/${entry.name}/SKILL.md`;
  test(`Skill frontmatter valid: ${rel}`, () => {
    const text = fs.readFileSync(path.join(ROOT, rel), "utf8");
    assert.match(text, /^---\r?\n[\s\S]*?name:\s*.+\r?\n[\s\S]*?description:\s*.+\r?\n[\s\S]*?---/m);
  });
}

// 5. Behavioral tests: scope-rules.mjs
test("isDesignFile classifies UI kit & token paths", () => {
  assert.equal(isDesignFile("src/components/ui/button.tsx"), true);
  assert.equal(isDesignFile("components/shared/modal.tsx"), true);
  assert.equal(isDesignFile("src/styles/base.css"), true);
  assert.equal(isDesignFile("src/app/globals.css"), true);
  assert.equal(isDesignFile("src/tokens.json"), true);
  assert.equal(isDesignFile("src/features/auth/login.tsx"), false);
});

test("isScreenFile classifies Next.js, Vite, Remix & Vue layouts", () => {
  assert.equal(isScreenFile("src/features/orders/page.tsx"), true);
  assert.equal(isScreenFile("src/pages/home.tsx"), true);
  assert.equal(isScreenFile("src/screens/dashboard.tsx"), true);
  assert.equal(isScreenFile("src/views/settings.vue"), true);
  assert.equal(isScreenFile("src/app/tenders/page.tsx"), true);
  assert.equal(isScreenFile("src/app/design-system/page.tsx"), false);
  assert.equal(isScreenFile("src/components/ui/card.tsx"), false);
});

test("hasValidIssueLink requires real keyword or ticket URL (rejects 'step #2')", () => {
  assert.equal(hasValidIssueLink("Closes #12"), true);
  assert.equal(hasValidIssueLink("fixes #45"), true);
  assert.equal(hasValidIssueLink("Refs #9"), true);
  assert.equal(hasValidIssueLink("https://acme.atlassian.net/browse/FE-123"), true);
  assert.equal(hasValidIssueLink("https://linear.app/acme/issue/ENG-42"), true);
  assert.equal(hasValidIssueLink("Completed step #2 of refactor"), false);
  assert.equal(hasValidIssueLink("No issue here"), false);
});

test("hasFigmaLink matches design/file URLs only", () => {
  assert.equal(hasFigmaLink("https://www.figma.com/design/abc123?node-id=1-2"), true);
  assert.equal(hasFigmaLink("https://figma.com/file/xyz789/UI"), true);
  assert.equal(hasFigmaLink("https://example.com/mock"), false);
});

test("isLockfile ignores lockfiles cleanly", () => {
  assert.equal(isLockfile("package-lock.json"), true);
  assert.equal(isLockfile("pnpm-lock.yaml"), true);
  assert.equal(isLockfile("src/app/page.tsx"), false);
});

// 6. Behavioral subprocess tests: check-ui-hygiene.mjs (both Antigravity & Claude Code)
const hygieneScript = path.join(ROOT, "scripts/check-ui-hygiene.mjs");
function runHookRaw(payload) {
  return execFileSync(process.execPath, [hygieneScript], {
    input: typeof payload === "string" ? payload : JSON.stringify(payload),
    encoding: "utf8",
  }).trim();
}
function runHook(payload) {
  const out = runHookRaw(payload);
  return out ? JSON.parse(out) : null;
}

test("Hygiene hook (Antigravity) catches 6-digit hex & MOCK array", () => {
  const res = runHook({
    toolCall: {
      name: "write_file",
      args: { Path: "src/features/a.tsx", Content: "const MOCK_DATA = []; const c = '#ff0000';" },
    },
  });
  assert.equal(res?.decision, "ask");
  assert.match(res.reason, /D2C Guard/);
  assert.match(res.reason, /Raw hex color/);
  assert.match(res.reason, /Hardcoded mock/);
});

test("Hygiene hook (Claude Code) catches 3-digit hex, rgb(), hsl() & CSS files", () => {
  const res = runHook({
    tool_name: "Write",
    tool_input: {
      file_path: "src/features/card.css",
      content: ".x { color: #f00; background: rgb(10, 20, 30); border-color: hsl(200, 50%, 50%); }",
    },
  });
  assert.equal(res?.hookSpecificOutput?.permissionDecision, "ask");
  assert.match(res.hookSpecificOutput.permissionDecisionReason, /#f00/);
  assert.match(res.hookSpecificOutput.permissionDecisionReason, /rgb\(/);
});

test("Hygiene hook (Claude Code) catches 8-digit hex & manual dark: override", () => {
  const res = runHook({
    tool_name: "Edit",
    tool_input: {
      file_path: "src/components/ui/btn.tsx",
      new_string: 'className="bg-[#ff000080] dark:bg-zinc-900"',
    },
  });
  assert.equal(res?.hookSpecificOutput?.permissionDecision, "ask");
  assert.match(res.hookSpecificOutput.permissionDecisionReason, /#ff000080/);
  assert.match(res.hookSpecificOutput.permissionDecisionReason, /dark:/);
});

test("Hygiene hook scans distributor/ & BuildButton.tsx (no unanchored dist|build skip)", () => {
  const distRes = runHook({
    tool_name: "Write",
    tool_input: { file_path: "src/features/distributor/page.tsx", content: "const c = '#123456';" },
  });
  assert.equal(distRes?.hookSpecificOutput?.permissionDecision, "ask");

  const buildRes = runHook({
    tool_name: "Write",
    tool_input: { file_path: "src/components/BuildButton.tsx", content: "const c = '#abcdef';" },
  });
  assert.equal(buildRes?.hookSpecificOutput?.permissionDecision, "ask");
});

test("Hygiene hook ignores comments (// see #123) and CSS ID selectors (#add)", () => {
  const commentOut = runHookRaw({
    tool_name: "Write",
    tool_input: { file_path: "src/features/ok.tsx", content: "// see #123 for context\nexport const A = 1;" },
  });
  assert.equal(commentOut, "");

  const cssOut = runHookRaw({
    tool_name: "Write",
    tool_input: { file_path: "src/features/ok.css", content: "#add { display: flex; }\n#bad { gap: 8px; }" },
  });
  assert.equal(cssOut, "");
});

test("Hygiene hook stays silent (never returns allow) for clean & out-of-scope files", () => {
  const ag = runHookRaw({
    toolCall: { name: "write_file", args: { Path: "src/features/ok.tsx", Content: 'export const A = () => <div className="bg-card text-foreground" />;' } },
  });
  assert.equal(ag, "");

  const cc = runHookRaw({
    tool_name: "Write",
    tool_input: { file_path: "src/features/ok.tsx", content: 'export const A = () => <div className="bg-card text-foreground" />;' },
  });
  assert.equal(cc, "");

  const sensitive = runHookRaw({
    tool_name: "Write",
    tool_input: { file_path: "/home/user/.zshrc", content: "export FOO=bar" },
  });
  assert.equal(sensitive, "");
});

test("Hygiene hook fails open silently on invalid JSON", () => {
  assert.equal(runHookRaw("{not-json"), "");
});

// 7. CI parity & supply-chain safety checks
test("CI pr-scope-check.yml stays in parity with exported scope-rules.mjs constants", () => {
  const wf = fs.readFileSync(
    path.join(ROOT, "templates/github/workflows/pr-scope-check.yml"),
    "utf8"
  );
  const allRegexes = [
    ...DESIGN_PATTERNS,
    ...SCREEN_PATTERNS,
    ISSUE_KEYWORD_RE,
    TICKET_URL_RE,
    FIGMA_LINK_RE,
    LOCKFILE_RE,
  ];
  for (const re of allRegexes) {
    assert.ok(
      wf.includes(re.source),
      `Missing exported rule source in pr-scope-check.yml: ${re.source}`
    );
  }
});

test("All GitHub workflow actions are SHA-pinned and template pins match repo pins", () => {
  const collectPins = (dir) => {
    const map = new Map();
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".yml"))) {
      const content = fs.readFileSync(path.join(dir, file), "utf8");
      const usesMatches = [...content.matchAll(/uses:\s*([^\s#]+)/g)];
      assert.ok(usesMatches.length > 0, `Expected at least one uses: in ${file}`);
      for (const [, ref] of usesMatches) {
        assert.match(ref, /@[0-9a-f]{40}$/, `Unpinned action in ${file}: ${ref}`);
        const [action, sha] = ref.split("@");
        if (!map.has(action)) map.set(action, new Set());
        map.get(action).add(sha);
      }
    }
    return map;
  };
  const repoPins = collectPins(path.join(ROOT, ".github/workflows"));
  const templatePins = collectPins(path.join(ROOT, "templates/github/workflows"));
  for (const [action, shas] of templatePins.entries()) {
    if (repoPins.has(action)) {
      assert.deepEqual(
        [...shas],
        [...repoPins.get(action)],
        `SHA mismatch between .github/workflows and templates/github/workflows for ${action}`
      );
    }
  }
});

test("Hygiene check also supports .scss, .vue and .svelte files", () => {
  assert.equal(scanText(".x { color: #ff0000; }", "src/styles/app.scss").length, 1);
  assert.equal(scanText("#add { gap: 8px; }", "src/styles/app.scss").length, 0);
  const vueRes = runHook({
    tool_name: "Write",
    tool_input: { file_path: "src/views/Home.vue", content: '<div class="bg-[#123456]" />' },
  });
  assert.equal(vueRes?.hookSpecificOutput?.permissionDecision, "ask");
  const svelteRes = runHook({
    tool_name: "Write",
    tool_input: { file_path: "src/routes/+page.svelte", content: '<div class="bg-[#654321]" />' },
  });
  assert.equal(svelteRes?.hookSpecificOutput?.permissionDecision, "ask");
});

// 8. Optional d2c-guard.config.json loader & allowHex support
test("loadConfig returns defaults when missing and merges overrides when present", () => {
  const missing = loadConfig(path.join(ROOT, "templates/does-not-exist"));
  assert.equal(missing.branches.base, DEFAULT_CONFIG.branches.base);
  assert.equal(missing.maxPrLines, 400);
  assert.equal(missing.gates.figma, true);

  const tpl = loadConfig(path.join(ROOT, "templates"));
  assert.equal(tpl.branches.production, "main");
  assert.deepEqual(tpl.hygiene.allowHex, []);
});

test("scanText honors hygiene.allowHex while still catching other hex colors", () => {
  const cfg = { hygiene: { allowHex: ["#df9332"] } };
  assert.equal(scanText("const a = '#DF9332';", "src/features/a.tsx", cfg).length, 0);
  assert.equal(scanText("const a = '#DF9332'; const b = '#ff0000';", "src/features/a.tsx", cfg).length, 1);
});

test("isIgnoredByConfig uses start-of-path prefix matching (not substring)", () => {
  const cfg = { hygiene: { ignorePaths: ["src/ui/", "ui/"] } };
  assert.equal(isIgnoredByConfig("src/ui/button.tsx", cfg), true);
  assert.equal(isIgnoredByConfig("src/features/build-ui/page.tsx", cfg), false);
});

// 9. Web Interface Guidelines anti-pattern checks
test("Hygiene check catches transition-all, blocked paste, and disabled zoom", () => {
  assert.match(scanText('className="transition-all"', "src/features/a.tsx").join("\n"), /transition/);
  assert.match(scanText(".x { transition: all 0.2s; }", "src/styles/a.css").join("\n"), /transition/);
  assert.match(
    scanText('<input onPaste={(e) => e.preventDefault()} />', "src/features/a.tsx").join("\n"),
    /paste/i
  );
  assert.match(
    scanText('content="width=device-width, maximum-scale=1"', "src/app/layout.tsx").join("\n"),
    /zoom/i
  );
});

console.log("");
if (failures > 0) {
  console.error(`RESULT: ${failures} test(s) failed.`);
  process.exit(1);
}
console.log("RESULT: All D2C Guard tests passed.");
