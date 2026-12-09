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

const minutes = (hhmm: string) => { const [h = '0', m = '0'] = hhmm.trim().split(':'); return Number(h) * 60 + Number(m); };
const JOURS_ORDRE: CleJour[] = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];

/** Ouvert à cet instant, à l'heure de Madrid ? Une plage qui passe minuit compte aussi pour le lendemain matin. */
export function ouvertA(horaires: Horaires | null, jourSemaine: number, minuteDuJour: number): boolean | null {
  if (!horaires) return null;
  const dans = (plages: string | null | undefined, t: number, veille: boolean) => {
    if (!plages || plages.trim().toLowerCase().startsWith('ferm')) return false;
    return plages.split(',').some((p) => {
      const [d, f] = p.split('-');
      if (!d || !f) return false;
      const a = minutes(d);
      let b = minutes(f);
      if (b <= a) b += 24 * 60;
      return veille ? a <= t + 24 * 60 && t + 24 * 60 < b : a <= t && t < b;
    });
  };
  const aujourdhui = horaires[JOURS_ORDRE[jourSemaine]!];
  const hier = horaires[JOURS_ORDRE[(jourSemaine + 6) % 7]!];
  return dans(aujourdhui, minuteDuJour, false) || dans(hier, minuteDuJour, true);
}
