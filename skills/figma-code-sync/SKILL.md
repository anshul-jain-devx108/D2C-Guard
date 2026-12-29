---
name: figma-code-sync
description: Detect and resolve drift between the Figma design library and production React/Storybook code (tokens, spacing, variants, states, and one-off components) using a sync manifest, non-destructive Figma versioning, and dedicated [DS · feat|fix] PRs.
---

# Figma ↔ Code Sync & Drift Prevention (D2C Guard)

Prevent Figma and production code (React / Storybook / `/design-system`) from diverging over time.

## 1. Track Canonical Components (`design-system/sync-manifest.json`)
Maintain a lightweight manifest mapping each Figma component/token group to its code counterpart:

```json
{
  "components": [
    {
      "name": "Button",
      "figmaUrl": "https://www.figma.com/design/<fileKey>?node-id=<id>",
      "figmaVersion": "v1",
      "codePath": "src/components/ui/button.tsx",
      "showcasePath": "src/app/design-system/page.tsx",
      "lastSynced": "2026-12-29"
    }
  ]
}
```

## 2. Drift Detection Workflow
Run before major releases or whenever Figma components/tokens change:
1. Run `node "$env:USERPROFILE\.gemini\config\plugins\d2c-guard\scripts\check-design-drift.mjs"` to spot unmapped components or stale entries.
2. Invoke `design-drift-auditor` to compare Figma variables, spacing/padding, variants, and states against the React/Storybook implementation.
3. Classify every mismatch:
   - **Token drift:** color, radius, spacing, font, stroke mismatch
   - **Variant/state drift:** missing/renamed variant or state (`hover`, `disabled`, `loading`, `error`)
   - **One-off drift:** custom component built inside `src/features/**` instead of reusing the UI Kit

## 3. Safe Sync Resolution (Never Patch Silently)
1. **Agree on source of truth** (Figma wins vs. Code wins) with the developer/designer first.
2. **If Figma changes:** follow `figma-design-governance` — create `v2 (Proposed)` beside `v1 (Approved)`, show comparison, wait for explicit approval.
3. **Open a dedicated `[DS · feat|fix]` Issue & PR** (`ds/feat-<name>` or `ds/fix-<name>`) — never sync UI Kit inside a screen PR.
4. Update:
   - Component code (`src/components/ui/**` or `src/components/shared/**`)
   - Storybook story or `/design-system` showcase (Light + Dark)
   - `design-system/sync-manifest.json` (`figmaVersion`, `lastSynced`)
5. Verify with `visual-qa-verify` before merging.
