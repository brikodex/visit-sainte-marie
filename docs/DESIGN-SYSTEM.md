# Design system

`../DESIGN.md` is the canonical visual specification. This document records its implementation map; update the root design file first when rules change.

## CSS token map

| Product token | CSS custom property |
|---|---|
| Ocean Ink | `--color-ocean-ink` |
| Deep Lagoon | `--color-deep-lagoon` |
| Coral Clay | `--color-coral-clay` |
| Sand Paper | `--color-sand-paper` |
| Salt White | `--color-salt-white` |
| Driftwood | `--color-driftwood` |
| Muted Olive | `--color-muted-olive` |
| Text secondary | `--color-text-secondary` |
| Border | `--color-border` |
| Success / warning / error | `--color-success`, `--color-warning`, `--color-error` |
| Photo overlay | `--color-overlay` |

Type roles are editorial serif (`--font-editorial`) and interface sans (`--font-interface`). Spacing, typography, geometry, motion and responsive rules live in `DESIGN.md` and `app/globals.css`.

## Component inventory

| Component | Current implementation | Required behavior |
|---|---|---|
| Site header | `Header` in `components/guide.tsx` | Primary routes, FR/EN, mobile menu, visible focus |
| Search | `SearchBox` | Labeled input; submit opens catalogue query |
| Listing card | `Card` | Photo/provenance, type, name, short text, save/share |
| Home hero | `HeroSlider` | User-controlled slides; no automatic rotation |
| Category tile | Home category grid | Real destination imagery and direct category route |
| Detail contact panel | `Detail` | Render only known contact and location actions |
| Map empty/list state | `MapPage` | Never infer coordinates; retain catalogue access |
| Favourites | `Favourites` | Local storage, removal and empty state |
| Footer | `Footer` | Source, primary routes and OTSM contact |

States: default, hover, focus-visible and active for interactive controls; selected for saved/filter states; explicit empty/error states for data surfaces. Static JSON does not need loading skeletons.

## Current implementation notes

The current site is an initial V1 guide, not the full V3 route inventory. The existing category route is `/catalogue?type=…`; retain it until dedicated category pages have adequate reviewed data. Do not add placeholder routes that suggest unavailable content. Use `publicEntries()` as the only source for visitor-facing pages and metadata. The hero remains manually navigable; photographs still require rights clearance before production use.
