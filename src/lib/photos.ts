// Les photos des lieux (Wikimedia Commons, licences libres, choisies le 15/12) : gardées dans l'app, donc lisibles
// sans réseau. Chaque photo porte son auteur et sa licence ; « Crédits des photos » (Conseils) donne les liens.
import credits from '../assets/lieux/credits.json';
import type { Etape } from '../data/types';
import { REPERES } from '../data/reperes';

const URLS = import.meta.glob('../assets/lieux/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;

/** `sujet` : la photo montre le lieu lui-même, sa rue, ou son quartier (`montre` dit lequel), faute de photo libre du lieu. */
export interface Credit { auteur: string; licence: string; page: string; sujet: 'lieu' | 'rue' | 'quartier'; montre?: string }
export const CREDITS = credits as Record<string, Credit>;
export interface Photo { cle: string; url: string; credit: Credit }

export function photo(cle: string): Photo | null {
  const url = URLS[`../assets/lieux/${cle}.jpg`];
  const credit = CREDITS[cle];
  return url && credit ? { cle, url, credit } : null;
}

/** La photo du haut d'« Aujourd'hui », jour par jour (le 22, l'écran garde le compte à rebours du vol). */
const DU_JOUR: Record<number, string> = { 1: 'puerta-del-sol', 2: 'rue-gran-via', 3: 'palacio-real-de-madrid', 4: 'parque-del-retiro', 5: 'templo-de-debod' };
export const photoDuJour = (numero: number) => photo(DU_JOUR[numero] ?? '');

/** Les lieux dont la photo porte un autre nom. */
const ALIAS: Record<string, string> = { 'palacio-de-cibeles-cibeles': 'cibeles', 'yass-party-sala-but': 'sala-but' };
/** Les rues commerçantes : une boutique sans photo à elle prend celle de sa rue. */
const RUES: [RegExp, string][] = [[/Fuencarral/i, 'rue-fuencarral'], [/Serrano/i, 'rue-serrano'], [/Gran V[ií]a/i, 'rue-gran-via'], [/Preciados/i, 'rue-preciados']];

/** La photo d'une étape : celle de son lieu, sinon celle de sa rue ; une étape à l'hôtel a celle du Regina, si c'est
 *  toujours l'hôtel enregistré dans l'app. */
export function photoEtape(e: Etape, hotel = ''): Photo | null {
  for (const id of [e.lieuId, e.evenementId]) {
    if (!id) continue;
    const propre = photo(ALIAS[id] ?? id);
    if (propre) return propre;
    const adresse = REPERES[id]?.adresse ?? '';
    const rue = RUES.find(([motif]) => motif.test(adresse));
    if (rue) return photo(rue[1]);
  }
  return /h[ôo]tel/i.test(e.titre) && /regina/i.test(hotel) ? photo('hotel-regina') : null;
}

/** Le nom de ce que montre une photo, pour la page des crédits. */
const NOMS: Record<string, string> = {
  'rue-fuencarral': 'Calle de Fuencarral', 'rue-serrano': 'Calle de Serrano', 'rue-gran-via': 'Gran Vía', 'rue-preciados': 'Calle de Preciados',
  cibeles: 'Plaza de Cibeles', 'sala-but': 'Sala But', 'hotel-regina': 'Hotel Regina', 'puerta-del-sol': 'Puerta del Sol',
};
export const nomPhoto = (cle: string) => (NOMS[cle] ?? REPERES[cle]?.nom ?? cle).replace(/\s*\(.*\)\s*$/, '');

/** La page de la licence : « CC BY-SA 3.0 es » → …/by-sa/3.0/es/ ; « CC0 » → le domaine public de Creative Commons. */
export function lienLicence(licence: string): string | null {
  if (/^CC0/i.test(licence)) return 'https://creativecommons.org/publicdomain/zero/1.0/';
  const m = licence.match(/^CC (BY(?:-SA)?) (\d\.\d)(?: ([a-z]{2}))?$/i);
  return m ? `https://creativecommons.org/licenses/${m[1]!.toLowerCase()}/${m[2]}/${m[3] ? `${m[3].toLowerCase()}/` : ''}` : null;
}
