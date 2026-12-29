---
name: typography-standards
description: Enforce consistent typography standards across Figma and frontend code: standardized type scale, font pairing, line-height, letter-spacing, tabular numerals, accessibility contrast/sizing, responsive hierarchy, and strict Do's and Don'ts. Use when defining design tokens, reviewing UI components, building screens, or auditing Figma-to-Code typography drift.
---

# Typography Standards (D2C Guard)

Keep typography crisp, readable, accessible, and strictly standardized across Figma and production code. Never invent arbitrary font sizes, weights, or line heights per screen.

## 1. Font Classification, Pairing & Roles (Lock Once Per Project)
- **Typeface vs. Font:** A *typeface* is the family design (e.g., `Inter`); a *font* is a specific weight/style/size instance (e.g., `Inter SemiBold 16px`).
- **5 Core Font Types & Where They Fit:**
  - **Sans-Serif** — primary UI, body text, buttons, tables (highest screen legibility).
  - **Serif** — editorial headings, articles, brand moments (avoid dense tiny UI labels).
  - **Monospace** — **strictly** for IDs, codes, SKUs, shortcuts, hashes, and code snippets.
  - **Display** — rare large hero/marketing titles only (never body text).
  - **Script** — decorative/brand accents only (avoid UI controls & paragraphs).
- **Pairing Strategy:** Use **1 versatile sans family** for dense apps/dashboards, **or up to 2 distinct families** for headings + body with clear contrast (e.g., Serif heading + Sans body) — plus 1 monospace strictly for codes/IDs. Keep weights minimal (typically `400` + `600`, optionally `500`/`700` when needed).
- **Google Fonts & Performance:** Favor accessible, brand-aligned Google Fonts (or self-hosted equivalents). Load only used weights/subsets, set `font-display: swap` to prevent invisible text, and define metric-matched system fallbacks (`size-adjust` where needed) to avoid layout shift (CLS).

## 2. Standardized Type Scale (Semantic Tokens Only)

| Role | Token | Size (Desktop) | Weight | Line Height | Tracking |
| --- | --- | --- | --- | --- | --- |
| **Display / Hero** | `font-size-2xl` | `32px` (`2rem`) | `700` | `1.15` | `-0.025em` |
| **Page Title (`h1`)** | `font-size-xl` | `24px` (`1.5rem`) | `600` | `1.2` | `-0.02em` |
| **Section Heading (`h2`)** | `font-size-lg` | `18px` (`1.125rem`) | `600` | `1.3` | `-0.015em` |
| **Card / Subheading (`h3`)** | `font-size-md` | `15px–16px` | `600` | `1.35` | `-0.01em` |
| **Body Default** | `font-size-base` | `16px` web/articles · `14px` dense UI | `400` | `1.5` | `0` |
| **Secondary / Meta / Table** | `font-size-sm` | `13px–14px` | `400–500` | `1.45` | `0` |
| **Caption / Badge / Label** | `font-size-xs` | `12px` (`0.75rem`) | `500` | `1.35` | `+0.01em` |

> **Hard floor:** Avoid body text below `12px` (`11px` only for compact dense tags/shortcuts like `⌘K` with high contrast). Never use `9px` or `10px` for readable prose. Keep mobile form inputs at **`≥ 16px`** to prevent iOS auto-zoom.

### Modular Scaling Systems (Base `16px`)
Pick **one** ratio per product and round generated steps to clean whole pixels:

| Scale Name | Ratio | Example Steps (px) | Best For |
| --- | --- | --- | --- |
| **Minor Second** | `1.067` | `16 → 17 → 18 → 19 → 21` | Ultra-dense tools, financial terminals |
| **Major Second** | `1.125` | `16 → 18 → 20 → 23 → 26` | Dashboards, admin portals, SaaS apps |
| **Minor Third** | `1.200` | `16 → 19 → 23 → 28 → 33` | General web apps, balanced UI & docs |
| **Major Third** | `1.250` | `16 → 20 → 25 → 31 → 39` | Product pages, editorial blogs |
| **Perfect Fourth** | `1.333` | `16 → 21 → 28 → 38 → 51` | Marketing sites, bold hero typography |

