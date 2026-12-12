// Aujourd'hui, une fois à Madrid : le plan vivant en haut, et dessous une seule consigne du copilote
// (« Pars dans 14 min », « Tu y es », « Ce soir autour de toi »), puis le reste de l'écran (rappels, ligne du jour).
// Si le plan ne charge pas, la consigne et la suite de la journée restent : rien n'en dépend.
import { lazy, Suspense, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { Navigation, Check, Footprints, CircleCheck, CircleX, LocateFixed, ChevronRight, MoonStar } from 'lucide-react';
import { Revele } from '../components/Revele';
import { Barriere } from '../components/Barriere';
import { copilote, type Moment, type Point } from '../lib/copilote';
import { usePosition } from '../lib/position';
import { useUnSeulToucher } from '../lib/geste';
import { instantEtape } from '../lib/programme';
import { metres } from '../lib/distances';
import { heureFr, majuscule, dateLongue, minutesEntre, dateLocale } from '../lib/temps';
import { decrire, meteoDeLHeure, previsionDu, libelleReleve, type Meteo } from '../lib/meteo';
import { REPERES, NUIT } from '../data/reperes';
import type { Etape, Jour } from '../data/types';
import type { StationPlan } from './PlanVivant';

const PlanVivant = lazy(() => import('./PlanVivant'));

/** Au-delà, un point n'entre plus dans le cadrage (Tolède, l'aéroport) : le plan reste à l'échelle de la marche. */
const CADRAGE_MAX_M = 8000;

const repereDe = (e: Etape) => (e.lieuId && REPERES[e.lieuId]) || (e.evenementId && REPERES[e.evenementId]) || null;
const ouEst = (e: Etape, hotel: Point): (Point & { lieuId: string | null }) | null => {
  const r = repereDe(e);
  // Seuls les lieux ont une fiche dans Explorer (un événement n'en a pas) : toucher la station l'ouvre.
  if (r) return { lat: r.lat, lon: r.lon, lieuId: e.lieuId ?? null };
  if (/h[ôo]tel/i.test(e.titre)) return { ...hotel, lieuId: null };
  return null;
};
/** Le nom court d'une étape : son lieu sans précision entre parenthèses, sinon son titre. */
const nomCourt = (e: Etape) => (repereDe(e)?.nom ?? e.titre).replace(/\s*\(.*\)\s*$/, '');
/** L'itinéraire vers une étape, à pied ou en transports selon le trajet prévu depuis l'étape d'avant. */
function itineraire(e: Etape, avant: Etape | undefined): string | null {
  const r = repereDe(e);
  if (r) return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${r.nom}, ${r.adresse}`)}&travelmode=${avant?.vers === 'ligne' ? 'transit' : 'walking'}`;
  return e.lien && /google\.[a-z.]+\/maps|maps\.app\.goo\.gl/.test(e.lien) ? e.lien : null;
}
const mn = (n: number) => (n >= 60 ? `${Math.floor(n / 60)}\u00a0h\u00a0${String(n % 60).padStart(2, '0')}` : `${n}\u00a0min`);

interface Props {
  jour: Jour; etapes: Etape[]; coches: string[]; maintenant: Date; hotel: Point; actif: boolean;
  meteo: Meteo | null; releve: Date | null; horsLigne: boolean;
  onCocher: (id: string) => void;
  /** La première étape du lendemain, pour « Repos » quand la journée est finie. */
  demain: Etape | null;
  children: ReactNode;
}

export function Maintenant({ jour, etapes, coches, maintenant, hotel, actif, meteo, releve, horsLigne, onCocher, demain, children }: Props) {
  const naviguer = useNavigate();
  const { position, etat, activer } = usePosition(hotel, actif);
  const unSeul = useUnSeulToucher();
  const cp = copilote({ maintenant, jour, etapes, coches, position, reperes: REPERES, hotel, nuit: NUIT, meteo });
  const m = cp.moment;
  const ouvrir = (id: string) => naviguer(`/explorer/${id}`);

  // ---------- Ce que montre le plan ----------
  const suivId = m.type === 'en-route' || m.type === 'sur-place' ? m.etape.id : null;
  const stations: StationPlan[] = etapes.filter((e) => !e.fuseau && !e.option).flatMap((e) => {
    const p = ouEst(e, hotel);
    if (!p) return [];
    const etatStation = coches.includes(e.id) ? 'faite' as const : e.id === suivId ? 'suivante' as const : 'plus-tard' as const;
    return [{ id: e.id, lieuId: p.lieuId, lat: p.lat, lon: p.lon, etat: etatStation }];
  });
  const iSuiv = stations.findIndex((s) => s.id === suivId);
  const autour = m.type === 'soiree' ? m.autour.flatMap((a) => { const l = NUIT.find((x) => x.id === a.id); return l ? [{ id: l.id, lat: l.lat, lon: l.lon }] : []; }) : [];
  // Le pointillé de marche, seulement quand on y va à pied depuis Victor (pas depuis l'aéroport ou Tolède).
  const cible = m.type === 'en-route' && m.depuis === 'toi' && m.marche !== null && iSuiv >= 0 ? stations[iSuiv]! : null;
  const centre: Point = iSuiv >= 0 ? stations[iSuiv]! : position ?? hotel;
  const proche = (p: Point) => metres(p, centre) <= CADRAGE_MAX_M;
  const cadrage = (m.type === 'soiree' ? [position ?? hotel, ...autour]
    : iSuiv >= 0 ? [...(position && cible ? [position] : []), ...stations.slice(Math.max(0, iSuiv - 1), iSuiv + 3)]
      : stations.length ? stations : [hotel]).filter(proche);
  const cleMoment = `${m.type}-${suivId ?? ''}`;

  // ---------- La météo de l'heure, et la pluie si le copilote l'annonce ----------
  const actuel = meteoDeLHeure(meteo, maintenant);
  const descr = actuel ? decrire(actuel.code, actuel.jour) : null;
  const prevision = previsionDu(meteo, dateLocale(maintenant));
  const pluieDuJour = prevision?.pluie !== null && prevision?.pluie !== undefined && prevision.pluie >= 20 ? prevision.pluie : null;

  const cibleItineraire = m.type === 'en-route' ? m.etape : m.type === 'sur-place' ? m.suivante : null;
  const url = cibleItineraire ? itineraire(cibleItineraire, etapes[etapes.indexOf(cibleItineraire) - 1]) : null;
  const bouton = 'flex min-h-[52px] items-center justify-center gap-2 rounded-bouton text-legende font-semibold transition-transform duration-100 active:scale-[0.97]';

  return (
    <div className="-mt-[var(--haut)]">
      <div className="relative isolate h-[min(52dvh,440px)] overflow-hidden bg-surface-2">
        <Barriere repli={null}>
          <Suspense fallback={null}>
            <PlanVivant stations={stations} position={position} cible={cible} autour={autour} cadrage={cadrage.length ? cadrage : [centre]}
              cleCadrage={`${cleMoment}-${position ? 'p' : 'n'}`} jour={jour.numero} onLieu={ouvrir} />
          </Suspense>
        </Barriere>
        {/* Bord de défilement : l'heure et la batterie de l'iPhone restent lisibles au-dessus des rues. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--haut)+30px)]"
          style={{ background: 'linear-gradient(to bottom, color-mix(in srgb, var(--fond) 88%, transparent), transparent)' }} />
        <span className="pointer-events-none absolute left-[var(--marge)] top-[calc(var(--haut)+10px)] flex items-center gap-2 rounded-full bg-surface/90 py-1.5 pl-1.5 pr-3.5 text-note font-semibold shadow-carte backdrop-blur-md">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ligne-fonce text-mini font-bold text-white">J{jour.numero}</span>
          {majuscule(dateLongue(jour.date))}
        </span>
      </div>

      <section className="relative -mt-7 rounded-t-[28px] bg-fond pt-5 shadow-[0_-12px_30px_-18px_rgb(0_0_0/0.45)]" aria-label="Maintenant">
        {/* Une nouvelle consigne entre comme le reste de l'app (fondu, 8 px, sans rebond) : on voit que ça a changé. */}
        <Revele key={cleMoment} className="mx-[var(--marge)]">
          {m.type === 'en-route' ? <EnRoute m={m} avant={etapes.slice(0, etapes.indexOf(m.etape)).reverse().find((e) => ouEst(e, hotel))} maintenant={maintenant} /> : null}
          {m.type === 'sur-place' ? <SurPlace m={m} maintenant={maintenant} jour={jour} /> : null}
          {m.type === 'soiree' ? <Soiree m={m} onLieu={ouvrir} /> : null}
          {m.type === 'fini' ? (
            <>
              <p className="text-note font-semibold text-ligne-texte">Journée terminée</p>
              <h1 className="mt-0.5 text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em]">Repos</h1>
              {demain ? <p className="mt-1.5 text-legende text-encre-2">Demain, {nomCourt(demain)} à {heureFr(demain.heure)}.</p> : null}
            </>
          ) : null}
        </Revele>

        {m.type === 'en-route' || m.type === 'sur-place' ? (
          <Revele i={1} className="mx-[var(--marge)] mt-4 grid grid-cols-2 gap-2">
            {url ? <a href={url} target="_blank" rel="noopener" className={`${bouton} bg-ligne-fonce text-white`}><Navigation aria-hidden size={18} /> Itinéraire</a> : <span />}
            <button type="button" onClick={() => unSeul(() => onCocher(m.etape.id))} className={`${bouton} bg-surface shadow-carte`}>
              <Check aria-hidden size={18} strokeWidth={2.6} /> {m.type === 'sur-place' ? 'Étape faite' : 'J’y suis'}
            </button>
          </Revele>
        ) : null}

        {etat !== 'active' && (m.type === 'en-route' || m.type === 'soiree') ? (
          <div className="mx-[var(--marge)] mt-2 text-note text-encre-2">
            {etat === 'eteinte' || etat === 'refusee' ? (
              <button type="button" onClick={activer} className="inline-flex min-h-11 items-center gap-1.5 text-left font-semibold text-ligne-texte">
                <LocateFixed aria-hidden size={16} className="shrink-0" /> Me situer, pour le temps de marche depuis où tu es
              </button>
            ) : null}
            {etat === 'recherche' ? <p className="flex min-h-11 items-center">Recherche de ta position…</p> : null}
            {etat === 'refusee' ? <p className="-mt-1">Position refusée : autorise-la dans les Réglages de l’iPhone, puis touche « Me situer ».</p> : null}
            {etat === 'indisponible' ? (
              <button type="button" onClick={activer} className="inline-flex min-h-11 items-center gap-1.5 text-left">
                Position indisponible pour l’instant. <span className="font-semibold text-ligne-texte">Réessayer</span>
              </button>
            ) : null}
          </div>
        ) : null}

        {/* La météo garde sa place (38 px) avant d'arriver : rien ne saute en dessous. */}
        {actuel && descr ? (
          <Revele i={2} className="mx-[var(--marge)] mt-3 flex min-h-[38px] items-start gap-2 text-legende text-encre-2">
            <descr.Icone aria-hidden size={20} strokeWidth={1.85} className="mt-px shrink-0 text-encre" />
            <p>
              <b className="font-semibold text-encre">{Math.round(actuel.temperature)}°</b> à Madrid, {descr.libelle.toLowerCase()}
              {prevision || cp.pluie ? (
                <span className="block text-note text-encre-3">
                  {prevision ? `Aujourd’hui : de ${prevision.min}° à ${prevision.max}°` : ''}
                  {cp.pluie
                    ? `${prevision ? ', p' : 'P'}luie probable vers ${heureFr(cp.pluie.heure)} (${cp.pluie.probabilite} %)`
                    : pluieDuJour !== null ? `, pluie ${pluieDuJour} %` : ''}
                  {horsLigne && releve ? `, ${libelleReleve(releve, maintenant)}` : ''}
                </span>
              ) : null}
            </p>
          </Revele>
        ) : <div aria-hidden className="mx-[var(--marge)] mt-3 min-h-[38px]" />}

        {children}
      </section>
    </div>
  );
}

function EnRoute({ m, avant, maintenant }: { m: Extract<Moment, { type: 'en-route' }>; avant: Etape | undefined; maintenant: Date }) {
  const dans = minutesEntre(maintenant, m.heure);
  const titre = m.partirDans === null
    ? nomCourt(m.etape)
    : m.partirDans > 0 ? `Pars dans ${mn(m.partirDans)}` : m.partirDans >= -5 ? 'Pars maintenant' : `En retard de ${mn(-m.partirDans)}`;
  return (
    <>
      <p className="text-note font-semibold text-ligne-texte">
        {m.partirDans === null ? `Prochaine station, ${heureFr(m.etape.heure)}` : `${nomCourt(m.etape)}, ${heureFr(m.etape.heure)}`}
      </p>
      <h1 className="mt-0.5 text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em] [overflow-wrap:anywhere]">{titre}</h1>
      <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-legende text-encre-2">
        {m.marche !== null ? (
          <span className="inline-flex items-center gap-1">
            <Footprints aria-hidden size={16} /> {mn(m.marche)} à pied{m.depuis === 'etape-precedente' && avant ? ` depuis ${nomCourt(avant)}` : ''}
          </span>
        ) : dans > 0 ? <span>Dans {mn(dans)}</span> : null}
        {m.ouvertALArrivee !== null ? (
          <span className={`inline-flex items-center gap-1 ${m.ouvertALArrivee ? 'text-ok' : 'text-danger'}`}>
            {m.ouvertALArrivee ? <CircleCheck aria-hidden size={16} /> : <CircleX aria-hidden size={16} />} {m.ouvertALArrivee ? 'Ouvert à ton arrivée' : 'Fermé à ton arrivée'}
          </span>
        ) : null}
      </p>
    </>
  );
}

function SurPlace({ m, maintenant, jour }: { m: Extract<Moment, { type: 'sur-place' }>; maintenant: Date; jour: Jour }) {
  const suite = m.suivante ? minutesEntre(maintenant, instantEtape(jour, m.suivante)) : null;
  return (
    <>
      <p className="text-note font-semibold text-ligne-texte">Tu y es</p>
      <h1 className="mt-0.5 text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em] [overflow-wrap:anywhere]">{nomCourt(m.etape)}</h1>
      {m.repere.aFaire?.length ? <p className="mt-1.5 text-legende text-encre-2">À ne pas manquer : {m.repere.aFaire.join(' ; ')}.</p> : null}
      {m.suivante && suite !== null ? (
        <p className="mt-1.5 text-legende text-encre-2">Ensuite, {nomCourt(m.suivante)} à {heureFr(m.suivante.heure)}{suite > 0 ? `, dans ${mn(suite)}` : ''}.</p>
      ) : null}
    </>
  );
}

function Soiree({ m, onLieu }: { m: Extract<Moment, { type: 'soiree' }>; onLieu: (id: string) => void }) {
  return (
    <>
      <p className="flex items-center gap-1.5 text-note font-semibold text-ligne-texte"><MoonStar aria-hidden size={15} /> La journée est finie</p>
      <h1 className="mt-0.5 text-[34px] font-extrabold leading-[1.05] tracking-[-0.035em]">Ce soir, autour {m.depuis === 'toi' ? 'de toi' : 'de l’hôtel'}</h1>
      {m.autour.length ? (
        <ul className="mt-3 overflow-hidden rounded-liste bg-surface shadow-carte">
          {m.autour.map((a) => (
            <li key={a.id} className="[&+&]:shadow-[inset_0_1px_0_var(--filet)]">
              <button type="button" onClick={() => onLieu(a.id)} className="flex min-h-[56px] w-full items-center gap-3 px-4 py-2 text-left active:bg-surface-2">
                <span className="min-w-0 flex-1">
                  <span className="block text-corps font-semibold">
                    {a.nom.replace(/\s*\(.*\)\s*$/, '')}
                    {a.lgbt ? <span className="ml-2 text-note font-semibold text-ligne-texte">LGBT</span> : null}
                  </span>
                  <span className="block text-note text-encre-2">{mn(a.marche)} à pied{a.jusqua ? `, ouvert jusqu’à ${heureFr(a.jusqua)}` : ''}</span>
                </span>
                <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
              </button>
            </li>
          ))}
        </ul>
      ) : <p className="mt-1.5 text-legende text-encre-2">Rien d’ouvert à moins de 20 min à pied.</p>}
    </>
  );
}
