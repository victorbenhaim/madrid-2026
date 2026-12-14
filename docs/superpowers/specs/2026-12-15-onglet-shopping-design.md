# Onglet Shopping : la Vitrine des marques

## Pourquoi

Victor, le 15/12 : « la section mérite sa section à elle-même et pas cachée dans explorer, et mérite une
refonte/relift avec icônes des marques, plus de pertinence, elle doit être parfaitement faite pour moi ».

Ses choix, faits avec des boutons :
- ce qu'il veut voir en premier : ses marques, en logos ;
- un 6e onglet dans la barre du bas ;
- les vrais logos : sites officiels, Simple Icons, et Wikimedia Commons pour les sites qui refusent les robots ;
- la direction A « Vitrine » parmi trois maquettes (`docs/maquettes/shopping-3-directions.png`).

## Objectifs

- Shopping devient un onglet à part, le 4e des 6 : entre Explorer et Réservations.
- Premier écran : « Tes marques » en grille de logos (3 colonnes), puis toutes les marques rangées par familles :
  Sneakers, Créateurs espagnols, Mode espagnole, Grands magasins et outlets.
- Chaque marque a sa page, avec ce qui compte pour lui, et seulement ce qu'on sait :
  - l'écart avec Israël, ou « introuvable en Israël » ;
  - son passage sur le parcours du vendredi ;
  - ses boutiques à Madrid, avec l'horaire du jour, ouvert ou fermé, et la marche depuis l'hôtel ;
  - les pièces à regarder, avec « + Ma liste » ;
  - la taille à prendre ;
  - ce qu'on en dit sur internet ;
  - les tenues où elle entre ;
  - sa fiche de marque (style, gamme, pour toi).
- Rien ne disparaît. Ma liste et le budget, Tenues et « Ce qu'il te manque », les boutiques par quartier,
  À acheter (tendances) et Pour toi (tailles, cabine, Espagne ou Israël, bon à savoir, marques espagnoles)
  deviennent des pages de l'onglet, avec une porte visible sous la grille.

## Non-objectifs

- Pas de nouvelle recherche de prix ni d'horaires.
- Pas de changement dans Réservations ni dans les autres sujets de Conseils.

## À éviter

- Des logos trop petits, flous, ou chargés depuis internet : l'app doit marcher sans réseau.
- Une barre à 6 onglets qui coupe un nom, ou une cible de moins de 44 px.
- Perdre une fonction ou un lien : les anciennes adresses `/conseils/shopping` mènent au nouvel onglet,
  et les notifications ou tests qui y mènent continuent de marcher.

## Détails décidés

- « Tes marques » par défaut : Las Rozas Village, Scuffers, EME Studios, Zara, Mango, Nike, Footdistrict
  et HOFF (son vendredi et ses tenues). « Modifier » permet d'épingler ou de retirer une marque ; c'est
  gardé sur l'iPhone.
- En haut de l'écran : ce qu'il reste du budget, et le nombre de pièces à acheter. Les deux mènent à Ma liste.
- Tuiles : fond blanc dans les deux thèmes, comme des icônes d'app, avec le logo centré et le nom dessous.
  Sans logo, le nom s'écrit dans la tuile.
- Logos : 29 fichiers, moins de 200 Ko, rangés dans l'app. La source et la licence de chacun sont notées.
  Sans logo : El Corte Inglés, Lefties, Sfera, On, Springfield, The Style Outlets.
- Conseils garde une ligne « Shopping » qui mène à l'onglet ; le bouton du filtre Shopping d'Explorer aussi.

## Approches considérées

- **A Vitrine (choisie)** : la grille de logos, où l'on reconnaît les marques d'un coup d'œil.
- **B Cartes** : une marque par carte. C'est riche, mais on ne voit qu'une marque à la fois.
- **C Pour toi** : un classement par raisons. C'est très pertinent, mais moins visuel. Cette pertinence
  passe dans la page de chaque marque.

## Laissé au constructeur

- les adresses exactes des pages ;
- le découpage des fichiers ;
- la réaction de la tuile au toucher ;
- l'ordre des marques dans chaque famille.
