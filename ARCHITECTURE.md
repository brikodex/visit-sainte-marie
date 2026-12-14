# Architecture

## Runtime

- Next.js 15 App Router on Vercel, React 19, TypeScript strict, Tailwind CSS 4 and Lucide.
- Public route modules render on the server and read approved records from Supabase PostgreSQL.
- Focused client components handle visitor filters, favourites, language switching, admin forms, rich text editing, uploads and map interaction.
- Supabase Auth sessions use the SSR cookie adapter. Middleware refreshes sessions. Server actions use the signed-in user's token and RLS; the secret key is isolated to account invitation and one-time migration tasks.

## Modules

| Module | Location | Responsibility |
|---|---|---|
| Public routes | app/ | Metadata, page data loading, locale and not-found decisions |
| Visitor UI | components/public-site.tsx, components/public-map.tsx | QR landing, directories, cards, details, favourites and map |
| CMS UI | components/admin/ | Sign-in, dashboard, content editor, media review and settings |
| Supabase clients | lib/supabase/ | Browser, cookie-aware server, environment and privileged server client |
| Authorization | lib/auth/ | Server session and role checks |
| Content logic | lib/content/ | Validation, mutations, publication workflow and public queries |
| Data schema | supabase/migrations/ | Tables, indexes, triggers, RLS and Storage policies |
| Data migration | scripts/import_catalog_to_supabase.py | Idempotent migration of existing source records and authorized local images |

## Public data flow

A route calls a typed query in `lib/content/public.ts`. Supabase RLS exposes only published content, approved translations, public source URLs and media whose reuse is authorized. Private Storage returns short-lived signed URLs. No visitor-facing route reads the local JSON catalogue.

## Publishing flow

Editor creates or edits draft content and translations, records the source URL, optionally associates an approved image, and submits for review. A publisher approves both FR and EN translations and publishes. The publish action checks the source and media rights, updates the database, records activity and revalidates affected routes. Draft and review rows remain private.

## Locales and QR

The stable QR destination is `/`; `/fr/...` and `/en/...` are rewritten to the same route modules with a request locale header. The home page remains short and category-first. Locale-prefixed routes are included in sitemap and alternates. Existing unprefixed links remain available for compatibility.

## Deployment boundaries

Vercel hosts the Next application. Supabase owns PostgreSQL, Auth and private Storage. Vercel's filesystem is never used for mutable content. The application returns an honest empty state when Supabase is not configured; it does not simulate persistence or silently fall back to local JSON.
