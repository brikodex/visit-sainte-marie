# VISIT SAINTE-MARIE
## PRODUCT REQUIREMENTS DOCUMENT (PRD)
### Version 5.0 — Spécification complète pour développement avec Codex

**Projet :** Plateforme digitale de découverte et de promotion touristique de Sainte-Marie (Nosy Boraha), Madagascar  
**Porteur du projet :** Office du Tourisme de Sainte-Marie (OTSM)  
**Produit :** Visit Sainte-Marie  
**Langues :** Français / Anglais  
**Hébergement :** Vercel  
**Base de données :** Supabase PostgreSQL  
**Stockage des médias :** Supabase Storage  
**Application :** Site web public + tableau de bord d'administration intégré  
**Approche :** Mobile-first, CMS-first, API-driven, responsive et évolutive.

---

# 1. VISION DU PRODUIT

## 1.1 Présentation

VISIT SAINTE-MARIE est une plateforme numérique touristique destinée à faire découvrir, promouvoir et valoriser la destination Sainte-Marie (Nosy Boraha), à Madagascar.

La plateforme doit permettre aux visiteurs de découvrir facilement les richesses naturelles, culturelles et touristiques de l'île : plages, mer turquoise, paysages, activités, expériences, sites touristiques, hébergements, restaurants, prestataires et informations pratiques.

Le site doit être accessible directement depuis un smartphone, notamment après le scan d'un QR Code installé au comptoir de l'Office du Tourisme de Sainte-Marie.

Aucune installation d'application ni création de compte ne doit être nécessaire pour consulter les informations publiques.

VISIT SAINTE-MARIE doit devenir une vitrine numérique de référence pour la destination.

## 1.2 Vision

Créer une expérience touristique digitale premium, immersive et accessible qui retranscrit la beauté de Sainte-Marie et facilite la découverte de l'île.

Le site doit donner envie de :
- Découvrir les plages et les eaux turquoise.
- Explorer les paysages naturels.
- Visiter les lieux emblématiques.
- Découvrir les activités et expériences locales.
- Trouver un hébergement ou un restaurant.
- Identifier les prestataires et les guides.
- Préparer ses déplacements.
- Découvrir la culture et les événements de l'île.

## 1.3 Objectifs principaux

1. Centraliser les informations touristiques de Sainte-Marie.
2. Valoriser les acteurs touristiques locaux.
3. Faciliter l'accès à l'information depuis un smartphone.
4. Améliorer la visibilité numérique de la destination.
5. Présenter une expérience touristique moderne et professionnelle.
6. Permettre à l'OTSM de gérer son contenu sans intervention technique.
7. Faciliter l'actualisation des informations.
8. Construire une base de données touristique structurée et réutilisable.

## 1.4 Publics cibles

- Touristes nationaux.
- Touristes internationaux.
- Voyageurs indépendants.
- Familles et couples.
- Voyageurs intéressés par la nature et les activités nautiques.
- Professionnels du tourisme.
- Hébergeurs, restaurateurs et prestataires locaux.
- Office du Tourisme et partenaires institutionnels.

---

# 2. PRINCIPES FONDAMENTAUX

Les principes suivants sont obligatoires.

### 2.1 Exactitude des informations

Ne jamais inventer :
- Des établissements.
- Des coordonnées.
- Des tarifs.
- Des horaires.
- Des distances.
- Des avis clients.
- Des notes.
- Des disponibilités.
- Des services.
- Des événements.
- Des témoignages.

Lorsqu'une information n'est pas disponible, elle doit être omise ou clairement signalée comme non renseignée.

### 2.2 Validation éditoriale

Toute information importée ou créée doit pouvoir être vérifiée et validée avant publication.

### 2.3 Administration sans code

Les contenus, photographies, traductions, menus, pages et sections éditoriales du site doivent être modifiables depuis le tableau de bord.

Une modification de contenu ne doit jamais nécessiter une modification du code source ni un nouveau déploiement.

### 2.4 Architecture durable

Les données de production doivent être stockées dans Supabase PostgreSQL et les médias dans Supabase Storage.

Ne pas utiliser de fichiers JSON locaux, de stockage temporaire ou du système de fichiers Vercel comme CMS de production.

### 2.5 Séparation des responsabilités

Distinguer clairement :
- Le site public.
- Le tableau de bord.
- Les données.
- Les médias.
- Les règles de publication.
- Les droits des utilisateurs.

---

# 3. DIRECTION ARTISTIQUE ET DESIGN SYSTEM

## 3.1 Concept graphique

**Nom de la direction artistique : PREMIUM ISLAND ESCAPE**

L'identité visuelle doit retranscrire :
- Le bleu turquoise et la transparence de la mer.
- Le sable clair et les plages.
- La végétation tropicale.
- La lumière naturelle de l'océan Indien.
- L'atmosphère paisible et authentique de Sainte-Marie.

Le site doit évoquer un magazine de voyage haut de gamme associé à une expérience touristique digitale contemporaine.

Le résultat attendu est lumineux, immersif, élégant, chaleureux et moderne.

Les photographies authentiques de Sainte-Marie doivent occuper une place centrale dans l'expérience.

## 3.2 Palette de couleurs officielle

| Nom | HEX | Utilisation |
|---|---|---|
| Ocean Turquoise | #20B8B0 | Identité principale, accents et éléments interactifs |
| Lagoon Blue | #087F8C | Boutons principaux, liens actifs |
| Deep Ocean | #123D4A | Titres, textes foncés, footer |
| Tropical Teal | #176B68 | Sections secondaires et éléments naturels |
| Seafoam | #DDF4EF | Fonds doux et encarts |
| Beach Sand | #F2E5CE | Fonds éditoriaux alternatifs |
| Warm Ivory | #FAF8F2 | Fond principal |
| Pure White | #FFFFFF | Surfaces et textes sur fonds sombres |
| Sunset Coral | #E9876B | Accents secondaires |
| Palm Green | #607B58 | Éléments liés à la nature |

### Variables CSS

```css
:root {
  --color-ocean-turquoise: #20B8B0;
  --color-lagoon-blue: #087F8C;
  --color-deep-ocean: #123D4A;
  --color-tropical-teal: #176B68;
  --color-seafoam: #DDF4EF;
  --color-beach-sand: #F2E5CE;
  --color-warm-ivory: #FAF8F2;
  --color-white: #FFFFFF;
  --color-sunset-coral: #E9876B;
  --color-palm-green: #607B58;

  --color-text-primary: #123D4A;
  --color-text-secondary: #425B62;
  --color-text-muted: #586C70;
  --color-border: #E4E7E3;
  --color-surface: #FFFFFF;
  --color-background: #FAF8F2;

  --font-display: "Cormorant Garamond", serif;
  --font-body: "Manrope", sans-serif;
}
```

### Règles d'utilisation

