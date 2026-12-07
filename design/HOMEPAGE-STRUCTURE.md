# Homepage structure (v4) — Figma "Home Page Desing"

Scope: the home page only. Layout follows the Figma frame "Home Page Desing" (1280 × 6972). Every word comes from
the approved copy in `src/components/home/homeContent.ts` and `src/lib/homeFaqs.ts`; `npm run check:copy` verifies
the built page against it.

## Locked files

The hero background and its animation must not change:

- `src/components/home/HeroCanvas.tsx`
- `src/index.css` (holds the hero canvas rules and keyframes)

Homepage styles live in `src/components/home/home.css`. Hero content is a layer on top, in `src/components/home/Hero.tsx`.

## Section order (top to bottom)

| # | Section | Surface | Component |
|---|---------|---------|-----------|
| 1 | Sticky glass header | dark glass | `HomeHeader` (rendered by `App` for the Home route only) |
| 2 | Hero content on the locked background | hero canvas | `Hero` |
| 3 | Stats bar | dark navy | `StatsBar` |
| 4 | `#services` — 9 cards in 3 groups (Build / Grow / Commerce) | light | `ServicesSection` |
| 5 | `#work` — 3 case study cards | white | `CaseStudiesSection` |
| 6 | `#industries` — 5 tiles | light | `IndustriesSection` |
| 7 | `#process` — 4 steps | dark navy | `ProcessSection` |
| 8 | `#why-itgs` — text left, 4 points right | light | `WhySection` |
| 9 | `#testimonials` — 3 cards | white | `TestimonialsSection` |
| 10 | `#insights` — 3 cards | light | `InsightsSection` |
| 11 | `#faq` — accordion | white | `FaqSection` |
| 12 | `#proposal` — final CTA band with form | dark navy | `FinalCta` |
| 13 | Footer | darkest navy | `HomeFooter` (Home route only) |

Mobile only: a sticky bottom bar with "Free Proposal" and "WhatsApp" (`MobileStickyBar`).

Other pages keep the shared `Navbar` and `Footer`.

## Headings and SEO

- One `h1` (the hero headline). Each section title is an `h2`. Card, case study, step and FAQ titles are `h3`.
- Service cards link to the nine service pages with the approved link text.
- JSON-LD: Organization, WebSite, WebPage and FAQPage. No Review schema until real testimonials exist.

## Leads

- Both forms post to `/api/contact` with `formType: "proposal"`. The hero form sends one field (a website or an email);
  the closing form sends name, email, service and budget range. Both carry a honeypot field.
- Analytics events: `form_submit`, `proposal_click`, `whatsapp_click` (first-party, consent-gated emitter in `src/lib/analytics.ts`).
- Database: `supabase/migrations/20261207_proposal_requests.sql` must be applied for website-only and Graphic Design requests.

## Open placeholders

Everything in `[square brackets]` on the page is content still owed. `npm run check:copy` prints the current list.
The WhatsApp number is set in `homeContent.ts` (`whatsappNumber`); the sticky bar button is inactive until it is filled.
