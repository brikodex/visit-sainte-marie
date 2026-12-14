# Content migration

The local catalogue is a partial migration from OTSM public pages, not a complete scrape. Its current records and review statuses are preserved as source evidence.

## Import

1. Configure `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY` in the local shell. Never paste or commit the secret.
2. Apply the SQL migration in `supabase/migrations/202612130001_initial_cms.sql` to the intended Supabase project.
3. Create the first Auth user and promote it with `supabase/bootstrap/first-super-admin.sql`.
4. Run `python scripts/import_catalog_to_supabase.py` from the repository root.
5. Inspect imported records, translations, sources and image rights in the CMS before publication.

The importer is repeatable by slug/content ID and preserves `published + verified` as published. Other source records become `in_review`. It uploads only local files already marked `authorized`; all other images are skipped. It never invents missing facts or promotes a record that was awaiting review.

## Current source scope

See `DATA-MIGRATION-REPORT.md`. Do not claim all OTSM pages, providers, accommodation, restaurants or images have been inventoried. Recollect changing contacts, prices, hours, availability, events and coordinates before publishing them.
