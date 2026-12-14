// « Tenues » : le styliste. Une capsule de 8 pièces vérifiées (Zara, Mango, EME Studios) qui fait 4 tenues ;
// puis « Ce qu'il te manque » : Victor coche ce qu'il a déjà, et les tenues ne comptent plus que le reste.
// Les prix et les liens sont ceux des relevés (data/shopping.ts) ; les tenues sont dans data/styliste.ts.
import { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { CAPSULE, CATEGORIES, CATEGORIE_DE, CLE_GARDE_ROBE, GARDE_ROBE_VIDE, TENUES, piece, suggestion, type Categorie, type GardeRobe } from '../../data/styliste';
import type { Indispensable } from '../../data/types';
import { useStockage } from '../../lib/stockage';
import { useTaux } from '../../lib/taux';
import { CLE_LISTE, type Article, euros, shekels } from '../../lib/shopping';

const titre = 'mb-2.5 text-titre-3 font-bold tracking-[-0.02em]';
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';
const somme = (xs: Indispensable[]) => Math.round(xs.reduce((s, x) => s + x.prix, 0) * 100) / 100;
const enumerer = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`);
const presentes = (ids: string[]) => ids.map(piece).filter((x): x is Indispensable => Boolean(x));

export function Tenues({ voirTendances }: { voirTendances: () => void }) {
  const taux = useTaux()?.taux ?? null;
  const [garde, setGarde] = useStockage<GardeRobe>(CLE_GARDE_ROBE, GARDE_ROBE_VIDE);
  const [articles, setArticles] = useStockage<Article[]>(CLE_LISTE, []);
  const aDeja = (x: Indispensable) => {
    const c = CATEGORIE_DE[x.id];
    return c ? garde.a.includes(c) : false;
  };
  const dansListe = (x: Indispensable) => articles.some((a) => a.url === x.url);
  const ajouter = (xs: Indispensable[]) => setArticles((l) => [...l, ...xs.filter((x) => !l.some((a) => a.url === x.url))
    .map((x) => ({ id: crypto.randomUUID(), nom: x.nom, magasin: x.marque, prix: x.prix, achete: false, url: x.url }))]);
  const capsule = presentes(CAPSULE);
  const reste = capsule.filter((x) => !aDeja(x));
  const marques = enumerer([...new Set(capsule.map((x) => x.marque))]);
  const versGardeRobe = () => {
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('garde-robe')?.scrollIntoView({ behavior: reduit ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div>
      <section aria-label="La capsule" className="mx-[var(--marge)] rounded-carte bg-surface p-4 shadow-carte">
        <p className="text-titre-2 font-bold tracking-[-0.02em]">{`${capsule.length} pièces, ${TENUES.length} tenues`}</p>
        <p className="mt-1 text-legende leading-[1.45] text-encre-2">
          {`De ${marques}, vérifiées sur leur site : `}<span className="num font-semibold text-encre">{euros(somme(capsule))}</span>
          {taux ? <span className="num">{` (${shekels(somme(capsule) * taux)})`}</span> : null}{' en tout.'}
        </p>
        {reste.length < capsule.length ? (
          <p className="mt-1 text-legende font-semibold">Avec ce que tu as déjà : <span className="num">{euros(somme(reste))}</span> à acheter.</p>
        ) : null}
        <div className="mt-3 flex flex-wrap gap-2">
          <BoutonListe pieces={reste} dansListe={dansListe} ajouter={ajouter} tout />
          <button type="button" onClick={versGardeRobe} className="inline-flex min-h-11 items-center rounded-bouton bg-surface-2 px-3.5 text-note font-semibold shadow-[inset_0_0_0_1px_var(--filet)]">
            Ce que j’ai déjà
          </button>
        </div>
      </section>

      <ul className="mx-[var(--marge)] mt-4 space-y-3" aria-label={`Tes ${TENUES.length} tenues`}>
        {TENUES.map((t) => {
          const ps = presentes(t.pieces);
          const aAcheter = ps.filter((x) => !aDeja(x));
          return (
            <li key={t.id} className="rounded-carte bg-surface p-4 shadow-carte">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-titre-3 font-bold tracking-[-0.02em]">{t.titre}</h3>
                  <p className="text-note text-encre-2">{t.pour}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="num text-corps font-bold">{euros(somme(aAcheter))}</p>
                  {aAcheter.length < ps.length ? <p className="num text-note text-encre-2">{`sur ${euros(somme(ps))}`}</p> : null}
                </div>
              </div>
              <ul className="mt-2" aria-label={`Pièces : ${t.titre}`}>
                {ps.map((x) => {
                  const deja = aDeja(x);
                  return (
                    <li key={x.id} className={`flex items-center gap-3 py-2.5 ${ligne}`}>
                      <a href={x.url} target="_blank" rel="noopener" className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5">
                        <span className="min-w-0">
                          <span className="block text-note font-semibold text-ligne-texte">{x.marque}</span>
                          <span className={`block text-legende font-semibold leading-[1.3] ${deja ? 'text-encre-2' : ''}`}>{x.nom}</span>
                        </span>
                        <ArrowUpRight aria-hidden size={15} className="shrink-0 text-encre-3" />
                      </a>
                      {deja
                        ? <span className="shrink-0 text-note font-semibold text-ok">À toi</span>
                        : <span className="num shrink-0 whitespace-nowrap text-legende">{euros(x.prix)}</span>}
                    </li>
                  );
                })}
                {t.tesBaskets ? <li className={`py-2.5 text-legende text-encre-2 ${ligne}`}>Et tes baskets les plus confortables</li> : null}
              </ul>
              <p className="mt-2 rounded-[12px] bg-surface-2 px-3 py-2.5 text-legende leading-[1.45]">{t.pourquoi}</p>
              {aAcheter.length
                ? <div className="mt-3"><BoutonListe pieces={aAcheter} dansListe={dansListe} ajouter={ajouter} /></div>
                : <p className="mt-3 text-legende font-semibold text-ok">Tu as déjà tout ce qu’il faut.</p>}
            </li>
          );
        })}
      </ul>

      <CeQuIlTeManque garde={garde} setGarde={setGarde} dansListe={dansListe} ajouter={ajouter} voirTendances={voirTendances} />
    </div>
  );
}

/** « Ajouter les N pièces à ma liste », ou « Dans ta liste » quand elles y sont déjà toutes. */
function BoutonListe({ pieces, dansListe, ajouter, tout }: { pieces: Indispensable[]; dansListe: (x: Indispensable) => boolean; ajouter: (xs: Indispensable[]) => void; tout?: boolean }) {
  const manquent = pieces.filter((x) => !dansListe(x));
  if (!pieces.length) return null;
  if (!manquent.length) {
    return (
      <span className="inline-flex min-h-11 items-center gap-1 text-note font-semibold text-ok">
        <Check aria-hidden size={15} strokeWidth={3} /> Dans ta liste
      </span>
    );
  }
  const quoi = manquent.length === 1 ? 'la pièce' : `les ${manquent.length} pièces`;
  return (
    <button type="button" onClick={() => ajouter(manquent)} className="inline-flex min-h-11 items-center gap-1 rounded-bouton bg-ligne-fonce px-3.5 text-note font-semibold text-white">
      <Plus aria-hidden size={15} strokeWidth={2.6} /> {tout ? 'Tout ajouter à ma liste' : `Ajouter ${quoi} à ma liste`}
    </button>
  );
}

function CeQuIlTeManque({ garde, setGarde, dansListe, ajouter, voirTendances }: {
  garde: GardeRobe; setGarde: (g: GardeRobe) => void; dansListe: (x: Indispensable) => boolean; ajouter: (xs: Indispensable[]) => void; voirTendances: () => void;
}) {
  const [edition, setEdition] = useState(false);
  const basculer = (c: Categorie) => setGarde({ ...garde, a: garde.a.includes(c) ? garde.a.filter((x) => x !== c) : [...garde.a, c] });
  const manque = CATEGORIES.filter((c) => !garde.a.includes(c.id)).map((c) => ({ c, x: suggestion(c.id) }));
  const pieces = manque.flatMap(({ x }) => (x ? [x] : []));
  return (
    <section id="garde-robe" aria-labelledby="titre-garde-robe" className="mx-[var(--marge)] mt-8 scroll-mt-[calc(var(--haut)+16px)]">
      <h2 id="titre-garde-robe" className={titre}>Ce qu’il te manque</h2>
      {!garde.fait || edition ? (
        <div className="rounded-carte bg-surface p-4 shadow-carte">
          <p className="text-legende leading-[1.45]">Coche ce que tu as déjà, dans ta valise ou chez toi. Les tenues ne compteront plus que le reste.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const on = garde.a.includes(c.id);
              return (
                <button key={c.id} type="button" aria-pressed={on} onClick={() => basculer(c.id)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-legende font-semibold ${on ? 'bg-ligne-fonce text-white' : 'bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)]'}`}>
                  {on ? <Check aria-hidden size={15} strokeWidth={3} /> : null}{c.court}
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => { setGarde({ ...garde, fait: true }); setEdition(false); }}
            className="mt-4 min-h-11 w-full rounded-bouton bg-ligne-fonce text-legende font-semibold text-white">
            C’est tout
          </button>
        </div>
      ) : (
        <div className="rounded-carte bg-surface shadow-carte">
          <div className="p-4 pb-2">
            <p className="text-titre-2 font-bold tracking-[-0.02em]">{manque.length ? `Il te manque ${manque.length} pièce${manque.length > 1 ? 's' : ''}` : 'Tu as tout l’essentiel'}</p>
            {manque.length
              ? <p className="mt-1 text-legende text-encre-2">De la plus utile à la moins utile, avec la pièce qui va avec tes tenues : <span className="num font-semibold text-encre">{euros(somme(pieces))}</span> en tout.</p>
              : <p className="mt-1 text-legende text-encre-2">Le reste, c’est pour le plaisir.</p>}
          </div>
          {manque.length ? (
            <ul aria-label="Ce qu’il te manque">
              {manque.map(({ c, x }) => (
                <li key={c.id} className={`px-4 py-3 ${ligne}`}>
                  <p className="text-legende font-semibold">{c.nom}</p>
                  <p className="text-note text-encre-2">{c.pourquoi}</p>
                  {x ? (
                    <div className="mt-2 flex items-center gap-3">
                      <a href={x.url} target="_blank" rel="noopener" className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5">
                        <span className="min-w-0 text-note"><b className="font-semibold text-ligne-texte">{x.marque}</b>{` ${x.nom}, `}<span className="num whitespace-nowrap">{euros(x.prix)}</span></span>
                        <ArrowUpRight aria-hidden size={15} className="shrink-0 text-encre-3" />
                      </a>
                      {dansListe(x)
                        ? <span className="inline-flex shrink-0 items-center gap-1 text-note font-semibold text-ok"><Check aria-hidden size={15} strokeWidth={3} /> Dans ta liste</span>
                        : (
                          <button type="button" onClick={() => ajouter([x])} aria-label={`Ajouter ${x.nom} à ta liste`}
                            className="inline-flex min-h-11 shrink-0 items-center gap-1 rounded-bouton bg-ligne-fonce px-3 text-note font-semibold text-white">
                            <Plus aria-hidden size={15} strokeWidth={2.6} /> Ma liste
                          </button>
                        )}
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 pb-4">
              <button type="button" onClick={voirTendances} className="inline-flex min-h-11 items-center rounded-bouton bg-ligne-fonce px-3.5 text-note font-semibold text-white">
                Voir les tendances
              </button>
            </div>
          )}
          <div className="px-4 py-2 shadow-[inset_0_1px_0_var(--filet)]">
            <button type="button" onClick={() => setEdition(true)} className="min-h-11 text-legende font-semibold text-ligne-texte">
              Modifier ce que j’ai
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
