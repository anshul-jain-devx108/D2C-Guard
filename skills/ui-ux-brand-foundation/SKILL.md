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
- **60 / 30 / 10 as a hierarchy heuristic** (not a rigid math rule): ~60% neutral canvas, ~30% structural surfaces/text/borders, ~10% brand accent. Dashboards, multi-state UI, and charts legitimately need extra semantic/categorical colors — every extra hue must carry clear meaning.
- **Build 100–900 shade scales (prefer OKLCH):** Generate perceptually uniform light→dark ramps for your brand, neutral, and system colors (`50–100` subtle tints/badges, `200–400` borders/disabled, `500` base, `600–700` hover/text, `800–900` deep contrast).
- **Use tinted grays (never flat pure gray):** Nudge your neutral scale slightly toward your brand tone — **cool grays** (blue/cyan tint) for crisp tech/enterprise UI, **warm grays** (yellow/sand tint) for human/editorial/luxury feel.
- **Domain color associations:** Match hues intentionally (e.g., blue = trust/finance, green = ecology/success, red = urgent/medical/error, amber = caution/warning) while keeping **system colors** (`success`, `warning`, `destructive`, `info`) balanced in brightness/saturation across the palette.
- **Subtle, natural gradients (optional):** Use a few close shades of the same/neighboring hue, avoid 100% saturation, and place lighter tones at the top/top-left (`120°–135°`) for realistic lighting on small surfaces.
- **Define semantic token layers** (Primitives → Semantics → Components; never raw one-off hex codes):
  - `background`, `card` / `surface`, `popover`, `border`, `input`
  - `foreground`, `muted-foreground`
  - `primary` / `primary-foreground`, `accent` / `accent-foreground`
  - `success`, `warning`, `destructive`, `info`
  - `chart-1..5` (only if the product needs data visualizations)
- **Show both Light and Dark mode** contrast pairs (aim for WCAG AA ≥ 4.5:1 for body text, ≥ 3:1 for large text/UI).
- **No gray text on colored backgrounds:** Use a darker/higher-contrast **solid** shade of the same background hue (never generic gray or text `opacity`) so text stays crisp and harmonious.
- Once picked, lock them as Figma Variables + CSS semantic tokens inside the project's canonical UI Kit.

## 3. Typography, Iconography & Imagery Lock
- **Fonts:** Use **1 clean primary sans** for dense apps/dashboards (or **up to 2 distinct Google Fonts** for heading + body contrast on editorial/marketing sites) + **1 monospace strictly** for IDs, codes, hashes, and shortcuts. Load only needed weights and enable `tabular-nums` on KPIs, tables, and currency values. See `typography-standards` for the full scale, pairing, glyph & accessibility rules.
- **Type Scale:** Keep hierarchy tight and legible (Page Title, Section Heading, Body, Caption/Meta).
- **Icons (SVG Only):** Lock **one single SVG icon library** and **one stroke style** across the entire project. Keep icons small and unobtrusive; never use raster PNG icons or mix icon packs.
- **Photos & Text Over Images:** Avoid overlaying text directly on busy photos — place text beside or beneath solid-background imagery. When an overlay is required, add a dark/light scrim and verify ≥ 4.5:1 contrast. Use crisp, authentic, domain-matched photos with consistent lighting/shadows (WebP/AVIF, explicit `aspect-ratio` to prevent layout shift); avoid fake/cheesy stock imagery.
- **Image Prep & Harmonization (incl. AI tools):** Use AI editing sparingly for practical cleanup (background/object removal, boundary expansion, upscaling), and always **harmonize cutout colors, shadows, and lighting** with the destination background so composites blend naturally without visible artifacts.
- **Product Screenshots:** Crop tightly to highlight the **main feature**, reduce surrounding noise (mask/dim/frame cleanly), and ensure UI text remains legible at display size.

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

## 8. Aesthetic–Usability Effect
*Users perceive visually appealing designs as easier to use and more trustworthy.*
- **Craft over decoration:** Clean alignment, a tight type scale, consistent spacing, and cohesive icons elevate trust without clutter.
- **Polish real details:** Ensure crisp hover/focus states, smooth micro-transitions, helpful empty states, and accurate skeleton loaders.
- **Never hide broken UX behind polish:** Aesthetics can mask friction in casual reviews — always test core user journeys and interactive states end-to-end.

