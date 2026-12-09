// Maquettes de la « signature Línea » (développement seulement : ?maquette=a|b|c, jamais dans la version en ligne).
// Trois façons de montrer le copilote « Maintenant » et la ligne du jour, avec les vraies données du séjour :
//   a, Bandeau : la prochaine station en grand et la ligne du jour en bandeau, comme au-dessus des portes du métro ;
//   b, Plan vivant : la ligne du jour tracée sur le vrai plan de Madrid, la consigne dans une feuille ;
//   c, Signalétique : la station comme un panneau de quai, le compte à rebours comme l'afficheur des départs.
// Pour simuler la position : ?position=hotel ou ?position=40.4157,-3.7144 (sinon, pas de position).
import { lazy, Suspense, type ReactNode } from 'react';
import { Navigation, Check, CloudRain, CircleCheck, CircleX, Footprints, type LucideIcon } from 'lucide-react';
import { useMaintenant } from '../lib/maintenant';
import { useStockage } from '../lib/stockage';
import { useMeteo, decrire } from '../lib/meteo';
import { copilote, type Copilote, type Point } from '../lib/copilote';
import { etapesDuJour, ordonner, cleOrdre, instantEtape, type Ajout } from '../lib/programme';
import { phase, heureFr, dateLongue, majuscule, morceaux, dateLocale } from '../lib/temps';
import { jourNumero } from '../data/programme';
import { REPERES, NUIT } from '../data/reperes';
import { HOTEL_PAR_DEFAUT } from '../data/sejour';
import type { Etape, Hotel, Jour } from '../data/types';

const CartePlan = lazy(() => import('./CartePlan'));

export interface Scene {
  maintenant: Date; jour: Jour; etapes: Etape[]; coches: string[]; position: Point | null; hotel: Point;
  cp: Copilote; meteoMaintenant: { temperature: number; libelle: string; Icone: LucideIcon } | null;
}

function positionSimulee(hotel: Point): Point | null {
  const v = new URLSearchParams(location.search).get('position');
  if (v === 'hotel') return hotel;
  const [lat, lon] = (v ?? '').split(',').map(Number);
  return Number.isFinite(lat) && Number.isFinite(lon) && v ? { lat: lat!, lon: lon! } : null;
}

function useScene(): Scene {
  const maintenant = useMaintenant();
  const p = phase(maintenant);
  const jour = jourNumero(p.nom === 'pendant' ? p.jour : 3);
  const [choix] = useStockage<Record<string, string>>('choix-programme', {});
  const [ajouts] = useStockage<Record<string, Ajout[]>>('ajouts', {});
  const [ordres] = useStockage<Record<string, string[]>>('ordre', {});
  const [coches] = useStockage<string[]>('coches', []);
  const [h] = useStockage<Hotel>('hotel', HOTEL_PAR_DEFAUT);
  const hotel = { lat: h.lat, lon: h.lon };
  const { variante, etapes: duJour } = etapesDuJour(jour, choix[jour.date], ajouts[jour.date]);
  const etapes = ordonner(duJour, ordres[cleOrdre(jour.date, variante.id)]);
  const position = positionSimulee(hotel);
  const { meteo } = useMeteo();
  const cp = copilote({ maintenant, jour, etapes, coches, position, reperes: REPERES, hotel, nuit: NUIT, meteo });
  let meteoMaintenant: Scene['meteoMaintenant'] = null;
  if (meteo) {
    const m = morceaux(maintenant);
    const i = meteo.horaire.heures.indexOf(`${dateLocale(maintenant)}T${String(m.heure).padStart(2, '0')}:00`);
    if (i >= 0) { const d = decrire(meteo.horaire.codes[i]!); meteoMaintenant = { temperature: Math.round(meteo.horaire.temperatures[i]!), libelle: d.libelle.toLowerCase(), Icone: d.Icone }; }
  }
  return { maintenant, jour, etapes, coches, position, hotel, cp, meteoMaintenant };
}

