// Le programme jour par jour. Chaque jour prend la couleur de la ligne de métro qui le sert.
// J1 est vérifié (sources dans data/sejour.ts et le plan) ; les jours suivants se complètent avec la recherche.
import type { Jour } from './types';

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const trajet = (de: string, a: string, mode: 'transit' | 'walking') =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(de)}&destination=${encodeURIComponent(a)}&travelmode=${mode}`;

export const PROGRAMME: Jour[] = [
  {
    numero: 1,
    date: '2026-12-17',
    titre: 'Arrivée et premier soir à Chueca',
    ligne: 'Ligne 8, celle de l’aéroport',
    changementFuseauApres: 'j1-decollage',
    etapes: [
      { id: 'j1-ben-gurion', heure: '13:05', fuseau: 'Asia/Jerusalem', titre: 'Ben Gurion, terminal 3', detail: '3 h avant le décollage, comme le conseille l’aéroport', vers: 'ligne', lien: maps('Ben Gurion Airport Terminal 3') },
      { id: 'j1-decollage', heure: '16:05', fuseau: 'Asia/Jerusalem', titre: 'Décollage du vol UX1302', detail: '5 h 25 de vol, direct', vers: 'vol' },
      { id: 'j1-barajas', heure: '20:30', titre: 'Madrid-Barajas, terminal 1', detail: 'Contrôle des passeports, puis bagages', vers: 'ligne', lien: maps('Aeropuerto Adolfo Suárez Madrid-Barajas Terminal 1') },
      { id: 'j1-bus', heure: '21:30', titre: 'Bus Exprés jusqu’à Cibeles', detail: '5 €, environ 30 min, puis 8 min à pied. Taxi : 33 € fixe', vers: 'pied', lien: trajet('Aeropuerto Madrid-Barajas Terminal 1', 'Calle de Alcalá 19, Madrid', 'transit') },
      { id: 'j1-diner', heure: '22:30', titre: 'Dîner à la Bodega de la Ardosa', detail: 'Malasaña, 12 min à pied de l’hôtel', lieuId: 'bodega-de-la-ardosa', vers: 'pied', lien: maps('Bodega de la Ardosa, Calle de Colón 13, Madrid') },
      { id: 'j1-verre', heure: '00:30', titre: 'Premier verre au LL Showbar', detail: 'Chueca, spectacle drag chaque soir', lieuId: 'll-showbar', vers: null, lien: maps('LL Showbar, Calle de Pelayo 11, Madrid') },
    ],
  },
  {
    numero: 2, date: '2026-12-18', titre: 'Gran Vía, puis la nuit électro', ligne: 'Ligne 1, Gran Vía',
    etapes: [
      { id: 'j2-shopping', heure: '10:30', titre: 'Shopping sur la Gran Vía', detail: 'Zara, Bershka et le reste du groupe Inditex', vers: 'pied', aConfirmer: true },
      { id: 'j2-zahara', heure: '20:00', titre: 'Zahara, ZAHARAVE:lite', detail: 'Sala Villanos', vers: 'pied', aConfirmer: true },
      { id: 'j2-yass', heure: '00:30', titre: 'YASS! Party', detail: 'Sala BUT, Calle Barceló 11', vers: null, aConfirmer: true },
    ],
  },
  {
    numero: 3, date: '2026-12-19', titre: 'Les grandes visites', ligne: 'Ligne 2, Prado et Palacio Real',
    etapes: [
      { id: 'j3-visites', heure: '10:00', titre: 'Grandes visites', detail: 'Programme en cours de vérification', vers: null, aConfirmer: true },
      { id: 'j3-raphael', heure: '21:00', titre: 'Raphael, Raphaelísimo (en option)', detail: 'Movistar Arena', vers: null, option: true, aConfirmer: true },
    ],
  },
  {
    numero: 4, date: '2026-12-20', titre: 'Rastro, Retiro, La Latina', ligne: 'Ligne 5, La Latina',
    etapes: [
      { id: 'j4-rastro', heure: '10:00', titre: 'El Rastro', detail: 'Le marché du dimanche matin', vers: 'pied', aConfirmer: true },
      { id: 'j4-latina', heure: '13:30', titre: 'Tapas à La Latina', vers: 'ligne', aConfirmer: true },
      { id: 'j4-retiro', heure: '16:30', titre: 'Parc du Retiro', vers: null, aConfirmer: true },
    ],
  },
  {
    numero: 5, date: '2026-12-21', titre: 'Shopping et quartiers', ligne: 'Ligne 4, Serrano',
    etapes: [
      { id: 'j5-shopping', heure: '11:00', titre: 'Shopping et quartiers restants', vers: null, aConfirmer: true },
      { id: 'j5-melendi', heure: '21:00', titre: 'Melendi (en option)', detail: 'Movistar Arena', vers: null, option: true, aConfirmer: true },
    ],
  },
  {
    numero: 6, date: '2026-12-22', titre: 'Retour à Tel Aviv', ligne: 'Ligne 8, celle de l’aéroport',
    etapes: [
      { id: 'j6-vol', heure: '08:30', titre: 'Décollage du vol UX1301', detail: 'Madrid-Barajas, terminal 1 ; arrivée à Tel Aviv à 14 h 20', vers: null },
    ],
  },
];

export const jourNumero = (n: number) => PROGRAMME.find((j) => j.numero === n) ?? PROGRAMME[0]!;
