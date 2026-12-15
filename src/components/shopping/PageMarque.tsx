// La page d'une marque (onglet Shopping, 15/12) : ce qui compte pour Victor, et seulement ce qu'on sait.
// Dans l'ordre : l'écart avec Israël (ou « introuvable en Israël ») et sa taille ; ses passages dans le programme
// qu'il a choisi ; ses boutiques (horaire du jour, marche depuis l'hôtel) ; les pièces à regarder ; ce qu'on en
// dit ; ses tenues ; sa fiche. Une section sans données ne s'affiche pas.
import { useMemo } from 'react';
import { useNavigate } from 'react-router';
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Plus, Route } from 'lucide-react';
import { Revele } from '../Revele';
import { PiedSource } from '../PiedSource';
import { useHotel } from '../Hotel';
import { TuileMarque } from './TuileMarque';
import { FAMILLES, type MarqueVitrine } from '../../data/marques';
import { BUZZ, EME_STUDIOS, MARQUES, MARQUES_AUDIT, PRATIQUE_SHOPPING, TAILLES_MARQUES } from '../../data/shopping';
import { TENUES, piece } from '../../data/styliste';
import { PROGRAMME } from '../../data/programme';
import type { Indispensable } from '../../data/types';
import { boutiquesDe, comparaisonDe, introuvableEnIsrael, piecesDe, sourcesIntrouvable } from '../../lib/marques';
import { cleOrdre, etapesDuJour, ordonner, type Ajout } from '../../lib/programme';
import { decalerSelonReveil } from '../../lib/reveil';
import { useReveils } from '../Reveil';
import { useMaintenant } from '../../lib/maintenant';
import { heureFr, majuscule, phase } from '../../lib/temps';
import { CLE_LISTE, euros, type Article } from '../../lib/shopping';
import { useStockage } from '../../lib/stockage';

