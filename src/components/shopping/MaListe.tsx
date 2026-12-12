// « Ma liste » : le budget, la liste d'envies (cochée une fois achetée, détaxée d'un geste) et le comparateur
// Espagne-Israël. Tout reste sur l'iPhone ; un achat détaxé rejoint le suivi de la détaxe de Conseils, qui fait foi.
import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, X, Pencil } from 'lucide-react';
import { useStockage } from '../../lib/stockage';
import { useTaux } from '../../lib/taux';
import { type AchatDetaxe, CLE_DETAXE, idDansLeSuivi } from '../../lib/detaxe';
import { type Article, CLE_LISTE, CLE_BUDGET, TVA, SOURCE_TVA, euros, shekels, nombre } from '../../lib/shopping';
import { LIEUX } from '../../data/lieux';

const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';
export const champ = 'min-w-0 rounded-[10px] bg-surface-2 px-3 py-2.5 text-corps text-encre outline-none shadow-[inset_0_0_0_1px_var(--filet)] placeholder:text-encre-3 focus:shadow-[inset_0_0_0_2px_var(--ligne)]';
const titre = 'mb-2 text-titre-3 font-bold tracking-[-0.02em]';
// Les boutiques de l'app, proposées en tapant le magasin.
const MAGASINS = [...new Set(LIEUX.filter((l) => l.categories.includes('shopping')).map((l) => l.nom.replace(/\s*\(.*\)\s*$/, '')))]
  .sort((a, b) => a.localeCompare(b, 'fr'));

