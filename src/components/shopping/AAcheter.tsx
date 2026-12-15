// « À acheter » : les tendances homme de l'hiver 2026-2027, chacune avec des pièces réelles relevées sur les
// boutiques en ligne espagnoles (lien direct, prix du jour du relevé), à ajouter à sa liste d'un geste ;
// puis ce qu'il se dit sur internet, et les couleurs de la saison. Un filtre par marque en tête.
import { Fragment } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Check, ChevronRight, Plus } from 'lucide-react';
import { TENDANCES, COULEURS, COULEUR_ANNEE, INDISPENSABLES, BUZZ, MARQUES, EME_STUDIOS, AUDIT_CASUAL } from '../../data/shopping';
import type { Indispensable } from '../../data/types';
import { useStockage } from '../../lib/stockage';
import { useTaux } from '../../lib/taux';
import { CLE_LISTE, type Article, euros, shekels } from '../../lib/shopping';
import { PiedSource } from '../PiedSource';
import { Depliable } from './Depliable';

const ORDRE = ['Zara', 'Bershka', 'EME Studios', 'Scuffers', 'Mango', 'Massimo Dutti', 'Pull&Bear', 'Lefties', 'Springfield', 'Scalpers'];
const presentes = new Set([...INDISPENSABLES.map((x) => x.marque), ...BUZZ.map((x) => x.marque)]);
const FILTRES = ['Tout', ...ORDRE.filter((m) => presentes.has(m)), ...[...presentes].filter((m) => !ORDRE.includes(m))];
const TON = { positif: ['Plutôt positif', 'text-ok'], mitige: ['Mitigé', 'text-attention'], negatif: ['Plutôt négatif', 'text-danger'] } as const;
const titre = 'mb-2.5 text-titre-3 font-bold tracking-[-0.02em]';
const puce = (actif: boolean) => `min-h-11 shrink-0 rounded-full px-4 text-legende font-semibold ${actif ? 'bg-ligne-fonce text-white' : 'bg-surface shadow-carte'}`;