const titre = 'mx-[var(--marge)] mb-2 text-titre-3 font-bold tracking-[-0.02em]';
const liste = 'mx-[var(--marge)] overflow-hidden rounded-liste bg-surface shadow-carte';
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';
const TON = { positif: ['Plutôt positif', 'text-ok'], mitige: ['Mitigé', 'text-attention'], negatif: ['Plutôt négatif', 'text-danger'] } as const;
/** « Vendredi 18 » : le jour du programme, court. */
const jourCourt = (date: string) => majuscule(new Date(`${date}T12:00:00Z`).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', timeZone: 'UTC' }));
const pluriel = (n: number, mot: string) => `${n} ${mot}${n > 1 ? 's' : ''}`;
const jourMois = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
/** « le 9 décembre », ou « du 9 au 14 décembre » quand les pièces ont été relevées à des jours différents. */
const quandReleve = (ps: Indispensable[]) => {
  const dates = [...new Set(ps.map((p) => p.consulte))].sort();
  const [premier, dernier] = [dates[0], dates[dates.length - 1]];
  if (!premier || !dernier) return '';
  return premier === dernier ? `le ${jourMois(premier)}` : `du ${jourMois(premier).split(' ')[0]} au ${jourMois(dernier)}`;
};

export function PageMarque({ m }: { m: MarqueVitrine }) {
  const naviguer = useNavigate();
  const maintenant = useMaintenant();
  const [hotel] = useHotel();
  const [articles, setArticles] = useStockage<Article[]>(CLE_LISTE, []);
  const [choix] = useStockage<Record<string, string>>('choix-programme', {});
  const [ajouts] = useStockage<Record<string, Ajout[]>>('ajouts', {});
  const [ordres] = useStockage<Record<string, string[]>>('ordre', {});
  const [reveils] = useReveils();
  const enVoyage = phase(maintenant).nom === 'pendant';

  const comparaison = comparaisonDe(m.nom);
  const ecart = comparaison ? Math.round(comparaison.ecart) : null;
  const compares = comparaison?.articles.length ?? 0;
  const introuvable = introuvableEnIsrael(m.nom);
  const taille = TAILLES_MARQUES.find((t) => t.marque === m.nom);
  const tailleZara = m.nom === 'Zara' ? PRATIQUE_SHOPPING.find((f) => f.id === 'tailles-espagne-israel') : undefined;
  const tailleTexte = taille?.resume ?? tailleZara?.enBref ?? null;
  const boutiques = boutiquesDe(m, maintenant, hotel);
  const pieces = piecesDe(m.nom);
  const buzz = BUZZ.filter((b) => b.marque === m.nom);
  const tenues = TENUES.filter((t) => t.pieces.some((id) => piece(id)?.marque === m.nom));
  const fiche = MARQUES.find((x) => x.nom === m.nom || x.nom.startsWith(`${m.nom} (`));
  const ficheEme = m.id === 'eme-studios' ? EME_STUDIOS : null;
  const ficheAudit = MARQUES_AUDIT.find((x) => x.id === m.id) ?? null;
  // Six pièces ici ; toutes dans « À acheter », filtrées sur la marque.
  const [, setFiltreMarque] = useStockage<string>('shopping-marque', 'Tout');
  const PIECES_MAX = 6;
  // Ses passages dans le programme qu'il a choisi (variante, ajouts, ordre), à l'heure du Programme : décalée
  // par le réveil déposé ce jour-là ; une étape qui n'a plus le temps ce jour-là n'est pas proposée.
  const programme = useMemo(() => PROGRAMME.flatMap((j) => {
    const { variante, etapes } = etapesDuJour(j, choix[j.date], ajouts[j.date] ?? []);
    return decalerSelonReveil(j, ordonner(etapes, ordres[cleOrdre(j.date, variante.id)]), reveils[j.date])
      .filter((e) => !e.plusLeTemps && [e.lieuId, ...(e.passePar ?? [])].some((id) => id !== undefined && m.lieux.includes(id)))
      .map((e) => ({ cle: `${j.date}-${e.id}`, numero: j.numero, quand: `${jourCourt(j.date)} à ${heureFr(e.heure)}`, quoi: e.titre }));
  }), [choix, ajouts, ordres, reveils, m]);

  const ajouter = (p: Indispensable) => setArticles((l) => (l.some((a) => a.url === p.url) ? l : [...l, { id: crypto.randomUUID(), nom: p.nom, magasin: p.marque, prix: p.prix, achete: false, url: p.url }]));
  const famille = FAMILLES.find((f) => f.id === m.famille)?.nom ?? '';

  return (
    <div>
      <div className="px-2 pt-1">
        <button type="button" onClick={() => naviguer('/shopping')} className="inline-flex min-h-11 items-center gap-0.5 pr-3 text-legende font-semibold text-ligne-texte">
          <ChevronLeft aria-hidden size={22} /> Shopping
        </button>
      </div>
      <header className="flex items-center gap-4 px-[var(--marge)] pt-2">
        <TuileMarque m={m} hauteur={84} largeur={84} rayon={20} />
        <div className="min-w-0">
          <h1 className="text-titre-1 font-bold tracking-[-0.03em] [text-wrap:balance]">{m.nom}</h1>
          <p className="text-legende text-encre-2">{boutiques.length ? `${famille}, ${pluriel(boutiques.length, 'boutique')} à Madrid` : famille}</p>
        </div>
      </header>

      <Revele i={1} className="mt-5 space-y-7">
        {ecart !== null || introuvable || tailleTexte ? (
          <section aria-label="Ce qui compte" className="mx-[var(--marge)] rounded-carte bg-surface p-4 shadow-carte">
            {ecart !== null ? (
              <>
                <p className={`num text-titre-2 font-bold tracking-[-0.02em] ${ecart >= 30 ? 'text-ok' : ''}`}>{ecart >= 0 ? `−${ecart} %` : `+${-ecart} %`}</p>
                <p className="text-legende leading-[1.45] text-encre-2">{`qu’en Israël, sur ${pluriel(compares, 'article')} identique${compares > 1 ? 's' : ''}, avant la détaxe.`}</p>
                {comparaison ? <PiedSource statut={comparaison.statut} sources={comparaison.sources.slice(0, 2)} /> : null}
              </>
            ) : null}
            {introuvable ? (
              <>
                <p className="text-titre-3 font-bold tracking-[-0.02em]">Introuvable en Israël</p>
                <p className="text-legende leading-[1.45] text-encre-2">Ni boutique ni livraison là-bas : c’est ici qu’on l’achète.</p>
                <PiedSource statut="verifie" sources={sourcesIntrouvable(m.nom)} />
              </>
            ) : null}
            {tailleTexte ? (
              <div className={ecart !== null || introuvable ? 'mt-3 pt-3 shadow-[inset_0_1px_0_var(--filet)]' : ''}>
                <p className="text-legende leading-[1.45]"><b className="font-semibold">Ta taille. </b>{tailleTexte}</p>
                {/* Deux sources suffisent ici ; toutes restent dans le guide (Pour toi, Bon à savoir). */}
                {taille ? <PiedSource statut={taille.statut} sources={taille.sources.slice(0, 2)} /> : tailleZara ? <PiedSource statut={tailleZara.statut} sources={tailleZara.sources.slice(0, 2)} /> : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {programme.length ? (
          <section>
            <h2 className={titre}>Dans ton programme</h2>
            <ul className={liste}>
              {programme.map((x) => (
                <li key={x.cle} className={ligne}>
                  <button type="button" onClick={() => naviguer(`/programme/${x.numero}`)} className="flex min-h-[56px] w-full items-center gap-3 px-4 text-left active:bg-surface-2">
                    <Route aria-hidden size={20} className="shrink-0 text-ligne-texte" />
                    <span className="min-w-0 flex-1 py-2.5">
                      <span className="block text-legende font-semibold">{x.quand}</span>
                      <span className="block text-note text-encre-2">{x.quoi}</span>
                    </span>
                    <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {boutiques.length ? (
          <section>
            <h2 className={titre}>Ses boutiques</h2>
            <ul aria-label="Ses boutiques" className={liste}>
              {boutiques.map((b) => (
                <li key={b.l.id} className={ligne}>
                  <button type="button" onClick={() => naviguer(`/explorer/${b.l.id}`)} className="flex min-h-[60px] w-full items-center gap-3 px-4 text-left active:bg-surface-2">
                    <span className="min-w-0 flex-1 py-2.5">
                      <span className="block text-legende font-semibold">{b.l.nom}</span>
                      <span className="block text-note text-encre-2">{`${b.horaire ? `Aujourd’hui ${b.horaire}` : 'Horaires inconnus'}, ${b.minutes !== null ? `${b.minutes} min à pied de l’hôtel` : 'hors du centre'}`}</span>
                    </span>
                    {enVoyage && b.ouverte !== null ? <span className={`shrink-0 text-note font-semibold ${b.ouverte ? 'text-ok' : 'text-encre-2'}`}>{b.ouverte ? 'Ouverte' : 'Fermée'}</span> : null}
                    <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {!boutiques.length && fiche?.adresse ? (
          <section>
            <h2 className={titre}>Sa boutique</h2>
            <div className="mx-[var(--marge)] rounded-carte bg-surface px-4 py-3 shadow-carte">
              <p className="text-legende leading-[1.45]">{`À Madrid : ${fiche.adresse}`}</p>
              <PiedSource statut={fiche.statut} sources={fiche.sources.slice(0, 2)} />
            </div>
          </section>
        ) : null}

        {pieces.length ? (
          <section>
            <h2 className={titre}>À regarder</h2>
            <ul aria-label="À regarder" className={liste}>
              {pieces.slice(0, PIECES_MAX).map((p) => {
                const dans = articles.some((a) => a.url === p.url);
                return (
                  <li key={p.id} className={`flex items-center gap-2 py-1.5 pl-4 pr-2 ${ligne}`}>
                    <a href={p.url} target="_blank" rel="noopener" className="flex min-h-11 min-w-0 flex-1 items-center gap-1.5 py-1">
                      <span className="min-w-0">
                        <span className="block text-legende font-semibold leading-[1.3]">{p.nom}</span>
                        {p.pourquoi ? <span className="mt-0.5 block text-note leading-[1.35] text-encre-2">{p.pourquoi}</span> : null}
                      </span>
                      <ArrowUpRight aria-hidden size={15} className="shrink-0 text-encre-3" />
                    </a>
                    <span className="num shrink-0 whitespace-nowrap text-legende">{euros(p.prix)}</span>
                    {dans ? (
                      <span className="grid size-11 shrink-0 place-items-center text-ok"><Check aria-hidden size={18} strokeWidth={3} /><span className="sr-only">{`${p.nom} est dans ta liste`}</span></span>
                    ) : (
                      <button type="button" onClick={() => ajouter(p)} aria-label={`Ajouter ${p.nom} à ta liste`} className="grid size-11 shrink-0 place-items-center">
                        <span className="grid size-8 place-items-center rounded-full bg-ligne-fonce text-white"><Plus aria-hidden size={17} strokeWidth={2.6} /></span>
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            {pieces.length > PIECES_MAX ? (
              <button type="button" onClick={() => { setFiltreMarque(m.nom); naviguer('/shopping/guide/tendances'); }}
                className="mx-[var(--marge)] mt-2 inline-flex min-h-11 items-center gap-1 text-legende font-semibold text-ligne-texte">
                {`Voir ses ${pieces.length} pièces`} <ChevronRight aria-hidden size={17} />
              </button>
            ) : null}
            <p className="mx-[var(--marge)] mt-2 text-note text-encre-2">{`Prix relevés en ligne ${quandReleve(pieces)} ; une pièce peut manquer en magasin.`}</p>
          </section>
        ) : null}

        {buzz.length ? (
          <section>
            <h2 className={titre}>Ce qu’on en dit</h2>
            <ul className={liste}>
              {buzz.map((x) => (
                <li key={x.id} className={`px-4 py-3 ${ligne}`}>
                  <p className="text-legende font-semibold">{x.piece}</p>
                  <p className="mt-0.5 text-legende leading-[1.45]">{x.ceQuOnEnDit}</p>
                  <p className={`mt-1 text-note font-semibold ${TON[x.ton][1]}`}>{TON[x.ton][0]}</p>
                  <PiedSource statut={x.statut} sources={x.sources} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {tenues.length ? (
          <section>
            <h2 className={titre}>Dans tes tenues</h2>
            <ul className={liste}>
              {tenues.map((t) => (
                <li key={t.id} className={ligne}>
                  <button type="button" onClick={() => naviguer('/shopping/guide/tenues')} className="flex min-h-[56px] w-full items-center gap-3 px-4 text-left active:bg-surface-2">
                    <span className="min-w-0 flex-1 py-2.5">
                      <span className="block text-legende font-semibold">{t.titre}</span>
                      <span className="block text-note text-encre-2">{t.pour}</span>
                    </span>
                    <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {fiche || ficheEme || ficheAudit ? (
          <section>
            <h2 className={titre}>Sa fiche</h2>
            <div className="mx-[var(--marge)] rounded-carte bg-surface p-4 shadow-carte">
              {fiche ? (
                <>
                  {fiche.gamme ? <p className="text-note font-semibold text-encre-2">{fiche.gamme}</p> : null}
                  <p className="text-legende leading-[1.45]">{fiche.style}</p>
                  {fiche.pourToi ? <p className="mt-2 text-legende leading-[1.45]"><b className="font-semibold">Pour toi. </b>{fiche.pourToi}</p> : null}
                  {fiche.exemplePrix ? <p className="mt-1.5 text-note text-encre-2">{fiche.exemplePrix}</p> : null}
                  <PiedSource statut={fiche.statut} sources={fiche.sources} />
                </>
              ) : ficheEme ? (
                <>
                  <p className="text-legende leading-[1.45]">{ficheEme.bref}</p>
                  {ficheEme.exemplePrix ? <p className="mt-1.5 text-note text-encre-2">{ficheEme.exemplePrix}</p> : null}
                  <PiedSource statut={ficheEme.statut} sources={ficheEme.sources} />
                </>
              ) : ficheAudit ? (
                <>
                  <p className="text-legende leading-[1.45]"><b className="font-semibold">Pour toi. </b>{ficheAudit.pourquoi}</p>
                  <PiedSource statut={ficheAudit.statut} sources={ficheAudit.sources.slice(0, 2)} />
                </>
              ) : null}
            </div>
          </section>
        ) : null}

        {m.logo ? <p className="mx-[var(--marge)] text-mini text-encre-3">{`Logo : ${m.logo.source}. ${m.logo.licence}.`}</p> : null}
      </Revele>
    </div>
  );
}
