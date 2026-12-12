// Suivi de la détaxe : chaque achat et son document tax free (DER), gardés sur l'iPhone.
// Le matin du départ, l'écran « Aujourd'hui » rappelle combien de documents valider aux bornes DIVA.
// Les achats venus de « Ma liste » n'y comptent que tant qu'ils y sont cochés comme achetés.
import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { useStockage } from '../lib/stockage';
import { type AchatDetaxe, CLE_DETAXE, achatsDuSuivi } from '../lib/detaxe';
import { type Article, CLE_LISTE } from '../lib/shopping';

const euros = (n: number) => `${n.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })} €`;
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';

export function SuiviDetaxe() {
  const [notes, setAchats] = useStockage<AchatDetaxe[]>(CLE_DETAXE, []);
  const [articles] = useStockage<Article[]>(CLE_LISTE, []);
  const achats = achatsDuSuivi(notes, articles);
  const [magasin, setMagasin] = useState('');
  const [montant, setMontant] = useState('');
  const valeur = Number(montant.replace(/\s/g, '').replace(',', '.'));
  const valide = magasin.trim() !== '' && montant.trim() !== '' && Number.isFinite(valeur) && valeur > 0;
  const ajouter = (e: FormEvent) => {
    e.preventDefault();
    if (!valide) return;
    setAchats((a) => [...a, { id: crypto.randomUUID(), magasin: magasin.trim(), montant: Math.round(valeur * 100) / 100, der: true }]);
    setMagasin('');
    setMontant('');
  };
  const total = achats.reduce((s, a) => s + a.montant, 0);
  const der = achats.filter((a) => a.der).length;
  const champ = 'min-w-0 rounded-[10px] bg-surface-2 px-3 py-2.5 text-corps outline-none shadow-[inset_0_0_0_1px_var(--filet)] placeholder:text-encre-3';
  return (
    <section className="mx-[var(--marge)] mb-6">
      <h2 className="mb-2 text-titre-3 font-bold tracking-[-0.02em]">Mes achats détaxés</h2>
      <div className="overflow-hidden rounded-liste bg-surface shadow-carte">
        {achats.map((a) => (
          <div key={a.id} className={`flex min-h-[56px] items-center gap-2 pl-4 ${ligne}`}>
            <button type="button" role="checkbox" aria-checked={a.der} onClick={() => setAchats((l) => l.map((x) => (x.id === a.id ? { ...x, der: !x.der } : x)))}
              className="flex min-w-0 flex-1 items-center gap-3 py-2 text-left">
              <span aria-hidden className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${a.der ? 'bg-ligne-fonce text-white' : 'shadow-[inset_0_0_0_2px_var(--filet-fort)]'}`}>
                {a.der ? <Check size={15} strokeWidth={3} /> : null}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-corps">{a.magasin}</span>
                <span className="block text-note text-encre-2">{a.der ? 'Document tax free reçu' : 'Pas encore de document'}</span>
              </span>
            </button>
            <span className="num shrink-0 text-corps font-semibold">{euros(a.montant)}</span>
            <button type="button" aria-label={`Retirer ${a.magasin}`} onClick={() => setAchats((l) => l.filter((x) => x.id !== a.id))}
              className="grid h-11 w-11 shrink-0 place-items-center text-encre-3"><X aria-hidden size={18} /></button>
          </div>
        ))}
        <form onSubmit={ajouter} className={`flex items-center gap-2 p-2.5 ${ligne}`}>
          <input value={magasin} onChange={(e) => setMagasin(e.target.value)} placeholder="Magasin" aria-label="Magasin" enterKeyHint="next" className={`flex-[1.5] ${champ}`} />
          <input value={montant} onChange={(e) => setMontant(e.target.value)} placeholder="Montant €" aria-label="Montant en euros" inputMode="decimal" enterKeyHint="done" className={`num w-0 flex-1 ${champ}`} />
          <button type="submit" disabled={!valide} className="min-h-11 shrink-0 rounded-[10px] bg-ligne-fonce px-3.5 text-legende font-semibold text-white disabled:opacity-40">Ajouter</button>
        </form>
      </div>
      <p className="mx-1 mt-2 text-note text-encre-2">
        {achats.length ? `${achats.length} achat${achats.length > 1 ? 's' : ''}, ${euros(total)} en tout. ` : ''}
        {der
          ? `${der} document${der > 1 ? 's' : ''} à valider le 22 aux bornes DIVA du terminal 1, avant l’enregistrement.`
          : 'Note chaque achat détaxé : le matin du départ, l’app te rappelle combien de documents valider.'}
      </p>
    </section>
  );
}