## 9. Visual Hierarchy
*Guide the eye intentionally so users know what to look at first, second, and third when scanning (F-pattern for tables/lists, Z-pattern for landing/hero views).*
- **Size & Scale:** Larger elements lead (Page Title > Section Heading > Body > Meta/Caption; big KPI value > small label).
- **Weight & Contrast:** Use bold/semibold + strong foreground contrast for primary info; mute secondary labels instead of making text unreadably tiny.
- **Color Restraint:** Reserve your primary accent for the main action and critical status — if everything is highlighted, nothing stands out.
- **Whitespace & Position:** Give key summaries and primary CTAs breathing room so they act like a spotlight.
- **Strength ranking (strongest → subtlest):** `motion/animation` → `color & contrast` → `size` → `placement`. Use lighter levers first; save motion/accent color for true priorities.
- **Label primary vs. secondary** explicitly before styling, and apply **"Do the Opposite"**: emphasize the focal element by *removing* surrounding noise instead of making everything louder.
- **Squint Test:** Blur the screen visually — the page focus, **one primary action**, and distinct sections must still read clearly.

## 10. Law of Prägnanz (Simplicity)
*The brain interprets complex visuals in the simplest, most orderly way possible.*
- **Simple geometry:** Favor crisp rectangles, circles, minimal icons, and straight alignment grids over ornate shapes.
- **One idea per element:** Keep each card, alert, row, and button focused on one job — don't cram competing metrics, badges, and actions together.
- **Cut non-essential ink:** Strip redundant borders, double dividers, decorative gradients, and filler subtitles that don't help the user act.

## 11. Law of Similarity (Color, Size & Shape)
*Elements that look alike are assumed to share the same role or behavior.*
- **Color:** Same color = same status/role (reserve primary accent for clickable/primary actions, never decorative badges).
- **Size:** Same size = equal hierarchy (keep peer headers, KPI labels, and sibling button heights consistent).
- **Shape:** Same corner radius = same component type (pills for status/tags, rounded rectangles for buttons/inputs/cards, circles for avatars/icon buttons).
- **Concentric corner radius:** Lock one radius personality across the product (sharp `0`, medium, or large) and apply **`outerRadius = innerRadius + padding`** on nested cards, images, and modals so curves stay visually parallel (e.g., `16px` card padding + `8px` inner image radius → `24px` outer card radius).
- **Litmus test:** If two elements do *different* things, differentiate at least one of color/size/shape; if they do the *same* thing, match all three.

## 12. Law of Proximity (Spacing Systems & Grids)
*Use a systematic 4px/8px spacing scale and grid — never eyeball pixel gaps.*
- **Inner vs. outer rule:** The gap **between** groups should be noticeably larger (**≥ 2×**) than the gap **within** a group:
  - Micro (`4px` / `gap-1`): label ↔ input, icon ↔ text, KPI value ↔ delta
  - Compact (`8–12px` / `gap-2`–`3`): sibling controls, chips, list items
  - Section/Form (`16–20px` / `gap-4`–`5`): between fields, card padding
  - Group separation (`24–32px` / `gap-6`–`8`): between sections, cards, header ↔ table
  - Major blocks (`40–48px+` / `gap-10`–`12`): page-level vertical breaks
- **Grid alignment:** Use a consistent responsive column grid (e.g., 12-col with `16px` mobile / `24px` desktop gutters), outer container margins, and aligned horizontal baselines across sibling cards.
- **Right-angle corner rule & generous whitespace:** Keep corner padding balanced vertically and horizontally inside cards/modals (e.g., `16px` top/right/bottom/left), minimize indentation variations, and **start with generous empty space** — tighten only when content genuinely needs density.
- **Borderless test:** If you removed every card border, related elements should still clearly group through spacing alone.

## 13. Law of Common Region (Creating Sections)
*Elements inside the same visual boundary are perceived as one group — even across spacing.*
- **Lightest → strongest boundaries:** Prefer **(1) subtle background shift** → **(2) single-axis hairline divider** → **(3) bordered card** (strongest).
- **Avoid box soup:** Don't nest bordered cards inside bordered cards inside bordered cards; keep nesting to **1–2 levels** using spacing or surface tone for inner groups.
- **One region = one topic:** Never mix unrelated controls or metrics in a card just to fill space. Keep padding, radius, and tokens identical across sibling sections.
- **Natural, minimal shadows & elevation:** Use **outer (drop) shadows** only for elevated/convex elements (floating popovers, modals, raised cards) and **inner shadows** subtly for recessed/concave states (inputs, pressed controls). Keep one consistent light direction, softly **tint shadows** toward the background hue (never harsh muddy black), ensure shadowed elements have solid fills, and use elevation tokens sparingly rather than shadowing everything.

