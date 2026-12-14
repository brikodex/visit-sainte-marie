# Deployment

## Required project values

Set these in local `.env.local` and in Vercel Project Settings for each environment:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY` (server-only, required for invitations)

Use different Supabase projects and keys for preview/staging and production. Never add real values to `.env.example` or commit a local environment file.

## First deployment

1. Apply `supabase/migrations/202612130001_initial_cms.sql` to the target project.
2. Create and promote the first super administrator as described in `DATABASE-SCHEMA.md`.
3. Configure all Vercel environment values and deploy.
4. Run `python scripts/import_catalog_to_supabase.py` from a trusted local environment to move source records and authorized images.
5. Sign in to the CMS and review the imported content before promotion.
6. Check `/`, `/fr/`, `/en/`, all directories, detail routes, `/admin/login`, `sitemap.xml` and the deployment URL.

The migration script does not run as part of Vercel build. No runtime code writes to Vercel's filesystem.

## Ongoing changes

Database migrations are versioned under `supabase/migrations`. Content edits happen through the CMS and become visible after on-demand route revalidation or the next uncached request. Back up PostgreSQL and Storage independently. Store recovery evidence outside Git.
