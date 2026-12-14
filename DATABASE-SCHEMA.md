# Database schema

The initial schema is `supabase/migrations/202612130001_initial_cms.sql`.

## Tables

- `profiles`: auth user and role (`super_admin`, `publisher`, `editor`).
- `categories`: typed editorial taxonomy.
- `tourist_contents`: stable slug, type, publication state, location, contact and structured details.
- `content_translations`: one row per content and `fr`/`en`, with title, summary, rich description and translation status.
- `content_sources`: source URL and collection date for each record.
- `media_assets`: private Storage path, MIME and size, alternative text, credit, source, rights and review status.
- `content_media`: ordered cover/gallery relationship.
- `homepage_sections`, `navigation_items`, `site_settings`: editable public presentation.
- `content_revisions`, `activity_logs`: change history and editorial activity.

Coordinates must be both null or both present. Public content and translations are restricted by status and RLS. Admin counts are database counts, never placeholders.

## Workflow

`draft -> in_review -> approved -> published -> archived`. An editor can create and update draft/review content. A publisher or super administrator can approve translations and publish. Publication requires an approved French and English title and a source URL. An attached image must be published with `rights_status=authorized`.

## Storage

The `visitor-media` bucket is private. Uploads are limited to JPEG, PNG, WebP and AVIF, with a 12 MB maximum. A published media row with authorized rights permits short-lived signed reads. Upload paths begin with the uploader's auth user ID.

## First administrator

Create the initial account in Supabase Auth, then use the SQL in `supabase/bootstrap/first-super-admin.sql` after replacing its email placeholder. Other users can be invited from `/admin/utilisateurs`.