/** Le nom court d'une étape : le lieu (sans précision entre parenthèses), sinon le titre. */
export function nomCourt(e: Etape): string {
  const r = (e.lieuId && REPERES[e.lieuId]) || (e.evenementId && REPERES[e.evenementId]) || null;
  return (r?.nom ?? e.titre).replace(/\s*\(.*\)\s*$/, '');
}
const lien = (e: Etape) => {
  const r = (e.lieuId && REPERES[e.lieuId]) || null;
  return r ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${r.nom}, ${r.adresse}`)}&travelmode=walking` : e.lien ?? null;
};

/** Ce que le copilote dit, en mots, pour les trois maquettes. */
function consigne(s: Scene) {
  const m = s.cp.moment;
  if (m.type === 'en-route') {
    const dans = m.partirDans;
    return {
      etape: m.etape, titre: nomCourt(m.etape), heure: heureFr(m.etape.heure),
      partir: dans === null ? null : dans > 0 ? `${dans} min` : 'Maintenant',
      enRetard: dans !== null && dans < -5,
      marche: m.marche === null ? null : `${m.marche} min`,
      ouvert: m.ouvertALArrivee,
    };
  }
  if (m.type === 'sur-place') return { etape: m.etape, titre: nomCourt(m.etape), heure: heureFr(m.etape.heure), partir: null, enRetard: false, marche: null, ouvert: true };
  return null;
}

export function Maquettes(_: { actif: boolean }) {
  const s = useScene();
  const v = new URLSearchParams(location.search).get('maquette');
  return v === 'b' ? <PlanVivant s={s} /> : v === 'c' ? <Signaletique s={s} /> : <Bandeau s={s} />;
}

// ---------- En-tête commun : le jour et sa ligne ----------
function EnTeteJour({ s }: { s: Scene }) {
  return (
    <header className="mx-[var(--marge)] flex items-center gap-3 pt-2">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-ligne-fonce text-legende font-bold text-white">J{s.jour.numero}</span>
      <p className="min-w-0 leading-tight">
        <span className="block text-corps font-semibold">{majuscule(dateLongue(s.jour.date))}</span>
        <span className="block text-note text-encre-2">{s.jour.ligne}</span>
      </p>
    </header>
  );
}

function Pluie({ s }: { s: Scene }) {
  if (!s.cp.pluie && !s.meteoMaintenant) return null;
  return (
    <p className="mx-[var(--marge)] mt-4 flex items-center gap-2 text-legende text-encre-2">
      {s.meteoMaintenant ? <s.meteoMaintenant.Icone aria-hidden size={19} className="shrink-0 text-encre" /> : <CloudRain aria-hidden size={19} className="shrink-0 text-encre" />}
      {s.meteoMaintenant ? <span><b className="font-semibold text-encre">{s.meteoMaintenant.temperature}°</b>, {s.meteoMaintenant.libelle}</span> : null}
      {s.cp.pluie ? <span>{s.meteoMaintenant ? ', ' : ''}pluie probable vers {heureFr(s.cp.pluie.heure)} ({s.cp.pluie.probabilite} %)</span> : null}
    </p>
  );
}

function Boutons({ etape }: { etape: Etape }) {
  const url = lien(etape);
  const b = 'flex min-h-[52px] items-center justify-center gap-2 rounded-bouton text-legende font-semibold active:scale-[0.97]';
  return (
    <div className="mx-[var(--marge)] mt-4 grid grid-cols-2 gap-2">
      {url ? <a href={url} target="_blank" rel="noopener" className={`${b} bg-ligne-fonce text-white`}><Navigation aria-hidden size={18} /> Itinéraire</a> : <span />}
      <button type="button" className={`${b} bg-surface shadow-carte`}><Check aria-hidden size={18} strokeWidth={2.6} /> J’y suis</button>
    </div>
  );
}