export function MaListe() {
  const taux = useTaux()?.taux ?? null;
  const [articles, setArticles] = useStockage<Article[]>(CLE_LISTE, []);
  const [suivi, setSuivi] = useStockage<AchatDetaxe[]>(CLE_DETAXE, []);
  const [nom, setNom] = useState('');
  const [magasin, setMagasin] = useState('');
  const [prix, setPrix] = useState('');
  const valeur = nombre(prix);
  const valide = nom.trim() !== '' && (prix.trim() === '' || (valeur !== null && valeur >= 0));

  const ajouter = (e: FormEvent) => {
    e.preventDefault();
    if (!valide) return;
    setArticles((l) => [...l, { id: crypto.randomUUID(), nom: nom.trim(), magasin: magasin.trim(), prix: valeur === null ? null : Math.round(valeur * 100) / 100, achete: false }]);
    setNom('');
    setMagasin('');
    setPrix('');
  };
  // Un article est détaxé quand son achat figure dans le suivi de la détaxe : une seule source, que les deux écrans lisent.
  const detaxe = (a: Article) => suivi.some((x) => x.id === idDansLeSuivi(a.id));
  const sortirDuSuivi = (a: Article) => setSuivi((d) => d.filter((x) => x.id !== idDansLeSuivi(a.id)));
  // Détaxer un achat l'inscrit dans le suivi (document reçu) ; le dé-détaxer l'en retire.
  const basculerDetaxe = (a: Article) => {
    if (detaxe(a)) sortirDuSuivi(a);
    else setSuivi((d) => [...d, { id: idDansLeSuivi(a.id), magasin: a.magasin || a.nom, montant: a.prix ?? 0, der: true }]);
  };
  // Décocher un achat (finalement pas acheté) le retire aussi du suivi : il n'y a plus de document à valider.
  const basculerAchat = (a: Article) => {
    if (a.achete) sortirDuSuivi(a);
    setArticles((l) => l.map((x) => (x.id === a.id ? { ...x, achete: !x.achete } : x)));
  };
  const retirer = (a: Article) => {
    sortirDuSuivi(a);
    setArticles((l) => l.filter((x) => x.id !== a.id));
  };

  const depense = articles.filter((a) => a.achete).reduce((s, a) => s + (a.prix ?? 0), 0);
  const prevu = articles.filter((a) => !a.achete).reduce((s, a) => s + (a.prix ?? 0), 0);

  return (
    <div className="space-y-8">
      <Budget depense={depense} prevu={prevu} taux={taux} />

      <section className="mx-[var(--marge)]">
        <h2 className={titre}>Ma liste</h2>
        <div className="overflow-hidden rounded-liste bg-surface shadow-carte">
          {articles.map((a) => (
            <div key={a.id} className={`flex min-h-[60px] items-center gap-1 pl-4 pr-1 ${ligne}`}>
              <button type="button" role="checkbox" aria-checked={a.achete} onClick={() => basculerAchat(a)}
                className="flex min-w-0 flex-1 items-center gap-3 py-2 text-left">
                <span aria-hidden className={`grid h-6 w-6 shrink-0 place-items-center rounded-full transition-colors duration-200 ${a.achete ? 'bg-ligne-fonce text-white' : 'shadow-[inset_0_0_0_2px_var(--filet-fort)]'}`}>
                  {a.achete ? <Check size={15} strokeWidth={3} /> : null}
                </span>
                <span className="min-w-0">
                  <span className={`block truncate text-corps ${a.achete ? 'text-encre-2' : ''}`}>{a.nom}</span>
                  <span className="block truncate text-note text-encre-2">
                    {[a.magasin, a.prix !== null ? `${euros(a.prix)}${taux ? ` (${shekels(a.prix * taux)})` : ''}` : null].filter(Boolean).join(', ') || 'Sans prix'}
                  </span>
                </span>
              </button>
              {!a.achete && a.url ? (
                <a href={a.url} target="_blank" rel="noopener" aria-label={`Voir ${a.nom} sur le site de ${a.magasin}`} className="grid h-11 w-11 shrink-0 place-items-center text-ligne-texte">
                  <ArrowUpRight aria-hidden size={19} />
                </a>
              ) : null}
              {a.achete && a.prix ? (
                <button type="button" aria-pressed={detaxe(a)} onClick={() => basculerDetaxe(a)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-note font-semibold ${detaxe(a) ? 'bg-ok/15 text-ok' : 'text-encre-2 shadow-[inset_0_0_0_1px_var(--filet-fort)]'}`}>
                  {detaxe(a) ? <Check aria-hidden size={14} strokeWidth={3} /> : null} Détaxe
                </button>
              ) : null}
              <button type="button" aria-label={`Retirer ${a.nom}`} onClick={() => retirer(a)} className="grid h-11 w-11 shrink-0 place-items-center text-encre-3">
                <X aria-hidden size={18} />
              </button>
            </div>
          ))}
          <form onSubmit={ajouter} className={`space-y-2 p-2.5 ${ligne}`}>
            <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Un manteau, un pull…" aria-label="Article" enterKeyHint="next" className={`w-full ${champ}`} />
            <div className="flex items-center gap-2">
              <input value={magasin} onChange={(e) => setMagasin(e.target.value)} placeholder="Magasin" aria-label="Magasin" list="magasins-madrid" enterKeyHint="next" className={`w-0 flex-[1.5] ${champ}`} />
              <input value={prix} onChange={(e) => setPrix(e.target.value)} placeholder="Prix €" aria-label="Prix en euros" inputMode="decimal" enterKeyHint="done" className={`num w-0 flex-1 ${champ}`} />
              <button type="submit" disabled={!valide} className="min-h-11 shrink-0 rounded-[10px] bg-ligne-fonce px-3.5 text-legende font-semibold text-white disabled:opacity-40">Ajouter</button>
            </div>
            <datalist id="magasins-madrid">{MAGASINS.map((m) => <option key={m} value={m} />)}</datalist>
          </form>
        </div>
        <p className="mx-1 mt-2 text-note text-encre-2">Coche ce que tu as acheté. « Détaxe » l’ajoute à ton suivi de la détaxe (Conseils), pour ne rien oublier le jour du départ.</p>
      </section>

      <Comparateur taux={taux} />
    </div>
  );
}

function Budget({ depense, prevu, taux }: { depense: number; prevu: number; taux: number | null }) {
  const [budget, setBudget] = useStockage<number | null>(CLE_BUDGET, null);
  const [modifier, setModifier] = useState(false);
  const [saisie, setSaisie] = useState('');
  // Le budget est gardé en euros ronds : on juge la valeur arrondie (« 0,4 » ferait un budget de 0 €).
  const valeur = nombre(saisie);
  const arrondi = valeur === null ? null : Math.round(valeur);
  const valide = arrondi !== null && arrondi > 0;
  const fixer = (e: FormEvent) => {
    e.preventDefault();
    if (!valide) return;
    setBudget(arrondi);
    setModifier(false);
  };
  // Un budget nul ou négatif (gardé par une ancienne version) vaut « pas de budget ».
  const aUnBudget = budget !== null && budget > 0;
  if (!aUnBudget || modifier) {
    return (
      <form onSubmit={fixer} className="mx-[var(--marge)] rounded-carte bg-surface p-4 shadow-carte">
        <h2 className="text-corps font-semibold">Ton budget shopping</h2>
        <p className="mt-0.5 text-note text-encre-2">Pour savoir où tu en es à chaque achat coché.</p>
        <div className="mt-3 flex gap-2">
          <input value={saisie} onChange={(e) => setSaisie(e.target.value)} placeholder={aUnBudget ? String(budget) : 'Montant en €'} aria-label="Budget en euros" inputMode="decimal" enterKeyHint="done" className={`num w-0 flex-1 ${champ}`} />
          <button type="submit" disabled={!valide} className="min-h-11 shrink-0 rounded-[10px] bg-ligne-fonce px-4 text-legende font-semibold text-white disabled:opacity-40">Fixer</button>
        </div>
        {aUnBudget ? (
          <button type="button" onClick={() => { setBudget(null); setSaisie(''); setModifier(false); }}
            className="mt-1.5 inline-flex min-h-11 items-center text-note font-semibold text-encre-2">Retirer le budget</button>
        ) : null}
      </form>
    );
  }
  const reste = budget - depense;
  const part = Math.min(1, depense / budget);
  return (
    <section className="mx-[var(--marge)] rounded-carte bg-surface p-4 shadow-carte" aria-label="Budget">
      <div className="flex items-start justify-between">
        <p className="num text-[28px] font-bold leading-[34px] tracking-[-0.03em]">{euros(depense)} <span className="text-legende font-medium tracking-normal text-encre-2">sur {euros(budget)}</span></p>
        <button type="button" onClick={() => { setSaisie(String(budget)); setModifier(true); }} aria-label="Modifier le budget" className="-mr-2 -mt-2 grid h-11 w-11 place-items-center text-encre-2"><Pencil aria-hidden size={18} /></button>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuemin={0} aria-valuemax={budget} aria-valuenow={Math.round(depense)} aria-label="Dépensé sur le budget">
        <div className={`h-full origin-left rounded-full transition-transform duration-300 motion-reduce:transition-none ${reste < 0 ? 'bg-danger' : 'bg-ligne-fonce'}`} style={{ transform: `scaleX(${part})` }} />
      </div>
      <p className="mt-2.5 text-note text-encre-2">
        {reste >= 0 ? `Il te reste ${euros(reste)}${taux ? `, soit ${shekels(reste * taux)}` : ''}.` : `Budget dépassé de ${euros(-reste)}.`}
        {prevu > 0 ? ` Le reste de ta liste : ${euros(prevu)}.` : ''}
      </p>
    </section>
  );
}

function Comparateur({ taux }: { taux: number | null }) {
  const [eur, setEur] = useState('');
  const [ils, setIls] = useState('');
  const e = nombre(eur);
  const i = nombre(ils);
  let verdict: string | null = null;
  if (taux && e && i) {
    const ici = e * taux;
    const ecart = Math.round(((i - ici) / i) * 100);
    verdict = Math.abs(ecart) < 2 ? `À peu près le même prix : ${shekels(ici)} ici.`
      : ecart > 0 ? `Moins cher en Espagne : ${shekels(ici)} au lieu de ${shekels(i)}, ${ecart}\u00a0% de moins.`
        : `Plus cher en Espagne : ${shekels(ici)} contre ${shekels(i)}.`;
  }
  const tvaMax = e ? (e * TVA) / (1 + TVA) : null;
  return (
    <section className="mx-[var(--marge)]">
      <h2 className={titre}>Espagne ou Israël ?</h2>
      <p className="-mt-1 mb-2 text-note text-encre-2">Le prix en magasin ici, et celui affiché par l’appli ou le site de la marque en Israël.</p>
      <div className="grid grid-cols-2 gap-2">
        <label className="rounded-carte bg-surface px-3.5 py-2.5 shadow-carte">
          <span className="text-note font-semibold text-encre-2">Ici (€)</span>
          <input value={eur} onChange={(x) => setEur(x.target.value)} inputMode="decimal" placeholder="0" aria-label="Prix en Espagne, en euros" className="num mt-0.5 block w-full bg-transparent text-[26px] font-bold leading-[32px] tracking-[-0.03em] outline-none placeholder:text-encre-3" />
        </label>
        <label className="rounded-carte bg-surface px-3.5 py-2.5 shadow-carte">
          <span className="text-note font-semibold text-encre-2">En Israël (₪)</span>
          <input value={ils} onChange={(x) => setIls(x.target.value)} inputMode="decimal" placeholder="0" aria-label="Prix en Israël, en shekels" className="num mt-0.5 block w-full bg-transparent text-[26px] font-bold leading-[32px] tracking-[-0.03em] outline-none placeholder:text-encre-3" />
        </label>
      </div>
      {!taux ? <p className="mt-2.5 text-note text-encre-2">Ouvre l’app une fois avec du réseau : elle garde le taux du jour.</p> : null}
      {verdict ? <p className="mt-3 text-legende font-semibold" aria-live="polite">{verdict}</p> : null}
      <p className="mt-2 text-note text-encre-2">
        {tvaMax ? `Le prix espagnol comprend 21 % de TVA : avec la détaxe, jusqu’à ${euros(Math.round(tvaMax * 100) / 100)}${taux ? ` (${shekels(tvaMax * taux)})` : ''} peuvent te revenir sur cet article, moins la commission de l’organisme de remboursement. `
          : 'Le prix espagnol comprend 21 % de TVA, que la détaxe peut te rendre en partie. '}
        <a href={SOURCE_TVA.url} target="_blank" rel="noopener" className="underline decoration-[var(--filet-fort)] underline-offset-2">{SOURCE_TVA.nom}</a>
      </p>
    </section>
  );
}
