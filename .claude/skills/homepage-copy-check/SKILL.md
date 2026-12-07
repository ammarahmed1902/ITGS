---
name: homepage-copy-check
description: Check the built ITGS homepage word for word against the approved copy, confirm none of the invented Figma sample content shipped, and list every open [placeholder]. Use after any change to the homepage, its copy, FAQ or metadata, and before a release.
---

# Homepage copy check

The homepage copy is approved text. It must not be reworded, and the sample content from the Figma file
(client logos, case studies, testimonials, prices, phone numbers, office list) must never ship.

## Steps

1. Build the site: `npm run build`.
2. Run the check: `npm run check:copy` (script: `scripts/check-homepage-copy.mjs`).
3. If it fails, fix the page, not the script. The approved phrases are listed in the script on purpose,
   separately from `src/components/home/homeContent.ts`, so a wrong edit to the content file is caught.
4. Change the list in the script only when the site owner supplies new approved copy. Quote their wording exactly.
5. Report the "Open placeholders" line to the owner: each `[bracketed]` item is content they still owe.

## What it checks

- Every approved phrase appears in the prerendered HTML (so it is real server-rendered text, not injected by JavaScript).
- Placeholder counts: six `[Client logo]` slots, three testimonial cards, two placeholder case studies.
- None of the banned sample strings appear, including any `$` price.
- Title tag, meta description, Open Graph and Twitter titles, canonical link.
- Exactly one `h1`.
- JSON-LD has Organization, WebSite and FAQPage with six questions, and no Review or rating schema.

## When a placeholder is filled

Replace the bracketed text in `src/components/home/homeContent.ts` (or `src/lib/homeFaqs.ts` for FAQ answers),
update the same phrase in the script's `required` list, and rerun. Add Review schema only once real
testimonials replace all three `[Real client quote]` cards.
