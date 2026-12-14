// « Où l'Espagne vaut le coup » (le styliste, 15/12) : par marque, ce qu'on paie en moins ici plutôt qu'en Israël
// (mêmes articles sur les sites officiels, au taux du jour du relevé), les marques sans boutique en Israël, puis le
// budget réparti par priorité. Remplace « Zara, ici ou en Israël » : le détail Zara (6 articles, 9/12) reste, sous Zara.
import { COMPARAISON, COMPARAISON_MARQUES, MARQUES_ISRAEL } from '../../data/shopping';
import type { Source, Statut } from '../../data/types';
import { useStockage } from '../../lib/stockage';
import { CLE_BUDGET, euros, shekels } from '../../lib/shopping';
import { PiedSource } from '../PiedSource';
import { Depliable } from './Depliable';

const titre = 'mb-2 text-titre-3 font-bold tracking-[-0.02em]';
/** 30 % de moins ou plus : « Achète ici ». Sous 5 %, acheter ici ne change rien. Entre les deux : un peu moins cher. */
const FORT = 30;
const FAIBLE = 5;
interface Ligne { nom: string; prixEspagne: number; prixIsrael: number; urlEs: string; urlIl: string; note?: string }
interface ParMarque { marque: string; taux: number; articles: Ligne[]; ecart: number; releve: string; sources: Source[]; statut: Statut }

