// Les notifications du voyage : de vraies notifications de l'app, envoyées à l'heure par le serveur de Victor
// (dossier notifs/, en ligne à https://afterz.today/madrid-notifs/). Sur iPhone, une app web ne peut pas
// programmer seule une notification : elle calcule ici son planning, à partir du programme CHOISI sur
// l'iPhone, et l'envoie au serveur avec son abonnement. Le serveur n'apprend rien d'autre.
//
// Ce qui est envoyé (choix de Victor, 14/12/2026) : l'arrivée et le départ, sa journée chaque matin, YASS! une
// heure avant, les gratuités du jour. Rien qui double les 8 rappels du Calendrier (madrid-rappels.ics).
// Chaque fait vient des données vérifiées de l'app (src/data) : l'essai eprouver-notifs les recoupe.
import { decalerSelonReveil } from './reveil';
import { PROGRAMME } from '../data/programme';
import { AGENDA } from '../data/agenda';
import { VOLS } from '../data/sejour';
import type { Etape, Jour } from '../data/types';
import { cleOrdre, etapesDuJour, instantEtape, ordonner, type Ajout } from './programme';

export const NOTIFS = 'https://afterz.today/madrid-notifs/';

export interface Notif { id: string; quand: string; titre: string; corps: string; url: string }
export interface ProgrammeChoisi { choix: Record<string, string>; ordres: Record<string, string[]>; ajouts: Record<string, Ajout[]>; reveils?: Record<string, string> }

const NB = ' ';
const MIN = 60_000;
// En décembre, décalages fixes (ni l'Espagne ni Israël ne sont à l'heure d'été), comme dans lib/programme.ts.
const DECALAGE = { madrid: 1, israel: 2 };

/** « 10 h 30 », « 9 h », « 0 h 15 » : l'heure d'un instant, à Madrid ou en Israël. */
export function heureDe(d: Date, ou: keyof typeof DECALAGE = 'madrid'): string {
  const local = new Date(d.getTime() + DECALAGE[ou] * 3600_000);
  const h = local.getUTCHours();
  const m = local.getUTCMinutes();
  return m ? `${h}${NB}h${NB}${String(m).padStart(2, '0')}` : `${h}${NB}h`;
}
/** « 23:59 » écrit dans un texte → « 23 h 59 » ; « 6:00 » → « 6 h ». */
const heuresEnClair = (t: string) => t.replace(/\b(\d{1,2}):(\d{2})\b/g, (_, h: string, m: string) => (m === '00' ? `${Number(h)}${NB}h` : `${Number(h)}${NB}h${NB}${m}`));
const iso = (d: Date) => d.toISOString();
const aMadrid = (date: string, heure: string) => new Date(`${date}T${heure}:00+01:00`);
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const jourDe = (date: string) => { const d = new Date(`${date}T12:00:00Z`); const n = JOURS[d.getUTCDay()]!; return `${n[0]!.toUpperCase()}${n.slice(1)} ${d.getUTCDate()}`; };

// Une étape renommée un jour dans le programme saute sa notification, sans faire tomber l'app (la Coque calcule ce planning).
const jour = (n: number): Jour | undefined => PROGRAMME.find((j) => j.numero === n);
const etape = (j: Jour | undefined, id: string): Etape | undefined => j?.etapes.find((e) => e.id === id);

/** Les étapes du jour telles que Victor les a choisies et rangées (comme l'écran Programme). */
function etapesChoisies(j: Jour, p: ProgrammeChoisi) {
  const { variante, etapes } = etapesDuJour(j, p.choix[j.date], p.ajouts[j.date]);
  // Le réveil déposé (la veille ou le matin) décale le début de journée, comme à l'écran (src/lib/reveil.ts).
  return { variante, etapes: decalerSelonReveil(j, ordonner(etapes, p.ordres[cleOrdre(j.date, variante.id)]), p.reveils?.[j.date]) };
}

