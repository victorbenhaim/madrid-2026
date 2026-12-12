# Les automates implicites de l'app Madrid (12 décembre 2026)

## C'est quoi ?

Un « automate implicite », c'est quelque chose qui passe par plusieurs états sans que ces états soient écrits clairement à un seul endroit. Par exemple, le séjour passe par sept étapes : « avant », « en vol », « à Madrid », « jour du départ »… Ces étapes sont recalculées à plusieurs endroits du code. Elles sont codées par des comparaisons d'heures, des cases vraies ou fausses, des clés gardées sur l'iPhone ou des minuteries.

Le risque : un état impossible, un état dont on ne sort jamais, ou deux endroits qui ne disent pas la même chose.

**Méthode.** Trois relecteurs ont lu les 5 400 lignes de l'app écrites à la main (hors données générées et maquettes), chacun sur un tiers. J'ai ensuite vérifié moi-même chaque bug ci-dessous :
- deux par un essai dans le moteur de Safari ;
- les autres en relisant les lignes en cause.

**Résultat :** 49 automates. 13 cachent un bug confirmé, 23 sont fragiles et 13 vont bien. Deux points restent à vérifier sur l'iPhone.

## Corrigé le 12 décembre

Les 13 bugs sont corrigés. Chacun a son essai dans `outils/eprouver-automates.mjs` (37 contrôles), qui a d'abord échoué sur l'ancien code, puis passé :
1. **Feuille** : elle ne prend le focus qu'à son ouverture (`Feuille.tsx`).
2. **Barre d'onglets** : tant que le clavier est ouvert, l'app surveille aussi les changements de la page. Un champ qui disparaît la fait revenir (`Coque.tsx`). Le formulaire de l'hôtel n'était en fait pas touché, seul le budget l'était.
3. **Copilote** : une étape dure jusqu'au début de la suivante (au moins 30 min), la dernière jusqu'au bout de la nuit. Un second toucher à moins de 0,7 s est ignoré, sur « J'y suis » comme dans « Avant de partir » (`copilote.ts`, `geste.ts`).
4. **Ordre** : un lieu ajouté après un réordonnancement se range à son heure (`programme.ts`).
5. **Détaxe** : le suivi fait foi. La liste le lit, et décocher un achat l'en retire (`detaxe.ts`).
6. **Écran blanc** : une barrière d'erreur par écran et autour des plans. Si un morceau manque, l'app se recharge une fois d'elle-même, sinon elle propose « Recharger l'app » (`Barriere.tsx`). En corrigeant, un nouveau risque est apparu : recharger une page qu'on est en train de quitter détournait la navigation (3 fois sur 3 dans le moteur de Safari). Il est corrigé et éprouvé lui aussi.
7. **Plan d'Explorer** : il ne se recadre que si le lieu choisi change. Il reste monté quand on change d'onglet (`Explorer.tsx`, `Carte.tsx`).
8. **Hôtel** : l'avertissement reste affiché. L'app retient l'adresse que les coordonnées placent vraiment, et réessaie au prochain enregistrement. La carte de l'hôtel le signale (`Hotel.tsx`).
9. **Position** : une recherche demandée reprend au retour sur l'écran. « Position indisponible » a un bouton « Réessayer » (`position.ts`).
10. **Plan hors ligne** : il n'est noté « prêt » que si tout est gardé (`horsLigne.ts`).
11. **Météo** : le service worker ne garde plus la météo. L'app seule garde son relevé, avec son heure, et dit « relevé hier à… » s'il le faut (`vite.config.ts`, `meteo.ts`).
12. **Rappels** : « Enregistrement ouvert » s'en va quand la case est cochée. Après minuit, on lit « Départ à 5 h ». Tous les rappels du moment s'affichent, trois au plus, le 21 au soir (`rappels.ts`).
13. **Budget** : il se juge après l'arrondi, un 0 gardé vaut « pas de budget », et « Retirer le budget » existe (`MaListe.tsx`).

Les deux points « à vérifier sur l'iPhone » ont été examinés ensuite (essais 14 et 15) :
- **Le nom d'un billet** : fermer la feuille le gardait déjà. Il se perdait seulement si l'app passait en arrière-plan pendant la saisie, puis que l'iPhone la fermait. Il est maintenant gardé à la fermeture et au passage en arrière-plan. Au passage, un **troisième bug** est apparu : retirer un billet juste après avoir tapé son nom le faisait revenir. C'est corrigé (`Billets.tsx`).
- **L'écran du billet** : confirmé. Au retour dans l'app, l'écran pouvait s'éteindre, car le verrou relâché par l'iPhone n'était pas redemandé. Il l'est maintenant. Ouvrir puis fermer vite un billet laissait aussi un verrou en trop (l'écran ne s'éteignait plus), corrigé lui aussi.