## 3. Numerals & Alignment
- **Use `tabular-nums`** (`font-variant-numeric: tabular-nums`) on **all** KPIs, prices/currency, percentages, dates, table columns, counters, and timers so digits line up vertically.
- **Currency & Symbols:** Keep currency symbols (e.g., `₹`, `$`, `€`) in the **primary sans font** with `tabular-nums` — not monospace — so symbols render harmoniously with headings and KPIs.
- **Right-align numeric table columns** (or keep consistent alignment matching Figma).

## 4. Readability, Glyphs & Accessibility (WCAG AA)
- **Measure & alignment:** Keep body prose **left-aligned** (never full-justified on the web) and cap line length at **`45–75ch`** (sweet spot **`60–70ch`**, e.g., `max-w-prose` / `65ch`).
- **Rich text structure:** Never ship walls of plain text — break content into clear headings, consistent paragraph gaps, bullet lists, blockquotes, highlights, and crisp dividers (using Auto Layout / two-column layouts cleanly inside standard `1440–1920px` desktop frames with `max-width` content containers).
- **Glyphs, punctuation & script support:**
  - Verify your chosen font actually contains all required **glyphs** (currency symbols like `₹`/`$`/`€`, extended Latin accents, or regional scripts like Devanagari/Arabic).
  - Use real typographic punctuation (`“ ”`, `’`, `—`, `–`, **`…`** instead of `...` — especially in `"Loading…"`/`"Saving…"` and placeholders), non-breaking spaces for tight pairs (`10&nbsp;MB`, `⌘&nbsp;K`), and declare `<html lang="...">` so browsers and screen readers pick proper glyphs and pronunciation.
  - Only use font glyphs/symbols where supported across fallback stacks — for UI icons, prefer your project's locked icon library over obscure Unicode characters.
- **Contrast:** Minimum **4.5:1** for normal text, **3:1** for large text (`≥ 18px` bold or `≥ 24px` regular) in **both Light and Dark** modes.
- **Heading hierarchy:** One `<h1>` per page; never skip levels (`h1 → h3`) just to get a smaller font size — use semantic headings paired with type classes/tokens.
- **Never convey meaning by weight or color alone:** Pair status text with clear words or icons.
- **Truncation:** Use `truncate` / `line-clamp-*` intentionally with a tooltip or accessible `title` when data can be clipped.

## 5. Responsive Behavior
- Use relative units (`rem` / token classes) so browser font-size preferences scale naturally.
- Use `text-wrap: balance` on multi-line headings and `text-wrap: pretty` on short body blocks where supported.
- Scale only large display/title roles across breakpoints (e.g., `24px → 32px`); keep body text steady (`14px–16px`).

## 6. Do's and Don'ts

| Do | Don't |
| --- | --- |
| Use semantic typography tokens / shared utility classes consistently. | Don't hardcode random sizes like `text-[13.5px]`, `text-[17px]`, or inline `style={{ fontSize }}`. |
| Keep UI text in **1 sans font** and IDs/codes in **1 mono font**. | Don't mix 3–4 fonts or render whole sentences/tables in monospace. |
| Apply `tabular-nums` on every KPI, metric, price, and numeric column. | Don't use proportional digits in financial or data tables where columns jitter. |
| Give headings tighter line-height (`1.15–1.3`) and body comfortable leading (`1.45–1.6`). | Don't use `line-height: 1` on wrapped paragraphs or cramped `1.2` on body copy. |
| Use sentence case for headings, buttons, and form labels (unless Figma specifies otherwise). | Don't overuse `ALL CAPS` with wide tracking on long labels or body text. |
| Match exact Figma font family, weight, size, line-height, and tracking. | Don't silently substitute weights (e.g., `500` instead of `600`) or alter hierarchy per screen. |
| Maintain **≥ 4.5:1** contrast in both Light and Dark themes. | Don't use low-contrast light gray text on light surfaces for important labels. |

## 7. Figma ↔ Code Typography Verification Checklist
- [ ] Same font family loaded in code as defined in Figma Variables / Text Styles.
- [ ] Every heading, body, caption, and numeric value maps to an approved scale token.
- [ ] `tabular-nums` verified on KPIs, currency, percentages, and table numeric cells.
- [ ] No raw pixel font-size overrides (`text-[15px]`, `fontSize: ...`) outside token definitions.
- [ ] Light & Dark contrast verified (WCAG AA) with zero clipped/overlapping text at desktop and mobile widths.
