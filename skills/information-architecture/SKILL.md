---
name: information-architecture
description: Structure frontend navigation, routes, content hierarchy, labels, ordering, and search using user-centered Information Architecture (IA) and content strategy. Use before designing sitemaps, sidebars, menus, page layouts, multi-step flows, or copy.
---

# Information Architecture & Content Strategy (D2C Guard)

Strong UI starts with clear structure — *if users can't predict where something lives or understand what it's called, visual polish won't save it.*

## 1. The 4 Pillars of IA
1. **Organization:** How content, pages, and workflows are grouped and prioritized.
2. **Labeling:** What you call categories, nav items, headings, and CTAs.
3. **Navigation:** How users browse, move between related content, and keep orientation.
4. **Search:** How users find specific items directly when browsing isn't fast enough.

> **IA ≠ Sitemap:** IA is the *strategy* (why content is grouped/prioritized this way); a sitemap or nav tree is the visual output.

## 2. User-Centered Structure (Never Mirror the Org Chart)
- **Never structure nav around internal departments, database tables, or model numbers** — organize around what users are trying to accomplish.
- **Validate priority:** What stakeholders *think* matters most often differs from what users actually look for first (e.g., answers/pricing before company news).
- **Match user language:** Use words users actually search and say — never internal acronyms or jargon.

## 3. Content Strategy (Relevant · Appropriate · Useful)
- **Relevant:** Matches why the user came and moves them toward action.
- **Appropriate:** Honest, domain-fitted tone of voice, consistent across channels.
- **Useful:** Answers **"What's in it for me?"** — cut **"happy talk"** (*"We are a leading provider of..."*).
- **Workflow & Form-Factor Check:** Confirm **who creates, edits, approves, and updates** content (plus asset/media types) and whether every piece works cleanly across **desktop, tablet, and mobile** *before* designing frames.

## 4. Context of Use (5 Factors)
Account for real-world usage before finalizing density, copy, or controls:
- **Physical:** Mobile/desktop, one-handed, multitasking.
- **Environmental:** Noisy, bright glare, frequent interruptions.
- **Preferential & Accessibility:** Device/media preference, color blindness, hearing/vision needs.
- **Emotional:** Time pressure, stress, trust/risk level of the task.
- **Cognitive:** Domain familiarity and reading level.

## 5. Clear Labeling & Information Scent
- **Err on the side of clear and boring:** Prefer `About` over `Company Experience`; `Contact` over `Reach Out`.
- **No overlapping categories:** Avoid ambiguous pairs like `Solutions` vs. `Services` or `Resources` vs. `Support`.
- **Specific CTAs:** Describe the real outcome of clicking — avoid vague labels like `Get Started` when `Create Account` or `Book a Demo` is clearer.
- **Validate labels:** When unsure, test menu names/groupings with real users (e.g., quick tree test).

## 6. Intentional Ordering & 1:1 Route/File Naming
Pick the ordering scheme that fits the content:
- **Chronological** (newest first) — feeds, logs, emails, notifications, releases.
- **Alphabetical** — indexes, directories, glossaries, known-item lookups.
- **Geographical** — depots, stores, cities, regions.
- **Most Popular / Used** — discovery, dashboards, recommendations.
- **Process Order** — step-by-step guides, wizards, workflows.

**Mirror IA in routes & files:** Keep URLs, folder names, route slugs, and asset paths aligned 1:1 with user-facing labels using clean `kebab-case` (e.g., `/services/workers-compensation`), improving both maintainability and SEO.

## 7. Navigation Architecture & Validation
- **Primary vs. Secondary:** Put core user tasks/offerings in **Primary** nav; tuck trust & utility items (`About`, `Contact`, `Legal`, `Help`) in **Secondary** nav/footer so they don't compete. *(Relative to domain — e.g., `FAQ` becomes Primary if answering questions is the top reason users visit.)*
- **Global vs. Local:** **Global** nav persists on every page (users often land on deep pages, not Home); **Local** nav appears only inside a section/category to reduce cognitive load.
- **Role & Auth-State Nav (Plan Up Front):** Map navigation separately for every state (`logged-out` vs `logged-in`, roles, tiers) *before* designing. Logged-out users need value/proof; logged-in users need only their accessible tasks.
- **Trunk Test (Every Deep Page):** Dropped onto any random page, a user must immediately answer: **(1) Where am I?** · **(2) How did I get here?** · **(3) What can I do here?** · **(4) Where can I go next?**
- **Direct Paths to Value & Scent:** Surface highest-frequency/highest-value paths prominently in primary nav, and keep labels matching user expectations at every drill-down so information scent never drops.
- **Clear Affordances Over Novelty:** *"If it's a button, make it look like a button."* Reuse proven patterns (tabs, modals, OS conventions) — don't be different just to be different; only deviate when it's measurably better.
