# Gestion du catalogue

`data/catalog.json` est la source des fiches rendues. Garder une forme stable d'objet et renseigner `source.sourceUrl`, `source.collectedAt`, `verification.status` et `verification.imageRightsStatus`.

## Ajouter ou actualiser une fiche

1. Vérifier la fiche sur la source officielle et noter la date et l'URL.
2. Conserver les valeurs inconnues vides; ne pas inventer coordonnées, horaires, tarifs ou contacts.
3. Décrire les deux langues ou laisser une traduction en attente de relecture.
4. Vérifier les droits des images séparément, conserver le crédit et placer les fichiers approuvés sous `public/images/`.
5. Garder `to_review` tant que l'OTSM n'a pas revu la fiche. N'utiliser `published` que pour une fiche validée.
6. Exécuter `npm run validate` et faire relire la modification par Git.

La V1 est mise à jour par modification des JSON et déploiement versionné. Il n'y a pas de panneau d'administration qui prétend écrire sur le disque éphémère de Vercel.
