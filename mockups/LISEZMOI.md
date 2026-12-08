# Maquettes : trois directions artistiques

Trois pistes, les mêmes trois écrans (Aujourd'hui, billet du vol aller, fiche d'un lieu), en sombre et en clair,
au format iPhone 15 Pro (393 × 852). Instant simulé : jeudi 17 décembre 2026, 9 h 41 à Tel Aviv.

| Piste | Dossier | Parti pris |
|---|---|---|
| A, Nuit de décembre | `a-nuit/` | velours bordeaux, or, lacería ; Bodoni Moda + Jost ; la guirlande s'allume à l'ouverture |
| B, Línea | `b-linea/` | la journée comme une ligne de métro ; SF Pro ; vrai plan, feuille à tirer au doigt |
| C, Cartel | `c-cartel/` | un aplat de couleur par écran, chiffres immenses ; Archivo ; panneau à palettes |

## Regarder

```bash
node mockups/outils/servir.mjs
```

Puis http://localhost:5320/ (page de comparaison). Sur l'iPhone, le Mac sur son partage de connexion :
http://172.20.10.2:5320/

Chaque piste s'ouvre seule : `a-nuit/?ecran=aujourdhui|vol|lieu&theme=sombre|clair&cadre=1`
(`cadre=1` dessine l'heure et l'île dynamique, `fige=1` pose tout dans son état final).

## Outils (`outils/`)

- `polices.mjs` : héberge les polices Google dans `shared/fonts/` (une adresse = un fichier).
- `icones.mjs` : extrait les icônes Phosphor et Lucide utilisées dans `shared/icones.js`.
- `cartes.mjs` : fabrique les tracés (côtes Natural Earth, plan OpenStreetMap, trajet à pied OSRM).
- `capturer.mjs` : captures WebKit (moteur de Safari) + relevé des débordements et des zones tactiles.
- `eprouver.mjs` : animations, onglets, copier, favori, mouvement réduit.
- `planche.mjs`, `filmer.mjs` : planches et vidéo `captures/signatures.mp4`.

## Sources des données (relevées le 8 décembre 2026)

- Vol : données fournies par Victor ; terminal 3 à Tel Aviv (Israel Airports Authority), terminal 1 à Madrid (Aena, vols hors Schengen).
- Bus Exprés Aeropuerto 5 € (EMT, BOCM du 31/12/2025) ; taxi 33 € fixe dans la M-30 (Comunidad de Madrid).
- Bodega de la Ardosa : esMadrid, Guía Repsol, Madrid City Tourism ; LL Showbar : llshowbar.com.
- Météo : prévision Open-Meteo pour le 17 décembre. Plan : © les contributeurs d'OpenStreetMap.

Aucune référence de réservation dans ces pages : les lignes du Coffre sont masquées.
