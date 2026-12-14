# Data migration report

## Current local catalogue

The local catalogue contains 10 records. Five are marked published and editorially verified in the source JSON; five are marked for review. These numbers describe this repository snapshot only, not the complete OTSM directory.

Records retain their source URL, collection date where available, bilingual text, review status, image rights state, and known location/contact fields. Missing fields remain empty.

## Import behavior

`scripts/import_catalog_to_supabase.py` transfers the repository catalogue and any local image explicitly marked authorized. It preserves reviewed publication states and imports all other records as private review items. It is not run automatically at build time.

## Known limits

- The source-site inventory is partial.
- Some candidate venues and attractions lack confirmed contacts, coordinates or practical details.
- Photo rights must be confirmed per asset; an image being visible on the OTSM site is not proof of a reuse license.
- Review status in the source JSON should be checked against the current OTSM editorial approval before a production import.

## Completion evidence

After an import, record the destination Supabase project, import date, counts by workflow state, count of authorized images, skipped items and reviewer. Do not put credentials in this report.