- Utiliser Warm Ivory comme fond principal.
- Utiliser le turquoise pour identifier visuellement la destination.
- Utiliser Lagoon Blue pour les actions principales.
- Utiliser Deep Ocean pour garantir une excellente lisibilité.
- Réserver Sunset Coral aux accents ponctuels.
- Ne pas utiliser toutes les couleurs avec la même intensité.
- Ne pas placer de texte important sur un fond turquoise clair sans vérifier le contraste.
- Ne pas utiliser de turquoise fluorescent.
- Les photographies doivent rester naturelles.

La palette doit rester cohérente sur le site public et dans le tableau de bord.

## 3.3 Typographie

Deux familles typographiques principales.

### Titres : Cormorant Garamond

Usage :
- Titres principaux.
- Titres de pages éditoriales.
- Titres de destination.
- Titres des sections photographiques.
- Accroches.

Graisses : 500, 600 et 700.

### Interface et textes : Manrope

Usage :
- Paragraphes.
- Navigation.
- Boutons.
- Formulaires.
- Filtres.
- Fiches touristiques.
- Informations pratiques.
- Administration.

Graisses : 400, 500, 600 et 700.

Ne pas ajouter d'autres familles typographiques sans justification.

## 3.4 Échelle typographique

### Desktop

| Élément | Taille |
|---|---:|
| H1 principal | 64–80 px |
| H2 | 42–52 px |
| H3 | 30–36 px |
| H4 | 22–26 px |
| Texte courant | 17–18 px |
| Texte secondaire | 15–16 px |
| Navigation | 15–16 px |
| Boutons | 15–17 px |
| Métadonnées | 14 px minimum |

### Mobile

| Élément | Taille |
|---|---:|
| H1 | 40–48 px |
| H2 | 32–38 px |
| H3 | 25–30 px |
| H4 | 20–23 px |
| Texte courant | 16–17 px |
| Texte secondaire | 15 px minimum |
| Navigation | 15–16 px |
| Boutons | 15–16 px |
| Métadonnées | 14 px minimum |

### Lisibilité obligatoire

- Aucun texte informatif inférieur à 14 px.
- Paragraphes de préférence à 16 px minimum.
- Line-height des paragraphes : 1.6 à 1.75.
- Line-height des titres : 1.1 à 1.2.
- Largeur des paragraphes maîtrisée.
- Contraste conforme WCAG 2.2 AA.
- Ne pas réduire automatiquement les textes pour faire tenir davantage de contenu.
- Éviter les textes gris trop pâles.
- Éviter les longues lignes de texte sur desktop.
- Utiliser des espacements suffisants entre les éléments.

## 3.5 Photographie

Les photographies sont prioritaires.

Catégories visuelles :
1. Plages et lagons.
2. Île aux Nattes.
3. Paysages côtiers.
4. Cocotiers et végétation.
5. Activités nautiques.
6. Observation de la nature.
7. Patrimoine et culture.
8. Villages et vie locale.
9. Hébergements.
10. Restaurants et gastronomie.

Exigences :
- Images authentiques de Sainte-Marie.
- Haute résolution.
- Recadrage adapté aux différents écrans.
- Optimisation des formats.
- Pas de filtres artificiels excessifs.
- Pas de stock photos génériques présentées comme des photographies locales.
- Conservation de la provenance et des droits d'utilisation.

## 3.6 Composants visuels

### Navigation

- Navigation flottante au-dessus du Hero.
- État transparent sur la première section.
- État Warm Ivory après défilement.
- Logo visible.
- Navigation desktop lisible.
- Menu mobile accessible.
- Contrôle de langue FR / EN.

### Boutons

- Hauteur minimale : 48 px.
- Zones tactiles d'au moins 44 × 44 px.
- Bouton principal Lagoon Blue avec texte blanc.
- Bouton secondaire avec bordure Deep Ocean.
- Bouton sur image sombre : fond blanc et texte Deep Ocean.
- États hover, focus, active et disabled.

### Cartes

- Images de grande qualité.
- Titres lisibles.
- Coins de 10 à 16 px.
- Ombres discrètes.
- Pas de cartes répétitives inutiles.
- Pas de fausses évaluations.

### Animations

- Animations courtes et discrètes.
- Transitions de 150 à 300 ms.
- Aucun autoplay agressif.
- Respect de prefers-reduced-motion.
- Pas d'effets lumineux ou de dégradés artificiels.

## 3.7 Responsive design

Tester au minimum :
- 360 px.
- 390 px.
- 768 px.
- 1024 px.
- 1440 px.
- 1920 px.

Priorité mobile-first.

---

# 4. PÉRIMÈTRE FONCTIONNEL

## 4.1 Site public

Le site public permet de :
- Découvrir la destination.
- Consulter les pages touristiques.
- Rechercher des établissements.
- Filtrer les activités.
- Consulter une carte.
- Découvrir des circuits.
- Enregistrer des favoris localement.
- Partager des pages.
- Consulter les informations pratiques.
- Changer de langue.
- Contacter directement les établissements lorsque les coordonnées sont disponibles.

## 4.2 Tableau de bord

L'administration permet de :
- Gérer les contenus.
- Gérer les photographies.
- Gérer les traductions.
- Gérer les pages.
- Gérer les sections de la page d'accueil.
- Gérer les menus.
- Gérer le référencement SEO.
- Gérer les utilisateurs et permissions.
- Gérer les publications.
- Prévisualiser les contenus.
- Consulter les historiques.
- Suivre les modifications.

## 4.3 Hors périmètre V1

Ne pas développer dans la première version :
- Paiement en ligne.
- Réservation d'hébergement.
- Réservation de restaurant.
- Marketplace transactionnelle.
- Gestion des disponibilités.
- Vente de billets.
- Espace membre touristique.
- Application mobile native.
- Messagerie interne.
- Système de notation ou d'avis clients non vérifiés.

Prévoir une architecture permettant des extensions futures sans développer prématurément ces fonctionnalités.

---

# 5. ARCHITECTURE TECHNIQUE

## 5.1 Stack obligatoire

| Couche | Technologie |
|---|---|
| Framework | Next.js |
| Langage | TypeScript strict |
| Interface | React |
| Styles | Tailwind CSS |
| Icônes | Lucide React |
| Base de données | Supabase PostgreSQL |
| Authentification | Supabase Auth |
| Stockage média | Supabase Storage |
| Validation | Zod |
| Formulaires | React Hook Form |
| Éditeur riche | Tiptap |
| Graphiques admin | Recharts |
| Cartographie | Leaflet + OpenStreetMap |
| Tests unitaires | Vitest |
| Tests interface | Playwright |
| Hébergement | Vercel |
| Versionnement | Git |

Ne pas introduire Laravel, Filament, Electron ou une deuxième architecture backend.

## 5.2 Architecture logique

