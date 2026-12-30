<div align="center">

<img src="assets/logo.png" alt="D2C Guard Logo" width="168" />

# D2C Guard

**The guardrail plugin that stops AI agents & teams from wrecking frontend UI.**

*One Issue. One Layer. One PR. Zero Drift.*

[![Version](https://img.shields.io/badge/version-2.2.0-DF9332?style=flat-square&labelColor=16181D)](https://github.com/anshul-jain-devx108/D2C-Guard)
[![License: MIT](https://img.shields.io/badge/license-MIT-22A05A?style=flat-square&labelColor=16181D)](LICENSE)
[![Harnesses](https://img.shields.io/badge/works_with-Antigravity%20|%20Claude%20|%20Cursor%20|%20Codex-3B82F6?style=flat-square&labelColor=16181D)](#install)
[![Skills & Agents](https://img.shields.io/badge/10_skills_·_5_reviewers-8B5CF6?style=flat-square&labelColor=16181D)](#whats-included)
[![Self Tests](https://img.shields.io/badge/tests-45%2F45_passing-22A05A?style=flat-square&labelColor=16181D)](#self-tests)

</div>

---

## Why D2C Guard?

Parallel humans + AI agents break frontends fast: mixed PRs, random colors, bloated layouts, skipped Figma reviews, and "works on my machine" UI.

**D2C Guard** locks the whole Design-to-Code loop in one zero-telemetry plugin:

```text
Plan (Issue) ──► IA & UX ──► Figma Approval ──► Tokens Only ──► Playwright QA ──► Clean PR
```

| Pain | D2C Guard Fix |
| --- | --- |
| Mixed Design System + Screen PRs | Hard CI block + auto-comment (`pr-scope-check.yml`) |
| Missing Issue / Figma link | Auto-labels `needs-issue` & `missing-figma` (rejects vague `"step #2"`) |
| AI hardcoding colors / mock data | Live `PreToolUse` hook flags `#hex`, `rgb()`, `hsl()`, `dark:` hacks & `MOCK_` arrays |
| Generic / cluttered / inconsistent UI | Lean UX, IA, Typography & Visual Style Lock + **`ux-critique-reviewer`** |
| Figma overwriting approved designs | Non-destructive versioning (`v1` vs. `v2` side-by-side before cleanup) |
| Figma ↔ React/Storybook drift | `sync-manifest.json` + `check-design-drift.mjs` + **`design-drift-auditor`** |
| Unverified UI shipped | Mandatory Playwright Light/Dark visual QA before every PR |

---

## Required Companions

| Tool | Role | Status |
| --- | --- | --- |
| **`figma`** | Source of truth for UI, tokens & frames | **Required** |
| **`github`** | Issues, labels, PRs & CI guardrails | **Required** |
| **`playwright`** | Localhost Light/Dark visual QA vs. Figma | **Required** |
| **`vercel-react-best-practices`** | React/Next.js performance skill (`npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices`) | **Required for React** *(skipped if no `react` in `package.json`)* |

```bash
npm run check:companions
```

---

## Install

### Claude Code
```bash
claude plugin marketplace add anshul-jain-devx108/D2C-Guard
claude plugin install d2c-guard
```
Includes `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`, and `hooks/hooks.json` (`Write|Edit` + `${CLAUDE_PLUGIN_ROOT}`).

### Antigravity
```powershell
git clone https://github.com/anshul-jain-devx108/D2C-Guard.git "$env:USERPROFILE\.gemini\config\plugins\d2c-guard"
```

### Cursor · Codex
Native manifests included: `.cursor-plugin/plugin.json` · `.codex-plugin/plugin.json`

### Bootstrap Any Frontend Repo (1 Command)
```bash
node /path/to/D2C-Guard/scripts/init-guard.mjs \
  --owner @your-handle \
  --figma "https://www.figma.com/design/<fileKey>" \
  --with-docs --labels --repo owner/repo
```
> Drops in `.github/` issue & PR templates, `CODEOWNERS`, fork-safe CI workflows, `CONTRIBUTING.md`, `README.md`, and maintainability labels.

---

## What's Included

### 10 Lean, Non-Overlapping Skills
| Stage | Skill | What It Enforces |
| --- | --- | --- |
| **Plan** | `standalone-impact-plan` | Value Loop, 90-day metric, priority matrix, `Now` vs. `Later`, breaking changes *(fast-path for bugfixes)* |
| **Structure** | `information-architecture` | 4 IA pillars, user-centered nav, Trunk Test, auth states, clear labels, 1:1 `kebab-case` routes |
| **UX & Brand** | `ui-ux-brand-foundation` | OKLCH 100–900, tinted grays, concentric radii, `4px/8px` grid, shadows, SVG/photos, UX laws & Visual Style Lock |
| **Type** | `typography-standards` | 5 font types, pairing, Google Fonts perf, `16px`/`14px` body, `60–70ch`, glyphs, `tabular-nums`, WCAG AA |
| **UI Kit** | `ui-kit-discovery` | Reuse existing primitives & tokens — zero duplicate components |
| **Figma** | `figma-design-governance` | Design → Approve → Code + non-destructive versioning |
| **Sync** | `figma-code-sync` | Drift detection between Figma library and production React/Storybook |
| **PR Guard** | `frontend-pr-guard` | Issue-First plans, strict layer separation, labels & clean commits |
| **Repo Setup** | `setup-github-guide` | Labels, `CODEOWNERS`, branch protection & CI guardrails |
| **QA** | `visual-qa-verify` | Localhost Playwright verification (Light + Dark + states + zero console errors) |

### 5 Independent Reviewer Subagents
| Agent | Job |
| --- | --- |
| **`ux-critique-reviewer`** | Pre-approval *Designer's Dilemma* audit (consistency, alignment, hierarchy, contrast, style purity) |
| **`pr-scope-reviewer`** | Issue links, Figma links, layer separation & hidden assumptions |
| **`design-drift-auditor`** | Figma ↔ React/Storybook token, spacing & variant drift |
| **`visual-qa-reviewer`** | Playwright Light/Dark screenshots vs. approved Figma |
| **`merge-request-reviewer`** | Final merge gate (CI, target branch, screenshots, rollback safety) |

### Guardrails, Scripts & Templates
- **Dual-Format Live Hook:** `hooks/hooks.json` (Claude Code) + `hooks.json` (Antigravity) → `scripts/check-ui-hygiene.mjs` *(3/4/6/8-digit `#hex`, `rgb()`, `hsl()`, `.css`, `dark:` overrides, `MOCK_`/`DUMMY_` arrays)* — **never returns `"allow"`**: exits silently (`0`, empty output) for clean, out-of-scope, or invalid-JSON inputs so host permission prompts stay intact; only returns `"ask"` on real hygiene findings.
- **Shared Rules Module:** `scripts/lib/scope-rules.mjs` *(single source of truth across Next.js, Vite, Remix & Vue)*
- **6 Zero-Telemetry Scripts:** `init-guard.mjs` · `check-companions.mjs` · `check-pr-scope.mjs` · `check-ui-hygiene.mjs` · `check-design-drift.mjs` · `self-test.mjs`
- **Templates:** `.github/` workflows & agent-plan issue templates · `CODEOWNERS` · `tokens.json` · `stylelintrc.json` · `COMPONENT_DOC_TEMPLATE.md` · `CONTRIBUTING.md`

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

## Modular Adoption & Self-Tests

- **Zero network calls / zero telemetry** — Node built-ins only.
- **Optional config (`d2c-guard.config.json`)** — copy via `init-guard.mjs --with-config` (or `templates/d2c-guard.config.json`) to set `branches.base` (used by `check-pr-scope.mjs`), `maxPrLines`, optional gates (`issue`/`figma`/`playwright`/`scopeSeparation`), custom path prefixes (`paths.design`/`paths.screen`), `hygiene.ignorePaths` (start-of-path prefix match), and `hygiene.allowHex`. *(Note: GitHub Actions `on.pull_request.branches` is static, so edit workflow YAML if you trigger on custom branch names.)*
- **Take only what you need** — drop in just `templates/github/workflows/pr-scope-check.yml` + templates if you prefer your own workflow.

```bash
npm test   # 45/45 behavioral & hook tests — runs in CI on every push & PR
```

<div align="center">
  <br />
  <sub>Built with discipline by <b><a href="https://github.com/anshul-jain-devx108">@anshul-jain-devx108</a></b> · MIT License</sub>
</div>
