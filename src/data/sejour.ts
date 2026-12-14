// Le séjour : dates, fuseaux, vols, hôtel par défaut et avantages de la carte.
// Aucune référence de réservation ici (règle absolue) : elles vivent dans le Coffre, sur l'iPhone seulement.
import type { Avantage, Hotel, Source, Vol } from './types';

export const FUSEAU_MADRID = 'Europe/Madrid';
export const FUSEAU_ISRAEL = 'Asia/Jerusalem';

/** Premier et dernier jour du séjour (dates de Madrid). */
export const JOURS_DU_SEJOUR = ['2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21', '2026-12-22'] as const;

/** Lendemain du retour : excursion de travail à Jérusalem à 8 h. Rien ne doit déborder sur ce jour. */
export const LENDEMAIN = { date: '2026-12-23', libelle: 'Excursion de travail à Jérusalem à 8 h' };

const sourceIaa = { nom: 'Israel Airports Authority', url: 'https://www.iaa.gov.il/en/companies/airline-companies/air-europa-lineas-aereas-s-a-u/', consulte: '2026-12-08' };
const sourceAena = { nom: 'Aena', url: 'https://www.aena.es/en/madrid-barajas-adolfo-suarez/airlines/air-europa.html', consulte: '2026-12-08' };

export const VOLS: Vol[] = [
  {
    id: 'aller',
    sens: 'Vol aller',
    numero: 'UX1302',
    compagnie: 'Air Europa',
    depart: { code: 'TLV', ville: 'Tel Aviv', aeroport: 'Ben Gurion', terminal: 'Terminal 3', iso: '2026-12-17T16:05:00+02:00', fuseau: FUSEAU_ISRAEL },
    arrivee: { code: 'MAD', ville: 'Madrid', aeroport: 'Madrid-Barajas', terminal: 'Terminal 1', iso: '2026-12-17T20:30:00+01:00', fuseau: FUSEAU_MADRID },
    direct: true,
    tarif: 'Economy Standard',
    formule: 'FlyAll GO',
    bagages: { soute: '1 valise en soute', cabine: 'Bagage cabine 8 kg' },
    enregistrement: '2026-12-15T16:05:00+02:00',
    sources: [sourceIaa, sourceAena],
  },
  {
    id: 'retour',
    sens: 'Vol retour',
    numero: 'UX1301',
    compagnie: 'Air Europa',
    depart: { code: 'MAD', ville: 'Madrid', aeroport: 'Madrid-Barajas', terminal: 'Terminal 1', iso: '2026-12-22T08:30:00+01:00', fuseau: FUSEAU_MADRID },
    arrivee: { code: 'TLV', ville: 'Tel Aviv', aeroport: 'Ben Gurion', terminal: 'Terminal 3', iso: '2026-12-22T14:20:00+02:00', fuseau: FUSEAU_ISRAEL },
    direct: true,
    tarif: 'Economy Standard',
    formule: 'FlyAll GO',
    bagages: { soute: '1 valise en soute', cabine: 'Bagage cabine 8 kg' },
    enregistrement: '2026-12-20T08:30:00+01:00',
    sources: [sourceIaa, sourceAena],
  },
];

/** L'hôtel, réservé pour de bon le 14/12/2026 (5 nuits, 1 adulte). Aucune référence ici, le site est public :
 *  elle se saisit dans le Coffre. Tout reste modifiable dans l'app (gardé sur l'iPhone). */
export const HOTEL_PAR_DEFAUT: Hotel = {
  statut: 'reserve',
  nom: 'Hotel Regina',
  adresse: 'Calle de Alcalá 19, 28014 Madrid',
  lat: 40.41795,
  lon: -3.69983,
  nuits: 5,
  petitDejeuner: true,
  arrivee: 'à partir de 14 h',
  depart: 'avant 12 h',
  bagagerie: 'Bagagerie 24 h/24',
  site: 'https://www.hotelreginamadrid.com/',
};

