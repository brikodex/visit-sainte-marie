# Security model

- Supabase Auth email/password accounts are invited; public sign-up is not part of the visitor site.
- Every protected page and server action calls `requireAdmin` and checks a profile role.
- PostgreSQL RLS is enabled for every application table. Editors cannot publish or change rights; publishers can review and publish; only super administrators manage roles and sensitive settings.
- Draft content and unapproved translations are invisible to anonymous visitors. Public source URLs are available only for published records.
- Storage is private. Upload policies require an authenticated editorial role and a user-scoped object path. Only authorized, published media can receive a public visitor signed URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` is public by design. `SUPABASE_SECRET_KEY` is server-only; it must never use the `NEXT_PUBLIC_` prefix or be committed.
- Admin invitation and the one-time migration use the secret key. Normal content mutations use the authenticated user's session and RLS.
- Rich descriptions are displayed as text in the public interface until an allowlisted renderer is introduced; do not add `dangerouslySetInnerHTML` for editor content.
- Validate file type, size, metadata and source before approval. The CMS records photo credit and rights even where the visitor design does not print a credit over the image.

Review policies whenever a schema or role changes. Never run a privileged migration against production without reviewing its target project.
