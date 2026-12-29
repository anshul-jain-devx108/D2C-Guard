---
name: setup-github-guide
description: Step-by-step guide to set up GitHub best practices on any frontend repository using Guard: copy templates, create maintainability labels, configure CODEOWNERS, enable branch protection, and verify CI guardrails. Use when setting up or hardening a frontend repo on GitHub.
---

# Frontend GitHub Setup Guide (ShipGuard)

Follow these steps to set up any new or existing frontend repository with strict Design System vs. Feature Screen separation, Issue-First planning, Figma links, and auto-labelling.

## Step 0 — Companion Plugin Preflight
Run the bundled preflight check:

```powershell
node "$env:USERPROFILE\.gemini\config\plugins\shipguard\scripts\check-companions.mjs"
```

- **`figma` plugin (REQUIRED):** Must be installed & connected for all frontend development (source of truth for UI, tokens, and screens). If missing, ask the user to install/enable it in **Plugins Manager**.
- **`github` plugin (OPTIONAL / Recommended):** If connected (verify with `list_plugin_accounts`), the agent can automatically create labels, open PRs, and verify CI checks. If the developer chooses not to install it, skip `--labels` in Step 1 and create the 6 labels manually in GitHub UI.

## Step 0.5 — First-Time Repository Setup (New Repo)
When creating a repository for the first time:
1. **Confirm Visibility:** Always ask the user whether the repo should be **Private** or **Public** before creating it.
2. **Create Core Branching Strategy (`dev` → `test` → `main`):**
   - `dev`: default integration branch (**all feature/fix PRs target `dev`**)
   - `test`: QA / staging verification (promoted from `dev`)
   - `main`: production releases only (promoted from `test`)
3. **Add Starter Docs (optional via `--with-docs`):** copy `templates/repo/CONTRIBUTING.md` and `templates/repo/README.md`, and customize `.github/CODEOWNERS` with the real owner/team handle.

## Step 1 — Bootstrap `.github/` Templates & Labels
From the target frontend repository root, run (add `--with-docs` for a new repo):

```bash
node "<guard-plugin-path>/scripts/init-guard.mjs" \
  --owner @your-github-handle \
  --figma "https://www.figma.com/design/<fileKey>" \
  --labels \
  --repo owner/repo
```

On Windows PowerShell (default user install path):

```powershell
node "$env:USERPROFILE\.gemini\config\plugins\shipguard\scripts\init-guard.mjs" `
  --owner @your-github-handle `
  --figma "https://www.figma.com/design/<fileKey>" `
  --labels `
  --repo owner/repo
```

This creates:
- `.github/ISSUE_TEMPLATE/` (`config.yml`, `design-component.yml`, `feature-screen.yml`, `infra-chore.yml`)
- `.github/pull_request_template.md`
- `.github/workflows/` (`pr-scope-check.yml`, `issue-figma-check.yml`)
- `.github/CODEOWNERS`
- All 6 GitHub labels: `design-system`, `feature-screen`, `needs-issue`, `missing-figma`, `large-pr`, `allow-mixed-scope` (plus built-in `enhancement`, `bug`, `documentation`)

## Step 2 — Commit & Merge to Your Base Branch
1. Cut a chore branch (`chore/github-guardrails`) from `dev` (or your base branch).
2. Commit `.github/` and open a PR targeting `dev`.
3. **Important:** GitHub only displays **Issue Templates** on the "New Issue" page once they are merged into the repository's **default branch** (`Settings → General → Default branch`).

## Step 3 — Enable Branch Protection (Makes Guardrails Hard-Block)
Go to **GitHub → Settings → Branches → Add branch protection rule** for `dev`, `test`, and `main`:
- ✅ **Require a pull request before merging**
- ✅ **Require review from Code Owners** *(uses `.github/CODEOWNERS`)*
- ✅ **Require status checks to pass before merging** → search and select:
  - **`Enforce Design vs. Screen Separation`**
- *(Optional)* Require at least **1 approving review**.

## Step 4 — Use Local Pre-PR Check Before Pushing
Developers and AI agents can check their branch locally before opening a PR:

```bash
node "$env:USERPROFILE\.gemini\config\plugins\shipguard\scripts\check-pr-scope.mjs" --base dev
```

Catches:
- Mixed Design System + Feature Screen edits
- Wrong branch prefix (`ds/feat-*` / `ds/fix-*` for Design, `feat/*` / `fix/*` for Screens)
- Large diffs (`> 400` non-lockfile lines warning)

## Step 5 — Quick Smoke Test
After merging into `dev`, verify with one quick check:
- Open a new Issue → confirm all 3 forms appear (`Design / Shared Component`, `Feature / Screen`, `Infra / Config / Docs`).
- Open a test PR without `Closes #N` → confirm CI fails and adds **`needs-issue`**.
- Edit the PR body to add `Closes #N` + Figma link → confirm CI re-runs, removes guardrail labels, and auto-applies `design-system` or `feature-screen` + `enhancement`/`bug`.