// Les gratuités du jour : seulement des créneaux vérifiés (fiches du Prado, du Reina Sofía, du Thyssen, du Palais
// royal et de la Galería, agenda des Jerónimos et de Nación Funk). L'essai eprouver-notifs les recoupe avec les fiches.
const GRATUIT: { date: string; heure: string; titre: string; lignes: string[] }[] = [
  { date: '2026-12-18', heure: '17:30', titre: 'Gratuit ce soir', lignes: [
    `Prado de 18${NB}h à 20${NB}h (billet gratuit en billetterie ou en ligne)`,
    `Reina Sofía de 19${NB}h à 21${NB}h (billet gratuit à réserver en ligne)`,
  ] },
  { date: '2026-12-19', heure: '17:30', titre: 'Gratuit ce soir', lignes: [
    `Prado de 18${NB}h à 20${NB}h (billet gratuit en billetterie ou en ligne)`,
    `Reina Sofía de 19${NB}h à 21${NB}h (billet gratuit à réserver en ligne)`,
    `Thyssen de 21${NB}h à 23${NB}h (Thyssen Nights)`,
  ] },
  { date: '2026-12-20', heure: '16:30', titre: 'Gratuit ce soir', lignes: [
    `Prado de 17${NB}h à 19${NB}h (billet gratuit en billetterie ou en ligne)`,
  ] },
  { date: '2026-12-21', heure: '15:00', titre: 'Gratuit aujourd’hui', lignes: [
    `Palais royal jusqu’à 18${NB}h : entre avant 17${NB}h, avec ton passeport de l’UE (sans la cuisine ni la pharmacie)`,
    `Thyssen jusqu’à 16${NB}h`,
    `Galería des collections royales de 18${NB}h à 20${NB}h : entre avant 19${NB}h${NB}15`,
    `Prado de 18${NB}h à 20${NB}h, Reina Sofía de 19${NB}h à 21${NB}h`,
    `Aussi ce soir : Navidad en los Jerónimos dès 18${NB}h${NB}30, Nación Funk All-Stars à 19${NB}h aux Jardines de Sabatini (gratuité à confirmer)`,
  ] },
];

/** Le planning complet des notifications, pour le programme choisi sur l'iPhone. */
export function planningNotifs(p: ProgrammeChoisi): Notif[] {
  const liste: Notif[] = [];
  const [aller, retour] = VOLS;
  const j1 = jour(1);
  const j6 = jour(6);

  // Le 17 : partir pour Ben Gurion, puis le trajet à l'atterrissage.
  const benGurion = etape(j1, 'j1-ben-gurion');
  if (aller && j1 && benGurion) {
    const terminal = instantEtape(j1, benGurion);
    liste.push({
      id: 'aller-ben-gurion', quand: iso(new Date(terminal.getTime() - 125 * MIN)), titre: 'Départ pour Ben Gurion',
      corps: `Sois au terminal 3 à ${heureDe(terminal, 'israel')} : ton vol ${aller.numero} décolle à ${heureDe(new Date(aller.depart.iso), 'israel')}.`,
      url: './#/reservations/aller',
    });
  }
  const bus = etape(j1, 'j1-bus');
  if (aller && bus) {
    liste.push({
      id: 'arrivee-madrid', quand: iso(new Date(new Date(aller.arrivee.iso).getTime() + 10 * MIN)), titre: 'Bienvenue à Madrid',
      corps: `${bus.titre} : ${bus.detail}.`, url: './#/',
    });
  }

  // Du 18 au 21, à 9 h : la journée choisie, heure par heure.
  for (const n of [2, 3, 4, 5]) {
    const j = jour(n);
    if (!j) continue;
    const { variante, etapes } = etapesChoisies(j, p);
    // Toute la journée, tant que le texte tient (le serveur refuse plus de 600 caractères).
    const lignes: string[] = [];
    for (const [i, e] of etapes.entries()) {
      const ligne = `${heureDe(instantEtape(j, e))} ${e.titre}`;
      if ([...lignes, ligne].join('\n').length > 540) { lignes.push(`et ${etapes.length - i} de plus dans l’app`); break; }
      lignes.push(ligne);
    }
    liste.push({ id: `journee-${j.date}`, quand: iso(aMadrid(j.date, '09:00')), titre: `${jourDe(j.date)} : ${variante.nom}`, corps: lignes.join('\n'), url: './#/' });
  }

  // YASS! seulement (son choix) : une heure avant.
  const yass = AGENDA.find((e) => e.id === 'yass-party-sala-but');
  const j2 = jour(2);
  const etapeYass = j2?.etapes.find((e) => e.evenementId === 'yass-party-sala-but');
  if (yass && j2 && etapeYass) {
    const debut = instantEtape(j2, etapeYass);
    liste.push({
      id: 'yass', quand: iso(new Date(debut.getTime() - 60 * MIN)), titre: 'YASS! dans 1 h',
      corps: `${yass.lieu}, ${(yass.adresse ?? '').replace(/, \d{5} Madrid$/, '')} : ${heuresEnClair(yass.heure ?? '')}. Ton billet : Réservations › Billets.`,
      url: './#/reservations',
    });
  }

  // Les gratuités du jour.
  for (const g of GRATUIT) liste.push({ id: `gratuit-${g.date}`, quand: iso(aMadrid(g.date, g.heure)), titre: g.titre, corps: g.lignes.join('\n'), url: './#/explorer' });

  // Le 22 : la clé avant le taxi de 5 h, puis la détaxe au terminal.
  const etapeTaxi = etape(j6, 'j6-taxi');
  if (retour && j6 && etapeTaxi) {
    const taxi = instantEtape(j6, etapeTaxi);
    liste.push({ id: 'depart-cle', quand: iso(new Date(taxi.getTime() - 10 * MIN)), titre: `Avant le taxi de ${heureDe(taxi)}`, corps: 'Rends la clé de ta chambre à la réception.', url: './#/' });
  }
  const terminal = etape(j6, 'j6-terminal');
  if (retour && j6 && terminal?.detail) {
    liste.push({ id: 'depart-detaxe', quand: iso(new Date(instantEtape(j6, terminal).getTime() + 5 * MIN)), titre: 'Détaxe avant l’enregistrement', corps: `${terminal.detail}.`, url: './#/conseils/detaxe' });
  }
  return liste.sort((a, b) => Date.parse(a.quand) - Date.parse(b.quand));
}

