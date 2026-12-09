// « Ajouter au programme » : n'importe quel lieu rejoint la journée de son choix, à l'heure de son choix.
// Gardé sur l'iPhone ; l'étape s'affiche dans Programme (et dans Aujourd'hui le jour venu), et se retire d'un geste.
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { CalendarPlus, Check } from 'lucide-react';
import type { Lieu } from '../data/types';
import { PROGRAMME } from '../data/programme';
import { Feuille } from '../components/Feuille';
import { useStockage } from '../lib/stockage';
import type { Ajout } from '../lib/programme';
import { dateLongue, heureFr } from '../lib/temps';

/** Une heure qui a du sens pour ce genre de lieu (on la change d'un geste). */
function heureConseillee(l: Lieu): string {
  const c = l.categories;
  if (c.includes('soiree') || c.includes('lgbt')) return '23:30';
  if (c.includes('bar')) return '22:00';
  if (c.includes('restaurant') || c.includes('tapas') || c.includes('casher')) return '21:00';
  if (c.includes('cafe') || c.includes('healthy')) return '10:30';
  if (c.includes('photo')) return '17:00';
  return '11:00';
}

export function AjouterProgramme({ lieu, jourParDefaut }: { lieu: Lieu; jourParDefaut: number }) {
  const [ouvert, setOuvert] = useState(false);
  const [jour, setJour] = useState(jourParDefaut);
  const [heure, setHeure] = useState(heureConseillee(lieu));
  const [fait, setFait] = useState<string | null>(null);
  const [ajouts, setAjouts] = useStockage<Record<string, Ajout[]>>('ajouts', {});
  const naviguer = useNavigate();
  const dejaDans = PROGRAMME.filter((j) => (ajouts[j.date] ?? []).some((a) => a.lieuId === lieu.id)).map((j) => j.numero);
  useEffect(() => { if (ouvert) { setFait(null); setHeure(heureConseillee(lieu)); setJour(jourParDefaut); } }, [ouvert, lieu, jourParDefaut]);

  const ajouter = () => {
    const j = PROGRAMME.find((x) => x.numero === jour)!;
    const a: Ajout = { id: `ajout-${lieu.id}-${Date.now()}`, lieuId: lieu.id, titre: lieu.nom, heure };
    setAjouts((tout) => ({ ...tout, [j.date]: [...(tout[j.date] ?? []), a] }));
    setFait(`${dateLongue(j.date)} à ${heureFr(heure)}`);
  };

  return (
    <>
      <button type="button" onClick={() => setOuvert(true)}
        className="mt-2 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-bouton bg-surface-2 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)] active:scale-[0.98]">
        <CalendarPlus aria-hidden size={19} /> {dejaDans.length ? `Dans ton programme (J${dejaDans.join(', J')}) : ajouter encore` : 'Ajouter à mon programme'}
      </button>
      <Feuille ouverte={ouvert} onFermer={() => setOuvert(false)} titre="Ajouter à mon programme">
        {fait ? (
          <div className="py-4 text-center">
            <Check aria-hidden size={34} className="mx-auto text-ok" strokeWidth={2.4} />
            <p className="mt-2 text-corps font-semibold">{lieu.nom}</p>
            <p className="text-legende text-encre-2">ajouté au {fait}</p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setOuvert(false)} className="min-h-[50px] rounded-bouton bg-surface-2 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)]">Fermer</button>
              <button type="button" onClick={() => { setOuvert(false); naviguer(`/programme/${jour}`); }} className="min-h-[50px] rounded-bouton bg-ligne-fonce text-legende font-semibold text-white">Voir le jour</button>
            </div>
          </div>
        ) : (
          <div className="mt-2 space-y-4">
            <p className="text-legende text-encre-2">{lieu.nom}</p>
            <fieldset>
              <legend className="mb-2 text-note text-encre-2">Quel jour</legend>
              <div className="grid grid-cols-6 gap-1.5">
                {PROGRAMME.map((j) => (
                  <button key={j.numero} type="button" aria-pressed={jour === j.numero} onClick={() => setJour(j.numero)}
                    className={`flex min-h-[52px] flex-col items-center justify-center rounded-bouton text-mini font-semibold ${jour === j.numero ? 'bg-ligne-fonce text-white' : 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)]'}`}>
                    <span className="text-legende font-bold">J{j.numero}</span>{dateLongue(j.date).split(' ')[0]!.slice(0, 3)}.
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="block text-note text-encre-2">À quelle heure
              <input type="time" value={heure} onChange={(e) => setHeure(e.target.value || heure)} step={900}
                className="num mt-1 block min-h-[50px] w-full rounded-[12px] bg-surface-2 px-3.5 text-corps text-encre outline-none shadow-[inset_0_0_0_1px_var(--filet)] focus:shadow-[inset_0_0_0_2px_var(--ligne)]" />
            </label>
            <button type="button" onClick={ajouter} className="flex min-h-[52px] w-full items-center justify-center rounded-grand-bouton bg-ligne-fonce text-corps font-semibold text-white">Ajouter</button>
            <p className="text-center text-note text-encre-3">Gardé sur cet iPhone ; tu le retires depuis Programme.</p>
          </div>
        )}
      </Feuille>
    </>
  );
}
