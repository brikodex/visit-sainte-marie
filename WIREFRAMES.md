# VISIT SAINTE-MARIE — page wireframes

These are structural wireframes, not pixel mockups. They reflect the V3 page requirements while distinguishing what exists today from routes that need more reviewed content. Breakpoint rules and exact type/spacing tokens live in `DESIGN.md`.

## Shared frame

```text
DESKTOP
┌ brand ───────────── Discover · Experiences · Stays · Restaurants · Map ─ FR/EN · Search ┐
│                                    page content                                         │
└ OTSM/source links · practical routes · legal/contact                                     ┘

MOBILE
┌ brand                                                   language · menu (44×44) ┐
│ content at 20px side margin                                                       │
└ compact footer                                                                    ┘
```

The menu exposes primary categories directly. Use a list wherever a map or carousel is present so important information is not trapped in a visual control.

## Home `/` (implemented, initial V1)

```text
┌ shared header ────────────────────────────────────────────────────────┐
│ authentic photo · location kicker                                      │
│ editorial H1 · short destination intro                                  │
│ search field                                                            │
│ direct links: places / experiences / stays / food                       │
│ slide controls: previous · position · next · explicit pause/play        │
├────────────────────────────────────────────────────────────────────────┤
│ island introduction: short text  |  secondary photograph               │
│ featured listings: asymmetric lead + two supporting cards (if published)│
│ experience editorial band                                               │
│ photo category routes                                                   │
│ closing invitation → catalogue                                         │
└ footer ─────────────────────────────────────────────────────────────────┘
```

Mobile: image hero remains legible at 360–430px; title and search stack, category links wrap, listings become one or two columns only when text remains readable. Do not auto-advance slides.

## Catalogue `/catalogue` (implemented)

```text
┌ compact intro: category title · short explanation · search ────────────┐
│ available filters + computed published result count                    │
│ listing grid (photo, type, name, copy, known area, route)               │
│ empty state with clear reset action                                     │
│ optional map route                                                       │
└ footer ─────────────────────────────────────────────────────────────────┘
```

Desktop: 3 columns; tablet: 2; narrow phone: 1 or 2 according to content legibility. Only data-backed filters and records appear.

## Detail `/fiche/[slug]` (implemented)

```text
┌ breadcrumbs ───────────────────────────────────────────────────────────┐
│ lead photo / authorized gallery                                        │
│ type · name · save                                                      │
│ sourced description                                                     │
│ review/provenance notice                                                │
│ known location + directions (only with verified coordinates)            │
│ source page and image credit                                            │
│                                            contact panel: known actions │
└ footer ─────────────────────────────────────────────────────────────────┘
```

Mobile: single column, actions in the reading flow; no sticky panel may cover browser controls or body content.

## Map `/carte` (implemented as honest empty state)

```text
┌ title · explanation · filters ─────────────────────────────────────────┐
│ map with verified coordinate markers | complementary result list        │
│ selected marker preview → detail                                       │
│ empty or tile-error state → catalogue remains available                 │
└ footer ─────────────────────────────────────────────────────────────────┘
```

Until reviewed coordinates and a map implementation exist, retain the current explicit no-coordinate message and catalogue route; never place approximate markers.

## Favourites `/favoris` (implemented)

```text
┌ title and local-storage explanation ───────────────────────────────────┐
│ saved listing grid, each with remove action                             │
│ OR explicit empty state → catalogue                                     │
└ footer ─────────────────────────────────────────────────────────────────┘
```

## V3 route templates (not yet implemented)

Dedicated discovery/places/experiences/stays/restaurants/providers/guides/circuits/itineraries/practical-info/articles/about/legal/privacy pages should use the matching catalogue or editorial structure above. A route is ready only when it has reviewed source content, real actions, bilingual fallback and the necessary data model. Do not treat this wireframe as evidence those routes exist.

### Editorial page

```text
┌ breadcrumb · category · editorial title ───────────────────────────────┐
│ lead photograph + credit                                               │
│ 720px reading column: introduction, sections, sourced facts            │
│ related published content                                              │
└ footer ─────────────────────────────────────────────────────────────────┘
```

### Practical information page

```text
┌ title · brief introduction ────────────────────────────────────────────┐
│ topic navigation                                                       │
│ grouped, dated and sourced practical facts                              │
│ useful verified contacts and external links                            │
└ footer ─────────────────────────────────────────────────────────────────┘
```
