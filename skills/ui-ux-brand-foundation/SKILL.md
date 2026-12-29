---
name: ui-ux-brand-foundation
description: Guide thoughtful UI/UX, branding, color/theme picking, typography, icon selection, and clean anti-bloat spacing before designing any web kit, Figma component, or screen. Never invent random colors, jargon, or crowded layouts without designer/developer choice.
---

# UI/UX & Brand Foundation (D2C Guard)

Use this skill whenever starting a new frontend project, building a web/UI kit, picking a theme, or designing a new Figma screen.

## 1. Brand, Domain & User Discovery (Ask First)
Never jump straight into Figma frames or CSS tokens without understanding the product. Confirm first:
- **Domain & Purpose:** What problem does this product solve (e.g., B2B ops, fintech, healthcare, consumer app)?
- **Target Users:** Who uses it daily, on what devices, and under what pressure (calm desktop review vs. fast field/mobile actions)?
- **Brand Tone:** 2–3 adjectives (e.g., *calm, trustworthy, crisp* vs. *bold, energetic, playful*).
- **References:** Any existing brand logo, colors, or products they admire?

## 2. Color & Theme Picker (Never Invent Colors Silently)
Always present **2–3 curated, accessible theme options** and let the developer/designer pick before locking variables:
- Define **semantic roles** (never random one-off hex codes):
  - `background`, `card` / `surface`, `popover`, `border`, `input`
  - `foreground`, `muted-foreground`
  - `primary` / `primary-foreground`, `accent` / `accent-foreground`
  - `success`, `warning`, `destructive`, `info`
  - `chart-1..5` (only if the product needs data visualizations)
- Show **both Light and Dark mode** contrast pairs (aim for WCAG AA ≥ 4.5:1 for body text).
- Once picked, lock them as Figma Variables + CSS semantic tokens inside the project's canonical UI Kit.

## 3. Typography & Iconography Lock
- **Fonts:** Recommend 1 clean primary sans font (+ 1 monospace font **strictly** for IDs, codes, hashes, shortcuts). Enable `tabular-nums` on KPIs, tables, and currency values.
- **Type Scale:** Keep hierarchy tight and legible (Page Title, Section Heading, Body, Caption/Meta).
- **Icons:** Discuss and lock **one single icon library** and **one stroke style** across the entire project. Never mix icon packs.

## 4. Clean UX, Spacing & Anti-Bloat Rules
- **No bulky screens:** Leave breathing room. Follow a consistent **4px / 8px spacing scale** with balanced card padding, row height, and section gaps.
- **Progressive disclosure:** Keep headers and toolbars calm — tuck secondary filters, column controls, and advanced options into clean popovers, drawers, or modals instead of piling buttons inline.
- **Zero jargon & zero filler copy:** Write plain, human labels matching the user's domain. Do **not** add invented subtitles, redundant helper banners, duplicate CTAs, or unrequested badges.
- **One clear primary action** per view/modal so the user's eye knows immediately where to go.
- **Real states required:** Always account for `default`, `hover`, `focus`, `disabled`, `loading` (skeleton), `empty`, and `error` states.

## 5. Jakob's Law (Familiarity Over Reinvention)
*Users spend most of their time on other products — they expect yours to work the same way.*
- **Match established mental models:** Reuse proven interaction patterns instead of inventing novel navigation, form controls, or table mechanics.
- **Keep standard elements predictable:**
  - Top-left logo/brand mark returns to Home / Dashboard.
  - Search uses a magnifying glass icon (and `⌘K` / `Ctrl+K` where supported).
  - Primary and Cancel buttons stay in consistent positions across all modals and forms.
  - Destructive actions use recognizable icons/labels (trash icon, explicit confirmation).
  - `Escape` closes dialogs/popovers; standard tab order and keyboard focus work everywhere.
- **Lower cognitive load:** Innovate on your **product's core workflow and data**, not on how buttons, dropdowns, filters, or pagination behave.
- **Ease transitions when redesigning:** If a major workflow truly must change from familiar conventions, explain the change with clear cues, roll it out gradually, and preserve an easy path to revert or compare where practical.

## 6. Hick's Law (Choice & Limitation)
*Decision time increases logarithmically with the number and complexity of choices.*
- **Limit competing actions:** Keep **one clear primary CTA** per view, card, or modal; tuck secondary or rare actions into a `...` menu or popover.
- **Chunk & categorize:** Group long menus, settings, or dropdowns into clear labeled sections so users scan groups instead of reading every item.
- **Smart defaults:** Pre-select the most common option (e.g., default timeframe, page size, or recommended plan) to cut unnecessary decisions.
- **Split complex flows:** Break massive forms into focused multi-step wizards rather than one overwhelming page.
- **Keep essentials visible:** Limit *competing* and *low-frequency* choices — never bury high-frequency actions behind deep menus.

## 7. Gestalt Principles (Visual Grouping & Hierarchy)
*Users automatically perceive visual elements as organized groups — use this instead of extra borders or filler text.*
- **Proximity:** Keep related elements closer together than unrelated ones (e.g., label closer to its input than to the next field). Prefer **whitespace before adding borders**.
- **Similarity:** Give elements with the same role/action the same visual style; never style non-clickable text like a link or disabled controls like active ones.
- **Common Region:** Use cards, panels, and surface fills sparingly to group distinct sections without creating boxed-in clutter.
- **Figure–Ground:** Clearly separate foreground focus (modals, drawers, popovers) from the background using overlays and strong Light/Dark surface contrast.
- **Continuity:** Align form labels, table columns, and steppers along consistent horizontal and vertical axes so the eye scans effortlessly.
- **Closure:** Use clean, minimal icons, accurate skeleton loaders, and partial card peeks in horizontal scroll areas to imply structure without heavy chrome.

## 8. Web Kit Build Order (Lock Before Screens)
1. **Brand & Theme Choice** → developer/designer selects palette, fonts, and icon pack.
2. **Tokens & Variables** → Light + Dark semantic tokens in Figma and CSS.
3. **Core Primitives** → Button, Input, Select, Checkbox/Switch, Badge, Card, Alert, Dialog, Popover, Table, Tabs, ToggleGroup, Skeleton, Empty state.
4. **Live Showcase** → preview all primitives side-by-side in Light + Dark for explicit approval.
5. **Screens** → compose screens strictly from the approved kit (`figma-design-governance`).
