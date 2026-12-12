// Les rappels du voyage pour le Calendrier de l'iPhone (fichier .ics, norme RFC 5545). Le Calendrier préviendra à
// l'heure, même app fermée : l'app, sans serveur, ne peut pas envoyer de notification. Fabriqué au build (vite.config.ts)
// depuis les mêmes données que l'app : les vols, les étapes du 22 et le rappel du taxi. Ni l'hôtel ni une référence.
import { VOLS } from '../data/sejour';
import { PROGRAMME } from '../data/programme';
import { DEBUT_RAPPEL_TAXI, DETAIL_RAPPEL_TAXI } from '../data/rappels';
import { instantEtape } from './programme';

interface Rendezvous { id: string; debut: Date; fin: Date; titre: string; detail?: string; lieu?: string; alerte: number /* minutes avant */ }

const MIN = 60_000;
const utc = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const texte = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

/** Une ligne de plus de 75 octets se plie (suite précédée d'une espace), sans couper un caractère. */
function plier(ligne: string): string {
  const octets = (s: string) => new TextEncoder().encode(s).length;
  const morceaux: string[] = [];
  let courant = '';
  for (const c of ligne) {
    const limite = morceaux.length ? 74 : 75;
    if (octets(courant + c) > limite) { morceaux.push(courant); courant = c; } else courant += c;
  }
  morceaux.push(courant);
  return morceaux.join('\r\n ');
}

export function rendezvousDuVoyage(): Rendezvous[] {
  const [aller, retour] = VOLS;
  const jour22 = PROGRAMME.find((j) => j.numero === 6)!;
  const etape = (id: string) => jour22.etapes.find((e) => e.id === id)!;
  const aLHeure = (id: string, duree: number, alerte: number): Rendezvous => {
    const e = etape(id);
    const debut = instantEtape(jour22, e);
    // Le réveil : une alerte du Calendrier se tait en mode silencieux, l'alarme d'Horloge, elle, sonne.
    const detail = id === 'j6-reveil' ? `${e.detail}. Mets aussi une alarme dans Horloge : en mode silencieux, le Calendrier ne sonne pas.` : e.detail;
    return { id, debut, fin: new Date(debut.getTime() + duree * MIN), titre: e.titre, detail, alerte };
  };
  const vol = (v: NonNullable<typeof aller>, id: string, alerte: number): Rendezvous => ({
    id, debut: new Date(v.depart.iso), fin: new Date(v.arrivee.iso), titre: `Vol ${v.numero} ${v.depart.ville} → ${v.arrivee.ville}`,
    lieu: `${v.depart.aeroport}, ${v.depart.terminal}`, alerte,
  });
  const enregistrement = (v: NonNullable<typeof aller>, id: string): Rendezvous => ({
    id, debut: new Date(v.enregistrement), fin: new Date(new Date(v.enregistrement).getTime() + 15 * MIN),
    // Court, pour tenir sur une ligne du Calendrier ; même verbe que la case « S’enregistrer en ligne ».
    titre: `S’enregistrer : vol ${v.numero}`, detail: 'L’enregistrement en ligne est ouvert, sur le site ou l’app d’Air Europa : choisis ta place.', alerte: 0,
  });
  const taxi = new Date(DEBUT_RAPPEL_TAXI);
  return [
    enregistrement(aller!, 'enregistrement-aller'),
    vol(aller!, 'vol-aller', 180),
    enregistrement(retour!, 'enregistrement-retour'),
    { id: 'taxi-a-reserver', debut: taxi, fin: new Date(taxi.getTime() + 15 * MIN), titre: 'Réserver le taxi de 5 h', detail: DETAIL_RAPPEL_TAXI, alerte: 0 },
    aLHeure('j6-reveil', 15, 0),
    aLHeure('j6-taxi', 20, 15),
    aLHeure('j6-terminal', 30, 0),
    vol(retour!, 'vol-retour', 180),
  ];
}

export function rappelsDuVoyage(estampille = new Date('2026-12-12T12:00:00Z')): string {
  const lignes = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Madrid Diciembre 2026//Rappels du voyage//FR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'X-WR-CALNAME:Madrid\\, décembre 2026',
  ];
  for (const r of rendezvousDuVoyage()) {
    lignes.push('BEGIN:VEVENT', `UID:${r.id}@madrid-2026`, `DTSTAMP:${utc(estampille)}`, `DTSTART:${utc(r.debut)}`, `DTEND:${utc(r.fin)}`, `SUMMARY:${texte(r.titre)}`);
    if (r.detail) lignes.push(`DESCRIPTION:${texte(r.detail)}`);
    if (r.lieu) lignes.push(`LOCATION:${texte(r.lieu)}`);
    lignes.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${texte(r.titre)}`, `TRIGGER:${r.alerte ? `-PT${r.alerte >= 60 && r.alerte % 60 === 0 ? `${r.alerte / 60}H` : `${r.alerte}M`}` : 'PT0M'}`, 'END:VALARM', 'END:VEVENT');
  }
  lignes.push('END:VCALENDAR');
  return `${lignes.map(plier).join('\r\n')}\r\n`;
}