// ---------- A, Bandeau ----------
function Bandeau({ s }: { s: Scene }) {
  const c = consigne(s);
  return (
    <div className="pb-6">
      <EnTeteJour s={s} />
      {c ? (
        <section className="mx-[var(--marge)] mt-5 overflow-hidden rounded-[26px] bg-ligne-fonce text-white shadow-carte" aria-label="Prochaine station">
          <div className="px-5 pt-5">
            <p className="text-note font-semibold text-white/75">Prochaine station, {c.heure}</p>
            <h1 className="mt-1 text-[40px] font-extrabold leading-[1.02] tracking-[-0.035em]">{c.titre}</h1>
          </div>
          <dl className="mt-5 grid grid-cols-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.16)]">
            <Mesure titre="Pars dans" valeur={c.partir ?? '—'} />
            <Mesure titre="À pied" valeur={c.marche ?? '—'} bord />
            <Mesure titre="À l’arrivée" valeur={c.ouvert === false ? 'Fermé' : c.ouvert ? 'Ouvert' : '—'} bord />
          </dl>
        </section>
      ) : null}
      <LigneBandeau s={s} />
      {c ? <Boutons etape={c.etape} /> : null}
      <Pluie s={s} />
      <Ensuite s={s} />
    </div>
  );
}

/** Ce qui vient après la prochaine station, en liste courte. */
function Ensuite({ s }: { s: Scene }) {
  const restantes = s.etapes.filter((e) => !e.fuseau && !s.coches.includes(e.id));
  if (restantes.length < 2) return null;
  return (
    <section className="mx-[var(--marge)] mt-6" aria-label="Ensuite">
      <h2 className="mb-1 text-titre-3 font-bold tracking-[-0.02em]">Ensuite</h2>
      <ol>
        {restantes.slice(1, 5).map((e) => (
          <li key={e.id} className="flex items-baseline gap-3 py-2.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
            <span className="num w-[58px] shrink-0 text-note font-semibold text-encre-2">{heureFr(e.heure)}</span>
            <span className="text-legende">{nomCourt(e)}{e.option ? <span className="text-encre-2">, en option</span> : null}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Mesure({ titre, valeur, bord }: { titre: string; valeur: string; bord?: boolean }) {
  const [n, ...reste] = valeur.split(' ');
  return (
    <div className={`px-5 py-3.5 ${bord ? 'shadow-[inset_1px_0_0_rgb(255_255_255/0.16)]' : ''}`}>
      <dt className="text-mini font-semibold text-white/70">{titre}</dt>
      <dd className="num mt-0.5 text-[24px] font-bold leading-[30px] tracking-[-0.02em]">{n}{reste.length ? <span className="text-legende font-semibold"> {reste.join(' ')}</span> : null}</dd>
    </div>
  );
}

/** Le bandeau au-dessus des portes : la ligne du jour à l'horizontale, un repère entre deux stations. */
function LigneBandeau({ s }: { s: Scene }) {
  const n = s.maintenant.getTime();
  const etapes = s.etapes.filter((e) => !e.fuseau);
  const fait = (e: Etape) => s.coches.includes(e.id);
  const i = etapes.findIndex((e) => !fait(e));
  const prec = etapes[i - 1];
  const suiv = etapes[i];
  let part = 0;
  if (prec && suiv) {
    const a = instantEtape(s.jour, prec).getTime();
    const b = instantEtape(s.jour, suiv).getTime();
    part = Math.min(0.85, Math.max(0.15, (n - a) / Math.max(1, b - a)));
  }
  const L = 112;
  return (
    <section className="mt-5" aria-label="La ligne du jour">
      <div data-defile-h className="overflow-x-auto px-[var(--marge)] pb-2 [scrollbar-width:none]">
        <ol className="relative flex" style={{ width: etapes.length * L }}>
          <span aria-hidden className="absolute left-0 top-[19px] h-[6px] rounded-full bg-ligne/25" style={{ left: L / 2, width: (etapes.length - 1) * L }} />
          <span aria-hidden className="absolute top-[19px] h-[6px] rounded-full bg-ligne" style={{ left: L / 2, width: Math.max(0, (i - 1 + (prec ? part : 0))) * L }} />
          {prec && suiv ? (
            <span aria-hidden className="absolute top-[11px] z-10 grid h-[22px] w-[34px] place-items-center rounded-full bg-surface shadow-[0_0_0_3px_var(--ligne),0_6px_16px_-6px_rgb(0_0_0/0.4)]"
              style={{ left: L / 2 + (i - 1 + part) * L - 17 }}>
              <span className="h-[6px] w-[14px] rounded-full bg-ligne-fonce" />
            </span>
          ) : null}
          {etapes.map((e, k) => {
            const estFaite = fait(e);
            const estSuivante = k === i;
            return (
              <li key={e.id} className="relative flex shrink-0 flex-col items-center px-1 text-center" style={{ width: L }}>
                <span aria-hidden className={`relative z-[1] mt-[11px] rounded-full ${estSuivante ? 'h-[22px] w-[22px] bg-surface shadow-[0_0_0_5px_var(--ligne)]' : estFaite ? 'h-[14px] w-[14px] translate-y-[4px] bg-ligne' : 'h-[14px] w-[14px] translate-y-[4px] bg-surface shadow-[0_0_0_3px_var(--ligne)]'}`} />
                <span className={`num mt-3 text-mini font-semibold ${estSuivante ? 'text-ligne-texte' : 'text-encre-2'}`}>{heureFr(e.heure)}</span>
                <span className={`mt-0.5 line-clamp-2 text-note leading-[16px] ${estSuivante ? 'font-bold text-encre' : estFaite ? 'text-encre-3' : 'text-encre'}`}>{nomCourt(e)}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// ---------- B, Plan vivant ----------
function PlanVivant({ s }: { s: Scene }) {
  const c = consigne(s);
  return (
    <div className="-mt-[var(--haut)]">
      <div className="relative h-[440px]">
        <Suspense fallback={<div className="h-full w-full bg-surface-2" />}>
          <CartePlan etapes={s.etapes} coches={s.coches} position={s.position} prochaine={c?.etape.id ?? null} />
        </Suspense>
        <span className="absolute left-[var(--marge)] top-[calc(var(--haut)+10px)] flex items-center gap-2 rounded-full bg-surface/90 py-1.5 pl-1.5 pr-3.5 text-note font-semibold shadow-carte backdrop-blur-md">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ligne-fonce text-mini font-bold text-white">J{s.jour.numero}</span>
          {majuscule(dateLongue(s.jour.date))}
        </span>
      </div>
      <section className="relative -mt-7 rounded-t-[28px] bg-fond pb-6 pt-5 shadow-[0_-12px_30px_-18px_rgb(0_0_0/0.45)]">
        {c ? (
          <div className="mx-[var(--marge)]">
            <p className="text-note font-semibold text-ligne-texte">{c.titre}, {c.heure}</p>
            <h1 className="mt-0.5 text-[36px] font-extrabold leading-[1.05] tracking-[-0.035em]">{c.partir === 'Maintenant' ? 'Pars maintenant' : c.partir ? `Pars dans ${c.partir}` : c.titre}</h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-legende text-encre-2">
              {c.marche ? <span className="inline-flex items-center gap-1"><Footprints aria-hidden size={16} /> {c.marche} à pied</span> : null}
              {c.ouvert !== null ? <span className={`inline-flex items-center gap-1 ${c.ouvert ? 'text-ok' : 'text-danger'}`}>{c.ouvert ? <CircleCheck aria-hidden size={16} /> : <CircleX aria-hidden size={16} />} {c.ouvert ? 'Ouvert à ton arrivée' : 'Fermé à ton arrivée'}</span> : null}
            </p>
          </div>
        ) : null}
        {c ? <Boutons etape={c.etape} /> : null}
        <Pluie s={s} />
        <Ensuite s={s} />
      </section>
    </div>
  );
}

// ---------- C, Signalétique ----------
function Signaletique({ s }: { s: Scene }) {
  const c = consigne(s);
  const etapes = s.etapes.filter((e) => !e.fuseau);
  const terminus = etapes[etapes.length - 1];
  const i = etapes.findIndex((e) => !s.coches.includes(e.id));
  return (
    <div className="pb-6">
      <p className="mx-[var(--marge)] pt-2 text-legende font-semibold text-encre-2">{majuscule(dateLongue(s.jour.date))}, {s.jour.ligne.charAt(0).toLowerCase()}{s.jour.ligne.slice(1)}</p>
      {c ? (
        <section className="mx-[var(--marge)] mt-2 rounded-[22px] bg-ligne-fonce px-4 pb-4 pt-4 text-white shadow-carte" aria-label="Prochaine station">
          <div className="flex items-center gap-3">
            <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-white text-titre-3 font-black text-ligne-fonce">J{s.jour.numero}</span>
            <div className="min-w-0">
              <p className="text-note font-semibold text-white/75">Prochaine station</p>
              <h1 className="text-[32px] font-black leading-[1.05] tracking-[-0.03em]">{c.titre}</h1>
            </div>
          </div>
          {terminus ? <p className="mt-3 text-legende text-white/80">Direction {nomCourt(terminus)}</p> : null}
        </section>
      ) : null}
      {c?.partir ? (
        <section className="mx-[var(--marge)] mt-3 flex items-center gap-4 rounded-[22px] bg-encre px-5 py-4 text-fond" aria-label="Départ">
          <p className="num text-[60px] font-black leading-none tracking-[-0.04em]">{c.partir === 'Maintenant' ? '0' : c.partir.split(' ')[0]}</p>
          <p className="text-legende leading-[1.3]"><b className="block text-corps font-bold">min avant de partir</b>arrivée prévue à {c.heure}</p>
        </section>
      ) : null}
      {c ? (
        <ul className="mx-[var(--marge)] mt-3 flex flex-wrap gap-2" aria-label="Correspondances">
          {c.marche ? <Puce icone={<Footprints aria-hidden size={16} />}>{c.marche} à pied</Puce> : null}
          {c.ouvert !== null ? <Puce icone={c.ouvert ? <CircleCheck aria-hidden size={16} /> : <CircleX aria-hidden size={16} />}>{c.ouvert ? 'Ouvert' : 'Fermé'} à ton arrivée</Puce> : null}
          {s.cp.pluie ? <Puce icone={<CloudRain aria-hidden size={16} />}>Pluie vers {heureFr(s.cp.pluie.heure)}</Puce> : null}
        </ul>
      ) : null}
      {c ? <Boutons etape={c.etape} /> : null}
      <section className="mx-[var(--marge)] mt-6 rounded-[22px] bg-surface px-4 py-3 shadow-carte" aria-label="Plan de la ligne du jour">
        <ol className="relative">
          <span aria-hidden className="absolute bottom-[18px] left-[13px] top-[18px] w-[6px] rounded-full bg-ligne" />
          {etapes.map((e, k) => {
            const faite = s.coches.includes(e.id);
            const suiv = k === i;
            return (
              <li key={e.id} className="relative flex min-h-[40px] items-center gap-3">
                <span aria-hidden className={`relative z-[1] ml-[6px] shrink-0 rounded-full ${suiv ? 'h-[20px] w-[20px] bg-surface shadow-[0_0_0_5px_var(--ligne)]' : 'ml-[9px] h-[14px] w-[14px] bg-surface shadow-[0_0_0_3px_var(--ligne)]'}`} />
                <span className={`min-w-0 flex-1 text-legende ${suiv ? 'font-bold' : faite ? 'text-encre-3 line-through decoration-[var(--filet-fort)]' : ''}`}>{nomCourt(e)}</span>
                <span className={`num shrink-0 text-note ${suiv ? 'font-bold text-ligne-texte' : 'text-encre-2'}`}>{heureFr(e.heure)}</span>
              </li>
            );
          })}
        </ol>
      </section>
      <Pluie s={s} />
    </div>
  );
}

function Puce({ icone, children }: { icone: ReactNode; children: ReactNode }) {
  return <li className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-surface px-3 text-note font-semibold shadow-carte">{icone}{children}</li>;
}

