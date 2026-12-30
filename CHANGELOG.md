# Changelog

All notable changes to **D2C Guard** are documented in this file.

## `v2.2.0` (2026-12-30)

### Added & Improved
- **Config wired end-to-end:** `templates/github/workflows/pr-scope-check.yml` now reads optional `d2c-guard.config.json` from the base branch (`gates.issue`, `gates.figma`, `gates.scopeSeparation`, `maxPrLines`, `paths.design`, `paths.screen`), and `scripts/init-guard.mjs` adds `--with-config`.
- **ASD-STE100 communication rule (Rule #9):** Short sentences, active voice, simple words, one word = one meaning across Issues, PRs, docs, and UI labels.
- **Fresh-eyes review handoff (Rule #5) & evidence-before-claims (Rule #7):** Pass only crisp diff packets to reviewer subagents; require fresh command output before saying `done`/`fixed`/`passing`.
- Added **`vercel-react-best-practices`** as a required companion dependency in `scripts/check-companions.mjs`, `rules/AGENTS.md`, and `README.md`.
- Added **`ux-critique-reviewer`** (`P0–P3` severity, persona walkthrough, anti-AI-slop check, surface mode check), compound-component guidance in `ui-kit-discovery`, and Playwright reliability rules (`getByRole`, web-first assertions, `axe-core`).
- Added optional **`d2c-guard.config.json`** (`scripts/lib/config.mjs` + `templates/d2c-guard.config.json`) with `hygiene.ignorePaths` and `hygiene.allowHex`.
- Added 3 deterministic anti-pattern checks to `check-ui-hygiene.mjs` (`transition-all`/`transition: all`, blocked `onPaste`, disabled pinch-to-zoom), a compact Web Interface Code Checklist in `visual-qa-verify`, and ellipsis/NBSP polish in `typography-standards`.
- Added `information-architecture` skill; de-duplicated and trimmed `ui-ux-brand-foundation` (−64%) and `standalone-impact-plan` (−36%, with bugfix fast-path & root-cause step).

### Security & Fixes
- **`check-ui-hygiene.mjs`:** Never returns `"allow"` — exits `0` with empty stdout on clean, out-of-scope (e.g. `~/.zshrc`, `settings.json`), and invalid-JSON inputs so host permission prompts remain intact.
- **`SKIP_PATH_RE`:** Anchored `dist|build` to full path segments so paths like `src/features/distributor/` and `src/components/BuildButton.tsx` are properly scanned.
- **Hex false positives:** Strips code comments and CSS selector heads (`#add { ... }`) before scanning, requiring value context for `#hex`.
- **Broader file support:** `check-ui-hygiene.mjs` now scans `.scss`, `.sass`, `.less`, `.vue`, and `.svelte` alongside `.ts`/`.tsx`/`.js`/`.jsx`/`.css`.
- **Supply chain & parity:** Pinned all GitHub Actions across both `.github/workflows/` and `templates/github/workflows/` to 40-char commit SHAs, added `.github/dependabot.yml`, enforced SHA sync, and verified `pr-scope-check.yml` directly against exported `scope-rules.mjs` constants (**44/44 passing**).

## `v2.1.0`
- Added `.claude-plugin/marketplace.json` and dual-format `hooks/hooks.json` (`Write|Edit`, `${CLAUDE_PLUGIN_ROOT}`).
- Created shared `scripts/lib/scope-rules.mjs`, strict issue-link regex, fork-safe PR workflow, and behavioral self-tests.
