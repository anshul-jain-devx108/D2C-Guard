# D2C Guard (Design-to-Code Guard)

A standalone, reusable **Design-to-Code (D2C) & GitHub best-practices plugin** for **any frontend project** — compatible with **Antigravity**, **Claude Code**, **Cursor**, and **Codex**.

## Required Companion Tools
- **`figma` (Required):** Sole source of truth for UI, tokens, and screens.
- **`github` (Required):** Issues, maintainability labels, PRs, and CI guardrails.
- **`playwright` (Required):** Localhost testing and Light/Dark visual QA vs. Figma before every PR.

Check companions anytime:
```bash
node scripts/check-companions.mjs
```

## Branching Strategy (`dev` → `test` → `main`)
- **Start from latest `dev`:** always `git fetch origin && git checkout dev && git pull --ff-only origin dev` before cutting a working branch.
- **Align before every PR:** always `git fetch origin dev && git rebase origin/dev`, resolve conflicts, and re-verify before raising a PR.
- **Target `dev` only:** all feature, fix, and design-system PRs target **`dev`**. Promote strictly **`dev` → `test` → `main`**.

## Installation

### Antigravity
Clone directly into your Antigravity plugins folder:
```bash
git clone https://github.com/anshul-jain-devx108/D2C-Guard.git ~/.gemini/config/plugins/d2c-guard
```
On Windows PowerShell:
```powershell
git clone https://github.com/anshul-jain-devx108/D2C-Guard.git "$env:USERPROFILE\.gemini\config\plugins\d2c-guard"
```

### Claude Code
```bash
claude plugin marketplace add anshul-jain-devx108/D2C-Guard
claude plugin install d2c-guard
```
Ships `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`, and `hooks/hooks.json` (`Write|Edit` matcher with `${CLAUDE_PLUGIN_ROOT}` and Claude Code `hookSpecificOutput` format).

### Cursor · Codex
Native manifests included:
- `.cursor-plugin/plugin.json`
- `.codex-plugin/plugin.json`

### Modular Adoption (Optional)
- **Zero network calls / zero telemetry:** all scripts run strictly locally using Node built-ins.
- **Standalone CI option:** if your team already uses another UI/UX tool (e.g. Hallmark) or a different branching model, you can adopt **only** `templates/github/workflows/pr-scope-check.yml` and the PR/Issue templates without installing the full plugin.

### Bootstrap Any Frontend Repository
From the root of your target frontend repo:
```bash
node /path/to/D2C-Guard/scripts/init-guard.mjs \
  --owner @your-handle \
  --figma "https://www.figma.com/design/<fileKey>" \
  --with-docs \
  --labels \
  --repo owner/repo
```

## Expected Outcomes
1. Consistent UI across Figma and production applications.
2. Reduced duplicate and one-off component development.
3. Standardized UI implementation by developers and AI agents.
4. Improved accessibility and maintainability.
5. Faster development through reusable, well-documented components.
6. Controlled design system evolution through versioning and governance.
7. Reduced visual regressions and unauthorized design changes.

## What's Included
- **9 Skills:** `frontend-pr-guard`, `setup-github-guide`, `standalone-impact-plan`, `ui-ux-brand-foundation`, `ui-kit-discovery`, `typography-standards`, `figma-design-governance`, `figma-code-sync`, `visual-qa-verify`
- **4 Subagents:** `pr-scope-reviewer`, `visual-qa-reviewer`, `design-drift-auditor`, `merge-request-reviewer`
- **Live Hooks (Dual-Format):** `hooks/hooks.json` (Claude Code `Write|Edit`) + `hooks.json` (Antigravity `write_file|edit_file`) → `scripts/check-ui-hygiene.mjs` (flags 3/4/6/8-digit `#hex`, `rgb()`/`hsl()`, manual `dark:` overrides, hardcoded `MOCK_`/`DUMMY_` arrays, including `.css` files; fails open on unexpected input)
- **Shared Rules Module:** `scripts/lib/scope-rules.mjs` (single source of truth for layer classification, issue/Figma link checks, and lockfile filtering)
- **6 Scripts:** `init-guard.mjs`, `check-companions.mjs`, `check-pr-scope.mjs`, `check-ui-hygiene.mjs`, `check-design-drift.mjs`, `self-test.mjs`
- **Templates:** `.github/` (3 agent-plan issue templates, `config.yml`, PR template, `CODEOWNERS`, `pr-scope-check.yml`, `issue-figma-check.yml`, `visual-regression.yml`), `design-system/` (`tokens.json`, `COMPONENT_DOC_TEMPLATE.md`), `lint/stylelintrc.json`, `repo/` (`CONTRIBUTING.md`, `README.md`)

## Self-Tests
```bash
npm test
```

## License
MIT
