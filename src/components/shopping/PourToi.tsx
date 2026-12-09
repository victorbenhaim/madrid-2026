// « Pour toi » : tes tailles (gardées sur l'iPhone, pratiques en cabine), ce qu'il faut savoir pour acheter
// à Madrid, les marques espagnoles qui peuvent te plaire, et des prix comparés Espagne-Israël.
import { useNavigate } from 'react-router';
import { ChevronRight, Luggage, Receipt } from 'lucide-react';
import { useStockage } from '../../lib/stockage';
import { CLE_TAILLES, type Tailles, euros, shekels } from '../../lib/shopping';
import { MARQUES, PRATIQUE_SHOPPING, COMPARAISON } from '../../data/shopping';
import { VOLS } from '../../data/sejour';
import { PiedSource } from '../PiedSource';

const titre = 'mb-2 text-titre-3 font-bold tracking-[-0.02em]';
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';
const CHAMPS: [keyof Tailles, string, string][] = [['haut', 'Haut', 'M, 50…'], ['bas', 'Pantalon', '40, 32/32…'], ['chaussures', 'Chaussures', '43'], ['manteau', 'Manteau', 'L, 52…']];

export function PourToi() {
  const naviguer = useNavigate();
  const [tailles, setTailles] = useStockage<Tailles>(CLE_TAILLES, { haut: '', bas: '', chaussures: '', manteau: '' });
  const retour = VOLS[1];
  const cmp = COMPARAISON;
  // Écart moyen recalculé ici (positif : moins cher en Espagne), au taux noté le jour du relevé.
  const ecarts = cmp ? cmp.articles.map((a) => ((a.prixIsrael - a.prixEspagne * cmp.taux) / a.prixIsrael) * 100) : [];
  const moyenne = ecarts.length ? Math.round(ecarts.reduce((x, y) => x + y, 0) / ecarts.length) : null;
  return (
    <div className="space-y-8">
      <section className="mx-[var(--marge)]">
        <h2 className={titre}>Mes tailles</h2>
        <div className="grid grid-cols-2 gap-2">
          {CHAMPS.map(([cle, nom, exemple]) => (
            <label key={cle} className="rounded-carte bg-surface px-3 py-2.5 shadow-carte">
              <span className="text-note font-semibold text-encre-2">{nom}</span>
              <input value={tailles[cle]} onChange={(e) => setTailles({ ...tailles, [cle]: e.target.value })} placeholder={exemple} enterKeyHint="done"
                className="mt-0.5 block w-full bg-transparent text-titre-3 font-bold outline-none placeholder:font-normal placeholder:text-encre-3" />
            </label>
          ))}
        </div>
        <p className="mx-1 mt-2 text-note text-encre-2">Gardées sur cet iPhone : à portée de main en cabine d’essayage.</p>
      </section>

      <section className="mx-[var(--marge)]">
        <h2 className={titre}>Bon à savoir</h2>
        <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
          {retour ? (
            <li className={`flex gap-3 px-4 py-3.5 ${ligne}`}>
              <Luggage aria-hidden size={20} className="mt-0.5 shrink-0 text-ligne-texte" />
              <p className="text-legende leading-[1.45]"><b className="font-semibold">Ta valise du retour. </b>Ton billet : {retour.bagages.soute.toLowerCase()} et un {retour.bagages.cabine.toLowerCase()}. Garde de la place pour tes achats.</p>
            </li>
          ) : null}
          <li className={ligne}>
            <button type="button" onClick={() => naviguer('/conseils/detaxe')} className="flex w-full gap-3 px-4 py-3.5 text-left">
              <Receipt aria-hidden size={20} className="mt-0.5 shrink-0 text-ligne-texte" />
              <span className="min-w-0 flex-1 text-legende leading-[1.45]"><b className="font-semibold">La détaxe. </b>Passeport en main, demande le document tax free à la caisse ; tu le valides au terminal 1 le 22.</span>
              <ChevronRight aria-hidden size={18} className="mt-0.5 shrink-0 text-encre-3" />
            </button>
          </li>
          {PRATIQUE_SHOPPING.map((f) => (
            <li key={f.id} className={`px-4 py-3.5 ${ligne}`}>
              <p className="text-legende leading-[1.45]"><b className="font-semibold">{f.titre}. </b>{f.fait}</p>
              {f.aConfirmer ? <p className="mt-1 text-note text-encre-2">{f.aConfirmer}</p> : null}
              <PiedSource statut={f.statut} sources={f.sources} />
            </li>
          ))}
        </ul>
      </section>

      {MARQUES.length ? (
        <section className="mx-[var(--marge)]">
          <h2 className={titre}>Les marques espagnoles</h2>
          <ul className="space-y-3">
            {MARQUES.map((m) => (
              <li key={m.id} className="rounded-carte bg-surface p-4 shadow-carte">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-corps font-bold">{m.nom}</h3>
                  <span className="num shrink-0 text-note font-semibold text-encre-2">{[m.groupe, m.gamme].filter(Boolean).join(', ')}</span>
                </div>
                <p className="mt-1 text-legende leading-[1.45]">{m.style}</p>
                {m.pourToi ? <p className="mt-1.5 text-legende leading-[1.45] text-encre-2">{m.pourToi}</p> : null}
                {m.exemplePrix ? <p className="mt-1.5 text-note text-encre-2">{m.exemplePrix}</p> : null}
                {m.lieuIds[0] ? (
                  <button type="button" onClick={() => naviguer(`/explorer/${m.lieuIds[0]}`)}
                    className="mt-2.5 inline-flex min-h-11 items-center gap-1 rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold text-ligne-texte shadow-[inset_0_0_0_1px_var(--filet)]">
                    Le magasin <ChevronRight aria-hidden size={17} />
                  </button>
                ) : m.adresse ? <p className="mt-1.5 text-note text-encre-2">{m.adresse}</p> : null}
                <PiedSource statut={m.statut} sources={m.sources} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {cmp ? (
        <section className="mx-[var(--marge)]">
          <h2 className={titre}>Zara : Espagne contre Israël</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {cmp.articles.map((a, i) => {
              const ecart = Math.round(ecarts[i] ?? 0);
              return (
                <li key={a.reference || a.nom} className={`flex items-center gap-3 px-4 py-3 ${ligne}`}>
                  <span className="min-w-0 flex-1">
                    <span className="block text-legende font-semibold">{a.nom}</span>
                    <span className="num block text-note text-encre-2">{euros(a.prixEspagne)} ({shekels(a.prixEspagne * cmp.taux)}) contre {shekels(a.prixIsrael)}</span>
                  </span>
                  <span className={`num shrink-0 text-legende font-bold ${ecart > 0 ? 'text-ok' : 'text-danger'}`}>{ecart > 0 ? `−${ecart} %` : `+${-ecart} %`}</span>
                </li>
              );
            })}
          </ul>
          <p className="mx-1 mt-2 text-note text-encre-2">
            {moyenne !== null ? `En moyenne ${Math.abs(moyenne)} % ${moyenne >= 0 ? 'de moins' : 'de plus'} en Espagne, au taux du ${cmp.consulte.split('-').reverse().slice(0, 2).join('/')}. ` : ''}{cmp.note}
          </p>
          <div className="mx-1">
            <PiedSource statut={cmp.statut} sources={cmp.articles.slice(0, 1).flatMap((a) => [{ nom: 'zara.com Espagne', url: a.urlEs, consulte: cmp.consulte }, { nom: 'zara.com Israël', url: a.urlIl, consulte: cmp.consulte }])} />
          </div>
        </section>
      ) : null}
    </div>
  );
}
