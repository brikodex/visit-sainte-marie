# Déploiement Vercel

- Node.js 20 ou supérieur.
- Installation: `npm install`.
- Validation: `npm run validate`.
- Construction: `npm run build`.
- Commande: `next build`; Vercel détecte le framework Next.js.
- Domaine: renseigner le domaine OTSM définitif dans les métadonnées et la configuration de sitemap avant diffusion.
- Les données sont intégrées à la construction depuis JSON. Aucun service avec secret, base de données ou stockage mutable n'est requis.
- Après déploiement: contrôler navigation mobile, recherche, fiches, langue, favoris, liens externes, canonical et sitemap.
- Créer un QR SVG/PNG uniquement quand le domaine public est attribué et stable; le domaine provisoire `.example` n'est pas un domaine de diffusion.
