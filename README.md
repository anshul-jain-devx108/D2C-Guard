<div align="center">

<img src="assets/logo.png" alt="D2C Guard Logo" width="180" />

# D2C Guard

**Design-to-Code discipline & GitHub guardrails for humans and AI agents.**

*One Issue. One Layer. One PR. Zero Drift.*

[![Version](https://img.shields.io/badge/version-2.0.0-DF9332?style=flat-square&labelColor=16181D)](https://github.com/anshul-jain-devx108/D2C-Guard)
[![License: MIT](https://img.shields.io/badge/license-MIT-22A05A?style=flat-square&labelColor=16181D)](LICENSE)
[![Harnesses](https://img.shields.io/badge/works_with-Antigravity%20|%20Claude%20|%20Cursor%20|%20Codex-3B82F6?style=flat-square&labelColor=16181D)](#install)
[![Self Tests](https://img.shields.io/badge/self--tests-42%2F42_passing-22A05A?style=flat-square&labelColor=16181D)](#self-tests)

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

```bash
git clone https://github.com/anshul-jain-devx108/D2C-Guard.git ~/.gemini/config/plugins/d2c-guard
```

### Claude Code · Cursor · Codex
Native manifests included out of the box:
- `.claude-plugin/plugin.json`
- `.cursor-plugin/plugin.json`
- `.codex-plugin/plugin.json`

### Bootstrap Any Frontend Repo (1 Command)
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

## Branching & PR Flow

```text
working branch (cut from latest dev)
   ──► rebase origin/dev before PR
   ──► PR → dev  (all feat / fix / ds PRs)
   ──► test      (QA / staging)
   ──► main      (production only)
```

| Layer | Type | Branch | PR Prefix | Auto-Labels |
| --- | --- | --- | --- | --- |
| **Design System** | New | `ds/feat-<name>` | `feat(ds):` / `feat(ui):` | `design-system`, `enhancement` |
| **Design System** | Fix | `ds/fix-<name>` | `fix(ds):` / `fix(ui):` | `design-system`, `bug` |
| **Feature Screen** | New | `feat/<screen>` | `feat(<screen>):` | `feature-screen`, `enhancement` |
| **Feature Screen** | Fix | `fix/<screen>` | `fix(<screen>):` | `feature-screen`, `bug` |
| **Infra / Docs** | Chore | `chore/<topic>` | `chore(<topic>):` | `documentation` |

---

## What's Inside

- **8 Skills** — `frontend-pr-guard` · `setup-github-guide` · `standalone-impact-plan` · `ui-ux-brand-foundation` · `ui-kit-discovery` · `figma-design-governance` · `figma-code-sync` · `visual-qa-verify`
- **4 Reviewer Subagents** — `pr-scope-reviewer` · `visual-qa-reviewer` · `design-drift-auditor` · `merge-request-reviewer`
- **1 Live Hook** — `hooks.json` (`ui-hygiene-check` on `write_file | edit_file`)
- **6 Scripts** — `init-guard.mjs` · `check-companions.mjs` · `check-pr-scope.mjs` · `check-ui-hygiene.mjs` · `check-design-drift.mjs` · `self-test.mjs`
- **Ready-to-Use Templates** — `.github/` workflows & agent-plan issue templates · `CODEOWNERS` · `tokens.json` · `stylelintrc.json` · `COMPONENT_DOC_TEMPLATE.md` · `CONTRIBUTING.md`

---

## Self-Tests

```bash
npm test
```

<div align="center">
  <br />
  <sub>Built with discipline by <b><a href="https://github.com/anshul-jain-devx108">@anshul-jain-devx108</a></b> · MIT License</sub>
</div>
