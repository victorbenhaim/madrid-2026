// Écran « Programme » : les six jours, chacun à la couleur de sa ligne. On coche une étape (le point),
// on la déplie pour ses horaires et son itinéraire, on réordonne la journée au doigt (poignée).
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Reorder, useDragControls, AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GripVertical, Navigation, MapPin, Ticket, Clock, ArrowUpDown, RotateCcw, Info, X } from 'lucide-react';
import { EnTete } from '../components/EnTete';
import { Revele } from '../components/Revele';
import { Station } from '../components/Station';
import { Segments } from '../components/Segments';
import { BadgeVerif } from '../components/BadgeVerif';
import { PROGRAMME } from '../data/programme';
import { lieuParId } from '../data/lieux';
import { AGENDA, evenementParId } from '../data/agenda';
import type { Etape, Jour } from '../data/types';
import { useStockage } from '../lib/stockage';
import { useMaintenant } from '../lib/maintenant';
import { phase, dateLongue, majuscule, heureFr } from '../lib/temps';
import { ordonner, prochaine, etapesDuJour, programmesDu, cleOrdre, type Ajout } from '../lib/programme';
import { lienEtape, trajetVers } from '../lib/etapes';
import { horaireDuJour } from '../lib/horaires';
import { CarteReveil, useReveils } from '../components/Reveil';
import { decalageDu, decalerSelonReveil } from '../lib/reveil';
import { useMeteo, previsionDu, decrire } from '../lib/meteo';

const COULEUR: Record<number, string> = { 1: '--j1', 2: '--j2', 3: '--j3', 4: '--j4', 5: '--j5', 6: '--j1' };
const COULEUR_FONCE: Record<number, string> = { 1: '--j1-fonce', 2: '--j2-fonce', 3: '--j3-fonce', 4: '--j4-fonce', 5: '--j5-fonce', 6: '--j1-fonce' };

