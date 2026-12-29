# Changelog

All notable changes to **D2C Guard** are documented in this file.

## Unreleased (post-`v2.1.0`)

### Security & Fixes
- **`check-ui-hygiene.mjs`:** Removed `"allow"` responses completely — hook now exits `0` with empty stdout on clean, out-of-scope (e.g. `~/.zshrc`, `settings.json`), and invalid-JSON inputs so host permission prompts remain intact.
- **`SKIP_PATH_RE`:** Anchored `dist|build` to full path segments so paths like `src/features/distributor/` and `src/components/BuildButton.tsx` are properly scanned.
- **Hex false positives:** Strips code comments (`//`, `/* */`) and CSS selector heads (`#add { ... }`) before scanning, requiring value context for `#hex`.
- **Supply chain:** Pinned all GitHub Actions across both `.github/workflows/` and `templates/github/workflows/` to 40-char commit SHAs and added `.github/dependabot.yml`.
- **CI rule parity:** Exported regex constants directly from `scripts/lib/scope-rules.mjs` (including Jira/Linear ticket URLs) so `self-test.mjs` verifies `pr-scope-check.yml` against the real source — zero duplicate pattern list.
- **Template SHA sync:** Verified template workflow action SHAs match `.github/workflows/` SHAs automatically (catches Dependabot drift).
- **Broader file support:** `check-ui-hygiene.mjs` now scans `.scss`, `.sass`, `.less`, `.vue`, and `.svelte` alongside `.ts`/`.tsx`/`.js`/`.jsx`/`.css` (43/43 passing).

### Added & Improved
- Added **`vercel-react-best-practices`** as a required companion dependency in `scripts/check-companions.mjs`, `rules/AGENTS.md`, and `README.md`.
- Added 3 deterministic anti-pattern checks to `check-ui-hygiene.mjs` (`transition-all`/`transition: all`, blocked `onPaste`, disabled pinch-to-zoom), a compact Web Interface Code Checklist in `visual-qa-verify`, and ellipsis/NBSP polish in `typography-standards` (44/44 passing).
- Added optional **`d2c-guard.config.json`** (`scripts/lib/config.mjs` + `templates/d2c-guard.config.json`) for custom branches, `maxPrLines`, optional gates, paths, `hygiene.ignorePaths`, and `hygiene.allowHex` (wired into `check-ui-hygiene.mjs`).
- Added `information-architecture` skill and `ux-critique-reviewer` subagent.
- De-duplicated and trimmed `ui-ux-brand-foundation` (−64%) and `standalone-impact-plan` (−36%, with fast-path for small bugfixes).
- Refreshed `README.md` with explicit hook permission behavior, skills/reviewers tables, and modular adoption guidance.

## `v2.1.0`
- Added `.claude-plugin/marketplace.json` and dual-format `hooks/hooks.json` (`Write|Edit`, `${CLAUDE_PLUGIN_ROOT}`).
- Created shared `scripts/lib/scope-rules.mjs`, strict issue-link regex, fork-safe PR workflow, and behavioral self-tests.
