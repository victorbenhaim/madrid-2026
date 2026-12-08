# Plan de l'app « Madrid · Diciembre 2026 », piste B « Línea »

Choix de Victor le 8 décembre 2026 : piste B. L'idée qui tient tout : **le voyage dessiné comme le métro de
Madrid**. Chaque jour est une ligne de sa couleur, chaque étape une station, et tout est posé sur le vrai plan.

## 1. Arborescence

Cinq onglets en bas, toujours visibles (rien de rangé derrière un menu) :

| Onglet | Écran | Contenu |
|---|---|---|
| Aujourd'hui | `/` | Avant le départ : compte à rebours et liste « avant de partir ». Pendant le séjour : « Jour X sur 6 », prochaine station, météo du jour, rappel contextuel, ligne du jour. |
| Programme | `/programme/:jour` | Onglets J1 à J6 (un par couleur de ligne) ; étapes en stations avec horaire, trajet et lien Google Maps ; on coche, on réordonne au doigt. Les événements du jour y sont rappelés. |
| Explorer | `/explorer`, `/explorer/:lieu` | Plan interactif et listes filtrables (restaurants, tapas, cafés et brunch, bars, LGBTQ+, soirées, shopping, visites). Un segment « Agenda » donne les événements par date. La fiche d'un lieu est une feuille qu'on tire sur le plan. |
| Réservations | `/reservations` | Billets aller et retour, hôtel (modifiable dans l'app), avantages de la carte. Le Coffre est en bas de l'écran et dans chaque billet (bouton copier). |
| Conseils | `/conseils` | Transports, rythme espagnol, détaxe, pourboires, sécurité, urgences, 30 phrases avec prononciation, checklists valise et « avant le départ ». |

## 2. Modèle de données (`src/data/*.ts`, typé)

- `types.ts` : `Source { nom; url; verifieLe }`, `Statut = 'verifie' | 'a-confirmer'`, et :
  - `Lieu` : id, nom, catégories, quartier, adresse, coordonnées, pourquoi y aller, quoi commander ou faire, horaires de décembre (par jour), prix, bon horaire (lieux de nuit), source, statut ;
  - `Evenement` : titre, date, heure, lieu, prix « à partir de », billetterie officielle, source, statut ;
  - `Jour` et `Etape` : heure, titre, détail, lieu, mode du trajet suivant (à pied, métro, bus, taxi, vol, attente), durée, lien ;
  - `Vol`, `Hotel`, `Avantage`, `Conseil`, `Phrase` (espagnol, prononciation, français), `ElementChecklist`.
- Fichiers : `sejour.ts`, `vols.ts`, `hotel.ts`, `avantages.ts`, `programme.ts`, `lieux.ts`, `agenda.ts`, `conseils.ts`.
- Une donnée introuvable reste vide avec le statut « à confirmer ». Jamais de valeur devinée.
- Sur le téléphone seulement (`localStorage`, avec try/catch et une clé versionnée) : favoris, notes, cases cochées,
  ordre du programme, Coffre (références FlyAll, PNR, billet, hôtel), réservation d'hôtel saisie, cache météo.

## 3. Système de design (tiré de la maquette B)

**Couleurs**

| Jeton | Clair | Sombre |
|---|---|---|
| fond | `#f2f3f6` | `#0a0e14` |
| surface | `#ffffff` | `#141922` |
| surface-2 | `#f7f8fa` | `#1b212c` |
| encre | `#14161b` | `#f1f3f7` |
| encre-2 | `#565c69` | `#a7aebb` |
| encre-3 | `#686e7b` | `#9098a7` |
| filet | `rgb(20 22 27 / .08)` | `rgb(255 255 255 / .08)` |

Couleurs des jours, prises aux lignes de métro qui les servent (chacune avec une variante foncée pour les boutons
et une variante texte, toutes AA) : J1 rose (ligne 8, l'aéroport), J2 bleu clair (ligne 1, Gran Vía), J3 rouge
(ligne 2, Prado et Palacio Real), J4 vert (ligne 5, La Latina), J5 brun (ligne 4, Serrano), J6 rose (ligne 8).
Un écran n'a qu'une couleur vive : celle du jour affiché.

**Typographie** : SF Pro (police système de l'iPhone, rien à télécharger). Grand titre 34/41 gras ; titre 1 28/34 ;
titre 2 22/28 ; titre 3 20/25 ; corps 17/22 ; légende 15/20 ; note 13/18 ; onglets 10/12. Grands chiffres
80 px gras, chasse fixe. Approche négative sur les grandes tailles, nulle sur le texte.

**Espacements** : grille de 4 px (4, 8, 12, 16, 20, 24, 32, 40), marge d'écran 20 px.
**Rayons** : 8 (segment), 12 (bouton), 14 (grand bouton), 16 (liste groupée), 18 (carte), 24 (billet, feuille).
**Ombres** : trois couches légères en clair ; en sombre, un filet clair d'un pixel et une ombre profonde.
**Icônes** : Lucide, trait 1,85.

**Mouvement** (Framer Motion) :
- entrée : opacité, 8 px de glissement et flou de 4 px qui se dissipe, ressort sans rebond de 0,45 s, décalage de 60 ms ;
- sortie : plus discrète, 140 ms ;
- appui : échelle 0,97 ;
- feuille et glisser-déposer : ressort critique (réponse 0,35 s), élan projeté au lâcher, un léger rebond seulement après un geste vif ;
- signature : la ligne du jour se trace station par station à l'ouverture, une fois ;
- mouvement réduit : fondus seulement.

## 4. Technique

- Vite, React, TypeScript strict, Tailwind CSS (jetons ci-dessus en variables CSS), Framer Motion, React Router.
- Plan : MapLibre GL avec les tuiles vectorielles gratuites d'OpenFreeMap (OpenStreetMap, sans clé),
  habillées comme la maquette en clair et en sombre.
- Hors ligne (vite-plugin-pwa) : l'app, les données et les icônes sont préchargées. Les tuiles du centre de
  Madrid sont mises en cache, en plus de tout ce qui a été consulté. La météo Open-Meteo est gardée avec son
  heure de relevé.
- PWA : manifeste, icône dessinée pour l'app, écrans de démarrage iPhone, mode plein écran depuis l'écran d'accueil.
- Déploiement : GitHub Pages, dépôt public `madrid-2026` → https://victorbenhaim.github.io/madrid-2026/
  (le site est public : aucune donnée privée dans le dépôt).

## 5. Ordre de construction

1. Socle : projet Vite, jetons, typographie, barre d'onglets, navigation, stockage local. Captures.
2. Aujourd'hui.
3. Réservations et Coffre.
4. Programme J1 à J6 (horaires des musées vérifiés jour par jour, réveil et trajet du 22 calculés).
5. Explorer : plan, listes, fiches, puis l'Agenda.
6. Conseils.
7. Hors ligne, icône, écrans de démarrage, déploiement, instructions pour l'écran d'accueil.
8. Audit : Lighthouse, vrai test en mode avion, relecture de toutes les données et de leurs sources.

Après chaque écran : captures 393 × 852 en sombre et en clair (moteur de Safari), et corrections.

**Recherche (en parallèle du socle)** : environ 25 restaurants et tapas, 15 bars, 12 lieux LGBTQ+, 15 adresses
shopping, 12 visites et les événements du séjour. Chaque fiche porte sa source et sa date de vérification. Déjà vu
le 8 décembre : Black & White serait fermé (Time Out, à confirmer) ; LL Showbar est Calle de Pelayo 11.
