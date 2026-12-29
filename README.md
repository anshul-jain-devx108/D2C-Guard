<div align="center">

<img src="assets/logo.png" alt="D2C Guard Logo" width="180" />

# D2C Guard

**Design-to-Code discipline & GitHub guardrails for humans and AI agents.**

*One Issue. One Layer. One PR. Zero Drift.*

[![Version](https://img.shields.io/badge/version-2.1.0-DF9332?style=flat-square&labelColor=16181D)](https://github.com/anshul-jain-devx108/D2C-Guard)
[![License: MIT](https://img.shields.io/badge/license-MIT-22A05A?style=flat-square&labelColor=16181D)](LICENSE)
[![Harnesses](https://img.shields.io/badge/works_with-Antigravity%20|%20Claude%20|%20Cursor%20|%20Codex-3B82F6?style=flat-square&labelColor=16181D)](#install)
[![Self Tests](https://img.shields.io/badge/tests-35%2F35_passing-22A05A?style=flat-square&labelColor=16181D)](#self-tests)

</div>

---

## Why D2C Guard?

When developers and AI agents ship in parallel, UI drifts fast — mixed PRs, one-off components, hardcoded hex colors, and screens built before Figma approval.

**D2C Guard** locks the entire Design-to-Code loop into one reusable plugin:

```text
Issue (Plan) ──► Figma (Approve v2) ──► Branch from dev ──► Code (Tokens Only) ──► Playwright QA ──► PR to dev
```

| Problem | How D2C Guard Kills It |
| --- | --- |
| Mixed Design + Screen PRs | Hard CI block + auto-comment (`pr-scope-check.yml`) |
| Missing Issue / Figma link | Auto-labels `needs-issue` & `missing-figma`, blocks merge |
| AI inventing colors / mock data | Live `PreToolUse` hook flags `#hex`, `dark:` hacks & `MOCK_` arrays |
| Figma overwriting approved UI | Non-destructive versioning (`v1` vs `v2` side-by-side comparison) |
| Figma ↔ React/Storybook drift | `sync-manifest.json` + `check-design-drift.mjs` + auditor agent |
| Unverified UI shipped to `dev` | Mandatory Playwright Light/Dark visual QA before every PR |

---

## Required Companions

| Tool | Role | Status |
| --- | --- | --- |
| **`figma`** | Source of truth for UI, tokens & frames | **Required** |
| **`github`** | Issues, labels, PRs & CI guardrails | **Required** |
| **`playwright`** | Localhost Light/Dark visual QA vs. Figma | **Required** |

```bash
npm run check:companions
```

---

## Install

### Antigravity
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
- **Standalone CI option:** if your team already uses another UI/UX tool or a different branching model, you can adopt **only** `templates/github/workflows/pr-scope-check.yml` and the PR/Issue templates without installing the full plugin.

### Bootstrap Any Frontend Repository (1 Command)
From the root of your target frontend repo:
```bash
node /path/to/D2C-Guard/scripts/init-guard.mjs \
  --owner @your-handle \
  --figma "https://www.figma.com/design/<fileKey>" \
  --with-docs \
  --labels \
  --repo owner/repo
```

> Drops in `.github/` issue & PR templates, `CODEOWNERS`, CI workflows, `CONTRIBUTING.md`, `README.md`, and all maintainability labels.

---

## Scope & PR Matrix

| Layer | Type | Branch | PR Prefix | Auto-Labels |
| --- | --- | --- | --- | --- |
| **Design System** | New | `ds/feat-<name>` | `feat(ds):` / `feat(ui):` | `design-system`, `enhancement` |
| **Design System** | Fix | `ds/fix-<name>` | `fix(ds):` / `fix(ui):` | `design-system`, `bug` |
| **Feature Screen** | New | `feat/<screen>` | `feat(<screen>):` | `feature-screen`, `enhancement` |
| **Feature Screen** | Fix | `fix/<screen>` | `fix(<screen>):` | `feature-screen`, `bug` |
| **Infra / Docs** | Chore | `chore/<topic>` | `chore(<topic>):` | `documentation` |

---

## What's Included

- **10 Skills:** `frontend-pr-guard` · `setup-github-guide` · `standalone-impact-plan` · `information-architecture` · `ui-ux-brand-foundation` · `ui-kit-discovery` · `typography-standards` · `figma-design-governance` · `figma-code-sync` · `visual-qa-verify`
- **5 Reviewer Subagents:** `ux-critique-reviewer` · `pr-scope-reviewer` · `visual-qa-reviewer` · `design-drift-auditor` · `merge-request-reviewer`
- **Live Hooks (Dual-Format):** `hooks/hooks.json` (Claude Code `Write|Edit`) + `hooks.json` (Antigravity `write_file|edit_file`) → `scripts/check-ui-hygiene.mjs` (flags 3/4/6/8-digit `#hex`, `rgb()`/`hsl()`, manual `dark:` overrides, hardcoded `MOCK_`/`DUMMY_` arrays, including `.css` files; fails open on unexpected input)
- **Shared Rules Module:** `scripts/lib/scope-rules.mjs` (single source of truth for layer classification, issue/Figma link checks, and lockfile filtering)
- **6 Scripts:** `init-guard.mjs` · `check-companions.mjs` · `check-pr-scope.mjs` · `check-ui-hygiene.mjs` · `check-design-drift.mjs` · `self-test.mjs`
- **Templates:** `.github/` (3 agent-plan issue templates, `config.yml`, PR template, `CODEOWNERS`, `pr-scope-check.yml`, `issue-figma-check.yml`, `visual-regression.yml`) · `design-system/` (`tokens.json`, `COMPONENT_DOC_TEMPLATE.md`) · `lint/stylelintrc.json` · `repo/` (`CONTRIBUTING.md`, `README.md`)

---

## Self-Tests

```bash
npm test
```

<div align="center">
  <br />
  <sub>Built with discipline by <b><a href="https://github.com/anshul-jain-devx108">@anshul-jain-devx108</a></b> · MIT License</sub>
</div>
