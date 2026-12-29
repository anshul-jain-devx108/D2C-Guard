---
name: typography-standards
description: Enforce consistent typography standards across Figma and frontend code: standardized type scale, font pairing, line-height, letter-spacing, tabular numerals, accessibility contrast/sizing, responsive hierarchy, and strict Do's and Don'ts. Use when defining design tokens, reviewing UI components, building screens, or auditing Figma-to-Code typography drift.
---

# Typography Standards (D2C Guard)

Keep typography crisp, readable, accessible, and strictly standardized across Figma and production code. Never invent arbitrary font sizes, weights, or line heights per screen.

## 1. Font Pairing & Roles (Lock Once Per Project)
- **Primary Sans (UI & Body):** 1 clean, legible typeface for headings, labels, body copy, tables, and currency values (e.g., `Geist`, `Inter`, `Plus Jakarta Sans`).
- **Monospace (Strict Scope):** 1 mono typeface **only** for IDs, codes, SKUs, shortcuts, hashes, and code snippets (e.g., `Geist Mono`, `JetBrains Mono`).
- **Maximum 2 font families** per product (3 only if a brand explicitly approves a display font for marketing hero text).
- **Load only needed weights:** typically `400` (Regular), `500` (Medium), `600` (SemiBold), `700` (Bold).

## 2. Standardized Type Scale (Semantic Tokens Only)

| Role | Token | Size (Desktop) | Weight | Line Height | Tracking |
| --- | --- | --- | --- | --- | --- |
| **Display / Hero** | `font-size-2xl` | `32px` (`2rem`) | `700` | `1.15` | `-0.025em` |
| **Page Title (`h1`)** | `font-size-xl` | `24px` (`1.5rem`) | `600` | `1.2` | `-0.02em` |
| **Section Heading (`h2`)** | `font-size-lg` | `18px` (`1.125rem`) | `600` | `1.3` | `-0.015em` |
| **Card / Subheading (`h3`)** | `font-size-md` | `15px–16px` | `600` | `1.35` | `-0.01em` |
| **Body Default** | `font-size-base` | `14px` (`0.875rem`) | `400` | `1.5` | `0` |
| **Secondary / Meta / Table** | `font-size-sm` | `13px–14px` | `400–500` | `1.45` | `0` |
| **Caption / Badge / Label** | `font-size-xs` | `12px` (`0.75rem`) | `500` | `1.35` | `+0.01em` |

> **Hard floor:** Avoid body text below `12px` (`11px` only for compact dense tags/shortcuts like `⌘K` with high contrast). Never use `9px` or `10px` for readable prose.

## 3. Numerals & Alignment
- **Use `tabular-nums`** (`font-variant-numeric: tabular-nums`) on **all** KPIs, prices/currency, percentages, dates, table columns, counters, and timers so digits line up vertically.
- **Currency & Symbols:** Keep currency symbols (e.g., `₹`, `$`, `€`) in the **primary sans font** with `tabular-nums` — not monospace — so symbols render harmoniously with headings and KPIs.
- **Right-align numeric table columns** (or keep consistent alignment matching Figma).

## 4. Readability & Accessibility (WCAG AA)
- **Measure (line length):** Cap long-form prose at **`60–75ch`** (`max-w-prose`).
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
