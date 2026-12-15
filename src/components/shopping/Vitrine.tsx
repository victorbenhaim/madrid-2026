// La Vitrine (onglet Shopping, 15/12, direction A choisie par Victor) : ses marques en grille de vrais logos,
// puis toutes les marques par familles, comme l'écran d'accueil de l'iPhone. Un toucher ouvre la page de la
// marque ; « Modifier » épingle ou retire une marque (gardé sur l'iPhone). En haut, ce qu'il reste du budget et
// la liste ; en bas, les portes du guide (rien n'a disparu de l'ancien Shopping).
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight, ListChecks, MapPin, Minus, Plus, Ruler, Shirt, Sparkles, type LucideIcon } from 'lucide-react';
import { EnTete } from '../EnTete';
import { Revele } from '../Revele';
import { useHotel } from '../Hotel';
import { TuileMarque } from './TuileMarque';
import type { VueGuide } from './GuideShopping';
import { CLE_EPINGLEES, EPINGLEES_PAR_DEFAUT, FAMILLES, MARQUES_VITRINE, marqueParId, type MarqueVitrine } from '../../data/marques';
import { CAPSULE, TENUES } from '../../data/styliste';
import { boutiquesDe } from '../../lib/marques';
import { useMaintenant } from '../../lib/maintenant';
import { CLE_BUDGET, CLE_LISTE, euros, type Article } from '../../lib/shopping';
import { useStockage } from '../../lib/stockage';
import { phase } from '../../lib/temps';

const titre = 'text-titre-3 font-bold tracking-[-0.02em]';
const PORTES: { vue: VueGuide; titre: string; resume: string; Icone: LucideIcon }[] = [
  { vue: 'liste', titre: 'Ta liste et ton budget', resume: 'Ce que tu veux acheter, ce qu’il te reste', Icone: ListChecks },
  { vue: 'tenues', titre: 'Tes tenues et ce qu’il te manque', resume: `${CAPSULE.length} pièces, ${TENUES.length} tenues`, Icone: Shirt },
  { vue: 'boutiques', titre: 'Les boutiques par quartier', resume: 'Avec les horaires du jour', Icone: MapPin },
  { vue: 'tendances', titre: 'Les tendances de l’hiver', resume: 'Les pièces à acheter, ce qu’on en dit', Icone: Sparkles },
  { vue: 'toi', titre: 'Tailles, cabine, Espagne ou Israël', resume: 'Tes tailles, ce qu’on vérifie, où acheter', Icone: Ruler },
];