export function AAcheter() {
  const naviguer = useNavigate();
  const taux = useTaux()?.taux ?? null;
  const [marque, setMarque] = useStockage<string>('shopping-marque', 'Tout');
  const [articles, setArticles] = useStockage<Article[]>(CLE_LISTE, []);
  const filtre = FILTRES.includes(marque) ? marque : 'Tout';
  const garde = (m: string) => filtre === 'Tout' || m === filtre;
  const ajouter = (x: Indispensable) => {
    if (articles.some((a) => a.url === x.url)) return;
    setArticles((l) => [...l, { id: crypto.randomUUID(), nom: x.nom, magasin: x.marque, prix: x.prix, achete: false, url: x.url }]);
  };
  const tendances = TENDANCES.map((t) => ({ t, pieces: INDISPENSABLES.filter((x) => x.tendance === t.id && garde(x.marque)) }))
    .filter(({ pieces }) => filtre === 'Tout' || pieces.length);
  const buzz = BUZZ.filter((b) => garde(b.marque));
  const fiche = filtre === 'EME Studios' ? EME_STUDIOS : null;
  const marqueGuide = MARQUES.find((m) => m.nom === filtre || m.nom.startsWith(`${filtre} (`));

  return (
    <div>
      <div data-defile-h className="flex gap-2 overflow-x-auto px-[var(--marge)] pb-1 [scrollbar-width:none]" role="radiogroup" aria-label="Marque">
        {FILTRES.map((m) => <button key={m} type="button" role="radio" aria-checked={m === filtre} onClick={() => setMarque(m)} className={puce(m === filtre)}>{m}</button>)}
      </div>

      {fiche || marqueGuide ? (
        <section className="mx-[var(--marge)] mt-4 rounded-carte bg-surface p-4 shadow-carte" aria-label={`À propos de ${filtre}`}>
          <p className="text-legende leading-[1.45]">{fiche ? fiche.bref : marqueGuide?.style}</p>
          {fiche?.magasinMadrid ? <p className="mt-1.5 text-note text-encre-2">À Madrid : {fiche.magasinMadrid}</p> : null}
          {fiche?.lieuId || marqueGuide?.lieuIds[0] ? (
            <button type="button" onClick={() => naviguer(`/explorer/${fiche?.lieuId ?? marqueGuide?.lieuIds[0]}`)} className="mt-2 inline-flex min-h-11 items-center gap-1 text-legende font-semibold text-ligne-texte">
              Le magasin à Madrid <ChevronRight aria-hidden size={17} />
            </button>
          ) : null}
          <PiedSource statut={(fiche ?? marqueGuide)!.statut} sources={(fiche ?? marqueGuide)!.sources} />
        </section>
      ) : null}

      {/* L'audit casual du 15/12 passe en tête : son style, entre Zara et EME Studios. */}
      <h2 className={`mx-[var(--marge)] mt-6 ${titre}`}>{tendances[0]?.t.casual ? 'Pour ton style casual' : 'Les pièces de l’hiver'}</h2>
      {tendances[0]?.t.casual && AUDIT_CASUAL.lignes.length ? (
        <>
          <p className="mx-[var(--marge)] -mt-1 mb-3 text-legende leading-[1.45] text-encre-2">Les tendances de l’hiver 2026-2027 pour un style entre Zara et EME Studios, d’après l’audit du 15 décembre.</p>
          <ul className="mx-[var(--marge)] mb-3 overflow-hidden rounded-liste bg-surface shadow-carte">
            <Depliable titre="Ce qui manquait à l’app" bref={`${AUDIT_CASUAL.lignes.length} constats : ce qui manquait, ce qui a été écarté`}>
              <ul className="list-disc space-y-1 pl-5 text-legende leading-[1.45]">{AUDIT_CASUAL.lignes.map((l) => <li key={l}>{l}</li>)}</ul>
            </Depliable>
          </ul>
        </>
      ) : null}
      <ul className="mx-[var(--marge)] space-y-3">
        {tendances.map(({ t, pieces }, i) => (
          <Fragment key={t.id}>
          {!t.casual && tendances[i - 1]?.t.casual ? <li className="pt-5"><h2 className={titre}>Les pièces de l’hiver</h2></li> : null}
          <li className="rounded-carte bg-surface p-4 shadow-carte">
            <h3 className="text-titre-3 font-bold tracking-[-0.02em]">{t.titre}</h3>
            <p className="mt-1 text-legende leading-[1.45]">{t.quoi}</p>
            {t.commentLePorter ? (
              <p className="mt-2.5 rounded-[12px] bg-surface-2 px-3 py-2.5 text-legende leading-[1.45]"><b className="font-semibold">Pour toi : </b>{t.commentLePorter}</p>
            ) : null}
            {pieces.length ? (
              <ul className="mt-2" aria-label={`Pièces : ${t.titre}`}>
                {pieces.map((x) => {
                  const dans = articles.some((a) => a.url === x.url);
                  return (
                    <li key={x.id} className="flex gap-3 py-3 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                      <div className="min-w-0 flex-1">
                        <p className="text-note font-semibold text-ligne-texte">{x.marque}</p>
                        <p className="text-legende font-semibold leading-[1.3]">{x.nom}</p>
                        <p className="mt-0.5 text-note text-encre-2">{x.pourquoi}</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <a href={x.url} target="_blank" rel="noopener" aria-label={`Voir ${x.nom} sur le site de ${x.marque}`}
                            className="inline-flex min-h-11 items-center gap-1 rounded-bouton bg-surface-2 px-3.5 text-note font-semibold shadow-[inset_0_0_0_1px_var(--filet)]">
                            Voir <ArrowUpRight aria-hidden size={15} />
                          </a>
                          <button type="button" onClick={() => ajouter(x)} disabled={dans} aria-label={dans ? `${x.nom} est dans ta liste` : `Ajouter ${x.nom} à ta liste`}
                            className={`inline-flex min-h-11 items-center gap-1 rounded-bouton px-3.5 text-note font-semibold ${dans ? 'text-ok' : 'bg-ligne-fonce text-white'}`}>
                            {dans ? <><Check aria-hidden size={15} strokeWidth={3} /> Dans ta liste</> : <><Plus aria-hidden size={15} strokeWidth={2.6} /> Ma liste</>}
                          </button>
                        </div>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="num text-corps font-bold">{euros(x.prix)}</p>
                        {taux ? <p className="num text-note text-encre-2">{shekels(x.prix * taux)}</p> : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : null}
            <PiedSource statut={t.statut} sources={t.sources} />
          </li>
          </Fragment>
        ))}
      </ul>
      {INDISPENSABLES.length ? <p className="mx-[var(--marge)] mt-2 text-note text-encre-2">Prix relevés du 9 au 15 décembre sur les boutiques en ligne espagnoles. Les collections changent vite : une pièce peut avoir disparu en magasin.</p> : null}

      {buzz.length ? (
        <section className="mx-[var(--marge)] mt-8">
          <h2 className={titre}>Ce qu’il se dit sur internet</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {buzz.map((b) => (
              <li key={b.id} className="px-4 py-3.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                <p className="text-note font-semibold text-ligne-texte">{b.marque}</p>
                <p className="text-legende font-semibold leading-[1.3]">{b.piece}</p>
                <p className="mt-0.5 text-legende leading-[1.45] text-encre-2">{b.ceQuOnEnDit}</p>
                <p className={`mt-1 text-note font-semibold ${TON[b.ton][1]}`}>{TON[b.ton][0]}</p>
                <PiedSource statut={b.statut} sources={b.sources} />
              </li>
            ))}
          </ul>
          <p className="mx-1 mt-2 text-note text-encre-2">Presse et avis d’internautes : des opinions, pas des tests.</p>
        </section>
      ) : null}

      {filtre === 'Tout' && COULEURS.length ? (
        <section className="mx-[var(--marge)] mt-8">
          <h2 className={titre}>Les couleurs de l’hiver</h2>
          <ul className="grid grid-cols-3 gap-2">
            {COULEURS.map((c) => (
              <li key={c.nom} className="flex flex-col items-center gap-1.5 rounded-carte bg-surface px-1.5 py-3 text-center shadow-carte">
                <span aria-hidden className="h-11 w-11 rounded-full shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]" style={{ background: c.hex }} />
                <span className="text-note font-semibold leading-tight">{c.nom}</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-note text-encre-2">
            Teintes approchées pour l’écran.
            {COULEUR_ANNEE ? <> Couleur Pantone de l’année {COULEUR_ANNEE.annee} : <b className="font-semibold text-encre">{COULEUR_ANNEE.nom}</b> (</> : null}
            {COULEUR_ANNEE?.sources.map((s, i) => (
              <span key={s.url}>{i ? ', ' : ''}<a href={s.url} target="_blank" rel="noopener" className="underline decoration-[var(--filet-fort)] underline-offset-2">{s.nom}</a></span>
            ))}
            {COULEUR_ANNEE ? ').' : null}
          </p>
        </section>
      ) : null}
    </div>
  );
}