```text
VISIT SAINTE-MARIE
│
├── PUBLIC WEBSITE
│   ├── Homepage
│   ├── Destination
│   ├── Tourist Sites
│   ├── Experiences
│   ├── Accommodation
│   ├── Restaurants
│   ├── Providers
│   ├── Guides
│   ├── Circuits
│   ├── Events
│   ├── News
│   ├── Practical Information
│   └── Search
│
├── ADMIN DASHBOARD
│   ├── Authentication
│   ├── Dashboard
│   ├── Content Management
│   ├── Media Library
│   ├── Translation Management
│   ├── Homepage Builder
│   ├── Navigation Management
│   ├── SEO Management
│   ├── User Management
│   ├── Publication Workflow
│   ├── Revision History
│   └── Settings
│
├── NEXT.JS APPLICATION
│   ├── App Router
│   ├── Server Components
│   ├── Server Actions / Route Handlers
│   ├── Validation
│   └── Business Logic
│
└── SUPABASE
    ├── PostgreSQL
    ├── Authentication
    ├── Storage
    ├── Row Level Security
    └── Database Migrations
```

## 5.3 Architecture de données

- Les contenus sont enregistrés dans PostgreSQL.
- Les fichiers sont enregistrés dans Supabase Storage.
- Les relations entre contenus et médias sont stockées en base.
- Les traductions sont enregistrées séparément ou dans des structures multilingues validées.
- Les brouillons ne doivent jamais apparaître sur le site public.
- Les contenus publiés sont accessibles selon les règles de visibilité.
- Les mises à jour doivent être visibles sans nouveau déploiement.

## 5.4 Environnements

Prévoir :
- Développement local.
- Environnement de test/staging.
- Production.

Utiliser des variables d'environnement distinctes.

Variables principales :

```env
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```

La clé service role ne doit jamais être exposée au navigateur.

Créer un fichier `.env.example` sans secrets.

---

# 6. STRUCTURE DU SITE PUBLIC

## 6.1 Navigation principale

Menu proposé :

- Accueil
- Découvrir Sainte-Marie
- À voir
- À faire
- Où dormir
- Où manger
- Prestataires
- Infos pratiques

Éléments complémentaires :
- Recherche.
- Sélecteur FR / EN.
- Accès aux favoris.
- Bouton de contact OTSM si nécessaire.

Le menu doit être modifiable depuis le tableau de bord.

## 6.2 Page d'accueil

La page d'accueil est la vitrine principale.

### Section 1 — Hero immersif

Contenu :
- Grande photographie ou vidéo optimisée de Sainte-Marie.
- Titre éditorial.
- Accroche.
- Bouton de découverte.
- Accès à la recherche.

Le visuel doit évoquer immédiatement la mer turquoise et la beauté naturelle de l'île.

Le contenu du Hero doit être administrable :
- Image desktop.
- Image mobile.
- Texte FR.
- Texte EN.
- Bouton.
- Lien.
- Position du texte.
- Voile de contraste.
- Ordre d'affichage.

### Section 2 — Introduction à la destination

Présentation éditoriale de Sainte-Marie.

Contenu :
- Titre.
- Description.
- Photographie.
- Lien vers la page destination.

### Section 3 — Découvrir les incontournables

Présentation des sites touristiques sélectionnés.

Exemples de contenus à vérifier :
- Cimetière des Pirates.
- Église Saint-Joseph d'Ambodifotatra.
- Baie d'Ampanihy.
- Piscines Naturelles.
- Cascades d'Ankirihiry.
- Cascades d'Antanandava.

Ces noms sont des candidats à la migration, pas une validation automatique de toutes leurs informations.

### Section 4 — Expériences

Présenter les activités et expériences disponibles :
- Activités nautiques.
- Découverte de la nature.
- Balades.
- Excursions.
- Culture.
- Gastronomie.

Afficher uniquement les activités réellement renseignées et validées.

### Section 5 — Les plages et paysages

Section photographique immersive.

Privilégier les compositions panoramiques, les grandes photographies et les mises en page éditoriales.

### Section 6 — Où dormir

Sélection d'hébergements publiés.

Chaque établissement renvoie vers sa fiche.

### Section 7 — Où manger

Sélection de restaurants et établissements de restauration.

### Section 8 — Circuits et découvertes

Présenter des itinéraires éditorialisés, avec les informations disponibles.

### Section 9 — Actualités et événements

Présenter les actualités publiées et les événements futurs validés.

Ne pas afficher automatiquement les événements anciens comme événements à venir.

### Section 10 — Appel à découvrir

Section éditoriale de fin de page.

### Section 11 — Footer

Informations :
- Logo.
- Présentation OTSM.
- Navigation.
- Contact.
- Réseaux sociaux.
- Mentions légales.
- Politique de confidentialité.
- Crédits photographiques.
- Sélecteur de langue.

Toutes les sections de la page d'accueil doivent être administrables.

## 6.3 Page destination

Route :

`/[locale]/destination`

Contenu :
- Présentation de Sainte-Marie.
- Histoire et identité.
- Géographie.
- Villages et zones.
- Paysages.
- Galerie.
- Informations générales.
- Liens vers les pages touristiques.

## 6.4 Sites touristiques

Routes :

`/[locale]/a-voir`

`/[locale]/a-voir/[slug]`

Fonctionnalités :
- Liste des sites.
- Recherche.
- Filtres.
- Catégories.
- Carte.
- Galerie.
- Fiche détaillée.

Champs d'une fiche :
- Nom.
- Slug.
- Description courte.
- Description complète.
- Catégorie.
- Localisation.
- Coordonnées GPS.
- Adresse ou zone.
- Galerie.
- Image principale.
- Informations pratiques.
- Conseils de visite.
- Accessibilité si connue.
- Durée de visite si vérifiée.
- Tarifs si vérifiés.
- Sources.
- Statut.
- Traductions.
- SEO.

## 6.5 Expériences et activités

Routes :

`/[locale]/experiences`

`/[locale]/experiences/[slug]`

Catégories :
- Mer et activités nautiques.
- Nature.
- Culture.
- Gastronomie.
- Aventure.
- Découverte locale.

Champs :
- Nom.
- Description.
- Catégorie.
- Images.
- Prestataire associé.
- Zone.
- Durée si connue.
- Informations pratiques.
- Coordonnées de contact si disponibles.
- Conditions particulières.
- Langues proposées si confirmées.
- Traductions.
- SEO.

## 6.6 Hébergements

Routes :

`/[locale]/hebergements`

`/[locale]/hebergements/[slug]`

Filtres :
- Zone.
- Type d'hébergement.
- Services confirmés.
- Fourchette de prix uniquement si les tarifs sont actualisés et vérifiés.

Champs :
- Nom.
- Description.
- Type.
- Adresse.
- Localisation.
- Téléphone.
- WhatsApp.
- Email.
- Site web.
- Réseaux sociaux.
- Images.
- Services.
- Informations pratiques.
- Tarifs vérifiés.
- Source.
- Date de vérification.
- Traductions.
- SEO.

Ne pas afficher de prix supposés.

## 6.7 Restaurants

Routes :

`/[locale]/restaurants`

`/[locale]/restaurants/[slug]`

Champs :
- Nom.
- Description.
- Adresse.
- Localisation.
- Téléphone.
- WhatsApp.
- Email.
- Site web.
- Horaires vérifiés.
- Type de restauration.
- Spécialités confirmées.
- Photos.
- Source.
- Date de vérification.
- Traductions.
- SEO.

