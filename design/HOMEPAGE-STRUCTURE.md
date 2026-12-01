# Homepage structure (v3) — "simple, decent, clear"

Scope: the home page only. The navigation bar and the hero background/canvas are **unchanged**. Hero change = content only.
Copy is carried over from the existing page. Wording is a separate step ("content discussion") after this structure is approved.

## Design principles (Microsoft / Google / IBM style)

1. **One surface language.** White and light-grey sections, hairline 1px borders, 6px radius, no glows, gradients, glass or dot-grids below the hero.
2. **One dark moment besides the hero:** the closing CTA band (solid navy).
3. **Everything is an action.** Each card is one whole link with a visible "Learn more →" label; each section ends with its own link; one primary button per view.
4. **8px rhythm, one type scale.** Section padding 64 / 80 / 96. Headings 32–48px, body 16px, line length ≤ 65 characters.
5. **Quiet motion.** Only colour/border/arrow transitions (150–200ms), all behind `motion-safe`.
6. **Accessible by default.** 44px minimum targets, visible focus, AA contrast, headings in order, landmarks labelled.

## Section order (top to bottom)

| # | Section | Purpose | Primary action | SEO role |
|---|---------|---------|----------------|----------|
| 1 | Hero (existing canvas) | Say what ITGS does | Contact us / Explore services | the only `h1` |
| 2 | Proof bar (renders only when approved proof exists) | Trust | — | — |
| 3 | `#services` — 9 services in 3 groups (Build / Grow / Commerce & operations) | Find the right service in one glance | each card → service page | internal links to all 9 service URLs with descriptive text |
| 4 | `#solutions` — "What are you trying to achieve?" (6 goals) | Start from the goal, not the service | each tile → solution anchor | links to `/solutions/` |
| 5 | `#how-we-work` — Discover · Define · Deliver · Improve | Show the process and remove risk | Contact us | process / HowTo-style content |
| 6 | `#why-itgs` — 4 principles | Differentiation in one row | — | entity clarity |
| 7 | `#work` — internal concepts (honestly labelled) | Show how work is framed | each concept → its service | links to `/work/` |
| 8 | Approved case studies / industries / testimonials (conditional) | Proof when verified | link to case study | — |
| 9 | Insights (conditional) | Fresh content signal | each article | article links |
| 10 | `#faq` — 6 questions | Remove objections | Contact us | `FAQPage` JSON-LD |
| 11 | Closing CTA band | Convert | Contact us / Explore our work | — |

Removed from the home page (duplicates of sections above): "The stack follows the problem" (capabilities list repeated the services), the 7-step "connected model" dark band (merged into section 5), and the separate "Why choose" block.

## Hero (content only)

Kept: eyebrow, headline, paragraph, the two buttons, the whole canvas.
Removed: the low-contrast tagline under the buttons ("Plan the right move…"), because it was a third, unclickable line competing with the actions.

## SEO checklist for this page

- One `h1`; every section is an `h2`; cards are `h3`.
- All 9 service pages are reachable from the home page through real `<a href>` links with descriptive anchor text.
- `FAQPage` structured data generated from the same data that renders the FAQ, so markup and visible text cannot drift apart.
- Section landmarks use `aria-labelledby`; anchors `#services`, `#solutions`, `#how-we-work`, `#why-itgs`, `#work`, `#faq` are stable and linkable.
- Existing title, description, canonical, Open Graph, Organization/WebSite/WebPage/Breadcrumb data remain.

## Not in this step

Copy rewrite, keyword targeting, real proof (logos, case studies, testimonials), photography, font self-hosting.
