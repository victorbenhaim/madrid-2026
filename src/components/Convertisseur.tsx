// Convertir des euros en shekels (et l'inverse) au taux de la BCE, gardé sur l'iPhone pour marcher sans réseau.
import { useEffect, useState } from 'react';
import { rafraichirTaux, useTaux } from '../lib/taux';
import { dateLongue } from '../lib/temps';

const fmt = (n: number) => n.toLocaleString('fr-FR', { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
const nombre = (s: string) => {
  const n = Number(s.replace(/\s/g, '').replace(',', '.'));
  return s.trim() && Number.isFinite(n) ? n : null;
};

export function Convertisseur() {
  const taux = useTaux();
  const [ancien, setAncien] = useState(false);
  const [saisie, setSaisie] = useState<{ sens: 'eur' | 'ils'; texte: string }>({ sens: 'eur', texte: '20' });
  useEffect(() => { void rafraichirTaux().then((ok) => setAncien(!ok)); }, []);
  if (!taux) {
    return <p className="mx-[var(--marge)] text-legende text-encre-2">{ancien ? 'Pas de réseau : ouvre l’app une fois connecté, elle gardera le taux du jour pour la suite.' : 'Relevé du taux du jour…'}</p>;
  }
  const n = nombre(saisie.texte);
  const valeur = (sens: 'eur' | 'ils') => (saisie.sens === sens ? saisie.texte : n === null ? '' : fmt(sens === 'eur' ? n / taux.taux : n * taux.taux));
  const champ = 'num mt-0.5 block w-full bg-transparent text-[34px] font-bold leading-[41px] tracking-[-0.03em] outline-none placeholder:text-encre-3';
  return (
    <div className="mx-[var(--marge)]">
      <div className="overflow-hidden rounded-liste bg-surface shadow-carte">
        {(['eur', 'ils'] as const).map((sens) => (
          <label key={sens} className="block px-4 py-3 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
            <span className="text-note font-semibold text-encre-2">{sens === 'eur' ? 'Euros (€)' : 'Shekels (₪)'}</span>
            <input type="text" inputMode="decimal" enterKeyHint="done" placeholder="0" className={champ} value={valeur(sens)}
              onChange={(e) => setSaisie({ sens, texte: e.target.value })} onFocus={(e) => e.target.select()} />
          </label>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[5, 10, 20, 50, 100, 200].map((v) => (
          <button key={v} type="button" onClick={() => setSaisie({ sens: 'eur', texte: String(v) })}
            className="num min-h-11 rounded-bouton bg-surface px-2 text-[15px] font-semibold shadow-carte active:scale-[0.97]">
            {v} € <span className="font-normal text-encre-2">{Math.round(v * taux.taux)} ₪</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-note text-encre-2">
        1 € = {fmt(taux.taux)} ₪, taux de référence de la Banque centrale européenne du {dateLongue(taux.date).split(' ').slice(1).join(' ')}
        {ancien ? ' (dernier taux gardé, sans réseau)' : ''}. Ta banque ajoute ses propres frais de change.
      </p>
    </div>
  );
}
