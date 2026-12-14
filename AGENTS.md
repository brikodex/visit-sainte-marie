# Development instructions

## Product and design authority

- Follow `PRD.md`, verified OTSM source content and this repository's review state.
- `DESIGN.md` is the visual source of truth. Keep the Premium Island Escape palette, Cormorant Garamond and Manrope.
- Keep the QR landing concise and category-first. Do not add informational sections that obstruct the directory.
- Preserve factual copy, proper names, citations and image metadata. Do not invent listings or practical facts.

## Architecture

- Next.js App Router, React, strict TypeScript, Tailwind CSS 4, Supabase PostgreSQL/Auth/Storage and Vercel.
- Public route modules remain server components for data, metadata and not-found decisions. Browser behavior belongs in focused client components.
- Public data comes from Supabase and must be published with approved translations. Do not use the JSON migration catalogue as production fallback.
- Mutations go through validated server actions or scoped authenticated Supabase requests. RLS is part of the authorization boundary.

## Catalogue and media

- Keep stable slugs, sources, review state and image-rights metadata.
- Never infer contacts, coordinates, dates, hours, duration, price, availability, or image rights.
- Do not publish media until a publisher confirms reuse authorization, source and useful alt text.
- Keep the source inventory and migration report explicit about partial coverage.

## Code conventions

- TypeScript strict; avoid `any`, unsafe HTML rendering and duplicated publication rules.
- Use semantic HTML, keyboard focus, explicit accessible names, 44px touch targets and reduced-motion behavior.
- Use links for navigation and buttons for actions. Use Lucide icons; no emoji UI.
- Keep color and typography changes in the design tokens and document them in `DESIGN.md`.

## Validation

- Run `npm run lint`, `npm run validate` after schema/data changes, and `npm run build` when needed to verify delivery.
- Inspect phone and desktop layouts, keyboard use and reduced motion before declaring UI completion.
- Report environment limitations, failed checks, database migration status and actual deployment status accurately.

## Security and deployment

- Never expose `SUPABASE_SECRET_KEY` or other secrets in browser code or Git.
- Only published, translated, verified records belong in visitor routes and sitemap.
- Vercel's filesystem is not a CMS. Use Supabase for persistent content and media.
- Replace fallback domain values only with an approved stable domain. Never claim a deploy is live without checking it.
