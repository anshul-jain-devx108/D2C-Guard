# `<ComponentName>`

> **Status:** `Approved` | `Proposed` · **Figma:** `<https://www.figma.com/design/...>` · **Code:** `src/components/...`

## Overview
Brief 1–2 line summary of what this component does and when to reach for it.

## a. Do's and Don'ts

| Do | Don't |
| --- | --- |
| Use a **Modal** (`Dialog`) for focused, short confirmations or single-form creation tasks. | Don't use a Modal for long multi-step workflows or browsing dense records — use a **Drawer** or dedicated page. |
| Use a **Drawer** (`Sheet`) for viewing/editing secondary details while keeping list context visible. | Don't nest multiple Modals on top of each other. |
| Reuse supported `variant` / `size` props and semantic design tokens. | Don't hardcode hex colors, spacing, or inline `style={{ ... }}` overrides. |

## b. Live Code Example & Available Props

```tsx
import { ExampleComponent } from "@/components/ui/example";

export function Demo() {
  return (
    <ExampleComponent variant="default" size="md">
      Save Changes
    </ExampleComponent>
  );
}
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "destructive"` | `"default"` | Visual style variant |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Control height & padding |
| `disabled` | `boolean` | `false` | Disables interaction |

## c. Accessibility (a11y) Requirements
- **Keyboard Navigation:** Full `Tab` / `Shift+Tab` focus order, `Enter`/`Space` activation, `Escape` to dismiss overlays, focus trapped inside Modals/Drawers and restored on close.
- **ARIA Labels:** Meaningful `aria-label` on icon-only controls, `aria-invalid` on error fields, `role="alert"` on validation/error banners.
- **Contrast Ratios:** Meet **WCAG AA** (≥ **4.5:1** for body text, ≥ **3:1** for large text and UI boundaries) in **both Light and Dark** modes.
