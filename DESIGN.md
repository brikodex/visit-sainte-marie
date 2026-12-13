# VISIT SAINTE-MARIE — Contemporary Island Editorial

This document is the visual source of truth for the product. It adapts the documentation-led approach in VoltAgent's Awesome DESIGN.md collection and image-led travel browsing principles to an original Sainte-Marie identity. It does not reproduce another brand's components, colors, or language.

## Product character

A calm, photographic destination publication rooted in Nosy Boraha. Editorial pages invite discovery; directory pages make verified practical information easy to scan. The interface must remain useful on a phone with limited connectivity.

## Tokens

Define every product color in `app/globals.css` as a CSS custom property.

| Token | Value | Use |
|---|---|---|
| `--color-ocean-ink` | `#172B35` | Primary text and headings |
| `--color-deep-lagoon` | `#315B59` | Primary actions and secondary accents |
| `--color-coral-clay` | `#C77761` | Rare editorial accent |
| `--color-sand-paper` | `#F3EFE6` | Main background |
| `--color-salt-white` | `#FCFBF8` | Reading surfaces and controls |
| `--color-driftwood` | `#A18F79` | Secondary information |
| `--color-muted-olive` | `#78836C` | Natural accent |
| `--color-text-secondary` | `#58666A` | Secondary body text |
| `--color-border` | `#DED9CE` | Fine separators |
| `--color-success` | `#426B55` | Confirmation state |
| `--color-warning` | `#A66A32` | Warning state |
| `--color-error` | `#A44C43` | Error state |
| `--color-overlay` | `rgba(18,35,42,.48)` | Photo legibility veil |

Use sand paper for the page, salt white for text-heavy surfaces, ocean ink for headings, deep lagoon for the primary action, and coral clay sparingly. Functional colors are for states, not decoration. Do not add undocumented colors or decorative gradients. A progressive dark photo veil is allowed when text sits on an image.

### Type

- Editorial headings: Cormorant Garamond, weights 400–600.
- Interface and reading: Manrope, weights 400–700.
- Load fonts locally when available; retain Georgia and Arial/system fallbacks.
- Desktop scale: hero 76px, page H1 60px, section H2 44px, H3 30px, H4 22px, large body 18px, body 16px, secondary 14px, label 12px.
- Mobile scale: hero 42px, page H1 38px, H2 30px, H3 23px, H4 19px, large body 17px, body 16px, secondary 14px, label 12px.
- Use `clamp()` for fluid headings. Body line-height 1.6; keep reading measure near 68 characters. Do not set all headings uppercase or use the serif face for long descriptions.

## Layout and shape

- Max content width: 1440px; reading width: 720px.
- Desktop: 12 columns, 24px gutters, 64px outer margins on large screens, 112px between major sections.
- Tablet: 8 columns, 20px gutters, 32px margins, 80px between sections.
- Mobile: 4 columns, 16px gutters, 20px margins, 64px between sections.
- Spacing scale: 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 112, 128px.
- Radii: controls 4px, buttons 6px, search 8px, image cards 8px, large panels 12px, information badges fully rounded only when useful.
- Use fine borders. Floating controls may use `0 8px 32px rgba(23,43,53,0.10)`. Avoid heavy shadows and repeated pill shapes.

## Navigation and page compositions

Desktop navigation presents the brand, Discover, Experiences, Stays, Restaurants, Map, language and search. It stays compact and legible over photography, then uses an opaque salt-white surface after the hero. Restrict blur to this navigation surface and provide an opaque fallback.

Mobile uses a full-size menu trigger (minimum 44×44px) and a readable expanded panel. Keep primary categories at the top level; close the panel when a destination is chosen and prevent background scrolling while it is open.

- Home: immersive authentic destination photo; clear title, short introduction, search and direct category routes. Follow with an asymmetric destination introduction, staggered featured places, experience, stays, food, map, itineraries and editorial content only when corresponding reviewed data exists.
- Category/list: compact photographic introduction, visible search and available filters, a computed result count, readable list/grid, and a map link. The list remains usable without a map.
- Detail: breadcrumbs, gallery, category and name, sourced description, known practical details, direct contact actions only when data exists, provenance/review state, and related listings only when factual.
- Map: filters, map and complementary list; expose a useful empty/error state and never approximate missing coordinates.
- Favourites: locally stored items and an explicit empty state; no account prompt.
- Editorial article: narrow 720px reading measure, one lead image, headings and sourced credit.
- 404: plain recovery message and home/category routes.

Do not create routes that imply data exists when it does not. Keep translated pages informative when a reviewed translation is absent.

## Component rules

- Primary button: lagoon fill, salt-white label, 48px high, 24px horizontal padding, 6px radius. Secondary: ink border. Text action: no fill. All actions have hover, active and visible keyboard focus states; disabled/loading only when applicable.
- Search: Lucide search icon, explicitly labeled field, 64px desktop/56px mobile, salt-white surface, subtle border, 8px radius. Submission and any suggestion must lead to a real result.
- Listing card: 4:3 photo, category, name, short copy, known area and one clear route. Text stays outside the image. Never show fabricated score or price.
- Category tile: authentic image, readable label and destination. Show counts only when computed from public records.
- Contact actions: expose phone, WhatsApp, email, website and directions only when the corresponding verified field exists.
- Gallery: descriptive alt, keyboard and touch navigation, explicit close if enlarged, and credit where known.
- Filter bar: selected state is visible and removable; mobile controls remain touch-sized.
- Feedback is brief and announced accessibly for save/share/error outcomes. Do not add fake loading to static JSON.
- Use Lucide React for interface icons; no emoji or Unicode pictograms.

## Photography

Use real Sainte-Marie imagery with accurate alt text and a recorded source page. The rights state must remain `unknown` until written permission is established. Do not display images whose reuse is not authorized; when no approved image exists, use a typographic fallback. Keep approved production images in project storage and optimize them. Never represent another island or a generic generated scene as a specific Sainte-Marie location. Avoid repeating a photo across unrelated listings.

## Motion and accessibility

Motion serves orientation and feedback: hover/button transitions about 150ms, menu and dialog up to 220ms, page transitions at most 250ms. Respect `prefers-reduced-motion`; never block scroll or delay access. No autoplay carousels, video autoplay, or continuous decorative animation. Provide semantic headings, visible focus, keyboard operation, descriptive alternatives, labeled inputs, readable contrast and WCAG 2.2 AA as the target.

## Responsive and review rules

Design and inspect at 360, 390, 430, 768, 1024, 1280 and 1440px. Touch targets are at least 44×44px. No page-wide horizontal overflow; hover is never the only way to reach an action. Before sign-off, inspect home, catalogue, detail, map, favourites and 404 on desktop and mobile and compare them against these tokens and compositions.

## Prohibited patterns

No generic SaaS/dashboard layout, purple gradients, decorative glows, blanket glass surfaces, heavy shadows, pill-shaped everything, emoji icons, fabricated metrics/reviews/prices/availability/distances, dead controls, unverified place photos, repeated cards as filler, auto-rotating carousels, forced animation, or generic grandiose copy.