const ecartDe = (a: Ligne, taux: number) => ((a.prixIsrael - a.prixEspagne * taux) / a.prixIsrael) * 100;
const moyenne = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
const enumerer = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} et ${xs[xs.length - 1]}`);
/** « −46 % » : ce qu'on paie en moins ici ; « +4 % » : plus cher ici. */
const pourcent = (e: number) => (Math.round(e) >= 0 ? `−${Math.round(e)} %` : `+${-Math.round(e)} %`);
const jourMois = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });

// Calculé une fois : les relevés ne changent pas pendant que l'app tourne.
const LIGNES: ParMarque[] = (() => {
  const l: ParMarque[] = [];
  if (COMPARAISON?.articles.length) {
    const c = COMPARAISON;
    const arts = c.articles.map((a) => ({ ...a, nom: a.nom.replace(/\s*\(.*\)\s*$/, '') }));
    l.push({ marque: 'Zara', taux: c.taux, articles: arts, ecart: moyenne(arts.map((a) => ecartDe(a, c.taux))), releve: `le ${jourMois(c.consulte)} sur zara.com Espagne et Israël, au taux de la BCE`, statut: c.statut,
      sources: arts.slice(0, 1).flatMap((a) => [{ nom: 'zara.com Espagne', url: a.urlEs, consulte: c.consulte }, { nom: 'zara.com Israël', url: a.urlIl, consulte: c.consulte }]) });
  }
  const cm = COMPARAISON_MARQUES;
  if (cm) {
    for (const m of [...new Set(cm.articles.map((a) => a.marque))]) {
      const arts = cm.articles.filter((a) => a.marque === m);
      l.push({ marque: m, taux: cm.taux, articles: arts, ecart: moyenne(arts.map((a) => ecartDe(a, cm.taux))), statut: arts.every((a) => a.statut === 'verifie') ? 'verifie' : 'a-confirmer',
        releve: `le ${jourMois(arts[0]?.consulte ?? cm.tauxDate)} sur les sites officiels de ${m}, au taux de la Banque d’Israël`,
        sources: arts.flatMap((a) => [{ nom: `${m} Espagne`, url: a.urlEs, consulte: a.consulte }, { nom: `${m} Israël`, url: a.urlIl, consulte: a.consulte }]) });
    }
  }
  return l.sort((a, b) => b.ecart - a.ecart);
})();
// Seulement ce qui est vérifié : ni boutique ni livraison en Israël (pour les autres marques, on ne sait pas).
const INTROUVABLES = MARQUES_ISRAEL.filter((m) => m.boutique === false && m.livraison === false && m.statut === 'verifie');
const NON_COMPARES = COMPARAISON_MARQUES?.nonCompares ?? [];
const fourchette = (ls: ParMarque[]) => {
  const xs = ls.map((l) => Math.round(l.ecart));
  const [bas, haut] = [Math.min(...xs), Math.max(...xs)];
  return bas === haut ? `${bas}\u00a0% de moins` : `de ${bas} à ${haut}\u00a0% de moins`;
};

export function OuAcheter({ voirListe }: { voirListe: () => void }) {
  if (!LIGNES.length) return null;
  const ici = LIGNES.filter((l) => l.ecart >= FORT);
  const unPeu = LIGNES.filter((l) => l.ecart >= FAIBLE && l.ecart < FORT);
  const pasLaPeine = LIGNES.filter((l) => l.ecart < FAIBLE);
  const noms = (ls: ParMarque[]) => enumerer(ls.map((l) => l.marque));
  return (
    <section aria-labelledby="titre-espagne" className="mx-[var(--marge)]">
      <h2 id="titre-espagne" className={titre}>Où l’Espagne vaut le coup</h2>
      <div className="rounded-carte bg-surface p-4 shadow-carte">
        {ici.length ? <p className="text-titre-3 font-bold tracking-[-0.02em]">{`Achète ici : ${noms(ici)}`}</p> : null}
        {ici.length ? <p className="mt-0.5 text-legende text-encre-2">{`${fourchette(ici)} qu’en Israël, pour le même article.`}</p> : null}
        {unPeu.length ? <p className="mt-2 text-legende leading-[1.45]">{`Un peu moins cher ici : ${noms(unPeu)}, ${fourchette(unPeu)}.`}</p> : null}
        {pasLaPeine.length ? <p className="mt-2 text-legende leading-[1.45]">{`Pas la peine : ${noms(pasLaPeine)}, presque le même prix.`}</p> : null}
        {INTROUVABLES.length ? (
          <>
            <p className="mt-2 text-legende leading-[1.45]">{`Introuvables en Israël : ${enumerer(INTROUVABLES.map((m) => m.marque))}, ni boutique ni livraison.`}</p>
            <PiedSource statut="verifie" sources={INTROUVABLES.flatMap((m) => m.sources)} />
          </>
        ) : null}
      </div>
      <ul className="mt-3 overflow-hidden rounded-liste bg-surface shadow-carte" aria-label="Écart par marque">
        {LIGNES.map((l) => {
          const es = l.articles.reduce((s, a) => s + a.prixEspagne, 0);
          const il = l.articles.reduce((s, a) => s + a.prixIsrael, 0);
          return (
            <Depliable key={l.marque}
              titre={<span className="flex items-baseline justify-between gap-3"><span>{l.marque}</span><span className={`num shrink-0 font-bold ${l.ecart >= FORT ? 'text-ok' : 'text-encre-2'}`}>{pourcent(l.ecart)}</span></span>}
              bref={`${l.articles.length} article${l.articles.length > 1 ? 's' : ''} : ${euros(Math.round(es * 100) / 100)} ici (${shekels(es * l.taux)}) contre ${shekels(il)} en Israël`}>
              <ul>
                {l.articles.map((a) => (
                  <li key={a.urlEs} className="flex items-baseline gap-3 py-1.5">
                    <span className="min-w-0 flex-1 text-legende leading-[1.35]">
                      {a.nom}
                      <span className="num block text-note text-encre-2">{`${euros(a.prixEspagne)} (${shekels(a.prixEspagne * l.taux)}) contre ${shekels(a.prixIsrael)}`}</span>
                      {a.note ? <span className="block text-note text-encre-2">{a.note}</span> : null}
                    </span>
                    <span className={`num shrink-0 text-legende font-bold ${Math.round(ecartDe(a, l.taux)) >= 0 ? 'text-ok' : 'text-danger'}`}>{pourcent(ecartDe(a, l.taux))}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-1.5 text-note text-encre-2">{`Prix normaux relevés ${l.releve} (1 € = ${l.taux.toLocaleString('fr-FR', { maximumFractionDigits: 4 })} ₪), même référence et même couleur.`}</p>
              <PiedSource statut={l.statut} sources={l.sources} />
            </Depliable>
          );
        })}
      </ul>
      <p className="mx-1 mt-2 text-note text-encre-2">
        Le pourcentage : ce que tu paies en moins ici pour le même article, avant la détaxe.
        {NON_COMPARES.length ? ` Pas comparés : ${enumerer(NON_COMPARES.map((n) => (n.raison ? `${n.marque} (${n.raison})` : n.marque)))}.` : ''}
      </p>
      <BudgetReparti voirListe={voirListe} />
    </section>
  );
}

/** Ma proposition de styliste : la moitié pour ce qui dure, un peu moins d'un tiers pour la saison, le reste pour un coup de cœur. */
const PARTS = [
  { nom: 'Les pièces qui durent', quoi: 'Le manteau, le cuir, les chaussures', part: 0.5, teinte: 'bg-ligne-fonce' },
  { nom: 'Les tendances de la saison', quoi: 'La maille, les carreaux, une couleur de l’hiver', part: 0.3, teinte: 'bg-ligne' },
  { nom: 'Un coup de cœur', quoi: 'Ce que tu n’avais pas prévu', part: 0.2, teinte: 'bg-encre-3' },
];

function BudgetReparti({ voirListe }: { voirListe: () => void }) {
  const [budget] = useStockage<number | null>(CLE_BUDGET, null);
  const b = budget !== null && budget > 0 ? budget : null;
  // Arrondi à l'euro, et la dernière part prend le reste : les trois montants font toujours le budget.
  const montants = b ? PARTS.map((p, i) => (i < PARTS.length - 1 ? Math.round(b * p.part) : 0)) : [];
  if (b) montants[montants.length - 1] = b - montants.slice(0, -1).reduce((s, x) => s + x, 0);
  return (
    <div className="mt-5">
      <h3 className="mb-2 text-corps font-semibold">Ton budget, réparti</h3>
      <div className="rounded-carte bg-surface p-4 shadow-carte">
        {b ? (
          <>
            <p className="text-legende text-encre-2">{`Ma proposition, sur tes ${euros(b)} :`}</p>
            <div aria-hidden className="mt-3 flex h-2 gap-0.5 overflow-hidden rounded-full">
              {PARTS.map((p) => <div key={p.nom} className={p.teinte} style={{ width: `${p.part * 100}%` }} />)}
            </div>
            <ul className="mt-3 space-y-2.5">
              {PARTS.map((p, i) => (
                <li key={p.nom} className="flex items-start gap-3">
                  <span aria-hidden className={`mt-1.5 size-2.5 shrink-0 rounded-full ${p.teinte}`} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-legende font-semibold">{p.nom}</span>
                    <span className="block text-note text-encre-2">{p.quoi}</span>
                  </span>
                  <span className="num shrink-0 whitespace-nowrap text-legende font-semibold">{euros(montants[i] ?? 0)}</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p className="text-legende leading-[1.45]">Fixe ton budget dans Ma liste : je le répartirai entre les pièces qui durent, les tendances et un coup de cœur.</p>
            <button type="button" onClick={voirListe} className="mt-3 inline-flex min-h-11 items-center rounded-bouton bg-ligne-fonce px-3.5 text-note font-semibold text-white">
              Ma liste
            </button>
          </>
        )}
      </div>
    </div>
  );
}
