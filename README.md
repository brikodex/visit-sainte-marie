# VISIT SAINTE-MARIE

Guide bilingue mobile-first de Nosy Boraha. Stack : Next.js App Router, React, TypeScript, Tailwind CSS 4, JSON versionné et Vercel.

## Démarrer

```bash
npm install
npm run dev
```

Routes disponibles : `/`, `/decouvrir`, `/lieux`, `/experiences`, `/hebergements`, `/restaurants`, `/prestataires`, `/guides`, `/circuits`, `/itineraires`, `/informations-pratiques`, `/articles`, `/catalogue`, `/carte`, `/favoris` et `/fiche/[slug]`.

Les favoris et la langue sont conservés localement. Aucun compte n’est requis.

## Catalogue et publication

`data/catalog.json` est le catalogue unifié. Chaque entrée conserve une source, un statut de revue et un statut de droits image. Seules les fiches `published` avec `verification.status: verified` sont exposées dans les pages publiques et le sitemap.

Les 10 fiches actuelles sont en révision. Les champs inconnus restent vides : aucune coordonnée, heure, tarif, disponibilité ou traduction provisoire ne doit être présentée comme vérifiée.

Afficher une photo uniquement lorsque ses droits sont autorisés, son crédit confirmé et son fichier approuvé stocké dans `public/images/`. Les URL et pages sources inventoriées restent dans `migration/source-images.json`. Aucune image à droits inconnus n’est affichée.

Exécuter `npm run validate` après une modification de données, puis `npm run build` avant une publication.

## Collecte

Le rapport de migration est partiel et ne constitue pas un inventaire complet du site OTSM. `npm run collect` effectue une découverte à cadence limitée, sans télécharger les photos ni importer automatiquement les fiches. Vérifier les conditions et les règles d’accès du site source avant toute collecte. Archiver les rapports précédents avant de régénérer les inventaires.

## Design et architecture

`DESIGN.md` fixe les règles visuelles. `AGENTS.md` fixe les conventions techniques. `WIREFRAMES.md` distingue les pages existantes des gabarits qui attendent du contenu vérifié. Unslop sert à relire les textes ; Awesome DESIGN.md sert de référence documentaire sans copier une identité de marque.

## Déploiement

Définir `NEXT_PUBLIC_SITE_URL` avec le domaine confirmé par l’OTSM. Tant que le domaine est inconnu, la valeur de secours `.example` ne convient pas à la diffusion. Faire relire le contenu, les traductions, les droits image et les mentions légales par l’OTSM avant la publication publique.
