---
name: figma-design-governance
description: Enforce Figma-First design approval before coding, locked project UI Kit consistency, and non-destructive Figma versioning with side-by-side comparison before removing older versions. Use whenever creating a feature request, designing or updating a Figma component/screen, or starting frontend UI implementation.
---

# Figma Design Governance (D2C Guard)

Keep Figma and code consistent across all agents and developers with zero accidental overwrites or UI drift.

## 1. Design → Approve → Code (Mandatory Gate)
- Any new component, variant, or screen **must** exist in Figma before UI coding starts.
- When drafting a feature request / GitHub Issue, the agent **may** draft or update the Figma design first and attach the exact `figma.com/design/...` node URL to the Issue.
- **Stop Gate:** Do **NOT** write frontend UI code until the developer explicitly approves the linked Figma design (e.g., `"approved"` / `"proceed to code"`).

## 2. Locked Project UI Kit (Zero Drift)
- Treat the project's Figma **UI Kit / Design System** page, variables, and code primitives (`src/components/ui/**`, `src/components/shared/**`, `globals.css`, `tokens.*`) as **locked**.
- Every screen must **reuse** existing UI Kit components as-is.
- Never silently change font, radius, spacing, colors, button styles, or table styles inside a screen task. Any UI Kit update requires its own `[DS · feat|fix]` Issue + Figma approval + separate PR.

## 3. Non-Destructive Figma Versioning (Never Overwrite Approved Frames)
Whenever modifying an **existing** Figma component, token, or screen:
1. **Preserve the current approved version untouched** (e.g. `Orders · v1 (Approved)`).
2. **Duplicate or create a new version beside it** (e.g. `Orders · v2 (Proposed)`). Apply all requested edits **only** to the new version.
3. **Present a Comparison:**
   - Capture/share screenshots of **both** Current (`v1`) and Proposed (`v2`).
   - Provide a concise bulleted diff of what changed (layout, tokens, fields, states, Light/Dark).
4. **Wait for Explicit Developer Approval:**
   - **If rejected or revised:** keep `v1` untouched and iterate on `v2` (or `v3`).
   - **If approved:** mark the new version as `(Approved)` and ask before archiving/deleting the older version. **Never delete an approved older version without explicit confirmation.**
