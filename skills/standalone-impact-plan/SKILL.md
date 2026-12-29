---
name: standalone-impact-plan
description: Create small, standalone, independent execution plans for any feature request or bugfix with explicit impact analysis, breaking-change assessment, root-cause fixes (zero jugaad, zero hardcoding), strict scope lock, and verification steps. Use before implementing any feature request, refactor, or bugfix.
---

# Standalone Impact Plan (D2C Guard)

Before writing code for **any** feature request or bugfix, draft a small, self-contained plan so there are zero hidden side effects, zero breaking surprises, and zero quick hacks.

## 0. Define Strategy & Priority First (Before Designing or Coding)
Ensure **shared understanding** across user, designer, developer, and stakeholders before investing effort. Confirm:
- **Why?** What real problem does this solve, and why does it matter?
- **Who?** Target users *and* business stakeholders who need to benefit.
- **Value Loop:** Design the 4-step cycle explicitly — **(1) Perceive value** → **(2) Act & get proof/confirmation** → **(3) Repeat to build trust** → **(4) Critical action / ROI** (signup, purchase, share, time/cost saved).
- **Measurable Success:** Ask *"What must be true 90 days after launch?"* — pin to a concrete metric (usually making money, saving money, or efficiency), never vague goals like *"make it successful"*.
- **Realistic Constraints:** Time, budget, people, existing/locked tech stack, and **decision-maker alignment** (resolve conflicting stakeholder goals early). Evaluate **feasibility** (*can we build it?*) and **viability** (*can we maintain and grow it?*).
- **Industry & Regulatory Check:** Confirm domain terminology, compliance/privacy rules (e.g., healthcare, fintech, GDPR), tone of voice, and the right **show-vs-tell ratio** (visuals for consumer/editorial vs. data/facts for B2B ops) *before* designing.
- **Specific Audience & Differentiation:** Define the *exact* target user + compelling pain/experience. Never accept *"we have no competition"* — identify top **direct & indirect competitors**, why users choose them, and how this offering differs.
- **Process-First Discovery (Open-Ended Questions):** Ask unbiased, non-leading questions focused on **workflows & friction** (never assume you're the user). Adapt to context: **B2B** (job roles, daily tasks, bottlenecks, connected systems) vs. **B2C** (motivation, frequency, what task they avoid/hate most, and what they do *before, during, and after* — nothing is used in a vacuum).
- **Decision Path (Progressive Disclosure Map):** Before laying out screens, map left-to-right only what the user needs **at each step** to move forward: **Purpose** (*why they came*) → **Context/Details** (*cost, features, workflow*) → **Trust/Proof** (*reviews, confirmation, preview*) → **Action** (*convert/submit*). Anything not needed for the next step is noise — defer it behind links, tabs, popovers, or later steps.
- **Generate Requirements (Don't Just Take Orders):** Requirements are *needs & questions* — **not** pre-baked features. Separate **(1) what users say they need** *(verify — people mispredict behavior)*, **(2) what they actually need** *(root cause, not symptom)*, and **(3) what they don't know they need** *(focus on the desired **outcome**, not the tool — "a ¼-inch hole, not a ¼-inch drill")*. Remember: convenience beats best practice, so design the path of least resistance.
- **Content Ownership (Not Just Specs):** Confirm where real data, copy, metrics, images, and media come from, who creates them, and who approves them (never leave placeholders ambiguous).
- **Align Mental Models — Write It Down:** Different roles picture different results even when everyone says *"agreed"*. Capture agreed scope, **shared naming** (so everyone calls the same flow by the same name), and **explicit approvals** concisely in the Issue/plan — anything not written down is out of scope (*lean = meaningful docs, not zero docs; eliminates excuses and scope creep*).
- **Silence Equals Agreement (Speak Up Early):** Never stay quiet about missing edge cases, eligibility rules, contradictions, or unrealistic scope. Flag any risk, impossibility, or ambiguity explicitly under **Open Questions** *before* designing or coding.

Prioritize every proposed feature on **Importance × Feasibility/Viability**:
- **High × High (*Include or Die*):** Invest most UX/design/engineering craft here.
- **Medium:** Accommodate cleanly without over-engineering — sometimes *"done"* beats *"perfect"*.
- **Low × Low:** **Scrap** (new product) or **defer** to a later release (existing product) immediately.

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
- **Root-cause fix only:** never patch symptoms with hacks (`as any`, `@ts-ignore`, arbitrary `setTimeout`, duplicated components, disabled lint rules).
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
