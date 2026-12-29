---
name: visual-qa-verify
description: Verify frontend screens and UI components on localhost using Playwright (Light + Dark + interactive states), check zero console errors and overflow, and compare screenshots side-by-side against Figma before opening or merging a PR.
---

# Visual QA & Figma Comparison (ShipGuard)

Use this skill after implementing any Design System component or Feature Screen, **before** pushing or asking the developer to merge.

## 1. Static Checks First
Run the project's full static verification:
- Typecheck (e.g. `npx tsc --noEmit`)
- Lint (e.g. `npm run lint`)
- Production build (e.g. `npm run build`)
- UI hygiene scan:
  ```bash
  node "$env:USERPROFILE\.gemini\config\plugins\shipguard\scripts\check-ui-hygiene.mjs" --dir src
  ```

## 2. Capture Localhost Screenshots with Playwright
1. Start the app on `localhost` (if Playwright is not yet installed in the project, add it or use the built-in browser/Chrome DevTools MCP).
2. Capture desktop viewport (`1440×900`):
   - **Light mode**
   - **Dark mode**
   - Key interactive states (modals, popovers, dropdowns, loading skeletons, validation errors, empty/error states)
3. Assert automatically:
   - Zero `console.error` / `pageerror` events
   - Zero horizontal overflow (`scrollWidth <= innerWidth`)
   - All images/logos loaded (`naturalWidth > 0`)

## 3. Side-by-Side Figma Comparison
Pull the approved Figma frame screenshot(s) via the `figma` MCP and compare directly against the localhost screenshots across:
- **Layout & Spacing:** alignment, padding, gaps, single-viewport balance (no bulky clutter)
- **Tokens & Colors:** Light & Dark fidelity (no raw hex or accidental `dark:` drift)
- **Typography:** font families, weights, `tabular-nums` on numbers/currency
- **Icons:** single locked icon pack, crisp stroke weight
- **Copy & Scope:** zero invented banners, fields, or extra buttons

## 4. Fix & Attach Evidence
- Fix every in-scope visual mismatch and re-capture only the affected view.
- Never claim verification passed if a check or screenshot was skipped — explicitly report `not run`.
- Attach the fresh Light + Dark screenshots to the Pull Request description.
