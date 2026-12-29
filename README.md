<p align="center">
  <img src="assets/logo.png" alt="D2C Guard Logo" width="180" />
</p>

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

### Claude Code / Cursor / Codex
This repository ships native manifests for all 3 harnesses:
- `.claude-plugin/plugin.json`
- `.cursor-plugin/plugin.json`
- `.codex-plugin/plugin.json`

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
- **8 Skills:** `frontend-pr-guard`, `setup-github-guide`, `standalone-impact-plan`, `ui-ux-brand-foundation`, `ui-kit-discovery`, `figma-design-governance`, `figma-code-sync`, `visual-qa-verify`
- **4 Subagents:** `pr-scope-reviewer`, `visual-qa-reviewer`, `design-drift-auditor`, `merge-request-reviewer`
- **Live Hook:** `hooks.json` + `scripts/check-ui-hygiene.mjs` (flags raw hex, manual `dark:` overrides, hardcoded `MOCK_`/`DUMMY_` arrays)
- **6 Scripts:** `init-guard.mjs`, `check-companions.mjs`, `check-pr-scope.mjs`, `check-ui-hygiene.mjs`, `check-design-drift.mjs`, `self-test.mjs`
- **Templates:** `.github/` (3 agent-plan issue templates, `config.yml`, PR template, `CODEOWNERS`, `pr-scope-check.yml`, `issue-figma-check.yml`, `visual-regression.yml`), `design-system/` (`tokens.json`, `COMPONENT_DOC_TEMPLATE.md`), `lint/stylelintrc.json`, `repo/` (`CONTRIBUTING.md`, `README.md`)

## Self-Tests
```bash
npm test
```

## License
MIT
