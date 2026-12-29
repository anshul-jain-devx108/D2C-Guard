---
name: ui-ux-brand-foundation
description: Guide thoughtful UI/UX, branding, color/theme picking, icon/imagery lock, spacing grids, visual style purity, and core UX laws before designing any web kit, Figma component, or screen. Never invent random colors, jargon, or crowded layouts without designer/developer choice.
---

# UI/UX & Brand Foundation (D2C Guard)

Use this skill when starting a new frontend project, building a UI kit, picking a theme, or designing a Figma screen. Keep every rule tight and actionable.

- For deep **type scales, pairing, glyphs & measure** → read `typography-standards`.
- For **navigation, menus, labels & content strategy** → read `information-architecture`.
- For pre-approval **Designer's Dilemma critique** → run **`ux-critique-reviewer`**.

## 1. Brand, Domain & Visual Style Lock (Ask First)
Confirm before drawing Figma frames or CSS tokens:
- **Domain, Users & Tone:** What problem it solves, who uses it (desktop/mobile, calm/urgent), and 2–3 brand adjectives.
- **One Visual Style (never mix randomly):** Commit to **one** — *Minimalism*, *Flat Design* (best for dashboards/admin), *Glassmorphism* (sparingly for overlays), *Neumorphism/Skeuomorphism* (watch contrast), *Brutalism*, or a documented *Editorial/Mixed* system.
- **References & Tone:** Existing logo, brand colors, or products admired — match the first ~50ms visceral impression to the domain.

## 2. Color & Token System (Never Invent Colors Silently)
Present **2–3 curated, accessible Light/Dark options** for approval before locking variables:
- **60/30/10 heuristic:** ~60% neutral canvas, ~30% structure/surfaces/text, ~10% brand accent (dashboards/charts may add purposeful semantic/categorical hues).
- **100–900 scales (prefer OKLCH):** Perceptually uniform ramps (`50–100` tints, `200–400` borders/disabled, `500` base, `600–700` hover/text, `800–900` deep contrast).
- **Tinted grays:** Nudge neutrals subtly toward the brand hue — **cool** (blue/cyan) for tech/enterprise, **warm** (yellow/sand) for editorial/luxury; avoid flat pure gray.
- **System & domain colors:** Balance `success`, `warning`, `destructive`, and `info` in brightness/saturation; match domain associations intentionally.
- **Subtle gradients (optional):** Close shades only, avoid 100% saturation, lighter tones top/top-left (`120°–135°`).
- **Token layers:** *Primitives → Semantics → Components* (`background`, `card`/`surface`, `popover`, `border`, `input`, `foreground`, `muted-foreground`, `primary`, `accent`, `success`, `warning`, `destructive`, `info`, optional `chart-1..5`).
- **Contrast rules:** WCAG AA `≥ 4.5:1` body (`≥ 3:1` large/UI) in **both** Light and Dark. **No gray text on colored backgrounds** — use a darker/higher-contrast **solid** shade of the same hue (never alpha opacity).

## 3. Icons, Photos & Screenshots
- **SVG icons only:** Lock **one** SVG icon library and **one** stroke style; keep small and unobtrusive. Never mix packs or use raster PNG icons.
- **Photos & text overlays:** Avoid text on busy photos — place beside/beneath solid-background imagery (if overlaid, add a scrim and verify `≥ 4.5:1`). Use authentic, WebP/AVIF photos with consistent lighting and explicit `aspect-ratio`.
- **Image prep & harmonization:** Use AI cleanup sparingly (background/object removal, outpainting, upscaling) and **harmonize cutout colors, lighting, and shadows** with the target background.
- **Product screenshots:** Crop tightly around the main feature, mask/dim noise, and keep UI text legible.

## 4. Layout, Grids & Spacing (4px / 8px Scale)
- **Hybrid grid:** Fluid columns (`fr`/`%`) inside a `max-width` container + breakpoint column steps (e.g., `12 → 8 → 4`). Gutters: `16px` mobile / `24px` desktop.
- **4 grid types:** **Column** (`12-col`, or odd like `5-col` when justified), **Baseline** (`4px/8px` text rhythm), **Modular** (cards/Bento), **Hierarchical** (asymmetric **⅔ + ⅓** splits).
- **Grayscale-first:** Validate typography, grid, and hierarchy in black-and-white *before* adding color, imagery, or animation.
- **Proximity (inner vs. outer `≥ 2×`):** Micro `4px` (label ↔ input) · Compact `8–12px` (sibling controls) · Form/card `16–20px` · Sections `24–32px` · Page blocks `40–48px+`. **Borderless test:** groups must still read cleanly without borders.
- **Right-angle corners & generous whitespace:** Equal vertical/horizontal corner padding inside cards/modals (e.g., `16px`), minimal indentation variations, and **start generous** — tighten only where density is genuinely needed.
- **Touch & click targets:** `≥ 44×44px` on touch (WCAG 2.2 AA min `24×24 CSS px`; `36–40px` desktop), `≥ 8px` gap between adjacent interactive controls.

