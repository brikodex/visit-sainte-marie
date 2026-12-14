# Visit Sainte-Marie wireframes

## QR home `/`

```text
compact logo / language / menu
short island image + "What can I visit?" + search
four direct categories: places / experiences / stays / restaurants
published place cards with photo, name, known area and short copy
one link to the experience directory
compact OTSM and legal footer
```

On mobile, keep category links visible early. Do not insert newsletter, long introduction, rotating carousel, unapproved venues or empty editorial sections above the directory.

## Category directory

```text
breadcrumb
category title + one short explanation
search + result count computed from Supabase
published cards or a factual empty state
```

Each service type has a separate route. Only published records are queried.

## Place detail

```text
breadcrumb
approved cover or neutral photo fallback
place name + known zone
source-backed description
known contacts and location actions only
source page
```

## CMS

- Sign-in and password recovery.
- Dashboard with real content and media counts.
- Content list and bilingual editor.
- Review and publish actions with source, translation and image-rights checks.
- Media library with draft upload, alt/source/credit and explicit rights review.
- Menus, homepage sections and site-copy settings.
- User invitations and role management for the super administrator.
