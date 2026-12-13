# VISIT SAINTE-MARIE

Guide bilingue mobile-first de découverte de Nosy Boraha. Stack: Next.js App Router, React, TypeScript, Tailwind CSS 4 (tokens et styles dans `app/globals.css`), fichiers JSON, Vercel.

## Démarrer

```bash
npm install
npm run dev
```

Pages: accueil `/`, catalogue `/catalogue`, fiche `/fiche/[slug]`, carte `/carte`, favoris `/favoris`. Le choix de langue est disponible en haut de page. Les favoris sont conservés localement sur l'appareil, aucun compte n'est requis.

## Catalogue et validation OTSM

Le contenu éditorial est dans `data/`; `data/catalog.json` est le catalogue unifié. Chaque fiche conserve une URL source et son statut. Aucune fiche n'est marquée publiée: les contenus importés restent à revoir. Les chaînes anglaises sont des traductions de travail, en attente de révision par l'OTSM. Les coordonnées absentes ne sont ni déduites ni inventées.

Modifier une fiche en copiant la forme d'un élément existant. Utiliser un identifiant et un slug stables, conserver la source, laisser les champs inconnus vides et garder `status: "to_review"` tant qu'une vérification éditoriale n'a pas été effectuée. Ne passer à `published` qu'après validation humaine et passage de `verification.status` à `verified`.

```bash
npm run validate
```

La validation détecte les identifiants répétés, les statuts inconnus, les URLs sources absentes, les coordonnées partielles et les fiches publiques non vérifiées. Une version bilingue provisoire est affichée avec la fiche; le statut à vérifier reste visible.

## Audit et collecte

`migration/source-pages.json`, `source-images.json`, `migration-report.json`, `duplicate-report.json` et `missing-data-report.json` conservent les résultats de migration connus. L'état actuel est **partiel**: il ne constitue pas un inventaire complet de `saintemarie-tourisme.com`.

Un outil prudent de découverte est disponible dans `scripts/collect.ts`:

```bash
npm run collect
```

Il suit les liens internes accessibles, limite la cadence à une requête par 900 ms, fixe un maximum de pages (variable `COLLECT_MAX_PAGES`, 180 par défaut) et inventorie les URLs d'images sans télécharger les fichiers. Vérifier les règles d'accès et conditions du site avant exécution. Le statut d'autorisation de chaque image reste `unknown` jusqu'à confirmation. Le script remplace les rapports de pages, images et collecte par ses mesures réelles; archiver le rapport précédent dans Git avant nouvelle collecte.

## Images et identité visuelle

Le hero automatique et les fiches illustrées utilisent des photographies publiées sur les pages de lieux, de baleines, d'hébergement et de restauration du site OTSM. Les URLs et leurs pages d'origine sont consignées dans `migration/source-images.json`. Elles sont encore servies depuis le site source dans cette version; les droits et crédits des photographes restent à confirmer. Avant la mise en production, obtenir les autorisations nécessaires, copier les images autorisées dans `public/images/` et ajouter les crédits confirmés.

## Déploiement Vercel

1. Remplacer `https://visit-sainte-marie.example` dans `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` et `data/site.json` par le domaine validé par l'OTSM.
2. Relire contenu, traduction et droits photo avec l'OTSM.
3. Exécuter `npm run validate`, `npm run build`, puis connecter le dépôt à Vercel avec le preset Next.js.
4. Ajouter le domaine et générer le QR seulement après validation de l'URL canonique.

Le projet ne contient ni CMS fictif, ni stockage d'écriture sur le filesystem de Vercel, ni compte visiteur.
