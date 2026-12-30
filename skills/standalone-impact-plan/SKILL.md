---
name: standalone-impact-plan
description: Create small, standalone, independent execution plans for any feature request or bugfix with explicit impact analysis, breaking-change assessment, root-cause fixes (zero jugaad, zero hardcoding), strict scope lock, and verification steps. Use before implementing any feature request, refactor, or bugfix.
---

# Standalone Impact Plan (D2C Guard)

Before writing code for **any** feature request or bugfix, draft a small, self-contained plan so there are zero hidden side effects, zero breaking surprises, and zero quick hacks.

## 0. Define Strategy & Priority First (New Features / Screens)
> **Fast path:** For small bugfixes, alignments, or chores, **skip §0 and start at §1**.

Before designing a new feature/screen, confirm:
- **Why, Who & 90-Day Metric:** Real problem, exact target users + stakeholders, and one measurable success metric (revenue, cost saved, or efficiency).
- **UX Value Loop & Decision Path:** *Perceive value → Act & confirm → Repeat (trust) → ROI*. Surface only what's needed for the very next step (defer everything else).
- **3 Requirement Types & Outcome Focus:** Separate what users *say*, *actually need* (root cause), and *don't know they need* (outcome over tool — *"¼-inch hole, not ¼-inch drill"*).
- **Constraints, Competition & Ownership:** Check locked tech, regulatory/privacy rules, tone, **show-vs-tell ratio**, direct/indirect competitors, and who creates/approves real content.
- **Align & Speak Up:** Ask concise, focused process questions (never dump a 20-question wall; B2B workflow vs. B2C friction), offer **2–3 approaches with trade-offs + a clear recommendation** when open-ended, write agreed scope/names/approvals concisely, and **flag any risk or missing edge case immediately** (*silence = agreement*).
- **Priority (`Importance × Feasibility/Viability`):** *High×High* (invest craft) · *Medium* (ship cleanly) · *Low×Low* (cut or defer).

## 1. Classify & Scope (Keep It Small & Independent)
- **Type:** `feat` (new) vs. `fix` (bugfix / alignment) vs. `chore` (infra/docs)
- **Layer:** `Design System` OR `Feature Screen` OR `Infra/Docs` — **never mix** in one plan.
- If the request is large (> ~400 non-lockfile lines or touches multiple layers), **split it into small standalone plans** that can be reviewed, merged, and verified independently (e.g., Stage 1: Design PR `Refs #N` → Stage 2: Screen PR `Closes #N`).
- **Control Scope Creep (`Now` vs. `Later` + Explicit Assumptions):** Separate what ships **now** from what waits for **later** (never build *"everything at once"*). When priorities clash, compare **relative effort (`1×`, `2×`, `3×`)** and require a clear *"why"* per feature. Document every unknown explicitly as an **Assumption** (what *is* included vs. deferred) so nothing sneaks in silently.

## 2. Impact Analysis (No Unaware Changes)
List explicitly before editing:
- **Affected Files (Allowed):** exact paths to create or modify.
- **Out-of-Scope Files (Forbidden):** what must NOT be touched.
- **Dependents:** other routes, components, API hooks, cache tags, or URL params affected by this change.

## 3. Breaking Change Check
State explicitly:
- **Breaking Change:** `No` or `Yes`
- If `Yes`: what breaks (props, API payload, route URL, token/theme, DB schema), who is impacted, and the **safe migration / backwards-compatibility plan**.

## 4. Engineering Quality (Zero Jugaad · Zero Hardcoding)
- **Root-cause fix only (no trial-and-error):** for bugfixes, **reproduce → isolate root cause → verify hypothesis** before editing code. Never patch symptoms with hacks (`as any`, `@ts-ignore`, arbitrary `setTimeout`, duplicated components, disabled lint rules).
- **Reuse first:** inspect existing project primitives, helpers, and tokens before creating new ones.
- **Zero hardcoding:** keep dropdown options, enums, KPIs, labels, and chart series backend-driven / config-driven. If an API contract or requirement is unclear, **Stop and Ask**.

## 5. Verification & Rollback
- **Static:** `typecheck`, `lint`, `build`, `check-pr-scope.mjs`, `check-ui-hygiene.mjs`.
- **Visual/Runtime:** Playwright Light + Dark + key interactive states vs. approved Figma (`visual-qa-verify`).
- **Rollback:** confirm the change is isolated on its own small branch so reverting it cleanly restores prior behavior.

## Output Template (Compact Plan)
```markdown
### Plan: <Short Title>
- **Issue / Type / Layer:** #<N> · feat|fix · DS|Screen|Infra
- **Goal / Success Metric / Priority:** <why + who> · <measurable metric> · High|Medium|Defer
- **Breaking Change:** No | Yes (<impact + handling>)
- **Allowed Files:** ...
- **Forbidden Files:** ...
- **Dependents / Risks:** ...
- **Steps:**
  1. ...
  2. ...
- **Open Questions (Stop & Ask):** None | ...
- **Assumptions (`Now` vs. `Later`):** None | ...
- **Verification:** tsc · lint · build · hygiene · Playwright (Light/Dark vs. Figma)
```
