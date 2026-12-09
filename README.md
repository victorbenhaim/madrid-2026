# Madrid · Diciembre 2026

Le guide du séjour à Madrid, du jeudi 17 au mardi 22 décembre 2026 : une app web installable (PWA), en français,
pensée pour l'iPhone, qui marche sans réseau. Direction artistique « Línea » : chaque jour est une ligne de métro
de sa couleur, chaque étape une station, tout est posé sur le vrai plan de Madrid.

Chaque jour propose deux ou trois programmes au choix (le prévu et des variantes), et chaque lieu d'Explorer
peut s'ajouter à un jour, à l'heure voulue. Dans Conseils : un guide Shopping (liste et budget, comparateur
Espagne-Israël avec la TVA récupérable, boutiques par quartier et par jour, tendances de l'hiver, marques
espagnoles, tailles gardées), les applis de transport, un convertisseur
euros-shekels (taux de la BCE, gardé pour le hors-ligne), le suivi de la détaxe et 30 phrases à écouter.

En ligne : https://victorbenhaim.github.io/madrid-2026/

## L'installer sur l'iPhone

1. Ouvrir l'adresse ci-dessus dans **Safari**.
2. Toucher le bouton **Partager** (le carré avec une flèche vers le haut).
3. Toucher **Sur l'écran d'accueil**, puis **Ajouter**.
4. Ouvrir l'app une fois en Wi-Fi : elle garde alors l'app, les données et le plan du centre pour fonctionner hors ligne.

## Données privées

Aucune référence de réservation (FlyAll, PNR, numéro de billet, hôtel) n'est dans ce dépôt ni dans le site.
Elles se saisissent dans le **Coffre** (onglet Réservations) et restent sur l'iPhone, dans son stockage local.
Les **billets** (captures de QR code, PDF) et les **achats détaxés** restent aussi sur l'iPhone (IndexedDB et
stockage local) : rien ne part en ligne.

## Développer

```bash
pnpm install
pnpm dev            # http://localhost:5321/madrid-2026/
pnpm verifier       # types + version de production dans dist/
pnpm apercu         # sert dist/ sur http://localhost:5322/madrid-2026/
```

- `src/data/` : les données typées. `lieux.ts`, `agenda.ts`, `pratique.ts`, `applis.ts` et `reperes.ts` sont
  générées par `node outils/donnees.mjs` à partir de la recherche (chaque entrée porte ses sources et sa date).
- `outils/lire-maps-aside.mjs` puis `outils/appliquer-maps.mjs` : horaires de la semaine, adresse et fermetures
  relevés sur les fiches Google Maps, reportés dans la recherche.
- `outils/controle-programme.mjs` : chaque étape de chaque programme tombe dans les horaires de son lieu.
- `outils/eprouver-app.mjs` : les fonctions éprouvées dans le moteur de Safari (programmes, billets, détaxe…).
- `outils/capturer.mjs` : captures iPhone 15 Pro (393 × 852) en sombre et en clair, avec relevé des débordements.
- `outils/hors-ligne.mjs` : vrai test sans réseau sur la version de production.
- `mockups/` : les trois maquettes de direction artistique (A, B, C) ; B a été retenue.

Chaque envoi sur `main` publie le site (GitHub Actions → GitHub Pages).

Plan : © les contributeurs d'OpenStreetMap, tuiles OpenFreeMap. Météo : Open-Meteo. Côtes : Natural Earth.