## 6.8 Prestataires touristiques

Routes :

`/[locale]/prestataires`

`/[locale]/prestataires/[slug]`

Catégories :
- Transport.
- Excursions.
- Guides.
- Activités.
- Services touristiques.
- Autres catégories administrables.

Champs :
- Nom.
- Description.
- Catégorie.
- Contact.
- Localisation.
- Zone d'intervention.
- Services.
- Galerie.
- Langues proposées si confirmées.
- Liens externes.
- Source.
- Statut de validation.
- Traductions.

## 6.9 Guides

Routes :

`/[locale]/guides`

`/[locale]/guides/[slug]`

Champs :
- Nom.
- Présentation.
- Photo si disponible.
- Contact public si autorisé.
- Langues.
- Spécialités.
- Zones d'intervention.
- Services.
- Sources.
- Validation.

## 6.10 Circuits touristiques

Routes :

`/[locale]/circuits`

`/[locale]/circuits/[slug]`

Champs :
- Titre.
- Introduction.
- Description.
- Durée estimée si vérifiée.
- Difficulté si connue.
- Étapes.
- Carte.
- Images.
- Conseils.
- Informations pratiques.
- Sources.
- Traductions.

Un circuit peut regrouper plusieurs sites touristiques et expériences.

## 6.11 Événements

Routes :

`/[locale]/evenements`

`/[locale]/evenements/[slug]`

Champs :
- Nom.
- Description.
- Date de début.
- Date de fin.
- Lieu.
- Organisateur.
- Contact.
- Affiche.
- Galerie.
- Lien officiel.
- Statut.
- Traductions.

Les événements passés doivent être séparés des événements à venir.

## 6.12 Actualités

Routes :

`/[locale]/actualites`

`/[locale]/actualites/[slug]`

Champs :
- Titre.
- Résumé.
- Contenu.
- Image principale.
- Galerie.
- Auteur.
- Date de publication.
- Catégorie.
- Statut.
- Traductions.
- SEO.

## 6.13 Informations pratiques

Route :

`/[locale]/informations-pratiques`

Catégories :
- Accès à Sainte-Marie.
- Transport.
- Déplacements.
- Santé et sécurité.
- Services utiles.
- Argent et paiements.
- Communication et Internet.
- Conseils aux visiteurs.
- Contacts utiles.

Les informations sensibles ou susceptibles de changer doivent être datées et vérifiées avant publication.

## 6.14 Recherche globale

La recherche doit couvrir :
- Sites touristiques.
- Expériences.
- Hébergements.
- Restaurants.
- Prestataires.
- Guides.
- Circuits.
- Actualités.

Fonctionnalités :
- Recherche par nom.
- Recherche par description.
- Recherche par catégorie.
- Résultats pertinents.
- Filtres.
- État vide explicite.
- Gestion des accents et de la casse.
- Recherche mobile ergonomique.

## 6.15 Carte interactive

Utiliser Leaflet et OpenStreetMap.

Fonctionnalités :
- Afficher les contenus disposant de coordonnées GPS validées.
- Filtres par catégorie.
- Marqueurs différenciés.
- Ouverture d'une fiche depuis un marqueur.
- Zoom et déplacement.
- Affichage mobile adapté.

Ne jamais déduire ou inventer des coordonnées GPS.

## 6.16 Favoris

Les visiteurs peuvent enregistrer localement :
- Sites touristiques.
- Expériences.
- Hébergements.
- Restaurants.
- Circuits.

Utiliser localStorage.

Aucun compte utilisateur n'est nécessaire.

Afficher une page de favoris avec suppression individuelle et état vide.

## 6.17 Partage

Permettre le partage via :
- Web Share API.
- Copie du lien.
- Lien direct vers la fiche.

Prévoir un fallback si Web Share API n'est pas disponible.

---

# 7. INTERNATIONALISATION

## 7.1 Langues

Deux langues obligatoires :
- Français : fr.
- Anglais : en.

## 7.2 Comportement

- Le visiteur peut changer de langue.
- La langue choisie est conservée localement.
- Les URL sont localisées.
- Le contenu possède des traductions indépendantes.
- Ne pas traduire automatiquement un contenu sans validation éditoriale.
- Une traduction manquante doit être signalée à l'administration.

## 7.3 Structure URL

```text
/fr/
/en/

/fr/destination
/en/destination

/fr/a-voir
/en/places-to-visit

/fr/hebergements
/en/accommodation
```

Prévoir hreflang et canonical.

## 7.4 Administration des traductions

Pour chaque contenu :
- État de la traduction FR.
- État de la traduction EN.
- Dernière modification.
- Auteur.
- Possibilité de modifier séparément chaque langue.
- Indication de traduction manquante.

---

# 8. TABLEAU DE BORD D'ADMINISTRATION

## 8.1 Accès

Route :

`/admin`

Le tableau de bord est privé.

Aucun visiteur public ne doit pouvoir y accéder sans authentification.

## 8.2 Authentification

Utiliser Supabase Auth.

Fonctionnalités :
- Connexion par email et mot de passe.
- Déconnexion.
- Réinitialisation de mot de passe.
- Gestion de session.
- Protection des routes.
- Contrôle de rôle.
- Expiration et renouvellement de session.

Pas d'inscription publique.

Les comptes sont créés ou invités par un administrateur autorisé.

## 8.3 Rôles

### Super Admin

- Accès complet.
- Gestion des utilisateurs.
- Gestion des rôles.
- Gestion des paramètres.
- Gestion des contenus.
- Gestion des médias.
- Publication.
- Historique.
- Configuration.

### Éditeur

- Création de contenu.
- Modification de contenu.
- Gestion des médias.
- Gestion des traductions.
- Prévisualisation.
- Soumission pour validation.
- Pas de gestion des rôles.

### Éditeur / Publisher

- Création et modification.
- Validation éditoriale.
- Publication et dépublication.
- Gestion des contenus autorisés.

Les permissions doivent être vérifiées côté serveur et dans les politiques RLS.

## 8.4 Dashboard principal

Afficher :
- Nombre de contenus publiés.
- Nombre de brouillons.
- Contenus en attente de validation.
- Contenus nécessitant une traduction.
- Médias enregistrés.
- Dernières modifications.
- Activité récente.
- Raccourcis vers les actions courantes.

Les statistiques doivent provenir de vraies données.

Ne jamais afficher des chiffres fictifs.

## 8.5 Gestion des contenus

Chaque type de contenu doit disposer :
- D'une liste.
- D'une recherche.
- De filtres.
- D'une création.
- D'une édition.
- D'une prévisualisation.
- D'une publication.
- D'une dépublication.
- D'une suppression contrôlée.

Actions en masse uniquement lorsqu'elles sont sûres et autorisées.

## 8.6 Éditeur de contenu

Utiliser Tiptap.

