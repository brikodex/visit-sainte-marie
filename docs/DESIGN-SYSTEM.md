# Direction visuelle

Magazine de destination éditorial: ivoire papier, vert profond de lagon et accent cuivre, serif à contraste doux pour les titres et sans serif discrète pour la navigation. Les numéros, repères cartographiques, espaces blancs et compositions photo asymétriques donnent la hiérarchie sans chrome d'application touristique générique.

## Tokens

- `--paper: #fbfaf6` et `--cream: #f4f3ed`: fonds chauds.
- `--deep: #113e39`, `--green: #176357`: identité et actions.
- `--copper: #be795c`: repères et états à vérifier.
- `--serif`: Playfair Display; `--sans`: DM Sans.
- Icônes: Lucide React, avec libellés accessibles.

## Composants

En-tête fixe, fiche-listing asymétrique, barre de recherche, bannière éditoriale, indicateur de provenance, boutons d'action et pied de page. La mise en page se réduit à deux colonnes puis une colonne sur petits écrans; les cibles d'interaction restent tactiles. La préférence de mouvement du navigateur est respectée par défaut, les animations sont limitées à des transitions courtes.

## Imagerie

Le hero automatique et les fiches illustrées utilisent des photographies réellement publiées sur les pages OTSM associées aux lieux, baleines, hébergements et restaurants. Le fichier `migration/source-images.json` donne les URLs et pages sources. Les images sont encore chargées depuis le site source; les droits et crédits photographiques sont inconnus. Les obtenir et les installer localement après accord avant une mise en production.