## 14. Von Restorff Effect (Drawing Attention)
*When multiple similar items appear, the one that looks different stands out most.*
- **Isolate what matters:** Use it for the **one primary CTA**, a recommended tier, a critical alert/status badge, unread dots, or the active stepper step.
- **Avoid over-isolation:** If 5 things pop at once, nothing pops. Limit strong contrast/accent isolation to **one dominant focal point per section**, and pair color with weight/icon/label for accessibility.

## 15. Law of Common Fate (Behavioral Prediction & Motion)
*Elements moving or changing together are perceived as related and sharing behavior.*
- **Synchronized states:** Hovering a row, card, or menu item highlights the entire clickable unit together.
- **Predictable transitions:** Drawers, accordions, sidebars, and drag-and-drop placeholders should move along a shared axis (`150–250ms`) so users see cause and effect.
- **Respect `prefers-reduced-motion`:** Keep motion subtle and purposeful; never animate unrelated elements simultaneously.

## 16. Text & Touch Target Sizes
- **Readable text:** `16px` body default on web/mobile (`14px` acceptable in dense desktop admin tables); metadata/captions **`≥ 12px`**; mobile form inputs **`≥ 16px`** (prevents iOS auto-zoom).
- **Measure & leading:** Cap prose at `50–75ch` (`max-w-prose`), body line-height `1.5`, headings `1.15–1.3`. Use `rem` / tokens so browser zoom works.
- **Touch & click targets:** Aim for **`44 × 44px`** (Apple HIG) / **`48 × 48px`** (Material) on touch, and meet WCAG 2.2 AA (`≥ 24 × 24 CSS px` minimum; `36–40px` desktop controls). Expand hit-areas with padding around small icons, and keep **`≥ 8px` gap** between adjacent interactive targets.

## 17. Responsive vs. Adaptive Grids & Core Grid Types
- **Prefer a hybrid grid:** Use **fluid columns** (`fr` / `%`) inside a `max-width` container (responsive) paired with **breakpoint column steps** (adaptive — e.g., `12 → 8 → 4` columns across desktop / tablet / mobile).
- **4 Core Grid Types (pick what fits the content):**
  - **Column (e.g., 12-col):** Flexible responsive layout for apps, dashboards, and marketing pages (divides cleanly into 2, 3, 4, 6 columns). Custom odd/editorial counts (e.g., 5-col) work when variety fits the content.
  - **Baseline:** Horizontal rhythm matching line-height / `4px–8px` spacing units so text baselines align across columns.
  - **Modular:** Columns + rows creating uniform cells (ideal for card galleries, product catalogs, Bento grids).
  - **Hierarchical:** Intentional asymmetric splits (e.g., **⅔ main + ⅓ sidebar**, hero + feed) driven by content importance and narrative flow.
- **Consistent gutters & margins:** e.g., `16px` mobile / `24px` desktop gutters so layouts never stretch unreadably wide or hug viewport edges.
- **Structure in grayscale first:** Validate **typography + grid + hierarchy in black-and-white** *before* adding colors, imagery, or animations — if it reads cleanly in B&W, color will elevate it.

## 18. Typescale Setup & Modular Ratios
- **Pick one base (`16px` web / `14px` dense app) and one modular ratio:**
  - `1.067` (Minor Second) — ultra-dense terminals
  - `1.125` (Major Second) — **dashboards, admin portals, SaaS**
  - `1.200` (Minor Third) — **general web apps & docs**
  - `1.250` (Major Third) — editorial / product pages
  - `1.333` (Perfect Fourth) — bold marketing hero pages
- **Round to clean tokens** mapped to semantic roles (`display`, `h1`, `h2`, `h3`, `body`, `body-sm`, `caption`), pairing tighter line-height/tracking on large headings and comfortable leading (`1.5`) on body text. Use CSS `clamp()` for smooth fluid heading scaling across breakpoints.

