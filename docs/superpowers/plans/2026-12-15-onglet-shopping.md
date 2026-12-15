# Onglet Shopping « Vitrine » : plan de construction

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** un 6e onglet « Shopping » qui ouvre sur les marques de Victor en grille de vrais logos, avec une page par marque. L'ancien guide shopping y devient une page.

**Architecture:** un écran `src/ecrans/Shopping.tsx` lit l'adresse lui-même, comme Conseils. Il y a trois vues :
- `/shopping` : la Vitrine ;
- `/shopping/marque/:id` : la page d'une marque ;
- `/shopping/guide/:vue?` : l'ancien guide à onglets (Ma liste, Tenues, Boutiques, À acheter, Pour toi).

Les marques et leurs logos sont écrits à la main dans `src/data/marques.ts`. Les faits sur chaque marque sont des fonctions pures de `src/lib/marques.ts`, calculées sur les données déjà relevées. Il n'y a aucune nouvelle recherche.

**Tech Stack:** React 19, react-router (adresses après « # »), Tailwind 4, vite-plugin-pwa (précache `**/*.{js,css,html,svg,png,woff2}`), Playwright pour les tests (`outils/eprouver-automates.mjs`, `outils/hors-ligne.mjs`).

**Spec:** `docs/superpowers/specs/2026-12-15-onglet-shopping-design.md` (les maquettes sont dans `docs/maquettes/shopping-3-directions.png`).

## Global Constraints

- Ordre des onglets : Aujourd'hui, Programme, Explorer, **Shopping**, Réservations, Conseils. L'icône de Shopping est `ShoppingBag` (lucide).
- « Tes marques » par défaut, dans cet ordre : `las-rozas-village`, `scuffers`, `eme-studios`, `zara`, `mango`, `nike`, `footdistrict`, `hoff`. Elles sont gardées sous la clé `marques-epinglees` (`string[]`).
- Les familles, dans cet ordre : « Sneakers », « Créateurs espagnols », « Mode espagnole », « Grands magasins et outlets ».
- Les tuiles ont un fond blanc dans les deux thèmes, le logo centré et le nom dessous. Sans logo, le nom s'écrit dans la tuile.
- Les logos sont rangés dans `src/assets/marques/`, pas chargés depuis internet. Il y en a 29, avec la source et la licence notées pour chacun.
- Les 6 marques sans logo : El Corte Inglés, Lefties, Sfera, On, Springfield, The Style Outlets.
- Rien n'est retiré. `/conseils/shopping` redirige vers `/shopping/guide`, et la ligne « Shopping » de Conseils comme le bouton du filtre Shopping d'Explorer mènent à `/shopping`.
- Toute cible fait au moins 44 px. Les noms des 6 onglets tiennent de 320 à 440 px de large.
- Le texte est en français. Les apostrophes sont typographiques (’). Il y a une espace insécable avant « % », « € » et « ? ». Pas de point médian.

## Review Focus

1. **Sans réseau** (mode avion à Madrid) : les 29 logos s'affichent quand même. Test : Tâche 5, dans `hors-ligne.mjs`.
2. **iPhone en zoom d'affichage** (320 px) : aucun nom d'onglet ne déborde. Test : Tâche 2, dans l'essai 33.
3. **Une marque sans boutique dans l'app** (Scalpers, El Ganso, Pedro del Hierro) : sa page n'affiche pas de section vide. Test : Tâche 4.
4. **Une boutique hors du centre** (Las Rozas Village, The Style Outlets) : la page dit « hors du centre », pas « 305 min à pied ». Test : Tâche 4.
5. **Des épingles d'une ancienne version** : un id inconnu est ignoré, et une liste vide affiche « Épingle tes marques avec Modifier ». Test : Tâche 3.

---

### Task 1: Les marques, leurs logos et leurs faits

**Files:**
- Create: `src/assets/marques/` (29 fichiers, copiés depuis `src/maquettes/logos/` et les logos Wikimedia relevés le 15/12)
- Create: `src/data/marques.ts`, `src/lib/marques.ts`
- Test: `outils/eprouver-automates.mjs`, section 37

**Interfaces:**
- Produces, dans `src/data/marques.ts` :
  - `type Famille = 'sneakers' | 'createurs' | 'espagnole' | 'grands'`
  - `FAMILLES: { id: Famille; nom: string }[]`
  - `interface MarqueVitrine { id: string; nom: string; famille: Famille; lieux: string[]; logo: { url: string; source: string; licence: string } | null; foncer?: boolean }`
  - `MARQUES_VITRINE: MarqueVitrine[]` (35 marques, liste et lieux comme dans `src/maquettes/MaquettesShopping.tsx`)
  - `marqueParId(id: string): MarqueVitrine | undefined`
  - `EPINGLEES_PAR_DEFAUT: string[]`, `CLE_EPINGLEES = 'marques-epinglees'`
  - les URL des logos viennent de `import.meta.glob('../assets/marques/*', { eager: true, query: '?url', import: 'default' })`
- Produces, dans `src/lib/marques.ts`, les fonctions pures :
  - `ecartIsrael(nom: string): number | null` : moyenne arrondie de (prix Israël − prix Espagne × taux) ÷ prix Israël × 100, sur `COMPARAISON` (Zara) et `COMPARAISON_MARQUES`
  - `introuvableEnIsrael(nom: string): boolean` : boutique et livraison à `false`, avec un statut « verifie »
  - `piecesDe(nom: string): Indispensable[]` : `INDISPENSABLES` et `PIECES_COMPAREES`
  - `boutiquesDe(m: MarqueVitrine, maintenant: Date, depuis: { lat: number; lon: number }): { l: Lieu; horaire: string | null; ouverte: boolean | null; minutes: number | null }[]` : `minutes` vaut `null` au-delà de 45 min de marche (« hors du centre »)

- [ ] **Step 1 : écrire l'essai 37a.** Il importe `/madrid-2026/src/lib/marques.ts` dans la page, comme les autres essais de fonctions pures, et vérifie :
  - `ecartIsrael('Zara') === 46`, `ecartIsrael('Nike') === 19`, `ecartIsrael('Mango') === null` ;
  - `introuvableEnIsrael('Scuffers') === true`, `introuvableEnIsrael('Nike') === false` ;
  - `piecesDe('EME Studios').length === 4` ;
  - pour `las-rozas-village`, `minutes === null` ; pour `zara`, 5 boutiques, toutes avec des minutes ;
  - les logos : 29 marques ont un logo, et chaque URL répond 200 sur le serveur de dev.
- [ ] **Step 2 : lancer `node outils/eprouver-automates.mjs --seul 37`.** On attend un ÉCHEC : le module n'existe pas.
- [ ] **Step 3 : copier les 29 logos et écrire les deux fichiers.** Les sources :
  - Simple Icons (CC0) : Zara, Nike, adidas, New Balance, Fnac ;
  - sites officiels : Scuffers, EME Studios, Morrison, Foot Locker, Footdistrict, HOFF, Camper, Ecoalf, Scalpers, El Ganso, Pedro del Hierro, Adolfo Domínguez, Bimba y Lola, Birkenstock, Las Rozas Village ;
  - Wikimedia Commons (domaine public) : Mango, Massimo Dutti, Pull&Bear, Bershka, Stradivarius, ASICS, Vans, Primark, Loewe.
  - `foncer: true` pour Las Rozas Village : son logo est clair.
- [ ] **Step 4 : relancer l'essai 37.** On attend : OK.
- [ ] **Step 5 : commit** de `src/assets/marques`, `src/data/marques.ts`, `src/lib/marques.ts` et `outils/eprouver-automates.mjs`.

### Task 2: Le 6e onglet, les adresses et l'ancien guide

**Files:**
- Modify: `src/components/Coque.tsx` (le type `Onglet`, `ONGLETS`, `grid-cols-6`, et le texte des onglets en `text-[length:clamp(9px,2.75vw,10px)]`)
- Create: `src/ecrans/Shopping.tsx` (lit l'adresse et choisit la vue)
- Rename: `src/components/shopping/Shopping.tsx` en `GuideShopping.tsx`. Sa vue vient de `/shopping/guide/:vue` quand elle est là ; sinon de la clé `shopping-vue`.
- Modify: `src/ecrans/Conseils.tsx` : un `vers?: string` pour chaque sujet, `/shopping` pour Shopping, et `/conseils/shopping` rend `<Navigate to="/shopping/guide" replace />`.
- Modify: `src/ecrans/Explorer.tsx` : le bouton du filtre Shopping mène à `/shopping`.
- Test: essai 33 (la barre) et une nouvelle section 40 (les adresses)

**Interfaces:**
- Produces : `GuideShopping({ vue?: Vue })` ; les vues `'liste' | 'tenues' | 'boutiques' | 'tendances' | 'toi'`.
- Produces : l'adresse `/shopping/guide/<vue>`, que la Tâche 3 utilise pour ses portes.

- [ ] **Step 1 : écrire les essais.**
  - Section 40 :
    - la barre montre les 6 noms dans l'ordre ;
    - aller à `/conseils/shopping` arrive sur `#/shopping/guide`, avec l'onglet « Ma liste » choisi ;
    - la ligne « Shopping » de Conseils arrive sur `#/shopping` ;
    - le bouton « Shopping » d'Explorer (filtre Shopping actif) arrive sur `#/shopping`.
  - Essai 33 : pour chaque largeur, aucun nom d'onglet de la barre ne déborde, avec la mesure du texte comparée à la largeur du bouton, moins 4 px.
- [ ] **Step 2 : lancer `--seul 33,40`.** On attend un ÉCHEC.
- [ ] **Step 3 : faire les changements listés dans Files.**
- [ ] **Step 4 : relancer `--seul 2,31,33,34,35,36,40`.** On attend : OK. Les anciens essais passent par la redirection.
- [ ] **Step 5 : commit.**

### Task 3: La Vitrine

**Files:**
- Create: `src/components/shopping/Vitrine.tsx`, `src/components/shopping/TuileMarque.tsx`
- Test: sections 37 et 39

**Interfaces:**
- Consumes : `MARQUES_VITRINE`, `FAMILLES`, `marqueParId`, `CLE_EPINGLEES`, `EPINGLEES_PAR_DEFAUT` (Tâche 1) ; `/shopping/guide/<vue>` (Tâche 2).
- Produces : `TuileMarque({ m: MarqueVitrine; hauteur: number })`, que la Tâche 4 utilise pour l'en-tête de la page.

- [ ] **Step 1 : écrire les essais.**
  - Section 37b, sur `/shopping` :
    - « Tes marques » montre 8 tuiles, dans l'ordre par défaut ;
    - les 4 familles sont là ;
    - chaque image de logo est chargée (`naturalWidth > 0`) ;
    - le résumé « Il te reste » mène à `#/shopping/guide/liste` ;
    - la porte « Tes tenues » mène à `#/shopping/guide/tenues`.
  - Section 39 :
    - « Modifier », puis Zara (retirée) et Vans (ajoutée), puis « OK », puis on recharge : Vans est dans « Tes marques », Zara dans « Mode espagnole » ;
    - avec `["inconnue"]` en stockage, la page affiche « Épingle tes marques avec Modifier ».
- [ ] **Step 2 : lancer `--seul 37,39`.** On attend un ÉCHEC.
- [ ] **Step 3 : construire.** On garde la grille à 3 colonnes de la maquette A. En haut, le résumé : « Il te reste », ou « Fixe ton budget » sans budget, et « N à acheter ». Sous les familles, 5 portes :
  - « Ta liste et ton budget » ;
  - « Tes tenues et ce qu’il te manque » ;
  - « Les boutiques par quartier » ;
  - « Les tendances de l’hiver » ;
  - « Tailles, cabine, Espagne ou Israël ».

  En mode Modifier, un toucher épingle ou retire la marque ; la tuile porte une pastille + ou − à 44 px.
- [ ] **Step 4 : relancer `--seul 37,39`.** On attend : OK.
- [ ] **Step 5 : commit.**

### Task 4: La page d'une marque

**Files:**
- Create: `src/components/shopping/PageMarque.tsx`
- Test: section 38

**Interfaces:**
- Consumes : la Tâche 1, `TuileMarque` (Tâche 3), `useHotel()` pour le point de départ, `etapesDuJour(jour, choix, ajouts)` pour son programme choisi, `BUZZ`, `MARQUES` (la fiche du guide, par nom ou par nom qui commence pareil), `EME_STUDIOS`, `TAILLES_MARQUES`, `TENUES`, `CLE_LISTE`.

- [ ] **Step 1 : écrire la section 38.**
  - `/shopping/marque/zara` montre :
    - « −46 % » ;
    - « Ses boutiques » avec 5 lignes, chacune avec l'horaire du jour ;
    - « Les tailles Zara sont les mêmes qu’en Israël » ;
    - « Dans tes tenues ».
  - « + Ma liste » sur « Blouson court en cuir » met la pièce dans Ma liste.
  - `/shopping/marque/scuffers` montre :
    - « Introuvable en Israël » ;
    - « Vendredi 18 à 15 h » (Scuffers Fuencarral, programme « Shopping »).
  - `/shopping/marque/las-rozas-village` dit « hors du centre ».
  - `/shopping/marque/scalpers` n'a pas de titre « Ses boutiques » et montre sa fiche.
  - Toucher une boutique mène à `#/explorer/<id>`.
- [ ] **Step 2 : lancer `--seul 38`.** On attend un ÉCHEC.
- [ ] **Step 3 : construire.** Les sections, chacune affichée seulement si elle a des données :
  1. l'en-tête : la tuile de 84 px, le nom, la famille et le nombre de boutiques ;
  2. ce qui compte : l'écart ou « Introuvable en Israël », puis la taille (`TAILLES_MARQUES`, ou le fait `tailles-espagne-israel` pour Zara) ;
  3. « Dans ton programme » : les étapes des jours choisis qui passent par une de ses boutiques ;
  4. « Ses boutiques » ;
  5. « À regarder » : les pièces, avec « + Ma liste » ;
  6. « Ce qu’on en dit » ;
  7. « Dans tes tenues » ;
  8. « Sa fiche » ;
  9. une ligne de source pour le logo.
- [ ] **Step 4 : relancer `--seul 38`.** On attend : OK.
- [ ] **Step 5 : commit.**

### Task 5: Le hors-ligne, le ménage et la publication

**Files:**
- Modify: `outils/hors-ligne.mjs` : après la coupure du réseau, `/shopping` montre ses logos chargés.
- Modify: `outils/capturer.mjs` : les vues `shopping-vitrine`, `shopping-marque-zara` et `shopping-marque-scuffers`.
- Delete: `src/maquettes/MaquettesShopping.tsx`, `src/maquettes/logos/`, son branchement dans `Coque.tsx` et les vues `shopping-a|b|c|fiche`.

- [ ] **Step 1 : ajouter le contrôle hors ligne, puis lancer `node outils/hors-ligne.mjs`.** On attend : OK.
- [ ] **Step 2 : prendre les captures en sombre et en clair**, et les regarder : logos lisibles, rien qui déborde.
- [ ] **Step 3 : lancer toutes les suites** (`suites.sh`). On attend 0 échec.
- [ ] **Step 4 : chercher des numéros de réservation** dans le diff, commit, push, suivi du déploiement GitHub Pages, puis vérification en ligne : les textes « Tes marques » et « Ses boutiques » sont dans les fichiers servis.
