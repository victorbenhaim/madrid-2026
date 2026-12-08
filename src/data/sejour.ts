// Le séjour : dates, fuseaux, vols, hôtel par défaut et avantages de la carte.
// Aucune référence de réservation ici (règle absolue) : elles vivent dans le Coffre, sur l'iPhone seulement.
import type { Avantage, Hotel, Vol } from './types';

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

/** Hôtel candidat, pas encore réservé : tout est modifiable dans l'app (gardé sur l'iPhone). */
export const HOTEL_PAR_DEFAUT: Hotel = {
  statut: 'a-reserver',
  nom: 'Hotel Regina',
  adresse: 'Calle de Alcalá 19, 28014 Madrid',
  lat: 40.41795,
  lon: -3.69983,
  nuits: 5,
  petitDejeuner: true,
  arrivee: 'à partir de 14 h',
  depart: 'avant 12 h',
  bagagerie: 'Bagagerie 24 h/24',
  site: null,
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