/** Avant le 14/12, le Regina était « à réserver » par défaut, et l'iPhone a pu le garder ainsi : il est réservé. */
export const hotelAJour = (h: Hotel): Hotel =>
  (h.statut === 'a-reserver' && h.nom.trim() === HOTEL_PAR_DEFAUT.nom ? { ...h, statut: 'reserve' } : h);

const LE_14 = '2026-12-14';
const aPied = (destination: string, etape?: string) =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent('Hotel Regina, Calle de Alcalá 19, Madrid')}&destination=${encodeURIComponent(destination)}${etape ? `&waypoints=${encodeURIComponent(etape)}` : ''}&travelmode=walking`;

/** Ce que la réservation du Regina comprend, et ce qui l'entoure : affiché tant que l'hôtel gardé est le Regina. */
export const REGINA = {
  chambre: 'Double Courtyard (double intérieure), 20 m², côté cour : au calme',
  lit: 'Lit queen demandé à l’hôtel (ou deux lits simples)',
  petitDejeuner: 'Petit-déjeuner buffet inclus',
  arriveeNote: 'Ton arrivée vers 22 h est signalée',
  departNote: '13 h selon le fournisseur : à confirmer à la réception',
  sport: 'Salle de sport ouverte 24 h/24',
  metro: 'Métro Sevilla (ligne 2), à la porte',
  note: 'Noté 9,7 sur 10 (6 101 avis). Hôtel depuis 1918, entièrement rénové en janvier 2020.',
  /** Mesurés sur Google Maps par Victor le 14/12 ; chaque ligne ouvre l'itinéraire à pied. */
  aPied: [
    { vers: 'Gran Vía', temps: 'environ 2 min', lien: aPied('Gran Vía 1, Madrid') },
    { vers: 'Puerta del Sol', temps: '3 à 5 min', lien: aPied('Puerta del Sol, Madrid') },
    { vers: 'Chueca, Plaza de Pedro Zerolo', temps: '5 min, 400 m', lien: aPied('Plaza de Pedro Zerolo, Madrid') },
    { vers: 'Plaza de Santa Ana, Huertas', temps: 'environ 5 min', lien: aPied('Plaza de Santa Ana, Madrid') },
    { vers: 'EME Studios puis Scuffers, Fuencarral', temps: '14 min, 1 km', lien: aPied('Calle de Fuencarral 74, Madrid', 'Calle de Fuencarral 47, Madrid') },
  ],
  sources: [
    { nom: 'Hotel Regina : la chambre Double Courtyard', url: 'https://www.hotelreginamadrid.com/en/rooms/double-courtyard/', consulte: LE_14 },
    { nom: 'Hotel Regina : depuis 1918, métro à la porte', url: 'https://www.hotelreginamadrid.com/en/location/', consulte: LE_14 },
    { nom: 'Metro de Madrid, ligne 2', url: 'https://www.metromadrid.es/es/linea/linea-2', consulte: LE_14 },
  ] satisfies Source[],
};

/** Ce que coûtent les réservations (montants de Victor, 14/12/2026). */
export const BUDGET = {
  vols: { libelle: 'Vols Air Europa aller-retour, valise en soute incluse', montant: '1 399 ₪' },
  hotel: { libelle: 'Hotel Regina, 5 nuits, petit-déjeuner inclus', montant: '645 $', equivalent: 'environ 2 141 ₪' },
  total: 'environ 3 540 ₪',
};

export const AVANTAGES: Avantage[] = [
  {
    id: 'assurance',
    titre: 'Assurance voyage Harel offerte',
    detail: '10 jours, à souscrire sur le site de Cal avant le départ.',
    action: { libelle: 'Site de Cal', url: 'https://www.cal-online.co.il/' },
    aFaireAvantDepart: true,
  },
  {
    id: 'ben-gurion',
    titre: 'Avantage avant le vol à Ben Gurion',
    detail: 'Salon ASPIRE à prix réduit, ou une eSIM Airalo.',
    aFaireAvantDepart: true,
  },
  {
    id: 'change',
    titre: 'Frais de change réduits',
    detail: 'Les paiements en euros avec la carte coûtent moins cher en frais de change.',
    aFaireAvantDepart: false,
  },
];
