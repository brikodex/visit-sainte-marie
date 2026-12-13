# Audit UX/UI et plan de refonte — Visit Sainte-Marie

## Revue PRD V3 — 13 décembre 2026

Après le PRD V3 transmis, le système racine `DESIGN.md` et les tokens CSS ont été alignés sur la palette et les familles typographiques prescrites. `AGENTS.md` et `WIREFRAMES.md` documentent respectivement les règles de construction et les structures actuelles/proposées.

Corrections de conformité appliquées : rotation automatique du hero supprimée; le hero et ses images utilisent uniquement des photos associées à une fiche publiée, vérifiée et explicitement autorisée, sinon ils affichent un fond typographique; l'exposition publique et les fiches statiques filtrent désormais les seuls contenus `published` et `verified`; les enregistrements en révision ne sont plus listés dans le sitemap. Aucun enregistrement du catalogue courant ne satisfait ces critères, de sorte que la liste publique est volontairement vide jusqu'à validation OTSM.

Limites constatées face au PRD V3 : la carte Leaflet, les pages éditoriales et les routes dédiées par rubrique ne sont pas implémentées; la carte reste un état informatif sans carte interactive. Les médias OTSM sont encore des références distantes et leurs droits restent `unknown`. Ces limites sont décrites dans les wireframes et ne sont pas présentées comme des fonctions terminées.

## Portée

Audit statique de l’application avant refonte : navigation, accueil, catalogue, fiches, favoris, langue, cartes, textes d’interface, imagerie, responsive et états d’accessibilité. La version ne disposait pas de capture ni de build local au moment de l’audit; les constats décrivent le code et ses comportements implémentés, pas des mesures de tests utilisateurs.

## Constats et corrections

| Priorité | Constat | Effet pour le visiteur | Correction |
|---|---|---|---|
| P1 | L’accueil utilisait une seule image d’ambiance externe et les fiches manquaient majoritairement de photos réelles. | Le visiteur ne voyait pas clairement les lieux ni les acteurs locaux. | Hero photo avec 5 scènes OTSM; rubriques photo; couvertures AMORA, Mangrove Gourmande et lieux déjà associés aux pages source. Inventaire des URL, crédits et statuts de droits ajouté. |
| P1 | Le hero n’offrait pas de commandes de diaporama ni de pause. | Impossible de choisir une scène ou d’arrêter le mouvement. | Défilement automatique temporisé, commandes précédente/suivante, indicateurs, pause et arrêt automatique pour la préférence de mouvement réduit. Le survol et le focus suspendent la rotation. |
| P1 | Le sélecteur de langue modifiait seulement l’écran courant. | Le français pouvait revenir après navigation en anglais. | Langue persistée localement et restaurée sur l’accueil, le catalogue, les fiches, la carte et les favoris. |
| P1 | Les boutons favoris ne restauraient pas l’état enregistré au rechargement; une suppression ne retirait pas la carte de la page favoris. | Les favoris paraissaient instables et ne reflétaient pas le stockage local. | Synchronisation de l’état à l’ouverture et retrait immédiat de la liste après suppression. |
| P2 | Les rubriques étaient une rangée d’icônes uniforme. | Peu de repères visuels pour choisir une activité ou une catégorie. | Tuiles photo différenciées, avec libellés et accès direct aux catégories, en grille adaptée au mobile. |
| P2 | Une bannière appelait une action de type newsletter sans formulaire. | Le libellé pouvait laisser attendre une inscription indisponible. | Le texte est devenu un appel à poursuivre l’exploration du guide. |
| P1 | Les photographies source n’avaient pas de registre de provenance ou de droits dans l’interface. | Attribution et autorisation d’usage difficiles à contrôler. | Inventaire dans `migration/source-images.json`; crédits affichés comme à confirmer et droits gardés à `unknown`. |

## Principes de conception appliqués

La collection [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) présente les systèmes de design comme des règles et des tokens réutilisables. Son analyse Airbnb décrit une interface de voyage guidée par les photos, une recherche évidente et de l’espace autour des fiches. Ces principes servent ici de référence d’ergonomie; l’identité reste celle de Sainte-Marie : vert lagon, papier ivoire, accent cuivre, titres éditoriaux et photos OTSM.

Le guide [Unslop](https://github.com/theclaymethod/unslop) distingue les défauts confirmés des choix de registre et déconseille de réécrire le contenu sans preuve. J’ai conservé les descriptions provenant des fiches OTSM et les mentions « à vérifier ». Le libellé de newsletter a été changé parce qu’aucune inscription n’existe dans le produit.

## Limites à traiter avant publication

- Les images sont référencées par URL OTSM et chargées depuis le site source; elles ne sont pas encore copiées ni optimisées localement.
- Le droit de réutilisation et le crédit du photographe restent inconnus pour les 9 images inventoriées. Obtenir les autorisations et stocker localement les fichiers autorisés avant production.
- Plusieurs fiches ne disposent toujours pas d’image, de coordonnées, de contacts ou de description anglaise validée. Aucun de ces champs ne doit être inventé.
- Le catalogue n’a pas encore de marqueurs permettant de distinguer une activité réelle d’un contenu seulement éditorial; les fiches restent en révision.
- Refaire une vérification visuelle sur téléphone et desktop après le prochain déploiement Vercel.

## Références

- [Collection de systèmes DESIGN.md](https://github.com/VoltAgent/awesome-design-md)
- [Analyse Airbnb de la collection](https://getdesign.md/airbnb/design-md)
- [Skill Unslop](https://github.com/theclaymethod/unslop)
- [Pages photos et lieux OTSM](https://saintemarie-tourisme.com/sites-touristiques/)
- [Page OTSM sur les baleines](https://saintemarie-tourisme.com/un-nid-a-baleines/)
- [Fiche OTSM AMORA](https://saintemarie-tourisme.com/adherent/amora/)
- [Fiche OTSM Mangrove Gourmande](https://saintemarie-tourisme.com/adherent/mangrove-gourmande/)
