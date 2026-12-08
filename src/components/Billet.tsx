// Le billet d'un vol, façon carte d'embarquement : la vraie trajectoire sur la Méditerranée, les deux stations
// reliées par la ligne du jour, la perforation, puis tarif, bagages, enregistrement et références du Coffre.
import { useLayoutEffect, useRef, useState } from 'react';
import { Plane, Armchair } from 'lucide-react';
import type { Vol } from '../data/types';
import { CARTE_VOL } from '../data/carteVol';
import { duree, minutesEntre, heureDe, dateLongue, dateLocale, majuscule } from '../lib/temps';
import { useCoffre, BoutonCopier, LIBELLES_COFFRE, type CleCoffre } from './Coffre';

export function Billet({ vol, maintenant }: { vol: Vol; maintenant: Date }) {
  const perf = useRef<HTMLDivElement>(null);
  const [yPerf, setYPerf] = useState(380);
  useLayoutEffect(() => {
    const el = perf.current;
    if (!el) return;
    const mesurer = () => setYPerf(el.offsetTop + el.offsetHeight / 2);
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(el.parentElement!);
    return () => ro.disconnect();
  }, []);

  const [coffre] = useCoffre();
  const refs = (['pnr', 'flyall', 'billet'] as CleCoffre[]).filter((c) => coffre[c]);
  const depart = new Date(vol.depart.iso);
  const arrivee = new Date(vol.arrivee.iso);
  const ouverture = new Date(vol.enregistrement);
  let enregistrement: { etat: string; detail: string; ouvert: boolean };
  if (maintenant >= arrivee) enregistrement = { etat: 'Vol effectué', detail: `Arrivé à ${heureDe(arrivee, vol.arrivee.fuseau)}`, ouvert: false };
  else if (maintenant >= depart) enregistrement = { etat: 'En vol', detail: `Arrivée à ${heureDe(arrivee, vol.arrivee.fuseau)}`, ouvert: false };
  else if (maintenant >= ouverture) enregistrement = { etat: 'Ouvert', detail: `depuis ${dateLongue(dateLocale(ouverture, vol.depart.fuseau)).split(' ')[0]} ${heureDe(ouverture, vol.depart.fuseau)}`, ouvert: true };
  else enregistrement = { etat: `Ouvre ${dateLongue(dateLocale(ouverture, vol.depart.fuseau))}`, detail: `à ${heureDe(ouverture, vol.depart.fuseau)}, dans ${duree(minutesEntre(maintenant, ouverture))}`, ouvert: false };

  const masque = `radial-gradient(circle 12px at 0 ${yPerf}px, transparent 11.5px, #000 12px) left / 51% 100% no-repeat, radial-gradient(circle 12px at 100% ${yPerf}px, transparent 11.5px, #000 12px) right / 51% 100% no-repeat`;
  const pc = (v: number, total: number) => `${((v / total) * 100).toFixed(1)}%`;
  const [vbL, vbH] = CARTE_VOL.vb;

  return (
    <article aria-label={`Billet du vol ${vol.numero}`} className="relative overflow-hidden rounded-billet bg-surface shadow-carte" style={{ WebkitMask: masque, mask: masque }}>
      <div className="relative h-[132px] bg-surface-2">
        <svg viewBox={`0 0 ${vbL} ${vbH}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden>
          <path d={CARTE_VOL.terres} fill="var(--terres)" stroke="var(--surface)" strokeWidth={0.6} />
          <path d={CARTE_VOL.arc} fill="none" stroke="var(--ligne)" strokeWidth={2.6} strokeDasharray="7 5" strokeLinecap="round" />
          <circle cx={CARTE_VOL.tlv[0]} cy={CARTE_VOL.tlv[1]} r={5} fill="var(--surface)" stroke="var(--ligne)" strokeWidth={3} />
          <circle cx={CARTE_VOL.mad[0]} cy={CARTE_VOL.mad[1]} r={5} fill="var(--surface)" stroke="var(--ligne)" strokeWidth={3} />
        </svg>
        <span className="absolute -translate-y-[135%] translate-x-2.5 whitespace-nowrap text-mini font-semibold text-encre-2" style={{ left: pc(CARTE_VOL.mad[0], vbL), top: pc(CARTE_VOL.mad[1], vbH) }}>Madrid</span>
        <span className="absolute -translate-x-[calc(100%+10px)] -translate-y-[135%] whitespace-nowrap text-mini font-semibold text-encre-2" style={{ left: pc(CARTE_VOL.tlv[0], vbL), top: pc(CARTE_VOL.tlv[1], vbH) }}>Tel Aviv</span>
      </div>

      <div className="px-5 pt-[18px]">
        <p className="flex justify-between gap-3 text-[14px] text-encre-2">
          <b className="font-semibold text-encre">{vol.compagnie}</b>
          <span className="num">{vol.numero}, {dateLongue(dateLocale(depart, vol.depart.fuseau))}</span>
        </p>
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5">
          <span className="text-[40px] font-bold leading-none tracking-[-0.04em]">{vol.depart.code}</span>
          <span className="relative h-1.5 rounded-[3px] bg-ligne">
            <span className="absolute -left-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-surface shadow-[inset_0_0_0_4px_var(--ligne)]" />
            <span className="absolute -right-1 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-surface shadow-[inset_0_0_0_4px_var(--ligne)]" />
            <span className="absolute left-1/2 top-1/2 grid h-[30px] w-[30px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ligne-fonce text-white">
              <Plane aria-hidden size={17} strokeWidth={2} />
            </span>
          </span>
          <span className="text-[40px] font-bold leading-none tracking-[-0.04em]">{vol.arrivee.code}</span>
        </div>
        <div className="mt-2.5 grid grid-cols-[1fr_auto_1fr] gap-2">
          <div>
            <p className="num text-[24px] font-semibold leading-[1.1] tracking-[-0.03em]">{heureDe(depart, vol.depart.fuseau)}</p>
            <p className="text-[14px] text-encre-2">{vol.depart.ville}</p>
            <p className="text-[14px] text-encre-2">{vol.depart.terminal ?? 'Terminal à confirmer'}</p>
          </div>
          <p className="pt-1 text-center text-note text-encre-2">{duree(minutesEntre(depart, arrivee))}<br />{vol.direct ? 'direct' : 'avec escale'}</p>
          <div className="text-right">
            <p className="num text-[24px] font-semibold leading-[1.1] tracking-[-0.03em]">{heureDe(arrivee, vol.arrivee.fuseau)}</p>
            <p className="text-[14px] text-encre-2">{vol.arrivee.ville}</p>
            <p className="text-[14px] text-encre-2">{vol.arrivee.terminal ?? 'Terminal à confirmer'}</p>
          </div>
        </div>
        <p className="mt-2 text-mini text-encre-3">Heures locales de chaque aéroport.</p>
      </div>

      <div ref={perf} aria-hidden className="relative h-[30px] before:absolute before:inset-x-[22px] before:top-1/2 before:border-t-[1.5px] before:border-dashed before:border-[var(--filet-fort)]" />

      <dl className="px-5 pb-2 text-legende">
        <div className="flex justify-between gap-4 py-[11px]"><dt className="text-encre-2">Tarif</dt><dd className="text-right font-semibold">{vol.tarif}<span className="block text-note font-normal text-encre-2">{vol.formule}</span></dd></div>
        <div className="flex justify-between gap-4 py-[11px] shadow-[inset_0_1px_0_var(--filet)]"><dt className="text-encre-2">Bagages</dt><dd className="text-right font-semibold">{vol.bagages.soute}<span className="block text-note font-normal text-encre-2">{vol.bagages.cabine}</span></dd></div>
        <div className="flex justify-between gap-4 py-[11px] shadow-[inset_0_1px_0_var(--filet)]"><dt className="text-encre-2">Enregistrement</dt><dd className={`text-right font-semibold ${enregistrement.ouvert ? 'text-ligne-texte' : ''}`}>{majuscule(enregistrement.etat)}<span className="block text-note font-normal text-encre-2">{enregistrement.detail}</span></dd></div>
      </dl>
      {enregistrement.ouvert || maintenant < ouverture ? (
        <div className="px-5 pb-4">
          <a href="https://www.aireuropa.com/" target="_blank" rel="noopener" className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-grand-bouton bg-ligne-fonce text-corps font-semibold text-white transition-transform duration-150 active:scale-[0.97]">
            <Armchair aria-hidden size={20} strokeWidth={1.9} /> {enregistrement.ouvert ? 'S’enregistrer et choisir sa place' : 'Le site d’Air Europa'}
          </a>
        </div>
      ) : null}
      {/* Les références déjà saisies, à copier au comptoir ; on les saisit dans le Coffre, en bas de l'écran. */}
      {refs.length ? (
        <div className="mx-1 mb-1 rounded-b-[20px] bg-surface-2">
          {refs.map((c, i) => (
            <div key={c} className={`flex min-h-[54px] items-center justify-between gap-2 pl-4 pr-2 ${i ? 'shadow-[inset_0_1px_0_var(--filet)]' : ''}`}>
              <p className="min-w-0"><span className="block text-note text-encre-2">{LIBELLES_COFFRE[c]}</span><span className="num block truncate text-corps tracking-[0.04em]">{coffre[c]}</span></p>
              <BoutonCopier texte={coffre[c]!} libelle={LIBELLES_COFFRE[c]} />
            </div>
          ))}
        </div>
      ) : (
        <p className="px-5 pb-4 text-note text-encre-2">Tes références (PNR, FlyAll, billet) s’ajoutent dans le Coffre, plus bas.</p>
      )}
    </article>
  );
}