export function Vitrine() {
  const naviguer = useNavigate();
  const maintenant = useMaintenant();
  const [hotel] = useHotel();
  const [epinglees, setEpinglees] = useStockage<string[]>(CLE_EPINGLEES, EPINGLEES_PAR_DEFAUT);
  const [edition, setEdition] = useState(false);
  // Pendant « Modifier », la grille reste comme au début : une tuile touchée change de pastille (+ ou −) sans
  // bouger, pour que le toucher suivant tombe sur la bonne marque. « OK » range tout.
  const [cliche, setCliche] = useState<string[] | null>(null);
  const [articles] = useStockage<Article[]>(CLE_LISTE, []);
  const [budget] = useStockage<number | null>(CLE_BUDGET, null);
  // Une épingle d'une ancienne version (marque disparue) est ignorée.
  const tes = (cliche ?? epinglees).map(marqueParId).filter((m): m is MarqueVitrine => Boolean(m));
  const basculer = (id: string) => setEpinglees((e) => {
    const connues = e.filter((x) => marqueParId(x));
    return connues.includes(id) ? connues.filter((x) => x !== id) : [...connues, id];
  });
  const b = budget !== null && budget > 0 ? budget : null;
  const reste = b === null ? null : b - articles.filter((a) => a.achete).reduce((s, a) => s + (a.prix ?? 0), 0);
  const aAcheter = articles.filter((a) => !a.achete).length;
  const enVoyage = phase(maintenant).nom === 'pendant';
  const ouvertes = enVoyage ? tes.filter((m) => boutiquesDe(m, maintenant, hotel).some((x) => x.ouverte === true)).length : 0;

  const grille = (marques: MarqueVitrine[], nom: string) => (
    <ul aria-label={nom} className="grid grid-cols-3 gap-x-3 gap-y-4 px-[var(--marge)]">
      {marques.map((m) => {
        const epinglee = epinglees.includes(m.id);
        return (
          <li key={m.id}>
            <button type="button" onClick={() => (edition ? basculer(m.id) : naviguer(`/shopping/marque/${m.id}`))}
              aria-label={edition ? (epinglee ? `Retirer ${m.nom} de tes marques` : `Ajouter ${m.nom} à tes marques`) : undefined}
              className="relative flex w-full flex-col items-center gap-1.5 transition-transform duration-150 active:scale-[0.97] motion-reduce:transition-none">
              <TuileMarque m={m} hauteur={78} />
              <span className="w-full truncate text-center text-[12px] font-medium leading-[1.25]">{m.nom}</span>
              {edition ? (
                <span aria-hidden className={`absolute -right-1 -top-1.5 grid size-6 place-items-center rounded-full text-white shadow-carte ${epinglee ? 'bg-danger' : 'bg-ok'}`}>
                  {epinglee ? <Minus size={15} strokeWidth={3} /> : <Plus size={15} strokeWidth={3} />}
                </span>
              ) : null}
            </button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div>
      <EnTete titre="Shopping" sous={!enVoyage ? `${MARQUES_VITRINE.length} marques à Madrid, tes marques d’abord`
        : ouvertes ? `${ouvertes} de tes marques ${ouvertes > 1 ? 'sont ouvertes' : 'est ouverte'} maintenant` : 'Aucune de tes marques n’est ouverte maintenant'} />
      <Revele i={1}>
        <div className="mx-[var(--marge)] mt-4 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => naviguer('/shopping/guide/liste')} className="rounded-carte bg-surface px-3.5 py-2.5 text-left shadow-carte active:bg-surface-2">
            <span className="block text-note text-encre-2">{reste === null ? 'Ton budget' : reste < 0 ? 'Budget dépassé' : 'Il te reste'}</span>
            <span className={`num block text-corps font-bold ${reste !== null && reste < 0 ? 'text-danger' : ''}`}>{reste === null ? 'À fixer' : euros(Math.round(Math.abs(reste) * 100) / 100)}</span>
          </button>
          <button type="button" onClick={() => naviguer('/shopping/guide/liste')} className="rounded-carte bg-surface px-3.5 py-2.5 text-left shadow-carte active:bg-surface-2">
            <span className="block text-note text-encre-2">Ta liste</span>
            <span className="num block text-corps font-bold">{aAcheter ? `${aAcheter} à acheter` : articles.length ? 'Tout est acheté' : 'Vide'}</span>
          </button>
        </div>

        <section aria-labelledby="titre-tes-marques" className="mt-7">
          <div className="mb-2.5 flex items-center justify-between px-[var(--marge)]">
            <h2 id="titre-tes-marques" className={titre}>Tes marques</h2>
            <button type="button" onClick={() => { setCliche(edition ? null : epinglees); setEdition(!edition); }} className="-mr-1 min-h-11 min-w-11 px-1 text-right text-legende font-semibold text-ligne-texte">{edition ? 'OK' : 'Modifier'}</button>
          </div>
          {tes.length ? grille(tes, 'Tes marques') : <p className="mx-[var(--marge)] rounded-carte bg-surface px-4 py-3.5 text-legende text-encre-2 shadow-carte">Épingle tes marques avec Modifier.</p>}
        </section>

        {FAMILLES.map((f) => {
          const marques = MARQUES_VITRINE.filter((m) => m.famille === f.id && !tes.includes(m));
          return marques.length ? (
            <section key={f.id} className="mt-7">
              <h2 className={`mb-2.5 px-[var(--marge)] ${titre}`}>{f.nom}</h2>
              {grille(marques, f.nom)}
            </section>
          ) : null;
        })}

        <ul className="mx-[var(--marge)] mt-9 overflow-hidden rounded-liste bg-surface shadow-carte">
          {PORTES.map((p) => (
            <li key={p.vue} className="[&+&]:shadow-[inset_0_1px_0_var(--filet)]">
              <button type="button" onClick={() => naviguer(`/shopping/guide/${p.vue}`)} className="flex min-h-[60px] w-full items-center gap-3.5 px-4 text-left active:bg-surface-2">
                <p.Icone aria-hidden size={22} strokeWidth={1.85} className="shrink-0 text-ligne-texte" />
                <span className="min-w-0 flex-1 py-2.5">
                  <span className="block text-corps font-semibold">{p.titre}</span>
                  <span className="block truncate text-note text-encre-2">{p.resume}</span>
                </span>
                <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
              </button>
            </li>
          ))}
        </ul>
      </Revele>
    </div>
  );
}