## 5. Surfaces, Shapes & Shadows (Gestalt Applied)
- **Similarity (color, size, shape):** Matching roles share color, height, and corner radius; distinct roles differ on at least one. Lock one radius personality and apply **`outerRadius = innerRadius + padding`** on nested cards/images/modals.
- **Common Region (avoid box soup):** Prefer *(1) subtle surface tint → (2) single-axis divider → (3) bordered card* (max 1–2 nested border levels).
- **Figure–Ground & Common Fate:** Use overlays and Light/Dark surface contrast for focus layers (modals/drawers). Synchronize hover/active highlights and container transitions (`150–250ms`); respect `prefers-reduced-motion`.
- **Natural shadows:** **Outer** shadows only for elevated/convex elements (popovers, modals); subtle **inner** shadows for recessed/concave states (inputs, pressed). One light direction, softly tinted toward the background hue, solid fills required, used sparingly.

## 6. Visual Hierarchy & Anti-Bloat (Prägnanz + Von Restorff)
- **Strength ranking:** `motion/animation` → `color & contrast` → `size` → `placement`. Use lighter levers first.
- **"Do the Opposite":** Label *primary* vs *secondary* before styling, and emphasize the focal point by **removing surrounding noise** — not making everything louder.
- **One idea per element, one primary CTA per view/modal.** Strip redundant borders, filler subtitles, and unrequested badges.
- **Von Restorff & Squint Test:** Isolate only **one** dominant focal point per section (pair color with label/icon for accessibility). Blur your eyes — page focus, primary CTA, and distinct sections must still read clearly.
- **Aesthetic–Usability guard:** Craft builds trust, but **never** let polish hide broken flows — always verify real interactions.

## 7. Core UX Laws & Human Behavior
- **Jakob's Law:** Match familiar mental models (logo → home, search/`⌘K`, consistent Save/Cancel placement, `Escape` closes dialogs). Innovate on workflow/data, not basic controls.
- **Hick's Law & Magic Number 4:** Cap nav, KPIs, and form sections at **3–5 digestible chunks**. Use smart defaults, progressive disclosure (popovers/drawers/wizards), and keep high-frequency actions visible.
- **Real-world mental models & consistency:** Domain words (zero dev jargon); same label/icon/placement/behavior across screens.
- **Scanning patterns:** F-pattern (tables/lists), Z-pattern (hero/empty states), Layer-cake (long headings).

## 8. States, Feedback, Errors & Ethics
- **Required states:** `default`, `hover`, `focus`, `disabled`, `loading` (skeleton), `empty`, `error`.
- **Feedback & system status:** Instant pending state (`Saving…`), clear toast/inline confirmation, useful timestamps (*Last synced 2m ago*). Keep action verbs consistent end-to-end (button `"Publish"` → toast `"Published"`, active voice, sentence case).
- **Error prevention & handling:** Smart defaults, inline validation, Undo/confirm on destructive actions. On error, state **(1) what happened**, **(2) why** (plain language, no vague apologies), and **(3) exact next step** — never wipe user input. Treat empty states as a clear invitation to act.
- **Ethical design:** Zero dark patterns, fake urgency, guilt-trip copy, hidden opt-outs, or noisy notification spam.

## 9. Web Kit Build Order (Lock Before Screens)
1. **Brand, Style & Theme Choice** → palette, fonts (`typography-standards`), icon pack, visual style.
2. **Tokens & Variables** → Light + Dark semantic tokens in Figma and CSS.
3. **Core Primitives** → Button, Input, Select, Checkbox/Switch, Badge, Card, Alert, Dialog, Popover, Table, Tabs, ToggleGroup, Skeleton, Empty state.
4. **Live Showcase** → review side-by-side in Light + Dark (`ux-critique-reviewer` audit) for explicit approval.
5. **Screens** → compose strictly from the approved kit (`figma-design-governance`).