// ---------------------------------------------------------------- l'abonnement
// Sur iPhone, les notifications web n'existent que dans l'app posée sur l'écran d'accueil (iOS 16.4 et plus).
export type EtatNotifs = 'hors-ecran' | 'impossible' | 'inactif' | 'en-cours' | 'actif' | 'refuse' | 'erreur';

export const notifsPossibles = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
export function surIPhoneHorsEcranDAccueil(): boolean {
  const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installee = matchMedia('(display-mode: standalone)').matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return iOS && !installee;
}

const versOctets = (b64: string) => Uint8Array.from(atob(b64.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (b64.length % 4)) % 4)), (c) => c.charCodeAt(0));
async function appeler<T>(chemin: string, corps?: unknown): Promise<T> {
  const r = await fetch(`${NOTIFS}${chemin}`, corps === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) });
  const j = (await r.json().catch(() => ({}))) as T & { erreur?: string };
  if (!r.ok) throw new Error(`serveur ${r.status} ${j.erreur ?? ''}`.trim());
  return j;
}
// Le service worker n'existe qu'en production (vite-plugin-pwa) : en développement, rien n'est prêt.
const enregistrement = () => Promise.race([navigator.serviceWorker.ready, new Promise<never>((_, non) => setTimeout(() => non(new Error('service worker absent')), 8000))]);

/** L'état au chargement : déjà abonné (et permis), bloqué, ou à activer. */
export async function etatNotifs(): Promise<EtatNotifs> {
  if (surIPhoneHorsEcranDAccueil()) return 'hors-ecran';
  if (!notifsPossibles()) return 'impossible';
  if (Notification.permission === 'denied') return 'refuse';
  try {
    const abonnement = await (await enregistrement()).pushManager.getSubscription();
    return abonnement && Notification.permission === 'granted' ? 'actif' : 'inactif';
  } catch {
    return 'impossible';
  }
}

/** Activer : la permission d'abord, directement sur le toucher (obligatoire sur iPhone), puis l'abonnement. */
export async function activerNotifs(planning: Notif[]): Promise<EtatNotifs> {
  let etape = 'permission';
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return permission === 'denied' ? 'refuse' : 'inactif';
    etape = 'service-worker';
    const reg = await enregistrement();
    let abonnement = await reg.pushManager.getSubscription();
    if (!abonnement) {
      etape = 'cle';
      const { cle } = await appeler<{ cle: string }>('cle');
      etape = 'abonnement';
      abonnement = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: versOctets(cle) });
    }
    etape = 'serveur';
    await appeler('abonnement', { abonnement: abonnement.toJSON(), planning });
    return 'actif';
  } catch (e) {
    // Sur l'iPhone, c'est la seule façon de savoir où ça a coincé : le serveur le note dans son journal.
    void appeler('journal', { etape, erreur: `${(e as Error)?.name ?? ''} ${(e as Error)?.message ?? e}`.trim() }).catch(() => undefined);
    return 'erreur';
  }
}

/** Renvoyer le planning (un choix de programme a changé) : ce qui est déjà parti ne repart pas. */
export async function renvoyerPlanning(planning: Notif[]): Promise<void> {
  const abonnement = await (await enregistrement()).pushManager.getSubscription();
  if (abonnement) await appeler('abonnement', { abonnement: abonnement.toJSON(), planning });
}

/** Une notification tout de suite, pour vérifier que tout marche. */
export async function essaiNotifs(): Promise<boolean> {
  const abonnement = await (await enregistrement()).pushManager.getSubscription();
  if (!abonnement) return false;
  return (await appeler<{ ok: boolean }>('essai', { endpoint: abonnement.endpoint })).ok;
}

/** Couper : le serveur oublie d'abord (après, on n'aurait plus l'adresse), puis l'abonnement est rompu. */
export async function couperNotifs(): Promise<void> {
  const abonnement = await (await enregistrement()).pushManager.getSubscription().catch(() => null);
  if (!abonnement) return;
  await appeler('couper', { endpoint: abonnement.endpoint }).catch(() => undefined);
  await abonnement.unsubscribe().catch(() => undefined);
}