Fonctionnalités :
- Texte.
- Titres.
- Paragraphes.
- Gras.
- Italique.
- Listes.
- Liens.
- Citations.
- Images intégrées si nécessaire.
- Gestion des blocs.
- Nettoyage et validation du contenu.

Prévoir un aperçu fidèle du rendu public.

## 8.7 Workflow éditorial

Statuts :
- Draft.
- In Review.
- Approved.
- Scheduled.
- Published.
- Archived.

Règles :
- Un brouillon n'est jamais public.
- Une publication nécessite les permissions correspondantes.
- Un contenu programmé devient public à la date prévue.
- Un contenu archivé n'est plus affiché dans les listes publiques.
- Les changements importants sont journalisés.

Prévoir une tâche planifiée sécurisée pour les publications programmées, avec une exécution idempotente.

## 8.8 Gestion de la page d'accueil

Le tableau de bord doit permettre :
- D'activer ou désactiver une section.
- De modifier son titre.
- De modifier sa description.
- De choisir ses contenus.
- De choisir ses images.
- De modifier son ordre.
- De modifier ses liens.
- De gérer ses versions FR / EN.
- De prévisualiser le résultat.

Ne pas coder en dur les sections de la page d'accueil.

## 8.9 Gestion des menus

Permettre :
- Création de menus.
- Modification.
- Suppression.
- Réorganisation.
- Ajout de liens internes.
- Ajout de liens externes.
- Activation / désactivation.
- Traduction des libellés.

Les menus publics sont chargés depuis la base de données.

## 8.10 Paramètres généraux

Permettre la gestion de :
- Nom du site.
- Logo.
- Favicon.
- Description.
- Contact OTSM.
- Téléphone.
- Email.
- Réseaux sociaux.
- Adresse.
- Coordonnées GPS si validées.
- Langues.
- Informations légales.
- Paramètres SEO globaux.

---

# 9. MÉDIATHÈQUE

La médiathèque est un module central.

## 9.1 Fonctionnalités

- Import d'images.
- Import multiple.
- Prévisualisation.
- Recherche.
- Filtrage.
- Organisation.
- Association à des contenus.
- Gestion des galeries.
- Remplacement d'image.
- Réorganisation des galeries.
- Suppression sécurisée.

## 9.2 Métadonnées obligatoires

Chaque média doit pouvoir enregistrer :
- Nom du fichier.
- Nom affiché.
- Texte alternatif.
- Légende.
- Description.
- Crédit photographique.
- Auteur ou photographe.
- Source.
- URL source si applicable.
- Statut des droits.
- Type de licence ou autorisation.
- Date d'import.
- Dimensions.
- Format.
- Taille.
- Utilisateur importateur.

## 9.3 Gestion des droits

Statuts :
- Pending Verification.
- Authorized.
- Restricted.
- Rejected.

Un média dont les droits sont inconnus ne doit pas être publié sans validation.

Ne pas supposer que les photographies du site source sont libres de droits.

## 9.4 Stockage

Utiliser Supabase Storage.

Bucket :
`visit-media`

Organisation possible :

```text
visit-media/
  destination/
  tourist-sites/
  experiences/
  accommodation/
  restaurants/
  providers/
  guides/
  circuits/
  events/
  news/
  homepage/
  branding/
```

Les références de stockage sont enregistrées dans la base de données.

Ne pas dépendre de chemins de fichiers locaux.

## 9.5 Optimisation

- Formats WebP ou AVIF lorsque possible.
- Compression adaptée.
- Tailles responsive.
- Lazy loading.
- Dimensions réservées pour éviter les décalages de mise en page.
- Image de remplacement.
- Génération ou livraison de variantes optimisées.

## 9.6 Protection

- Vérification du type MIME.
- Vérification de l'extension.
- Limitation de taille configurable.
- Noms de fichiers sécurisés.
- Validation côté serveur.
- Autorisations d'accès.
- Suppression protégée si le média est utilisé.

La suppression d'un média associé à un contenu doit être bloquée ou nécessiter son remplacement préalable.

---

# 10. RÉFÉRENCEMENT SEO

Chaque page doit pouvoir gérer :
- Meta title.
- Meta description.
- Slug.
- Canonical.
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Indexation.
- Langue.
- Hreflang.

Fonctionnalités globales :
- Sitemap XML dynamique.
- Robots.txt.
- URLs propres.
- Données structurées pertinentes.
- Métadonnées sociales.
- Images optimisées.
- Gestion des redirections lors d'un changement de slug.

Ne pas indexer les routes d'administration, les brouillons et les pages privées.

---

# 11. MODÈLE DE DONNÉES

Le schéma doit être versionné et géré par migrations SQL.

Les noms de tables et colonnes doivent être cohérents et documentés.

## 11.1 Tables principales

### profiles

```text
id UUID PRIMARY KEY REFERENCES auth.users
full_name TEXT
email TEXT
role TEXT
is_active BOOLEAN
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

Rôles limités aux rôles autorisés.

### categories

```text
id UUID PRIMARY KEY
name JSONB
slug JSONB
description JSONB
type TEXT
parent_id UUID NULL
sort_order INTEGER
is_active BOOLEAN
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

### tourist_contents

Table principale des contenus touristiques.

```text
id UUID PRIMARY KEY
type TEXT
slug TEXT
category_id UUID NULL
status TEXT
featured BOOLEAN
latitude NUMERIC NULL
longitude NUMERIC NULL
address TEXT NULL
zone TEXT NULL
contact_data JSONB
practical_data JSONB
source_data JSONB
published_at TIMESTAMPTZ NULL
scheduled_at TIMESTAMPTZ NULL
created_by UUID
updated_by UUID
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

Types :
- destination.
- tourist_site.
- experience.
- accommodation.
- restaurant.
- provider.
- guide.
- circuit.
- event.
- news.
- practical_information.
- static_page.

### content_translations

```text
id UUID PRIMARY KEY
content_id UUID REFERENCES tourist_contents
locale TEXT
title TEXT
excerpt TEXT
body JSONB
seo_title TEXT
seo_description TEXT
seo_image_id UUID NULL
translation_status TEXT
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

Contrainte unique : content_id + locale.

### media_assets

```text
id UUID PRIMARY KEY
storage_bucket TEXT
storage_path TEXT
original_filename TEXT
display_name TEXT
alt_text JSONB
caption JSONB
description JSONB
credit TEXT
author TEXT
source_name TEXT
source_url TEXT
rights_status TEXT
license TEXT
mime_type TEXT
file_size BIGINT
width INTEGER
height INTEGER
uploaded_by UUID
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

### content_media

```text
id UUID PRIMARY KEY
content_id UUID REFERENCES tourist_contents
media_id UUID REFERENCES media_assets
role TEXT
sort_order INTEGER
created_at TIMESTAMPTZ
```

Rôles :
- cover.
- gallery.
- inline.
- thumbnail.

### homepage_sections

```text
id UUID PRIMARY KEY
section_key TEXT UNIQUE
section_type TEXT
is_active BOOLEAN
sort_order INTEGER
configuration JSONB
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

