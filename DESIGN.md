# VISIT SAINTE-MARIE — Design system

## Product character

Build a destination journal for Nosy Boraha: calm, image-led, precise, and rooted in place. It should feel like a considered travel publication with practical directory tools, not a booking dashboard or a generic resort template.

The visual review uses the principles documented in VoltAgent's `awesome-design-md` collection: photography leads, the page leaves room around content, and search/navigation stay immediately legible. Its Airbnb analysis informed image-first browsing and clear search affordances; do not reproduce Airbnb's coral brand, wordmark, exact components, or marketplace language.

## Identity

- Deep lagoon green `#113e39` and `#176357` carry navigation and actions.
- Warm paper `#fbfaf6`, shell `#f4f3ed`, and stone `#e8e8df` form the reading surfaces.
- Copper `#be795c` is a restrained locator and review accent.
- Playfair Display supplies destination headlines; DM Sans handles navigation, labels, and body text.
- Lucide provides consistent vector icons. Never substitute emoji for interface icons.

## Layout and imagery

- Mobile-first, with the destination photograph as the first visual anchor.
- Use one large hero image at a time, a dark scrim behind text, a slow cross-fade/zoom, manual controls, a pause button, and a visible source credit.
- Respect reduced-motion preferences. Pause autoplay while a visitor points at or focuses the carousel.
- Use an editorial stagger for the listing grid and wide photographic category tiles for direct discovery.
- Keep the header compact and the search close to the hero headline.
- Listing imagery uses small corner radii; cards do not become floating pills. Avoid excessive glass, shadows, badges, and decorative gradients.
- Source images from OTSM and record the source page, alt text, and rights state. Rights must remain `unknown` until cleared. Move approved images into project storage before production.

## UX rules

- Keep the primary routes reachable in one tap from the header or home categories.
- Show provenance and review status; never imply that a source listing has been verified by the tourism office.
- Keep category, search, favourites, language, and share controls usable with keyboard, touch, and screen readers.
- Persist the visitor's language and saved listings locally; no account is required.
- Do not show a newsletter or booking control without a working subscription or booking flow.
- Hide coordinates and contact actions when their source fields are absent.

## Motion and accessibility

- Favor opacity and restrained image-scale transitions; avoid parallax that competes with reading.
- Provide visible focus, accessible names for icon controls, semantic headings, and descriptive image alternatives.
- The carousel pauses on hover/focus and does not autoplay when reduced motion is requested.
