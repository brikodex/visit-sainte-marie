# Visit Sainte-Marie

Mobile-first bilingual visitor directory and Supabase-backed editorial CMS for Sainte-Marie (Nosy Boraha), Madagascar.

## Stack

Next.js 15 App Router, React 19, TypeScript strict, Tailwind CSS 4, Supabase PostgreSQL/Auth/Storage, Zod, React Hook Form, Tiptap, Leaflet/OpenStreetMap and Vercel.

## Local development

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

The public app intentionally shows an empty catalog until Supabase is configured and records are published. It does not use a mock CMS or production JSON fallback.

## Supabase setup

1. Create separate development and production Supabase projects.
2. Apply `supabase/migrations/202612130001_initial_cms.sql` in the SQL editor or with Supabase CLI.
3. Create the first Auth user and apply `supabase/bootstrap/first-super-admin.sql` after replacing the email placeholder.
4. Configure `.env.local` from `.env.example`.
5. Import existing source records with `python scripts/import_catalog_to_supabase.py` after reviewing the import target and rights states.
6. Sign in at `/admin/login` and review every imported record before publishing.

The application creates a private `visitor-media` bucket through the migration. A privileged key is required for invitations and the one-time migration only.

## Commands

- `npm run lint` — TypeScript check.
- `npm run validate` — validate the retained migration catalogue.
- `npm run build` — production build.
- `python -m py_compile scripts/import_catalog_to_supabase.py` — check the importer syntax.

## Routes

The QR entry is `/` (French). `/fr/...` and `/en/...` provide locale-prefixed pages. Separate directories exist for places, experiences, accommodation, restaurants, providers, guides, circuits, articles and events. Admin routes are under `/admin`.

## Documentation

Read `PRD.md`, `DESIGN.md`, `ARCHITECTURE.md`, `DATABASE-SCHEMA.md`, `SECURITY.md`, `CONTENT-MIGRATION.md`, `DATA-MIGRATION-REPORT.md`, `ADMIN-GUIDE.md` and `docs/DEPLOYMENT.md` before operating production.