### navigation_menus

```text
id UUID PRIMARY KEY
menu_key TEXT
label JSONB
url TEXT
parent_id UUID NULL
sort_order INTEGER
is_active BOOLEAN
created_at TIMESTAMPTZ
updated_at TIMESTAMPTZ
```

### site_settings

```text
id UUID PRIMARY KEY
setting_key TEXT UNIQUE
setting_value JSONB
updated_by UUID
updated_at TIMESTAMPTZ
```

### content_revisions

```text
id UUID PRIMARY KEY
content_id UUID
revision_number INTEGER
snapshot JSONB
changed_by UUID
change_summary TEXT
created_at TIMESTAMPTZ
```

### activity_logs

```text
id UUID PRIMARY KEY
user_id UUID NULL
action TEXT
entity_type TEXT
entity_id UUID NULL
metadata JSONB
created_at TIMESTAMPTZ
```

### redirects

```text
id UUID PRIMARY KEY
source_path TEXT UNIQUE
destination_path TEXT
status_code INTEGER
created_at TIMESTAMPTZ
```

### content_sources

```text
id UUID PRIMARY KEY
content_id UUID REFERENCES tourist_contents
source_name TEXT
source_url TEXT
verification_status TEXT
verified_by UUID NULL
verified_at TIMESTAMPTZ NULL
notes TEXT
created_at TIMESTAMPTZ
```

## 11.2 Contraintes

- UUID pour les identifiants.
- Timestamps avec timezone.
- Contraintes uniques pertinentes.
- Index sur les slugs.
- Index sur les statuts.
- Index sur les catégories.
- Index sur les coordonnées géographiques lorsque nécessaire.
- Relations avec clés étrangères.
- Suppression contrôlée.
- Transactions pour les opérations liées.
- Validation des données côté serveur.

## 11.3 Évolution du schéma

Les migrations doivent être versionnées.

Ne pas modifier manuellement la base de production sans migration correspondante.

Prévoir des migrations réversibles lorsque cela est possible.

---

# 12. SÉCURITÉ

Référentiels :
- OWASP Top 10:2025.
- OWASP ASVS 5.0.0, objectif Level 2 pour les fonctionnalités authentifiées et sensibles.
- Bonnes pratiques Supabase.
- HTTPS/TLS.
- Principe du moindre privilège.

## 12.1 Authentification

- Supabase Auth.
- Pas d'inscription publique.
- Vérification de session côté serveur.
- Protection des routes.
- Gestion sécurisée des mots de passe.
- Réinitialisation sécurisée.

## 12.2 Autorisation

- RBAC.
- Vérification côté serveur.
- Row Level Security.
- Pas de confiance dans le rôle transmis par le navigateur.
- Protection des opérations sensibles.

## 12.3 Protection des données

- Validation Zod.
- Protection contre les injections.
- Protection XSS.
- Échappement du contenu.
- Validation des URLs.
- Limitation des uploads.
- Contrôle des fichiers.
- Journalisation des opérations sensibles.
- Rate limiting sur les endpoints sensibles.

## 12.4 Secrets

- Secrets uniquement côté serveur.
- Aucun secret dans Git.
- `.env.example` sans valeur confidentielle.
- Rotation possible des clés.
- Clé service role inaccessible au client.

## 12.5 RLS

Activer RLS sur les tables concernées.

Règles :
- Lecture publique uniquement des contenus publiés et approuvés.
- Lecture privée des brouillons.
- Écriture réservée aux utilisateurs autorisés.
- Gestion des rôles réservée au Super Admin.
- Accès Storage contrôlé.
- Protection des historiques et logs.

Les politiques RLS doivent être testées avec des profils différents.

---

# 13. PERFORMANCE ET QUALITÉ

Référentiel qualité : ISO/IEC 25010:2023.

## 13.1 Performance

Objectifs Core Web Vitals :
- LCP inférieur ou égal à 2,5 secondes.
- INP inférieur ou égal à 200 ms.
- CLS inférieur ou égal à 0,1.

Mesures :
- Images optimisées.
- Chargement différé.
- Server Components lorsque pertinents.
- Pagination des longues listes.
- Cache maîtrisé.
- Requêtes optimisées.
- Éviter les bibliothèques lourdes inutiles.

## 13.2 Accessibilité

Objectif : WCAG 2.2 AA.

Exigences :
- Navigation clavier.
- Contrastes suffisants.
- Textes alternatifs.
- Labels de formulaires.
- Focus visible.
- Hiérarchie des titres.
- Contrôles accessibles.
- Pas d'information transmise uniquement par la couleur.
- Respect de prefers-reduced-motion.

## 13.3 Fiabilité

- Gestion des erreurs.
- États de chargement.
- États vides.
- États de succès.
- États d'échec.
- Validation des formulaires.
- Sauvegarde des données.
- Protection contre les doubles soumissions.

---

# 14. ARCHITECTURE DU CODE

Structure indicative :

```text
visit-sainte-marie/
│
├── app/
│   ├── [locale]/
│   │   ├── page.tsx
│   │   ├── destination/
│   │   ├── a-voir/
│   │   ├── experiences/
│   │   ├── hebergements/
│   │   ├── restaurants/
│   │   ├── prestataires/
│   │   ├── guides/
│   │   ├── circuits/
│   │   ├── evenements/
│   │   ├── actualites/
│   │   ├── informations-pratiques/
│   │   └── favoris/
│   │
│   ├── admin/
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── contents/
│   │   ├── media/
│   │   ├── homepage/
│   │   ├── menus/
│   │   ├── translations/
│   │   ├── seo/
│   │   ├── users/
│   │   ├── history/
│   │   └── settings/
│   │
│   └── api/
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── navigation/
│   ├── homepage/
│   ├── content/
│   ├── cards/
│   ├── media/
│   ├── maps/
│   ├── search/
│   └── admin/
│
├── lib/
│   ├── supabase/
│   ├── auth/
│   ├── permissions/
│   ├── validation/
│   ├── seo/
│   ├── storage/
│   ├── i18n/
│   └── utils/
│
├── services/
├── schemas/
├── hooks/
├── types/
├── styles/
├── supabase/
│   ├── migrations/
│   ├── seed/
│   └── tests/
│
├── public/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── docs/
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── SECURITY.md
│   ├── DEPLOYMENT.md
│   ├── CONTENT-MIGRATION.md
│   └── ADMIN-GUIDE.md
│
├── AGENTS.md
├── PRD.md
├── README.md
├── .env.example
└── package.json
```

La structure peut évoluer si Codex justifie une organisation plus adaptée, mais les responsabilités doivent rester clairement séparées.

---

# 15. MIGRATION DES CONTENUS EXISTANTS

## 15.1 Source principale

Site officiel existant :

https://saintemarie-tourisme.com/

Le site existant sert de source de migration et de référence documentaire.

## 15.2 Contenus à inventorier

- Présentation de Sainte-Marie.
- Sites touristiques.
- Activités.
- Hébergements.
- Restaurants.
- Prestataires.
- Guides.
- Circuits.
- Événements.
- Actualités.
- Informations pratiques.
- Contacts.
- Photographies.