export function Programme(_: { actif: boolean }) {
  const { pathname } = useLocation();
  const naviguer = useNavigate();
  const maintenant = useMaintenant();
  const p = phase(maintenant);
  const parDefaut = p.nom === 'pendant' ? p.jour : p.nom === 'avant' ? 1 : 6;
  const demande = Number(pathname.split('/')[2]);
  const numero = demande >= 1 && demande <= 6 ? demande : parDefaut;
  const jour = PROGRAMME.find((j) => j.numero === numero) ?? PROGRAMME[0]!;
  const [ordres, setOrdres] = useStockage<Record<string, string[]>>('ordre', {});
  const [coches, setCoches] = useStockage<string[]>('coches', []);
  const [reordonner, setReordonner] = useState(false);
  const [choix, setChoix] = useStockage<Record<string, string>>('choix-programme', {});
  const [ajouts, setAjouts] = useStockage<Record<string, Ajout[]>>('ajouts', {});
  const programmes = programmesDu(jour);
  const { variante, etapes: duJour } = etapesDuJour(jour, choix[jour.date], ajouts[jour.date]);
  const cle = cleOrdre(jour.date, variante.id);
  const [reveils] = useReveils();
  const reveil = reveils[jour.date];
  // Le réveil déposé (ce matin, ou la veille) décale le début de journée : mêmes heures que sur Aujourd'hui.
  const rangees = useMemo(() => ordonner(duJour, ordres[cle]), [duJour, ordres, cle]);
  const decalage = decalageDu(jour, rangees, reveil);
  const etapes = useMemo(() => decalerSelonReveil(jour, rangees, reveil), [jour, rangees, reveil]);
  const retirer = (id: string) => setAjouts((a) => ({ ...a, [jour.date]: (a[jour.date] ?? []).filter((x) => x.id !== id) }));
  const suivante = p.nom === 'pendant' && p.jour === numero ? prochaine(jour, etapes, maintenant, coches) : null;
  const { meteo } = useMeteo();
  const prevision = previsionDu(meteo, jour.date);
  const evenements = AGENDA.filter((ev) => ev.date === jour.date && !etapes.some((e) => e.evenementId === ev.id));
  useEffect(() => setReordonner(false), [numero]);

  const cocher = (id: string) => setCoches((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const changerOrdre = (ids: string[]) => setOrdres((o) => ({ ...o, [cle]: ids }));
  const ordrePerso = Boolean(ordres[cle]?.length);

  return (
    <div data-jour={numero}>
      <EnTete titre="Programme" />

      {/* Les six lignes : un rond par jour, à sa couleur */}
      <Revele i={1} className="mx-[var(--marge)] mt-4 grid grid-cols-6 gap-2" as="div">
        {PROGRAMME.map((j) => {
          const actif = j.numero === numero;
          return (
            <button key={j.numero} type="button" onClick={() => naviguer(`/programme/${j.numero}`)} aria-current={actif ? 'true' : undefined}
              aria-label={`Jour ${j.numero}, ${dateLongue(j.date)}`}
              className="flex min-h-11 flex-col items-center gap-1 rounded-bouton py-1 transition-transform duration-150 active:scale-95">
              <span className="grid h-[38px] w-[38px] place-items-center rounded-full text-legende font-bold tracking-[-0.02em] transition-colors duration-200"
                style={actif ? { background: `var(${COULEUR_FONCE[j.numero]})`, color: '#fff' } : { boxShadow: `inset 0 0 0 3px var(${COULEUR[j.numero]})`, color: 'var(--encre)' }}>
                J{j.numero}
              </span>
              <span className={`text-mini ${actif ? 'font-semibold text-encre' : 'text-encre-2'}`}>{dateLongue(j.date).split(' ')[0]!.slice(0, 3)}. {j.date.slice(8).replace(/^0/, '')}</span>
            </button>
          );
        })}
      </Revele>

      {/* Le jour */}
      <Revele i={2} as="header" className="mx-[var(--marge)] mt-5">
        <p className="text-note font-semibold text-ligne-texte">{jour.ligne}</p>
        <h2 className="mt-0.5 text-titre-1 font-bold tracking-[-0.03em]">{majuscule(dateLongue(jour.date))}</h2>
        {/* L'idée du programme choisi (pour le prévu, le titre du jour) : elle suit le choix, sans se répéter plus bas. */}
        <p className="mt-0.5 text-legende text-encre-2">{variante.idee}</p>
        {prevision ? (() => { const d = decrire(prevision.code); return (
          <p className="mt-2 flex items-center gap-1.5 text-note text-encre-2"><d.Icone aria-hidden size={17} strokeWidth={1.9} className="text-encre" />
            De {prevision.min}° à {prevision.max}°, {d.libelle.toLowerCase()}{prevision.pluie !== null && prevision.pluie >= 20 ? `, pluie ${prevision.pluie} %` : ''}
          </p>); })() : <p aria-hidden className="mt-2 h-[18px]" /> /* la place de la météo, gardée : rien ne glisse quand elle arrive */}
      </Revele>

      {programmes.length > 1 ? (
        <Revele i={3} as="section" className="mx-[var(--marge)] mt-4" aria-label="Choisir le programme du jour">
          <Segments libelle="Programme du jour" valeur={variante.id} onChange={(id) => setChoix((c) => ({ ...c, [jour.date]: id }))}
            choix={programmes.map((v) => ({ id: v.id, nom: v.nom }))} />
        </Revele>
      ) : null}

      <Revele i={3} className="mx-[var(--marge)] mt-4 flex items-center gap-2">
        <button type="button" onClick={() => setReordonner((r) => !r)} aria-pressed={reordonner}
          className={`inline-flex min-h-11 items-center gap-1.5 rounded-bouton px-3.5 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)] transition-colors ${reordonner ? 'bg-ligne-fonce text-white' : 'bg-surface'}`}>
          <ArrowUpDown aria-hidden size={17} strokeWidth={2} /> {reordonner ? 'Terminé' : 'Réordonner'}
        </button>
        {ordrePerso ? (
          <button type="button" onClick={() => setOrdres((o) => { const n = { ...o }; delete n[cle]; return n; })}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-bouton px-3 text-legende font-semibold text-encre-2">
            <RotateCcw aria-hidden size={16} strokeWidth={2} /> Ordre d’origine
          </button>
        ) : null}
      </Revele>

      {/* Du J2 au J5 : le réveil se dépose ici aussi, même la veille. */}
      {numero >= 2 && numero <= 5 ? (
        <Revele i={3} className="mx-[var(--marge)] mt-3"><CarteReveil jour={jour} decalage={decalage} compacte /></Revele>
      ) : null}

      <Revele i={4} className="mx-[var(--marge)] mt-3">
        <Reorder.Group as="ol" axis="y" values={etapes.map((e) => e.id)} onReorder={changerOrdre}>
          {etapes.map((e, i) => (
            <Ligne key={e.id} jour={jour} etape={e} precedent={etapes[i - 1]} suivanteEtape={etapes[i + 1]} faite={coches.includes(e.id)}
              estSuivante={e.id === suivante?.id} onCocher={() => cocher(e.id)} reordonner={reordonner} onRetirer={e.ajout ? () => retirer(e.id) : undefined} />
          ))}
        </Reorder.Group>
        {ordrePerso ? <p className="mt-1 text-note text-encre-2">Ordre personnalisé : les heures restent celles suggérées.</p> : null}
      </Revele>

      {jour.note ? (
        <Revele i={5} as="p" className="mx-[var(--marge)] mt-3 flex items-start gap-2 rounded-[14px] bg-surface-2 p-3.5 text-legende shadow-[inset_0_0_0_1px_var(--filet)]">
          <Info aria-hidden size={19} strokeWidth={1.9} className="mt-px shrink-0 text-ligne-texte" /> {jour.note}
        </Revele>
      ) : null}

      {evenements.length ? (
        <Revele i={6} as="section" className="mx-[var(--marge)] mt-7">
          <h2 className="text-titre-3 font-bold tracking-[-0.02em]">Ce jour-là à Madrid</h2>
          <ul className="mt-2 overflow-hidden rounded-liste bg-surface shadow-carte">
            {evenements.map((ev) => (
              <li key={ev.id} className="flex items-center justify-between gap-3 px-4 py-3 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                <div className="min-w-0">
                  <p className="text-corps font-semibold">{ev.titre}</p>
                  <p className="text-note text-encre-2">{[ev.heure && /^\d{1,2}:\d{2}/.test(ev.heure) ? heureFr(ev.heure.slice(0, 5)) : null, ev.lieu].filter(Boolean).join(', ')}</p>
                </div>
                {ev.billetterie ? <a href={ev.billetterie} target="_blank" rel="noopener" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-bouton px-3 text-legende font-semibold text-ligne-texte"><Ticket aria-hidden size={17} /> Billets</a> : null}
              </li>
            ))}
          </ul>
        </Revele>
      ) : null}
    </div>
  );
}

function Ligne({ jour, etape: e, precedent, suivanteEtape, faite, estSuivante, onCocher, reordonner, onRetirer }: {
  jour: Jour; etape: Etape; precedent?: Etape; suivanteEtape?: Etape; faite: boolean; estSuivante: boolean; onCocher: () => void; reordonner: boolean; onRetirer?: () => void;
}) {
  const controles = useDragControls();
  const reduit = useReducedMotion();
  const naviguer = useNavigate();
  const [ouvert, setOuvert] = useState(false);
  const lieu = e.lieuId ? lieuParId(e.lieuId) : undefined;
  const ev = e.evenementId ? evenementParId(e.evenementId) : undefined;
  const lien = lienEtape(e);
  const horaire = lieu ? horaireDuJour(lieu.horaires, jour.date) : null;
  const details = Boolean(lieu || ev || lien);

  return (
    <Reorder.Item as="li" value={e.id} dragListener={false} dragControls={controles} className="relative bg-fond"
      whileDrag={reduit ? undefined : { scale: 1.02, boxShadow: '0 18px 40px -16px rgb(0 0 0 / 0.35)', zIndex: 5 }}
      transition={{ type: 'spring', bounce: 0, duration: 0.35 }}>
      <Station etape={e} precedent={precedent?.vers ?? null} faite={faite} suivante={estSuivante} onCocher={onCocher}
        trajet={trajetVers(e, suivanteEtape)}
        poignee={reordonner ? (
          <button type="button" aria-label={`Déplacer « ${e.titre} »`} onPointerDown={(ev2) => controles.start(ev2)}
            className="grid h-11 w-11 touch-none place-items-center self-start text-encre-3 mt-1.5"><GripVertical aria-hidden size={22} /></button>
        ) : undefined}>
        <button type="button" disabled={!details || reordonner} onClick={() => setOuvert((o) => !o)} aria-expanded={details ? ouvert : undefined}
          className="block min-h-11 w-full text-left">
          <h3 className={`text-corps font-semibold tracking-[-0.02em] ${faite ? 'text-encre-3' : ''}`}>
            {e.titre}{e.option ? <span className="ml-2 align-[2px] text-mini font-semibold text-encre-2">en option</span> : null}
          </h3>
          {e.detail ? <p className="mt-0.5 text-[14px] leading-[19px] text-encre-2">{e.detail}</p> : null}
          {e.aConfirmer ? <p className="mt-1 text-mini font-semibold text-attention">À confirmer</p> : null}
          {e.ajout ? <p className="mt-1 text-mini font-semibold text-ligne-texte">Ajouté par toi</p> : null}
        </button>
        <AnimatePresence initial={false}>
          {ouvert && !reordonner ? (
            <motion.div key="details" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }} className="mt-2.5 rounded-[14px] bg-surface p-3 shadow-carte">
              {lieu ? (
                <>
                  <p className="flex items-start gap-1.5 text-note text-encre-2"><MapPin aria-hidden size={15} className="mt-px shrink-0" /> {lieu.quartier}, {lieu.adresse}</p>
                  {horaire ? <p className="mt-1 flex items-center gap-1.5 text-note text-encre-2"><Clock aria-hidden size={15} /> {e.exterieur ? 'Intérieur ce jour-là' : 'Ce jour-là'} : {horaire}</p> : null}
                  {lieu.prix ? <p className="mt-1 text-note text-encre-2">{lieu.prix}</p> : null}
                  <p className="mt-1.5"><BadgeVerif statut={lieu.statut} sources={lieu.sources} /></p>
                </>
              ) : null}
              {ev ? (
                <>
                  <p className="flex items-start gap-1.5 text-note text-encre-2"><MapPin aria-hidden size={15} className="mt-px shrink-0" /> {ev.lieu}{ev.adresse ? `, ${ev.adresse}` : ''}</p>
                  {ev.heure ? <p className="mt-1 flex items-center gap-1.5 text-note text-encre-2"><Clock aria-hidden size={15} /> {/^\d{1,2}:\d{2}$/.test(ev.heure) ? heureFr(ev.heure) : ev.heure.replace(/(\d{1,2}):(\d{2})/g, (_, h: string, m: string) => heureFr(`${h}:${m}`))}</p> : null}
                  {ev.prixAPartirDe ? <p className="mt-1 text-note text-encre-2">Dès {ev.prixAPartirDe}</p> : null}
                  <p className="mt-1.5"><BadgeVerif statut={ev.statut} sources={ev.sources} /></p>
                </>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-2">
                {lien ? <a href={lien} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-bouton bg-ligne-fonce px-3.5 text-legende font-semibold text-white"><Navigation aria-hidden size={17} /> Itinéraire</a> : null}
                {lieu ? <button type="button" onClick={() => naviguer(`/explorer/${lieu.id}`)} className="inline-flex min-h-11 items-center rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)]">Voir la fiche</button> : null}
                {ev?.billetterie ? <a href={ev.billetterie} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)]"><Ticket aria-hidden size={17} /> Billets</a> : null}
                {onRetirer ? <button type="button" onClick={onRetirer} className="inline-flex min-h-11 items-center gap-1.5 rounded-bouton px-3 text-legende font-semibold text-encre-2"><X aria-hidden size={17} /> Retirer</button> : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Station>
      {jour.changementFuseau?.apres === e.id ? (
        <div className="grid grid-cols-[58px_30px_minmax(0,1fr)] items-center gap-x-2.5 avant-vol">
          <span />
          <span className="rail h-[34px] [&::after]:hidden [&::before]:!h-full" />
          <p className="inline-flex items-center gap-1.5 justify-self-start rounded-segment bg-surface-2 px-2.5 py-1 text-note font-semibold text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
            <Clock aria-hidden size={14} strokeWidth={2} /> {jour.changementFuseau.texte}
          </p>
        </div>
      ) : null}
    </Reorder.Item>
  );
}
