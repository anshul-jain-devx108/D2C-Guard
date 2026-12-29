# Contributing Guide

This repository uses **ShipGuard** conventions so developers and AI agents can work in parallel without mixing concerns or breaking production.

## 1. Branching Strategy (`dev` → `test` → `main`)
- **`dev`** — Active integration branch. **All feature, fix, and design-system PRs target `dev`.**
- **`test`** — QA / staging verification branch (promoted from `dev`).
- **`main`** — Production releases only (promoted from `test`).

**Always cut from latest `dev` and align before opening a PR:**
```bash
# Start new work
git fetch origin && git checkout dev && git pull --ff-only origin dev
git checkout -b <ds/feat-|ds/fix-|feat/|fix/><name>

# Before opening a PR
git fetch origin dev && git rebase origin/dev
```

Never commit directly to `dev`, `test`, or `main`.

## 2. Issue-First (No Issue → No PR)
Every change starts with a self-contained GitHub Issue acting as the execution plan:
- **`[DS · feat|fix]`** — Reusable UI components, primitives, tokens (`.github/ISSUE_TEMPLATE/design-component.yml`)
- **`[Screen · feat|fix]`** — Feature screens & routes (`.github/ISSUE_TEMPLATE/feature-screen.yml`)
- **`[Chore · Infra]`** — Configs, CI, docs, store/lib (`.github/ISSUE_TEMPLATE/infra-chore.yml`)

## 3. Strict Layer Separation (1 Issue · 1 PR · 1 Concern)

| Layer | Work Type | Branch | PR Title Prefix |
| --- | --- | --- | --- |
| Design System | New | `ds/feat-<name>` | `feat(ds): ...` / `feat(ui): ...` |
| Design System | Fix | `ds/fix-<name>` | `fix(ds): ...` / `fix(ui): ...` |
| Feature Screen | New | `feat/<screen>` | `feat(<screen>): ...` |
| Feature Screen | Fix | `fix/<screen>` | `fix(<screen>): ...` |
| Infra / Docs | Chore | `chore/<topic>` | `chore(<topic>): ...` |

Never mix Design System files (`src/components/ui/**`, `src/components/shared/**`, `src/styles/**`, `globals.css`) with Feature Screen files (`src/features/**`, `src/pages/**`, route `page.tsx`) in the same PR.

For 2-stage stacked PRs under one issue: use `Refs #N` on the lower Design PR and `Closes #N` on the top Screen PR.

## 4. Figma-First & Verification
- Every frontend Issue and PR must link the approved **Figma** URL(s).
- Attach fresh **Light + Dark** screenshots to every UI PR.
- Ensure typecheck, lint, and production build pass before requesting review.
- Keep commits small and atomic. Never add AI `Co-authored-by:` trailers.
