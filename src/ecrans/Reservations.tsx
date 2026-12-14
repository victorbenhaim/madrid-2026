// Écran « Réservations » : un billet ou l'hôtel à la fois (contrôle segmenté), les avantages de la carte,
// les billets gardés hors ligne (QR codes), et le Coffre en bas, toujours visible.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Lock, ShieldCheck, PlaneTakeoff, BadgePercent, Check } from 'lucide-react';
import { EnTete } from '../components/EnTete';
import { Revele } from '../components/Revele';
import { Segments } from '../components/Segments';
import { Billet } from '../components/Billet';
import { CarteHotel } from '../components/Hotel';
import { LigneCoffre } from '../components/Coffre';
import { Billets } from '../components/Billets';
import { useMaintenant } from '../lib/maintenant';
import { useStockage } from '../lib/stockage';
import { VOLS, AVANTAGES, BUDGET } from '../data/sejour';

type Vue = 'aller' | 'retour' | 'hotel' | 'avantages';
const ICONES = { assurance: ShieldCheck, 'ben-gurion': PlaneTakeoff, change: BadgePercent } as const;
const CASE_AVANTAGE: Record<string, string> = { assurance: 'avant-assurance', 'ben-gurion': 'avant-ben-gurion' };

export function Reservations(_: { actif: boolean }) {
  const maintenant = useMaintenant();
  const [aller, retour] = VOLS;
  // Par défaut, le prochain vol : l'aller jusqu'à l'atterrissage à Madrid, puis le retour. Un choix de Victor tient
  // tant que ce défaut ne change pas : l'écran resté ouvert passe de lui-même au retour une fois à Madrid.
  const { pathname } = useLocation();
  const parDefaut: Vue = aller && maintenant < new Date(aller.arrivee.iso) ? 'aller' : 'retour';
  const [choix, setChoix] = useState<{ pour: Vue; vue: Vue } | null>(null);
  const vue = choix && choix.pour === parDefaut ? choix.vue : parDefaut;
  const setVue = (v: Vue) => setChoix({ pour: parDefaut, vue: v });
  // #/reservations/hotel ouvre la fiche de l'hôtel ; #/reservations/hotel/modifier ouvre aussi le formulaire.
  const demande = pathname.split('/')[2];
  const modifier = pathname.split('/')[3] === 'modifier';
  useEffect(() => { if (demande === 'hotel' || demande === 'aller' || demande === 'retour' || demande === 'avantages') setVue(demande); }, [demande]);
  const [coches, setCoches] = useStockage<string[]>('coches', []);
  const basculer = (id: string) => setCoches((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div>
      <EnTete titre="Réservations" />
      <Revele i={1} className="mx-[var(--marge)] mt-4">
        <Segments<Vue> libelle="Réservations" valeur={vue} onChange={setVue}
          choix={[{ id: 'aller', nom: 'Aller' }, { id: 'retour', nom: 'Retour' }, { id: 'hotel', nom: 'Hôtel' }, { id: 'avantages', nom: 'Avantages' }]} />
      </Revele>
      <Revele i={2} className="mx-[var(--marge)] mt-4">
        {vue === 'aller' && aller ? <Billet vol={aller} maintenant={maintenant} /> : null}
        {vue === 'retour' && retour ? <Billet vol={retour} maintenant={maintenant} /> : null}
        {vue === 'hotel' ? <CarteHotel editionDemandee={modifier} /> : null}
        {vue === 'avantages' ? (
          <ul className="space-y-3">
            {AVANTAGES.map((a) => {
              const Icone = ICONES[a.id as keyof typeof ICONES] ?? BadgePercent;
              const cle = CASE_AVANTAGE[a.id];
              const fait = cle ? coches.includes(cle) : false;
              return (
                <li key={a.id} className="rounded-carte bg-surface p-4 shadow-carte">
                  <div className="flex gap-3">
                    <Icone aria-hidden size={24} strokeWidth={1.85} className="mt-0.5 shrink-0 text-ligne-texte" />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-corps font-semibold">{a.titre}</h3>
                      <p className="mt-0.5 text-legende text-encre-2">{a.detail}</p>
                    </div>
                  </div>
                  {cle || a.action ? (
                    <div className="mt-3 flex gap-2">
                      {a.action ? <a href={a.action.url} target="_blank" rel="noopener" className="flex min-h-11 flex-1 items-center justify-center rounded-bouton bg-ligne-fonce text-legende font-semibold text-white">{a.action.libelle}</a> : null}
                      {cle ? (
                        <button type="button" onClick={() => basculer(cle)} aria-pressed={fait}
                          className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-bouton text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)] ${fait ? 'bg-surface-2 text-ok' : 'bg-surface-2'}`}>
                          {fait ? <><Check aria-hidden size={18} strokeWidth={2.4} /> C’est fait</> : 'Marquer comme fait'}
                        </button>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : null}
      </Revele>

      <Revele i={3} className="mx-[var(--marge)] mt-7">
        <Billets />
      </Revele>

      {/* Ce que coûtent les réservations (montants de Victor, 14/12) : une ligne par réservation, puis le total. */}
      <Revele i={4} className="mx-[var(--marge)] mt-7">
        <section aria-label="Budget du voyage">
          <h2 className="mb-2 ml-1 text-note font-semibold text-encre-2">Budget du voyage</h2>
          <dl className="overflow-hidden rounded-liste bg-surface text-legende shadow-carte">
            <div className="flex items-baseline justify-between gap-4 px-4 py-3.5">
              <dt className="min-w-0">{BUDGET.vols.libelle}</dt>
              <dd className="num shrink-0 font-semibold">{BUDGET.vols.montant}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-4 py-3.5 shadow-[inset_0_1px_0_var(--filet)]">
              <dt className="min-w-0">{BUDGET.hotel.libelle}</dt>
              <dd className="num shrink-0 text-right font-semibold">{BUDGET.hotel.montant}<span className="block text-note font-normal text-encre-2">{BUDGET.hotel.equivalent}</span></dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 px-4 py-3.5 shadow-[inset_0_1px_0_var(--filet)]">
              <dt className="min-w-0 font-semibold">Total vols et hôtel</dt>
              <dd className="num shrink-0 text-corps font-bold">{BUDGET.total}</dd>
            </div>
          </dl>
        </section>
      </Revele>

      <Revele i={5} as="section" className="mx-[var(--marge)] mt-7">
        <h2 className="mb-2 ml-1 flex items-center gap-1.5 text-note font-semibold text-encre-2"><Lock aria-hidden size={15} strokeWidth={2} /> Coffre</h2>
        <div className="overflow-hidden rounded-liste bg-surface shadow-carte">
          <LigneCoffre cle="flyall" /><LigneCoffre cle="pnr" /><LigneCoffre cle="billet" /><LigneCoffre cle="hotel" />
        </div>
        <p className="mx-1 mt-2 text-note text-encre-2">Tu les saisis une fois. Elles restent sur cet iPhone, jamais en ligne.</p>
      </Revele>
    </div>
  );
}
