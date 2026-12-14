// « Boutiques » : les magasins de l'app rangés par quartier, avec leurs horaires du jour choisi.
// Toucher un magasin ouvre sa fiche dans Explorer (plan, itinéraire, sources).
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { LIEUX } from '../../data/lieux';
import { JOURS_DU_SEJOUR } from '../../data/sejour';
import type { Lieu } from '../../data/types';
import { horaireDuJour } from '../../lib/horaires';
import { useMaintenant } from '../../lib/maintenant';
import { phase, dateLongue } from '../../lib/temps';

const ARTISANS = new Set(['casa-hernanz', 'capas-sesena', 'antigua-casa-talavera', 'guitarras-ramirez']);
// Les chaussures d'abord (sa demande du 14/12) : toutes les boutiques de chaussures et de sneakers ensemble.
const ZONES: { id: string; nom: string; dans: (l: Lieu) => boolean }[] = [
  { id: 'chaussures', nom: 'Chaussures et sneakers', dans: (l) => Boolean(l.chaussures) },
  { id: 'artisans', nom: 'Artisans madrilènes', dans: (l) => ARTISANS.has(l.id) },
  { id: 'outlet', nom: 'Outlet, à 30 min', dans: (l) => /Las Rozas/i.test(l.quartier) },
  { id: 'espana', nom: 'Plaza de España', dans: (l) => /Plaza de España/i.test(l.quartier) },
  { id: 'salamanca', nom: 'Salamanca, le quartier chic', dans: (l) => /Salamanca|Serrano|Goya/i.test(l.quartier) },
  { id: 'malasana', nom: 'Malasaña et Chueca', dans: (l) => /Malasaña|Chueca|Fuencarral/i.test(l.quartier) },
  { id: 'centre', nom: 'Gran Vía, Sol et Callao', dans: (l) => /Gran Vía|Sol|Callao|Preciados|Montera/i.test(l.quartier) },
];
const ORDRE = ['chaussures', 'centre', 'espana', 'malasana', 'salamanca', 'artisans', 'outlet', 'autres'];
// « Zara Plaza de España (Edificio España) » → « Zara Plaza de España » : la précision reste sur la fiche.
const nomCourt = (l: Lieu) => l.nom.replace(/\s*\(.*\)\s*$/, '');

function parZone() {
  const groupes = new Map<string, Lieu[]>();
  for (const l of LIEUX.filter((x) => x.categories.includes('shopping'))) {
    const zone = ZONES.find((z) => z.dans(l))?.id ?? 'autres';
    groupes.set(zone, [...(groupes.get(zone) ?? []), l]);
  }
  // Les rues d'abord (elles donnent le parcours), puis les magasins par nom.
  for (const [, liste] of groupes) liste.sort((a, b) => Number(!!b.id.startsWith('calle-')) - Number(!!a.id.startsWith('calle-')) || a.nom.localeCompare(b.nom, 'fr'));
  return ORDRE.filter((z) => groupes.has(z)).map((z) => ({ id: z, nom: ZONES.find((x) => x.id === z)?.nom ?? 'Ailleurs', lieux: groupes.get(z)! }));
}
const GROUPES = parZone();

export function Boutiques() {
  const maintenant = useMaintenant();
  const naviguer = useNavigate();
  const p = phase(maintenant);
  const parDefaut = p.nom === 'pendant' && p.jour <= 5 ? JOURS_DU_SEJOUR[p.jour - 1]! : JOURS_DU_SEJOUR[1];
  // Le jour d'aujourd'hui par défaut ; un autre jour choisi tient jusqu'au lendemain, où l'écran suit le nouveau jour.
  const [choix, setChoix] = useState<{ pour: string; jour: string } | null>(null);
  const jour = choix && choix.pour === parDefaut ? choix.jour : parDefaut;
  const setJour = (d: string) => setChoix({ pour: parDefaut, jour: d });
  return (
    <div>
      <div className="mx-[var(--marge)]">
        <p className="mb-2 text-note text-encre-2">Horaires du jour choisi :</p>
        <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Jour">
          {JOURS_DU_SEJOUR.slice(0, 5).map((d) => {
            const [nomJour = '', num = ''] = dateLongue(d).split(' ');
            const actif = d === jour;
            return (
              <button key={d} type="button" role="radio" aria-checked={actif} onClick={() => setJour(d)}
                className={`flex min-h-[50px] flex-col items-center justify-center rounded-bouton text-mini font-semibold ${actif ? 'bg-ligne-fonce text-white' : 'bg-surface text-encre-2 shadow-carte'}`}>
                <span className="num text-legende font-bold">{num}</span>{nomJour.slice(0, 3)}.
              </button>
            );
          })}
        </div>
      </div>
      {GROUPES.map((g) => (
        <section key={g.id} className="mx-[var(--marge)] mt-6">
          <h2 className="mb-2 text-titre-3 font-bold tracking-[-0.02em]">{g.nom}</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {g.lieux.map((l) => {
              const rue = l.id.startsWith('calle-');
              const h = rue ? 'Rue commerçante' : horaireDuJour(l.horaires, jour) ?? 'Horaires à confirmer';
              const ferme = h === 'Fermé';
              return (
                <li key={l.id} className="[&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                  <button type="button" onClick={() => naviguer(`/explorer/${l.id}`)} className="flex min-h-[58px] w-full items-center gap-3 px-4 py-2 text-left active:bg-surface-2">
                    <span className="min-w-0 flex-1">
                      <span className="block text-corps font-semibold leading-[22px]">{nomCourt(l)}</span>
                      <span className={`block truncate text-note ${ferme ? 'font-semibold text-danger' : 'text-encre-2'}`}>{h}</span>
                    </span>
                    <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <p className="mx-[var(--marge)] mt-3 text-note text-encre-2">Horaires relus sur les fiches Google Maps ; chaque fiche cite ses sources.</p>
    </div>
  );
}