## 19. Real-World Mental Models & Internal Consistency (Nielsen Heuristics)
- **Match the real world:** Use domain words, metaphors, and icons users already know from offline work (e.g., *Invoice, Depot, Inbox, Archive*) — never internal database/code jargon (`tbl_usr_ref`, `flag_active`).
- **Consistency is key:** Keep the same **label, icon, placement, and behavior** for the same action across every screen (e.g., if `Export` is a secondary outline button on the top-right of Table A, don't make it a blue icon-only button on the bottom-left of Table B).

## 20. The Magic Number is 4 (Working Memory Chunking)
*Human working memory comfortably holds ~**4 chunks** at a time.*
- Group navigation items, KPI cards, filter pills, card details, and form sections into **3–5 crisp chunks** per view/row.
- When you have 8+ items (e.g., settings or filters), split them into **labeled sub-groups** of ≤ 4–5 items each so users scan effortlessly.

## 21. Common Page Positioning & Scanning Patterns
- **F-pattern:** Data tables, search results, dashboards, and docs — put the most critical identifier/title on the **left** and primary action/status aligned cleanly along the row.
- **Z-pattern:** Landing/hero/empty views — top-left brand → top-right action → center value message → clear bottom-right CTA.
- **Layer-cake pattern:** Long pages — make headings distinct and scannable so users jump straight to the section they need.
- **Standard anchors:** Top-left logo (Home), persistent top/left nav, top-right account/primary toolbar actions, predictable modal footer alignment.

## 22. Feedback & System Status
*Always keep users informed about what is happening, within reasonable time.*
- **Immediate response:** Show active/loading state instantly on click (`Saving…`, spinner, disabled double-submit).
- **Clear outcomes:** Confirm success/failure with concise inline messages or toasts (not silent state changes).
- **Live context:** Show meaningful status metadata (e.g., *Last synced 2m ago*, step `2 of 4`, upload progress, pending badge).

## 23. Error Prevention & Error Handling
- **Prevent errors first (Nielsen #5):** Use smart defaults, input masks/types, clear format hints, inline validation *before* submit, and explicit confirmation (with consequence stated) for destructive actions — offer **Undo** where possible.
- **Handle errors humanely (Nielsen #9):** Explain **(1) what happened**, **(2) why** (in plain language, never raw error codes/stack traces), and **(3) the exact next step to fix or retry**. Never wipe the user's filled form data on error.

## 24. Ethical Design (No Dark Patterns or Dopamine Traps)
- Respect user attention: avoid manipulative urgency, fake scarcity, guilt-trip cancel copy (*"No, I hate saving money"*), hidden opt-outs, or noisy notification spam.
- Keep micro-delight and progress feedback **honest and purposeful** — celebrate real completed tasks cleanly without forcing compulsive engagement.

## 25. Visceral Reaction (Emotion & First Impression)
*Users form a gut feeling in the first ~50ms — before reading a word.*
- Align color warmth/coolness, typography personality, whitespace, and imagery directly with the agreed **brand tone** (e.g., *calm & trustworthy* for ops/fintech vs. *bright & energetic* for consumer products).
- Avoid sterile, chaotic, or mismatched stock visuals that undercut product trust on first load.

## 26. Visual Style Lock (Pick One — Never Mix Randomly)
During Brand Discovery, commit to **one cohesive visual style** across the whole product so screens never feel frankensteined:
- **Minimalism:** Generous whitespace, sharp typography, restrained palette (great for SaaS, docs, B2B apps).
- **Flat Design:** Clean solid surfaces, crisp edges, subtle hairlines, minimal/no shadows (great for dashboards & admin portals).
- **Glassmorphism:** Translucent frosted layers (`backdrop-blur`), soft borders — use *sparingly* (overlays/heroes only) and protect text contrast.
- **Neumorphism / Skeuomorphism:** Soft extruded or tactile real-world cues/shading — use cautiously because low-contrast soft shadows can hurt accessibility.
- **Brutalism / Neo-Brutalism:** Thick borders, high-contrast colors, raw bold geometry — only when brand explicitly asks for an edgy creative aesthetic.
- **Editorial / Mixed:** Deliberate blend (e.g., Flat core UI + subtle elevation on modals) documented in tokens — never ad-hoc per screen.

> **Designer's Dilemma check:** Before marking any screen ready, run the **`ux-critique-reviewer`** subagent to diagnose consistency, alignment, spacing, contrast, hierarchy, typography, and style purity objectively.

## 27. Web Kit Build Order (Lock Before Screens)
1. **Brand & Theme Choice** → developer/designer selects palette, fonts, and icon pack.
2. **Tokens & Variables** → Light + Dark semantic tokens in Figma and CSS.
3. **Core Primitives** → Button, Input, Select, Checkbox/Switch, Badge, Card, Alert, Dialog, Popover, Table, Tabs, ToggleGroup, Skeleton, Empty state.
4. **Live Showcase** → preview all primitives side-by-side in Light + Dark for explicit approval.
5. **Screens** → compose screens strictly from the approved kit (`figma-design-governance`).
