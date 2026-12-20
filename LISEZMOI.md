# PC Lent ou En Panne ? : site de vente

## Structure du dossier

```
pc-lent-ou-en-panne/
├── index.html                  Page (HTML)
├── css/
│   ├── style.css               Mise en page, couleurs, composants
│   └── animations.css          Effets visuels (CSS pur)
├── js/
│   ├── config.js               PRIX + LIEN DE PAIEMENT + nom de la boutique
│   ├── main.js                 Comportement (accordéons, barre fixe, effets)
│   └── vendor/
│       ├── gsap.min.js         GSAP (animations)
│       └── ScrollTrigger.min.js  GSAP ScrollTrigger (effets au défilement)
└── assets/
    └── couverture.jpg          Couverture de l'ebook
```

## Modifier le prix ou le lien de paiement

Ouvrez `js/config.js` : changez `priceNow`, `priceOld` ou `paymentUrl`.
Tous les prix, le pourcentage de réduction et tous les boutons se mettent à jour.

## Mettre le site en ligne

Envoyez tout le dossier chez un hébergeur de sites statiques
(Netlify, Vercel, GitHub Pages, ou l'hébergement de votre nom de domaine).
Le fichier à ouvrir en premier est `index.html`.
Pour tester sur votre ordinateur, double-cliquez simplement sur `index.html`.

## Effets inclus

Entrée animée du haut de page, couverture flottante avec inclinaison 3D à la souris,
bouton principal qui pulse, défilement continu des acheteurs, compteurs animés,
apparition des blocs au défilement, barre de progression de lecture, en-tête qui
se fixe, barre d'achat fixe sur mobile, FAQ animée.
Les animations sont désactivées pour les visiteurs qui ont demandé de réduire les mouvements.