## 15.3 Processus

1. Explorer les pages du site source.
2. Inventorier les URL.
3. Identifier les catégories.
4. Extraire les contenus.
5. Identifier les médias.
6. Identifier les sources et crédits.
7. Identifier les informations obsolètes.
8. Structurer les données.
9. Importer dans Supabase en brouillon.
10. Vérifier les données.
11. Faire valider par l'OTSM.
12. Publier uniquement les contenus approuvés.

## 15.4 Rapport de migration

Créer :

`docs/CONTENT-MIGRATION.md`

Pour chaque contenu, documenter :
- Nom.
- Type.
- URL source.
- Informations récupérées.
- Images associées.
- Provenance.
- État des droits.
- État de vérification.
- Informations manquantes.
- Action nécessaire.

## 15.5 Données anciennes

Les informations provenant de documents ou publications anciens doivent être marquées comme candidates à la vérification.

Ne pas présenter automatiquement des tarifs anciens, horaires anciens, contacts anciens ou événements passés comme actuels.

Les contenus importés doivent avoir le statut Draft ou In Review.

---

# 16. QR CODE ET ACCÈS PUBLIC

Créer une URL publique stable.

Exemple :

`https://visit-sainte-marie.vercel.app/`

Cette URL pourra être remplacée ultérieurement par un domaine personnalisé sans modifier la logique du site.

Prévoir :
- QR Code SVG.
- QR Code PNG.
- Taille adaptée à l'impression.
- Contraste élevé.
- Zone de silence suffisante.
- Test de scan sur différents smartphones.
- Test sur support imprimé.
- Redirection stable vers la page d'accueil.

Le QR Code ne doit pas dépendre d'une URL temporaire.

---

# 17. ANALYTICS ET SUIVI

Prévoir une architecture permettant d'intégrer un outil de mesure d'audience respectueux de la réglementation applicable.

Événements à mesurer :
- Visites des pages.
- Recherches.
- Clics sur les contacts.
- Clics sur les liens externes.
- Consultation des fiches.
- Ajout aux favoris.
- Partages.
- Utilisation du sélecteur de langue.

Ne pas afficher de statistiques inventées dans l'administration.

Prévoir une gestion du consentement lorsque nécessaire.

---

# 18. SAUVEGARDE ET MAINTENANCE

Documenter :
- Sauvegarde PostgreSQL.
- Sauvegarde des médias.
- Restauration.
- Migrations.
- Gestion des environnements.
- Procédure de récupération.
- Rotation des secrets.
- Vérification des dépendances.

La sauvegarde des données et celle des médias doivent être traitées séparément.

Ne pas considérer le versionnement Git comme une sauvegarde de la base de données.

---

# 19. PLAN DE DÉVELOPPEMENT

Le développement doit être progressif.

## Phase 1 — Initialisation

- Création du projet Next.js.
- Configuration TypeScript.
- Configuration Tailwind.
- Installation des dépendances.
- Configuration Supabase.
- Structure initiale.
- Variables d'environnement.
- Documentation initiale.
- Git.

Livrables :
- Projet compilable.
- README.
- `.env.example`.
- Architecture initiale.

## Phase 2 — Design System

- Palette officielle.
- Typographie.
- Variables CSS.
- Composants UI.
- Navigation.
- Responsive.
- Accessibilité.
- Composants photographiques.

Livrables :
- Design system.
- Bibliothèque de composants.
- Pages de démonstration.

## Phase 3 — Base de données et sécurité

- Schéma SQL.
- Migrations.
- Tables.
- Relations.
- Index.
- RLS.
- Authentification.
- Permissions.
- Tests de sécurité.

Livrables :
- Base opérationnelle.
- Documentation.
- Tests.

## Phase 4 — CMS et administration

- Authentification.
- Dashboard.
- Gestion des rôles.
- Gestion des contenus.
- Éditeur riche.
- Traductions.
- Workflow.
- Prévisualisation.
- Historique.

Livrables :
- Tableau de bord fonctionnel.
- CRUD complet.
- Publication réelle.

## Phase 5 — Médiathèque

- Upload multiple.
- Stockage.
- Métadonnées.
- Gestion des droits.
- Galeries.
- Association aux contenus.
- Optimisation.
- Suppression sécurisée.

Livrables :
- Médiathèque opérationnelle.

## Phase 6 — Site public

- Accueil.
- Destination.
- Sites touristiques.
- Expériences.
- Hébergements.
- Restaurants.
- Prestataires.
- Guides.
- Circuits.
- Événements.
- Actualités.
- Informations pratiques.

Livrables :
- Site public dynamique.
- Données issues du CMS.

## Phase 7 — Recherche et fonctionnalités

- Recherche.
- Filtres.
- Carte.
- Favoris.
- Partage.
- Navigation bilingue.
- SEO.

## Phase 8 — Migration et validation

- Inventaire du site source.
- Import.
- Vérification.
- Validation OTSM.
- Correction des contenus.
- Vérification des droits médias.

## Phase 9 — Tests et déploiement

- Tests unitaires.
- Tests d'intégration.
- Tests E2E.
- Audit responsive.
- Audit accessibilité.
- Audit sécurité.
- Optimisation performance.
- Déploiement Vercel.
- Configuration du domaine.
- Test du QR Code.

---

# 20. TESTS ET CRITÈRES D'ACCEPTATION

Le projet ne sera considéré comme terminé que lorsque les critères suivants seront satisfaits.

## 20.1 Site public

- Toutes les pages prévues sont accessibles.
- Le site fonctionne sur mobile et desktop.
- Les contenus proviennent réellement de Supabase.
- Les traductions fonctionnent.
- Les filtres fonctionnent.
- La recherche fonctionne.
- La carte affiche uniquement les coordonnées disponibles et validées.
- Les favoris sont persistés localement.
- Le partage fonctionne.
- Les contenus non publiés ne sont pas visibles.

## 20.2 Administration

- Connexion fonctionnelle.
- Gestion des rôles.
- Permissions réelles.
- Création de contenus.
- Modification de contenus.
- Suppression contrôlée.
- Publication.
- Dépublication.
- Prévisualisation.
- Traductions.
- Gestion des menus.
- Gestion de la page d'accueil.
- Gestion du SEO.
- Historique.

## 20.3 Persistance

Test obligatoire :

1. Créer un contenu depuis l'administration.
2. L'enregistrer.
3. Vérifier sa présence dans Supabase.
4. Le publier.
5. Vérifier son apparition sur le site public.
6. Modifier le contenu.
7. Vérifier la mise à jour publique sans redéploiement.
8. Redéployer l'application.
9. Vérifier que le contenu est toujours présent.

Le test doit être réussi pour valider l'intégration du CMS.

## 20.4 Médias

- Upload fonctionnel.
- Stockage Supabase Storage.
- Métadonnées conservées.
- Images visibles sur le site.
- Alt text disponible.
- Gestion des droits.
- Remplacement.
- Suppression sécurisée.
- Galerie réorganisable.

