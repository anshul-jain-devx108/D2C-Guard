# D2C Guard — Frontend GitHub & Multi-Agent Rules (Always Active)

Apply these best practices on every frontend repository so multiple developers and AI agents can work in parallel without mixing concerns or losing traceability:

0. **Mandatory Companion Tools (`figma`, `github`, `playwright`, `vercel-react-best-practices` — ALL REQUIRED):**
   - **Figma MCP (`figma`):** **REQUIRED** for all frontend design and code tasks.
   - **GitHub MCP (`github`):** **REQUIRED** for Issue-First planning, labels, PRs, and CI guardrails.
   - **Playwright integration / MCP (`playwright`):** **REQUIRED** for localhost testing and Light/Dark visual QA vs. Figma before every PR.
   - **Vercel React Best Practices (`vercel-react-best-practices`):** **REQUIRED** companion skill (`npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices`) for React/Next.js performance, bundle, and rendering standards.
   - Run `scripts/check-companions.mjs` when setting up a repo or machine. If any of the 4 is missing, stop and ask the user to install/enable it before proceeding.

1. **Issue-First as Plan (No Issue → No Code / No PR):**
   - Treat every GitHub Issue as a **self-contained execution plan** (scope lock, exact allowed/forbidden files, Figma link, API contract or repro steps, open questions, and definition of done).
   - Every PR **must** link its issue (`Closes #N`, `Fixes #N`, `Resolves #N`, `Refs #N`) or a Jira/Linear URL.
   - Missing issue references must be flagged with the `needs-issue` label.

2. **Strict Layer Separation (1 Issue · 1 PR · 1 Concern):**
   - **Design System layer** (`src/components/ui/**`, `src/components/shared/**`, `src/styles/**`, `globals.css`, `/design-system`, `theme.*`, `tokens.*`) → branch `ds/feat-<name>` or `ds/fix-<name>`, PR prefix `feat(ds):`, `fix(ds):`, `feat(ui):`, or `fix(ui):`, label `design-system`.
   - **Feature / Screen layer** (`src/features/**`, `src/pages/**`, route `page.tsx`) → branch `feat/<screen>` or `fix/<screen>`, PR prefix `feat(<screen>):` or `fix(<screen>):`, label `feature-screen`.
   - **Infra / Docs layer** (`.github/**`, configs, `src/store/**`, `src/lib/**`, docs) → branch `chore/<topic>`, PR prefix `chore(<topic>):`.
   - **Never** mix Design System and Feature Screen edits in the same PR. Stop and split into two PRs (Design merged first, then Screen).

3. **Maintainability Labels:**
   - Scope: `design-system`, `feature-screen`, `documentation`
   - Work type: `enhancement` (`feat`), `bug` (`fix`)
   - Guardrails: `needs-issue`, `missing-figma`, `allow-mixed-scope` (manual reviewer override only)

4. **Mandatory Figma Source of Truth:**
   - Every frontend Issue and PR (Design or Screen) must include exact `figma.com/design/...` or `figma.com/file/...` URL(s). Missing links get the `missing-figma` label.

5. **Safe Multi-Agent Collaboration:**
   - One agent owns one Issue and one branch at a time. Never edit files outside the Issue's locked scope or modify shared primitives inside a screen branch.
   - **Fresh-eyes review handoff:** When invoking a reviewer subagent, pass only the crisp packet (*summary, Issue/requirements, `BASE_SHA..HEAD_SHA` diff*) — not the full noisy chat history.
   - Never add `Co-authored-by:` trailers referencing AI tools in commits or PR descriptions.

6. **Figma-First Approval, Locked UI Kit & Non-Destructive Versioning:**
   - **Design → Approve → Code:** Any new component or screen must be designed in Figma first (it can be drafted and linked right when creating the Issue/feature request). Never write UI code until the developer explicitly approves the Figma design.
   - **Locked UI Kit:** Reuse the project's canonical UI Kit (tokens, variables, components) strictly. Never change or reinvent UI Kit primitives per screen without a dedicated approved `[DS · feat|fix]` issue.
   - **Non-Destructive Figma Changes:** Never delete or overwrite an existing approved Figma frame/component in place. Always create a **new version** (e.g. `<Name> · v2 (Proposed)`), show a **side-by-side comparison** (current vs. proposed + diff summary), and only remove/archive the older version after **explicit developer approval**.

7. **Local Test + Playwright Before Every PR & Zero Assumptions (User Journey Gate):**
   - **Local + Playwright Before Every PR:** Test every development change locally and run **Playwright** verification (Light + Dark, key interactive states, zero console errors, zero overflow) before opening any PR. **Evidence before claims:** never say `done`, `fixed`, or `passing` without fresh command output from the current run (never extrapolate or say *"should pass"*); mark any skipped check `not run`.
   - **Zero Assumptions — Ask Until Clear:** When designing or building any feature/screen, **never** invent or assume behavior from your own reasoning. Ask the user **every** clarifying question needed until the complete **user journey**, edge cases, and all open questions are explicitly resolved. Only start designing or coding once resolved.

8. **Branching Strategy (`dev` → `test` → `main`) & Latest `dev` Alignment:**
   - **Always start from latest `dev`:** Before starting any new feature, fix, or design-system task, fetch and pull latest `dev`, then cut a fresh working branch from it (`git fetch origin && git checkout dev && git pull --ff-only origin dev`).
   - **Always align with latest `dev` before opening a PR:** Before pushing/opening a PR, fetch latest `origin/dev` and rebase or merge it into your working branch (`git fetch origin dev && git rebase origin/dev`), resolve any conflicts, and re-run verification checks.
   - **Always raise PRs targeting `dev`:** Never open feature/fix/DS PRs directly against `test` or `main`. Promote strictly **`dev` → `test` → `main`**.
   - Never commit directly to `dev`, `test`, or `main`.

9. **Clear Developer Communication (ASD-STE100 Simplified Technical English):**
   - Use **short, direct sentences** (one instruction per sentence, active voice).
   - Use **simple, common words** — avoid idioms, slang, unnecessary jargon, and filler.
   - Keep **one word = one meaning** consistently across Issues, PRs, docs, replies, and UI labels.
   - Write every error, plan, and review finding so any developer can understand and act on the first read.
