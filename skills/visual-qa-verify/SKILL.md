---
name: visual-qa-verify
description: Verify frontend screens and UI components on localhost using Playwright (Light + Dark + interactive states), check zero console errors and overflow, and compare screenshots side-by-side against Figma before opening or merging a PR.
---

# Visual QA & Figma Comparison (D2C Guard)

Use this skill after implementing any Design System component or Feature Screen, **before** pushing or asking the developer to merge.

## 1. Static Checks First
Run the project's full static verification:
- Typecheck (e.g. `npx tsc --noEmit`)
- Lint (e.g. `npm run lint`)
- Production build (e.g. `npm run build`)
- UI hygiene scan:
  ```bash
  node "$env:USERPROFILE\.gemini\config\plugins\d2c-guard\scripts\check-ui-hygiene.mjs" --dir src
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
4. **Playwright Reliability Rules (No Flaky Tests):**
   - Use **user-facing locators** (`getByRole`, `getByLabel`, `getByText`) — avoid brittle CSS/XPath selectors.
   - Use **web-first assertions** (`expect(locator).toBeVisible()`) — **never** `page.waitForTimeout(...)`.
   - Enable `trace: 'on-first-retry'` in CI, and run `@axe-core/playwright` where available for automated a11y checks.

## 3. Side-by-Side Figma Comparison
Pull the approved Figma frame screenshot(s) via the `figma` MCP and compare directly against the localhost screenshots across:
- **Layout & Spacing:** alignment, padding, gaps, single-viewport balance (no bulky clutter)
- **Tokens & Colors:** Light & Dark fidelity (no raw hex or accidental `dark:` drift)
- **Typography:** font families, weights, `tabular-nums` on numbers/currency
- **Icons:** single locked icon pack, crisp stroke weight
- **Copy & Scope:** zero invented banners, fields, or extra buttons

## 4. Web Interface Code Checklist (Before PR)
Quick pass inspired by Vercel's Web Interface Guidelines (complementing `typography-standards` & `ui-ux-brand-foundation`):
- **A11y & Focus:** `<button>` for actions, `<a>`/`<Link>` for nav (no `<div onClick>`); icon-only buttons have `aria-label`; decorative icons `aria-hidden="true"`; `aria-live="polite"` on async toasts/errors; visible `focus-visible:ring-*` (never bare `outline-none`).
- **Forms & Safety:** Meaningful `name`, `type`, `inputmode`, `autocomplete`; `spellCheck={false}` on emails/codes/usernames; clickable `<label>` (`htmlFor`); focus first error on submit; warn on unsaved navigation.
- **Overflow & Perf:** `min-w-0` on flex children using `truncate`; explicit `width`/`height` on `<img>` (`loading="lazy"` below fold, `priority` above fold); virtualize large lists (`> 50` items); animate `transform`/`opacity` only.
- **Dark Mode & Locale:** `color-scheme: dark` on `<html>` + explicit bg/color on native `<select>` (Windows dark mode); `overscroll-behavior: contain` in modals/drawers; `env(safe-area-inset-*)` on full-bleed mobile; `Intl.DateTimeFormat`/`Intl.NumberFormat` + guard SSR/client date hydration; `translate="no"` on brand/code tokens.
- **Edge-Case Stress Test:** Check long strings, null/missing values, text expansion (i18n), slow loading, offline, and permission-limited states — nothing should clip, jump, or break.

## 5. Fix & Attach Evidence
- Fix every in-scope visual mismatch and re-capture only the affected view.
- Never claim verification passed if a check or screenshot was skipped — explicitly report `not run`.
- Attach the fresh Light + Dark screenshots to the Pull Request description.