## 20.5 Sécurité

- Un visiteur ne peut pas accéder à l'administration.
- Un éditeur ne peut pas modifier les rôles.
- Les brouillons restent privés.
- Les clés secrètes ne sont pas exposées.
- Les opérations sensibles sont protégées.
- Les politiques RLS sont testées.

## 20.6 Qualité visuelle

- Palette cohérente.
- Typographie cohérente.
- Textes lisibles.
- Aucun texte informatif inférieur à 14 px.
- Contraste WCAG 2.2 AA.
- Images correctement recadrées.
- Navigation mobile fonctionnelle.
- Absence de débordement horizontal.
- Design premium et immersif.

## 20.7 Qualité technique

- TypeScript strict sans erreurs.
- Lint sans erreurs bloquantes.
- Build de production réussi.
- Tests unitaires réussis.
- Tests d'intégration réussis.
- Parcours E2E essentiels réussis.
- Aucune erreur critique dans la console.
- Pas de données fictives en production.

---

# 21. DOCUMENTATION À PRODUIRE

Codex doit maintenir les documents suivants :

### PRD.md
Ce document de référence.

### AGENTS.md
Règles de développement à respecter par Codex :
- Architecture.
- Conventions de code.
- Sécurité.
- Tests.
- Design system.
- Interdictions.
- Workflow de développement.

### DESIGN.md
Documentation des couleurs, typographies, espacements, composants et règles visuelles.

### ARCHITECTURE.md
Architecture globale et responsabilités des modules.

### DATABASE.md
Schéma, relations, index, migrations et politiques RLS.

### SECURITY.md
Authentification, autorisation, secrets, stockage et sécurité.

### DEPLOYMENT.md
Configuration locale, Supabase et Vercel.

### CONTENT-MIGRATION.md
Inventaire et suivi de migration.

### ADMIN-GUIDE.md
Guide d'utilisation du tableau de bord.

---

# 22. DIRECTIVES DE TRAVAIL POUR CODEX

Codex doit se comporter comme une équipe de développement professionnelle composée de :
- Product Architect.
- UX/UI Designer.
- Frontend Developer.
- Backend Developer.
- Database Engineer.
- Security Engineer.
- QA Engineer.

## 22.1 Avant de coder

1. Lire intégralement `PRD.md`.
2. Lire `AGENTS.md` s'il existe.
3. Examiner les fichiers et l'architecture existants.
4. Identifier les dépendances.
5. Vérifier la configuration Supabase.
6. Identifier les fonctionnalités déjà implémentées.
7. Établir un plan de développement.
8. Identifier les éventuelles contradictions et proposer leur résolution avant de modifier l'architecture.

Ne pas supprimer ou remplacer arbitrairement du code existant.

## 22.2 Pendant le développement

- Construire une fonctionnalité complète à la fois.
- Respecter le design system.
- Écrire du TypeScript strict.
- Utiliser Zod pour valider les données.
- Séparer les composants et la logique métier.
- Utiliser les Server Components lorsque pertinents.
- Protéger toutes les opérations administratives.
- Créer les migrations SQL.
- Tester les fonctionnalités.
- Documenter les décisions techniques.
- Éviter les dépendances inutiles.
- Éviter la duplication du code.

## 22.3 Interdictions

Codex ne doit pas :
- Construire uniquement une maquette statique.
- Simuler la persistance avec localStorage pour les contenus CMS.
- Stocker les contenus de production dans des fichiers JSON.
- Utiliser des données fictives comme données touristiques réelles.
- Inventer des informations sur les établissements.
- Inventer des coordonnées.
- Inventer des avis ou des notes.
- Exposer la clé service role.
- Contourner RLS.
- Déclarer une fonctionnalité terminée sans test.
- Remplacer Supabase par une autre base sans autorisation.
- Modifier arbitrairement la palette officielle.
- Réduire la taille des textes pour gagner de la place.
- Construire un dashboard décoratif sans opérations réelles.

## 22.4 Gestion des données de démonstration

Si des données de démonstration sont nécessaires :
- Les identifier clairement comme données de test.
- Les séparer des données réelles.
- Ne jamais les présenter comme des informations officielles.
- Prévoir leur suppression avant production.

## 22.5 Gestion des erreurs

Chaque fonctionnalité doit prévoir :
- Loading.
- Success.
- Error.
- Empty state.
- Validation.
- Feedback utilisateur.

## 22.6 À la fin de chaque phase

Codex doit fournir :
1. Résumé des changements.
2. Fichiers créés.
3. Fichiers modifiés.
4. Dépendances ajoutées.
5. Migrations créées.
6. Tests exécutés.
7. Résultats des tests.
8. Problèmes restant à résoudre.
9. Étape suivante.

Ne pas déclarer une phase terminée si les critères d'acceptation correspondants ne sont pas atteints.

---

# 23. LIVRABLE FINAL

Le projet final doit comprendre :

1. Un site touristique public bilingue.
2. Une page d'accueil immersive.
3. Une identité graphique premium.
4. Une navigation responsive.
5. Les pages touristiques prévues.
6. Une recherche globale.
7. Une carte interactive.
8. Un système de favoris.
9. Un système de partage.
10. Un tableau de bord privé.
11. Un CMS complet.
12. Une médiathèque.
13. Une gestion des traductions.
14. Une gestion de la page d'accueil.
15. Une gestion des menus.
16. Une gestion SEO.
17. Un workflow éditorial.
18. Une gestion des utilisateurs.
19. Une base de données Supabase.
20. Un stockage Supabase Storage.
21. Des migrations SQL.
22. Des politiques RLS.
23. Des tests automatisés.
24. Une documentation technique.
25. Une procédure de déploiement.
26. Un QR Code fonctionnel.

---

# 24. DÉFINITION FINALE DU SUCCÈS

VISIT SAINTE-MARIE est réussi lorsque :

- Un visiteur peut scanner le QR Code et découvrir immédiatement la destination sur son smartphone.
- Il peut trouver des informations fiables sur les lieux, activités, hébergements, restaurants et prestataires.
- Il peut naviguer facilement en français et en anglais.
- Il bénéficie d'une expérience visuelle premium qui évoque réellement Sainte-Marie.
- Les photographies mettent en valeur les plages, les eaux turquoise et les paysages naturels.
- Tous les textes sont confortables à lire.
- L'OTSM peut gérer les contenus, les images, les menus et les sections du site depuis une interface privée.
- Les modifications sont enregistrées durablement dans Supabase.
- Les changements de contenu sont visibles sur le site public sans redéploiement.
- Les données sont sécurisées, vérifiables et maintenables.
- Le projet peut évoluer sans devoir reconstruire toute son architecture.

**PRINCIPE DIRECTEUR : VISIT SAINTE-MARIE doit être à la fois une vitrine touristique haut de gamme pour les visiteurs et un véritable outil de gestion éditoriale pour l'Office du Tourisme de Sainte-Marie.**