---
name: ui-kit-discovery
description: Discover and correctly implement existing UI Kit components using centralized design tokens, supported variants/props, accessibility, and responsive guidelines. Never invent duplicate components or modify core UI Kit primitives without authorization.
---

# UI Kit Discovery & Component Usage (D2C Guard)

Use this skill whenever building or updating any UI in React, Next.js, or Storybook across Claude Code, Cursor, Codex, or Antigravity.

## 1. Check Existing Components First (Reuse Over Reinvention)
Before creating any new component:
1. Search `src/components/ui/`, `src/components/shared/`, Storybook stories, or `/design-system`.
2. Check `design-system/sync-manifest.json` (if present) for the canonical component list.
3. Reuse an existing component or compose primitives rather than creating a one-off copy inside `src/features/**`.

## 2. Use Approved Centralized Design Tokens Only
- Never hardcode colors (`#hex`, `rgb(...)`), arbitrary spacing, font sizes, or border radii.
- Always use approved semantic tokens (CSS variables / Style Dictionary outputs), such as:
  - `color-bg-danger`, `color-text-primary`
  - `spacing-sm`, `spacing-md`
  - `font-size-lg`
  - `border-radius-md`
- Avoid manual `dark:` color overrides — semantic tokens switch Light/Dark automatically.

## 3. Follow Supported Component Variants & Props
- Use only the documented TypeScript props and variants (`variant`, `size`, `tone`, `disabled`, `loading`).
- Prefer **compound components and explicit variants** over boolean prop sprawl (`isLarge`, `hasIcon`, `isThread`, etc.) when designing or composing reusable primitives.
- Never bypass component contracts with `as any`, `@ts-ignore`, or brittle inline `style={{ ... }}` overrides.

## 4. Accessibility & Responsive Design
- Maintain semantic HTML, keyboard navigation, visible focus rings, and proper `aria-*` attributes (`aria-label`, `aria-invalid`).
- Verify contrast (WCAG AA ≥ 4.5:1 for body text) and responsive behavior without horizontal overflow across desktop and mobile breakpoints.

## 5. Never Modify Core UI Kit Without Authorization
- Inside a feature/screen task, core UI Kit files (`src/components/ui/**`, `src/components/shared/**`, `src/styles/**`, `globals.css`, `tokens.*`, `theme.*`) are **read-only**.
- If a variant, prop, or token is missing, **stop** and open a separate approved `[DS · feat|fix]` Issue & PR first.

## 6. Validate Against Documented Examples
- Compare your usage against documented component examples in Storybook or `/design-system`.
- When creating or updating a UI Kit component, keep its documentation updated using `templates/design-system/COMPONENT_DOC_TEMPLATE.md` (**Do's & Don'ts**, **live code example + props**, and **a11y requirements**).
- Run static enforcement before pushing:
  - TypeScript strict check (`npx tsc --noEmit`)
  - ESLint + Stylelint (where configured)
  - UI hygiene check (`node scripts/check-ui-hygiene.mjs --dir src`)
  - Playwright screenshot comparison (`visual-qa-verify`)
