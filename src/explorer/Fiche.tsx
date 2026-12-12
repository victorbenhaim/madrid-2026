// La fiche d'un lieu, dans la feuille du plan : pourquoi y aller, quoi commander, horaires du séjour,
// distance depuis l'hôtel, prix, source et date de vérification, et une note à soi.
import { ChevronLeft, Navigation, Heart, Share, MapPin, Clock, ExternalLink, Headphones } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Lieu } from '../data/types';
import { BadgeVerif, dateCourte } from '../components/BadgeVerif';
import { BoutonCopier } from '../components/Coffre';
import { PiedSource } from '../components/PiedSource';
import { useStockage } from '../lib/stockage';
import { metres, minutesAPied, kmLibelle } from '../lib/distances';
import { horaireLisible, cleJour } from '../lib/horaires';
import { JOURS_DU_SEJOUR } from '../data/sejour';
import { dateLongue } from '../lib/temps';
import { genreDe, titreAFaire } from './categories';
import { AjouterProgramme } from './AjouterProgramme';

export function Fiche({ lieu: l, hotel, dateDuJour, onRetour, jourParDefaut = 1 }: { lieu: Lieu; hotel: { lat: number; lon: number }; dateDuJour: string; onRetour: () => void; jourParDefaut?: number }) {
  const [favoris, setFavoris] = useStockage<string[]>('favoris', []);
  const [notes, setNotes] = useStockage<Record<string, string>>('notes', {});
  const favori = favoris.includes(l.id);
  const m = metres(hotel, l);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.nom}, ${l.adresse}`)}`;
  const aujourdhui = l.horaires ? horaireLisible(l.horaires[cleJour(dateDuJour)]) : null;
  const partager = () => {
    const url = `${location.origin}${location.pathname}#/explorer/${l.id}`;
    if (navigator.share) navigator.share({ title: l.nom, text: `${l.nom}, ${l.adresse}`, url }).catch(() => {});
  };
  const bouton = 'flex min-h-[50px] flex-col items-center justify-center gap-1 rounded-bouton bg-surface-2 text-mini font-semibold shadow-[inset_0_0_0_1px_var(--filet)] transition-transform duration-150 active:scale-[0.97]';

  return (
    <article className="px-[var(--marge)] pb-6">
      <button type="button" onClick={onRetour} className="-ml-2 inline-flex min-h-11 items-center gap-0.5 pr-3 text-legende font-semibold text-ligne-texte">
        <ChevronLeft aria-hidden size={22} /> Liste
      </button>
      <h1 className="text-titre-1 font-bold tracking-[-0.03em] [text-wrap:balance]">{l.nom}</h1>
      <p className="mt-1 text-legende text-encre-2">{genreDe(l)}</p>
      <p className="mt-1.5"><BadgeVerif statut={l.statut} sources={l.sources} /></p>

      <div className="mt-4 grid grid-cols-[1.6fr_1fr_1fr] gap-2">
        <a href={maps} target="_blank" rel="noopener" className="flex min-h-[50px] items-center justify-center gap-2 rounded-bouton bg-ligne-fonce text-legende font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
          <Navigation aria-hidden size={18} /> Y aller
        </a>
        <button type="button" aria-pressed={favori} onClick={() => setFavoris((f) => (f.includes(l.id) ? f.filter((x) => x !== l.id) : [...f, l.id]))} className={`${bouton} ${favori ? 'text-ligne-texte' : ''}`}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={favori ? 'plein' : 'vide'} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ type: 'spring', bounce: 0.35, duration: 0.35 }}>
              <Heart aria-hidden size={20} fill={favori ? 'currentColor' : 'none'} />
            </motion.span>
          </AnimatePresence>
          {favori ? 'Favori' : 'Garder'}
        </button>
        <button type="button" onClick={partager} className={bouton}><Share aria-hidden size={19} /> Partager</button>
      </div>
      <AjouterProgramme lieu={l} jourParDefaut={jourParDefaut} />

      <div className="mt-4 grid grid-cols-3 border-y border-[var(--filet)] py-3.5">
        <div><span className="block text-mini text-encre-2">De l’hôtel</span><b className="num text-corps font-semibold">{minutesAPied(m)}{' '}min</b><span className="block text-mini text-encre-3">{kmLibelle(m)}</span></div>
        <div className="border-l border-[var(--filet)] pl-3.5"><span className="block text-mini text-encre-2">{dateLongue(dateDuJour).split(' ').slice(0, 2).join(' ')}</span><b className="num text-legende font-semibold">{aujourdhui ?? 'À confirmer'}</b></div>
        <div className="border-l border-[var(--filet)] pl-3.5"><span className="block text-mini text-encre-2">Prix</span><b className="text-legende font-semibold">{l.prix ? l.prix.split('(')[0]!.trim() : 'À confirmer'}</b></div>
      </div>

      {l.pourquoi ? <section className="mt-5"><h2 className="mb-1.5 text-titre-3 font-bold tracking-[-0.02em]">Pourquoi y aller</h2><p className="text-corps leading-[1.45]">{l.pourquoi}</p></section> : null}
      {l.aFaire.length ? (
        <section className="mt-5">
          <h2 className="mb-1 text-titre-3 font-bold tracking-[-0.02em]">{titreAFaire(l)}</h2>
          <ul>{l.aFaire.map((a) => <li key={a} className="py-2.5 text-corps [&+&]:shadow-[inset_0_1px_0_var(--filet)]">{a}</li>)}</ul>
        </section>
      ) : null}
      {l.audioguide ? (
        <section className="mt-5" aria-label="Audioguide">
          <h2 className="mb-1 text-titre-3 font-bold tracking-[-0.02em]">Audioguide</h2>
          <p className="text-corps leading-[1.45]">{l.audioguide.texte}</p>
          {l.audioguide.lien ? (
            <a href={l.audioguide.lien} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-legende font-semibold text-ligne-texte">
              <Headphones aria-hidden size={17} /> L’app sur l’App Store
            </a>
          ) : null}
          <PiedSource statut={l.audioguide.statut} sources={l.audioguide.sources} />
        </section>
      ) : null}
      {l.bonHoraire ? <p className="mt-4 rounded-[14px] bg-surface-2 p-3.5 text-legende shadow-[inset_0_0_0_1px_var(--filet)]"><b className="font-semibold">Le bon moment : </b>{l.bonHoraire}</p> : null}

      <section className="mt-5">
        <h2 className="mb-1 text-titre-3 font-bold tracking-[-0.02em]">Pendant ton séjour</h2>
        {l.horaires ? (
          <ul className="text-legende">
            {JOURS_DU_SEJOUR.map((d) => (
              <li key={d} className={`flex justify-between gap-3 py-2 [&+&]:shadow-[inset_0_1px_0_var(--filet)] ${d === dateDuJour ? 'font-semibold' : ''}`}>
                <span>{dateLongue(d).replace(' décembre', '')}</span><span className="num text-right">{horaireLisible(l.horaires?.[cleJour(d)]) ?? 'À confirmer'}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-legende text-encre-2">Horaires à confirmer.</p>}
        {l.horairesNote ? <p className="mt-1 text-note text-encre-2">{l.horairesNote}</p> : null}
      </section>

      <section className="mt-5">
        <p className="flex items-start gap-1.5 text-legende"><MapPin aria-hidden size={18} className="mt-0.5 shrink-0 text-encre-2" /> {l.adresse}</p>
        <div className="mt-1 flex flex-wrap gap-1">
          <BoutonCopier texte={l.adresse} libelle="l’adresse" />
          {l.site ? <a href={l.site} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-semibold text-ligne-texte"><ExternalLink aria-hidden size={17} /> Site officiel</a> : null}
        </div>
      </section>

      <label className="mt-5 block">
        <span className="mb-1.5 block text-titre-3 font-bold tracking-[-0.02em]">Ta note</span>
        <textarea value={notes[l.id] ?? ''} onChange={(e) => setNotes((n) => ({ ...n, [l.id]: e.target.value }))} rows={3} placeholder="Avec qui, quoi goûter, à quelle heure…"
          className="w-full resize-none rounded-[14px] bg-surface-2 p-3 text-corps outline-none shadow-[inset_0_0_0_1px_var(--filet)] placeholder:text-encre-3 focus:shadow-[inset_0_0_0_2px_var(--ligne)]" />
      </label>

      <section className="mt-5 rounded-[14px] bg-surface-2 p-3.5 text-note text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
        <p className="flex items-center gap-1.5"><Clock aria-hidden size={15} /> Sources consultées le {dateCourte(l.sources[0]?.consulte ?? '2026-12-08')} 2026 :</p>
        <ul className="mt-1 space-y-0.5">{l.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="underline decoration-[var(--filet-fort)] underline-offset-2">{s.nom}</a></li>)}</ul>
        {l.aConfirmer.length ? <p className="mt-2 text-attention">Reste à confirmer : {l.aConfirmer.join(' ; ')}</p> : null}
      </section>
    </article>
  );
}
