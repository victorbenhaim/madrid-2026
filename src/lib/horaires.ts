// Horaires lisibles : « 13:00-16:00, 20:30-23:45 » → « 13 h à 16 h, 20 h 30 à 23 h 45 ».
import type { CleJour, Horaires } from '../data/types';

const CLES: CleJour[] = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];

export function cleJour(dateISO: string): CleJour {
  const [a = 2026, m = 1, j = 1] = dateISO.split('-').map(Number);
  return CLES[new Date(Date.UTC(a, m - 1, j, 12)).getUTCDay()]!;
}

const h = (hhmm: string) => {
  const [hh = '0', mm = '00'] = hhmm.trim().split(':');
  const heure = Number(hh) % 24;
  return Number(mm) ? `${heure} h ${mm.padStart(2, '0')}` : `${heure} h`;
};

export function horaireLisible(brut: string | null | undefined): string | null {
  if (!brut) return null;
  if (brut.trim().toLowerCase().startsWith('ferm')) return 'Fermé';
  if (/^0?0:00-(24:00|23:59)$/.test(brut.trim())) return 'Ouvert 24 h/24';
  return brut.split(',').map((plage) => {
    const [d, f] = plage.split('-');
    return d && f ? `${h(d)} à ${h(f)}` : plage.trim();
  }).join(', ');
}

export function horaireDuJour(horaires: Horaires | null, dateISO: string): string | null {
  return horaires ? horaireLisible(horaires[cleJour(dateISO)]) : null;
}
