# Development instructions

## Product and design authority

- Follow the approved functional scope in the supplied Visit Sainte-Marie PRD and this repository's verified data.
- `DESIGN.md` is the visual source of truth. `docs/DESIGN-SYSTEM.md` maps the rules to the implementation.
- Use the local Unslop skill for prose review when drafting or editing editorial text. Preserve source facts, proper names, quotes and OTSM copy unless a factual correction is supported.
- Treat Awesome DESIGN.md as a documentation/design-principles reference; do not copy another brand identity.

## Architecture

- Next.js App Router, React, TypeScript, Tailwind CSS 4 and Lucide React.
- Route modules under `app/`; shared visitor UI in `components/`; shared data and helpers in `lib/`; versioned content in `data/`.
- Keep server route modules server-side for metadata, static params and not-found decisions. Interactive browser behavior belongs in focused client components.
- The current project is smaller than the V3 target. Add a route only when its data and product behavior can be supplied honestly; do not generate empty pages to mimic completeness.

## Catalogue and migration data

- `data/catalog.json` is the current rendered unified catalogue; supporting domain JSON and migration reports preserve source work.
- Keep stable IDs/slugs, source URL, collection date, review status and image rights metadata.
- A visitor-facing listing must be `published` and editorially verified. Keep `to_review` records out of routes, cards, search results, sitemap and public JSON responses.
- Never infer missing contacts, coordinates, dates, hours, duration, price or availability. Do not publish an image whose rights are not `authorized`.
- Keep migration evidence and missing-data reports factual. Do not claim complete source-site coverage when a crawl was partial.
- Use `npm run validate` after data-schema changes.

## Code conventions

- TypeScript strict mode. Avoid `any`, implicit coercion for route/data contracts, and client-side duplication of catalogue rules.
- Use semantic HTML, stable keys, explicit accessible names and `:focus-visible` styling.
- Keep links for navigation and buttons for actions. External links use safe `rel` attributes when opened in another tab.
- Use CSS tokens in `app/globals.css`; document justified additions in `DESIGN.md`.
- Follow `DESIGN.md` for breakpoints, 44px touch targets, reduced motion and responsive layouts.
- Use Lucide icons. Never use emoji as interface elements.

## Validation and checks

- Available project commands: `npm run validate`, `npm run build`, `npm run dev`, `npm run collect`.
- Run validation/build only when requested or when needed to substantiate a reported fix; state any environment limitations accurately.
- Before considering a UI page complete, inspect it at desktop and mobile widths and review keyboard/focus and reduced-motion behavior.
- Do not state Lighthouse, accessibility, image rights, source completeness or deployment success without direct evidence.

## SEO and privacy

- Index only published, verified content. Preserve canonical URLs, sitemap and robots consistency.
- Do not expose internal imported records through static pages or metadata.
- No visitor account or unnecessary personal data in V1. Favourites and locale remain local.
- Do not add secrets to client bundles or write to Vercel's ephemeral filesystem.

## Deployment

- Vercel detects Next.js; do not override its build behavior without a concrete reason.
- Keep production domain values centralized and replace `.example` only after the OTSM approves a stable domain.
- For repository changes, report the actual commit and push result. Do not claim a Vercel deployment is live unless its deployment output or URL has been checked.
