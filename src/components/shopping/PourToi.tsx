// « Pour toi » : tes tailles (gardées sur l'iPhone, pratiques en cabine), les prix Zara comparés avec Israël,
// ce qu'il faut savoir pour acheter à Madrid, et les marques espagnoles. Une phrase par sujet ;
// le détail et les sources s'ouvrent d'un toucher.
import { useNavigate } from 'react-router';
import { ChevronRight, Luggage, Receipt } from 'lucide-react';
import { useStockage } from '../../lib/stockage';
import { CLE_TAILLES, type Tailles, euros, shekels } from '../../lib/shopping';
import { MARQUES, PRATIQUE_SHOPPING, COMPARAISON } from '../../data/shopping';
import { VOLS } from '../../data/sejour';
import { PiedSource } from '../PiedSource';
import { Depliable } from './Depliable';

const titre = 'mb-2 text-titre-3 font-bold tracking-[-0.02em]';
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';
const CHAMPS: [keyof Tailles, string, string][] = [['haut', 'Haut', 'M, 50…'], ['bas', 'Pantalon', '40, 32/32…'], ['chaussures', 'Chaussures', '43'], ['manteau', 'Manteau', 'L, 52…']];

export function PourToi() {
  const naviguer = useNavigate();
  const [tailles, setTailles] = useStockage<Tailles>(CLE_TAILLES, { haut: '', bas: '', chaussures: '', manteau: '' });
  const retour = VOLS[1];
  const cmp = COMPARAISON;
  // Écart par article, positif quand c'est moins cher en Espagne, au taux noté le jour du relevé.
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
        <p className="mx-1 mt-2 text-note text-encre-2">Gardées sur cet iPhone, à portée de main en cabine. Chez Zara, ce sont les mêmes tailles qu’en Israël.</p>
      </section>

      {cmp ? (
        <section className="mx-[var(--marge)]">
          <h2 className={titre}>Zara, ici ou en Israël</h2>
          {moyenne !== null ? (
            <p className="mb-3 text-legende leading-[1.45]">
              Sur 6 articles identiques, Zara coûte en moyenne <b className="font-semibold">{`${moyenne}\u00a0% de moins ici`}</b> qu’en Israël.
            </p>
          ) : null}
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {cmp.articles.map((a, i) => {
              const ecart = Math.round(ecarts[i] ?? 0);
              return (
                <li key={a.reference || a.nom} className={ligne}>
                  <a href={a.urlEs} target="_blank" rel="noopener" className="flex min-h-[56px] items-center gap-3 px-4 py-3 active:bg-surface-2">
                    <span className="min-w-0 flex-1">
                      <span className="block text-legende font-semibold">{a.nom.replace(/\s*\(.*\)\s*$/, '')}</span>
                      <span className="num block text-note text-encre-2">{euros(a.prixEspagne)} ({shekels(a.prixEspagne * cmp.taux)}) contre {shekels(a.prixIsrael)}</span>
                    </span>
                    <span className={`num shrink-0 text-legende font-bold ${ecart > 0 ? 'text-ok' : 'text-danger'}`}>{ecart > 0 ? `−${ecart}\u00a0%` : `+${-ecart}\u00a0%`}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mx-1 mt-2 text-note text-encre-2">Prix normaux relevés le 9 décembre sur zara.com Espagne et Israël, même référence et même couleur, au taux de la BCE (1 € = {cmp.taux.toLocaleString('fr-FR')} ₪).</p>
          <div className="mx-1">
            <PiedSource statut={cmp.statut} sources={cmp.articles.slice(0, 1).flatMap((a) => [{ nom: 'zara.com Espagne', url: a.urlEs, consulte: cmp.consulte }, { nom: 'zara.com Israël', url: a.urlIl, consulte: cmp.consulte }])} />
          </div>
        </section>
      ) : null}

      <section className="mx-[var(--marge)]">
        <h2 className={titre}>Bon à savoir</h2>
        <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
          {retour ? (
            <li className={`flex gap-3 px-4 py-3.5 ${ligne}`}>
              <Luggage aria-hidden size={20} className="mt-0.5 shrink-0 text-ligne-texte" />
              <p className="text-legende leading-[1.4]"><b className="font-semibold">Ta valise du retour. </b><span className="text-encre-2">Ton billet : {retour.bagages.soute.toLowerCase()} et un {retour.bagages.cabine.toLowerCase()}. Garde de la place.</span></p>
            </li>
          ) : null}
          <li className={ligne}>
            <button type="button" onClick={() => naviguer('/conseils/detaxe')} className="flex w-full gap-3 px-4 py-3.5 text-left">
              <Receipt aria-hidden size={20} className="mt-0.5 shrink-0 text-ligne-texte" />
              <span className="min-w-0 flex-1 text-legende leading-[1.4]"><b className="font-semibold">Ton suivi de la détaxe. </b><span className="text-encre-2">Tes achats détaxés, et le rappel du 22 au terminal 1.</span></span>
              <ChevronRight aria-hidden size={18} className="mt-0.5 shrink-0 text-encre-3" />
            </button>
          </li>
          {PRATIQUE_SHOPPING.map((f) => (
            <Depliable key={f.id} titre={f.titre} bref={f.enBref ?? undefined}>
              <p className="text-legende leading-[1.45]">{f.fait}</p>
              {f.aConfirmer ? <p className="mt-1 text-note text-encre-2">{f.aConfirmer}</p> : null}
              <PiedSource statut={f.statut} sources={f.sources} />
            </Depliable>
          ))}
        </ul>
      </section>

      {MARQUES.length ? (
        <section className="mx-[var(--marge)]">
          <h2 className={titre}>Les marques espagnoles</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {MARQUES.map((m) => (
              <Depliable key={m.id} bref={m.style}
                titre={<span className="flex items-baseline justify-between gap-3"><span>{m.nom}</span><span className="num shrink-0 text-note font-semibold text-encre-2">{m.gamme}</span></span>}>
                {m.pourToi ? <p className="text-legende leading-[1.45]">{m.pourToi}</p> : null}
                {m.exemplePrix ? <p className="mt-1.5 text-note text-encre-2">{m.exemplePrix}</p> : null}
                {m.lieuIds[0] ? (
                  <button type="button" onClick={() => naviguer(`/explorer/${m.lieuIds[0]}`)}
                    className="mt-2 inline-flex min-h-11 items-center gap-1 rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold text-ligne-texte shadow-[inset_0_0_0_1px_var(--filet)]">
                    Le magasin à Madrid <ChevronRight aria-hidden size={17} />
                  </button>
                ) : m.adresse ? <p className="mt-1.5 text-note text-encre-2">À Madrid : {m.adresse}</p> : null}
                <PiedSource statut={m.statut} sources={m.sources} />
              </Depliable>
            ))}
          </ul>
          <p className="mx-1 mt-2 text-note text-encre-2">Touche une marque pour son style, ses prix et son magasin.</p>
        </section>
      ) : null}
    </div>
  );
}
