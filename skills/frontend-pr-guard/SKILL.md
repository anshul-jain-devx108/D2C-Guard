---
name: frontend-pr-guard
description: Enforce GitHub best practices across any frontend project: Issue-First execution plans, strict Design System vs. Feature Screen PR separation, feat/fix prefixes, maintainability labels, Figma links, and safe multi-agent collaboration. Use before creating an issue, starting a UI or screen task, cutting a branch, or opening a PR.
---

# Guard — Frontend GitHub Best Practices & Multi-Agent Scope

Use this protocol on **any** frontend repository so humans and multiple AI agents can ship in parallel cleanly without mixing design-system edits with feature screens.

## 0. Branching Strategy (`dev` → `test` → `main`)
1. **Cut every new working branch from latest `dev`:**
   ```bash
   git fetch origin
   git checkout dev
   git pull --ff-only origin dev
   git checkout -b <branch-prefix>-<name>
   ```
2. **Align with latest `dev` before opening any PR:**
   ```bash
   git fetch origin dev
   git rebase origin/dev
   ```
   Resolve conflicts cleanly, re-run verification checks (typecheck, lint, build, Playwright), and only then push/open the PR.
3. **Target `dev` only:** Every feature, fix, and design-system PR targets **`dev`** (never `test` or `main` directly). Promote strictly **`dev` → `test` → `main`**.

## 1. Issue-First (Every Issue Is an Agent Plan)
Before writing any code, ensure a self-contained GitHub Issue exists covering:
1. **Work type:** `feat` (new) vs. `fix` (bugfix / visual alignment)
2. **Scope Lock:** exact allowed paths vs. forbidden paths
3. **Source of truth:** exact Figma URLs (Light, Dark, key states) + API contract (or repro steps for `fix`)
4. **Execution steps:** ordered, small, testable tasks
5. **Open questions / Stop-and-Ask:** ambiguities to confirm before coding
6. **Definition of Done:** typecheck, lint, build, visual verification, linked PR

Every PR **must** reference its issue (`Closes #N`, `Fixes #N`, `Resolves #N`, `Refs #N`) or a Jira/Linear URL. Missing links trigger `needs-issue` and fail CI.

## 2. Strict Layer Separation (1 Issue · 1 PR · 1 Concern)

| Layer | Work Type | Branch | PR Title Prefix | Auto-Labels | Forbidden in Same PR |
| --- | --- | --- | --- | --- | --- |
| **Design System** | `feat` | `ds/feat-<name>` | `feat(ds):` / `feat(ui):` | `design-system`, `enhancement` | `src/features/**`, `src/pages/**`, route pages |
| **Design System** | `fix` | `ds/fix-<name>` | `fix(ds):` / `fix(ui):` | `design-system`, `bug` | `src/features/**`, `src/pages/**`, route pages |
| **Feature Screen** | `feat` | `feat/<screen>` | `feat(<screen>):` | `feature-screen`, `enhancement` | `src/components/ui/**`, `src/components/shared/**`, `src/styles/**`, `globals.css` |
| **Feature Screen** | `fix` | `fix/<screen>` | `fix(<screen>):` | `feature-screen`, `bug` | `src/components/ui/**`, `src/components/shared/**`, `src/styles/**`, `globals.css` |
| **Infra / Docs** | `chore` | `chore/<topic>` | `chore(<topic>):` | `documentation` | UI components & feature screens |

## 3. Stop-and-Split Protocol (Multi-Agent Safe)
When a screen task needs a missing or broken shared component/variant/token:
1. **Do NOT** edit shared Design System files inside the screen branch.
2. Open a separate `[DS · feat|fix]` issue & PR first (`ds/feat-<name>` or `ds/fix-<name>`), verify on the design-system showcase, and merge to the base branch (`dev`).
3. Resume the `[Screen · feat|fix]` issue on a clean branch consuming the merged component.
4. For **2-stage stacked PRs** under one umbrella issue: use **`Refs #<issue>`** on the lower Design PR and **`Closes #<issue>`** on the top Screen PR (opened as a draft until the Design PR merges).
5. Keep each agent scoped to **one Issue + one branch** so parallel agents never conflict on shared files.

## 4. Mandatory Figma Link
- Every frontend Issue and PR touching Design or Screen files must include a `figma.com/design/...` or `figma.com/file/...` link.
- Missing links trigger `missing-figma`. Pure infra/docs PRs are exempt.

## 5. Standard Maintainability Labels
Recommend creating these labels on any new frontend repo:
- `design-system` (`#df9332`) — reusable UI components, primitives & tokens
- `feature-screen` (`#3b82f6`) — feature pages & screen implementations
- `enhancement` — new `feat` work
- `bug` — `fix` work
- `needs-issue` (`#b91c1c`) — PR missing a linked Issue/ticket
- `missing-figma` (`#f59e0b`) — frontend Issue or PR missing a Figma URL
- `allow-mixed-scope` (`#c85a32`) — manual reviewer/admin override only

## 6. Bootstrapping a New Frontend Repo
Copy the bundled templates from this plugin's `templates/github/` folder into the target repo's `.github/` directory:
- `ISSUE_TEMPLATE/config.yml` (update Figma URL)
- `ISSUE_TEMPLATE/design-component.yml` (`[DS · feat|fix]` agent plan)
- `ISSUE_TEMPLATE/feature-screen.yml` (`[Screen · feat|fix]` agent plan)
- `ISSUE_TEMPLATE/infra-chore.yml` (`[Chore · Infra]` agent plan)
- `pull_request_template.md`
- `workflows/pr-scope-check.yml` & `workflows/issue-figma-check.yml`
- `CODEOWNERS` (replace `@owner` with your GitHub handle/team)

## 7. Clean Commits
- Use small, atomic Conventional Commits.
- Never add `Co-authored-by:` trailers referencing AI tools.