Ensuite, les points **fragiles les plus utiles pour le voyage** ont été corrigés (essais 16 à 21) :
- **Coffre** : « Annuler » existe. Un champ vidé puis « OK » n'efface plus rien : effacer passe par un bouton « Effacer ». Une copie refusée affiche « Pas copié ». Une référence affichée n'est pas masquée en arrière-plan, car la carte du vol la montre déjà en clair (c'était voulu).
- **L'app restée ouverte d'un jour à l'autre** : Programme rouvre sur le jour même, Réservations passe au vol retour une fois à Madrid, Boutiques suit le jour, et la ligne du plan vivant prend la couleur du nouveau jour.
- **Pages** : une autre page du même onglet s'ouvre en haut. Une fiche d'Explorer aussi, et la liste reprend là où on l'avait laissée.
- **« Ajouter à mon programme »** : la feuille s'affiche sur toute l'app. Le voile couvre l'écran et la feuille passe au-dessus des onglets.
- **Montants** : une seule lecture pour toute l'app. « 1.299 », « 1.299,90 » et « 1,299.90 » valent 1 299, et les nombres négatifs sont refusés, comparateur compris.

Restent fragiles, sans effet sur le voyage prévu : les étapes du séjour recalculées à plusieurs endroits (un vol en retard), une horloge par écran, la météo entre minuit et 5 h, la feuille d'Explorer, le stockage sur l'iPhone, l'hôtel par défaut, les cases repérées par leur nom, le taux sans réseau, l'ajout de plusieurs billets, « Autour de moi » touché deux fois, la liste d'achats non modifiable et la détaxe comptée par ligne.

---

## 1. Bugs confirmés (ce que tu verrais, avant la correction du 12 décembre)

| # | Ce que tu verrais | Où | Pourquoi |
|---|---|---|---|
| 1 | En tapant le nom ou l'adresse de l'hôtel (ou le nom d'un billet, ou l'heure dans « Ajouter à mon programme »), **le clavier se ferme tout seul au bout de 30 s**. *Testé.* | `src/components/Feuille.tsx:10-16` | La feuille remet le focus sur elle-même à chaque rafraîchissement de l'écran (toutes les 30 s), car elle croit s'ouvrir à nouveau. |
| 2 | Après avoir fixé le budget avec la touche « OK » du clavier, **la barre d'onglets reste cachée**. *Testé.* Même risque en validant le formulaire de l'hôtel au clavier. | `src/components/Coque.tsx:66-74`, `src/components/shopping/MaListe.tsx:112-128` | La barre se cache pendant la saisie et réapparaît quand le champ perd le focus. Or un champ qui disparaît de l'écran ne prévient pas qu'il perd le focus. |
| 3 | Le copilote dit **« Tu y es »** devant une étape sautée le matin, si tu repasses devant le soir. Un **double toucher sur « J'y suis » coche deux étapes**. Même chose dans « Avant de partir ». | `src/lib/copilote.ts:114`, `src/aujourdhui/Maintenant.tsx:120`, `src/ecrans/Aujourdhui.tsx:186` | « Sur place » n'a pas d'heure de fin. Le bouton reste le même et passe aussitôt à l'étape suivante. |
| 4 | Après avoir **réordonné une journée**, un lieu ajouté depuis Explorer se range en dernier, quelle que soit son heure. La **« prochaine étape »** suit alors l'ordre de la liste, pas l'heure. | `src/lib/programme.ts:16-28`, `src/lib/copilote.ts:122` | Un lieu absent de l'ordre enregistré part à la fin, contrairement à ce que dit le commentaire du code. |
| 5 | Le 22 au matin, **le nombre de documents de détaxe à valider peut être faux**. Exemples : un achat décoché reste compté ; une ligne retirée du suivi reste « Détaxe » dans la liste. | `src/components/shopping/MaListe.tsx:36-47, 61, 78`, `src/components/SuiviDetaxe.tsx:44` | Le même fait est gardé à deux endroits (la liste d'achats et le suivi). Chaque côté peut changer sans prévenir l'autre. |
| 6 | Après une **mise à jour de l'app** pendant qu'elle est ouverte (par exemple celle prévue le 16), **écran blanc** possible en ouvrant un écran ou le plan. | `vite.config.ts:15, 39` ; aucune « barrière d'erreur » dans `src/` | La nouvelle version efface les fichiers de l'ancienne. Si un morceau manque, rien n'attrape l'erreur et toute l'app tombe. |
| 7 | Dans Explorer, avec une fiche ouverte, **le plan revient sur le lieu et zoome toutes les 30 s**, ce qui annule tes déplacements. Le plan est aussi **reconstruit à chaque changement d'onglet**. | `src/ecrans/Explorer.tsx:107-109`, `src/explorer/Carte.tsx:148-158` | La liste des lieux est recréée à chaque rafraîchissement, ce qui relance le recadrage. Le plan n'existe que si l'onglet est devant. |
| 8 | Si la nouvelle adresse de l'hôtel est **introuvable**, l'avertissement s'efface aussitôt. Les distances restent celles de l'ancien hôtel **pour toujours** : enregistrer à nouveau ne replace jamais l'adresse. | `src/components/Hotel.tsx:71-85` | L'enregistrement relance la remise à zéro du formulaire, qui efface le message. La comparaison « adresse changée ? » ne voit plus de différence. |
| 9 | « Me situer » peut rester bloqué sur **« Recherche de ta position… »** ou **« Position indisponible »**, sans bouton pour réessayer, si tu changes d'onglet au mauvais moment. | `src/lib/position.ts:47-51`, `src/aujourdhui/Maintenant.tsx:128` | Le suivi s'arrête en quittant l'écran. Il ne reprend que si une première position a déjà été reçue. |
| 10 | **Plan hors ligne vide** possible : un premier essai sur un mauvais réseau marque la préparation « faite » pour 7 jours. | `src/lib/horsLigne.ts:43-45` | La date est enregistrée même si tous les téléchargements ont échoué. |
| 11 | Hors ligne, **la météo montre une prévision vieille de 3 jours comme si elle était fraîche** (« relevé à » l'heure actuelle). | `vite.config.ts:47-49`, `src/lib/meteo.ts:49-51` | Le cache de l'app répond à la place du réseau, puis l'app date ce vieux relevé de « maintenant ». |
| 12 | **Rappels trompeurs :** | `src/data/rappels.ts:23-38` ; `src/ecrans/Aujourdhui.tsx:115` (`slice(0, 2)`) | Chaque rappel a sa propre fenêtre d'heures, sans état « fait ». Seuls les deux premiers s'affichent. |
| | - « Enregistrement ouvert » reste affiché même une fois la case « S'enregistrer en ligne » cochée. | | |
| | - « Départ demain à 5 h » dit « demain » jusqu'à 4 h 30 le 22. | | |
| | - Comme seuls deux rappels s'affichent, l'assurance ou le taxi peuvent passer à la trappe. | | |
| 13 | Un budget de **« 0,4 »** devient 0 € : la barre est pleine et l'écran dit « Il te reste 0 € ». On ne peut plus revenir à « pas de budget ». | `src/components/shopping/MaListe.tsx:112-116` | Le contrôle se fait avant l'arrondi. |

**À vérifier sur l'iPhone :**
- le nom tapé pour un billet est peut-être perdu si tu fermes la feuille sans valider (`src/components/Billets.tsx:76-110`) ;
- l'écran du billet peut s'éteindre au retour dans l'app, car le verrou anti-veille n'est pas repris (`src/components/Billets.tsx:81-86`).

---

## 2. Fragiles (rien ne casse aujourd'hui, mais un rien suffirait)

**Le séjour lui-même**
- **Les étapes du séjour** (avant, décollage, en vol, à Madrid, jour du départ, retour, après) sont recalculées en une dizaine d'endroits. Les heures des vols sont recopiées en dur dans les textes. Un vol décalé demanderait une dizaine de modifications. Un vol en retard afficherait le plan de Madrid encore dans l'avion. Fichiers : `src/lib/temps.ts:80-94`, `src/ecrans/Aujourdhui.tsx:44-70`, `src/data/rappels.ts`, `src/components/Coque.tsx:45`, `src/ecrans/Programme.tsx:32`.
- **Une horloge par écran.** Chaque écran a sa propre horloge de 30 s. Pendant au plus 30 s, la couleur de la barre d'onglets et l'écran, ou Programme et Aujourd'hui, peuvent ne pas être d'accord (`src/lib/maintenant.ts:21`).
- **La météo d'Aujourd'hui** suit la date du calendrier, mais la pastille « J » suit la règle des 5 h. Entre minuit et 5 h, elles ne parlent pas du même jour (`src/ecrans/Aujourdhui.tsx:83`, `src/aujourdhui/Maintenant.tsx:79`).

**Des écrans figés au moment où ils s'ouvrent** (les écrans restent ouverts en arrière-plan)
- **Réservations** reste sur « Aller » après l'atterrissage (`src/ecrans/Reservations.tsx`, état initial).
- **Le jour choisi dans Boutiques** ne change pas au lendemain (`src/components/shopping/Boutiques.tsx:43`).
- **L'onglet Programme** rouvre le jour vu la veille (`src/components/Coque.tsx:63`).

**La position dans les pages et dans les feuilles**
- **Pas de retour en haut de page** dans Conseils et dans les fiches d'Explorer : une page s'ouvre à la hauteur de la précédente (`src/ecrans/Conseils.tsx:41-45`, `src/explorer/Tiroir.tsx`).
- **La feuille d'Explorer** est rangée à trois endroits (cran, position animée, masque). Deux animations se disputent le lâcher, et la première position est une estimation (`src/explorer/Tiroir.tsx:22-63`).
- **« Ajouter à mon programme » dans une fiche à mi-hauteur** : le voile ne couvre pas le haut de l'écran et le bas de la feuille passe sous la barre d'onglets (`src/components/Feuille.tsx:24`, aucun « portail »).

**Les données gardées sur l'iPhone**
- **Les données gardées sur l'iPhone** : une écriture ratée (mémoire pleine, navigation privée) ne dit rien, et les données n'ont pas de numéro de version (`src/lib/stockage.ts:78`).
- **Safari et l'app installée** ne partagent pas leurs données : ce qui est saisi dans Safari avant l'installation n'est pas dans l'app.
- **L'hôtel enregistré** remplace entièrement l'hôtel par défaut : une correction future des données par défaut n'arrivera jamais sur l'iPhone (`src/components/Hotel.tsx:14-16`).
- **Cocher « Réserver l'hôtel »** marque l'hôtel par défaut comme réservé, sans vérifier le nom ni l'adresse (`src/lib/coches.ts:10-12`).
- **Les cases cochées** sont repérées par leur nom technique : renommer une étape la décoche (`src/lib/coches.ts:13`).

**Les écrans pratiques**
- **Le coffre** : il n'y a pas de bouton « Annuler », et valider un champ vide efface la référence. Une référence révélée le reste, et la référence de l'hôtel s'ouvre à deux endroits séparés (`src/components/Coffre.tsx:48-97`).
- **« Copié »** : la minuterie n'est pas remise à zéro, et un échec ne dit rien (`src/components/Coffre.tsx:22-31`).
- **Le taux de change** : la mention « sans réseau » est figée à l'ouverture de l'écran, et la lecture n'a pas de délai maximum (`src/lib/taux.ts`, `src/components/Convertisseur.tsx:16`).
- **Les billets** : si l'ajout de plusieurs fichiers échoue au milieu, les premiers sont gardés mais pas affichés, ce qui crée des doublons au nouvel essai (`src/lib/billets.ts:53`).
- **« Autour de moi » dans Explorer** : deux touchers lancent deux recherches, et une réponse tardive peut rallumer le filtre (`src/ecrans/Explorer.tsx:39-52`).
- **La liste d'achats** : un article sans prix ne peut jamais être détaxé, et rien n'est modifiable après l'ajout. La lecture des montants est copiée trois fois, et « 1.299 » ou « 1,299.90 » sont mal lus (`src/lib/shopping.ts:16-18`, `src/components/Convertisseur.tsx:7-10`, `src/components/SuiviDetaxe.tsx:15`).
- **Le comparateur Espagne-Israël** accepte les nombres négatifs (`src/components/shopping/MaListe.tsx:155-162`).
- **Le suivi de la détaxe** compte des lignes, pas des documents : trois articles sur un ticket comptent pour trois. Il n'y a pas d'état « validé à la borne » (`src/components/SuiviDetaxe.tsx`, `src/lib/detaxe.ts:2`).

**Le plan vivant**
- **Ses couleurs** ne changent pas quand le jour change, tant que l'app reste ouverte (`src/aujourdhui/PlanVivant.tsx:83, 119`).

---

## 3. Sains

Ils vont bien, parce que leur état n'a qu'une source ou que ses changements sont simples :
- les segments (Shopping, Explorer, Réservations) ;
- les lignes dépliables et le filtre de marque ;
- « Dans ta liste » ;
- les tailles ;
- les badges « vérifié / à confirmer » ;
- la voix ;
- le thème clair ou sombre ;
- l'apparition des éléments (Revele) ;
- le mode « Réordonner » de Programme ;
- l'état d'un vol dans Réservations (« Ouvre… », « Ouvert », « En vol », « Vol effectué ») ;
- le préchargement des écrans ;
- la ligne YASS partagée entre les programmes du vendredi.

---

## Pour corriger, dans l'ordre

1. **Feuille** : ne remettre le focus qu'à l'ouverture, pas à chaque rafraîchissement. **Barre d'onglets** : la réafficher aussi quand le champ disparaît.
2. **Copilote** : donner une fin à « sur place » (l'heure de l'étape suivante). Bloquer le double toucher. Ranger les ajouts à leur heure, et choisir la prochaine étape par l'heure.
3. **Détaxe** : une seule source pour l'état « détaxé », la liste d'achats décrivant le suivi.
4. **Écran blanc** : ajouter une barrière d'erreur, qui recharge l'app si un morceau manque.
5. **Les autres** dans l'ordre du tableau : plan d'Explorer, hôtel, position, hors ligne, météo, rappels, budget.

Chaque correction s'accompagne d'un essai qui échoue d'abord, puis passe.
