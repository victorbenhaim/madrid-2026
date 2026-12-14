// Écran « Explorer » : le vrai plan de Madrid en plein écran, et une feuille posée dessus avec
// les lieux (filtrables par catégorie, triés par pertinence) ou l'Agenda des événements du séjour.
// Toucher un point ou une ligne ouvre la fiche du lieu ; l'adresse #/explorer/<lieu> y mène directement.
import { lazy, Suspense, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Heart, Ticket, MapPin, BadgeCheck, Sparkles, Clock, LocateFixed, ChevronRight, Search, XCircle, PiggyBank } from 'lucide-react';
import { Tiroir, type Cran } from '../explorer/Tiroir';
import { Fiche } from '../explorer/Fiche';
import { CATEGORIES, iconeDe, genreDe } from '../explorer/categories';
import { Segments } from '../components/Segments';
import { Barriere } from '../components/Barriere';
import { BadgeVerif } from '../components/BadgeVerif';
import { LIEUX, lieuParId } from '../data/lieux';
import { AGENDA } from '../data/agenda';
import type { Categorie, Evenement } from '../data/types';
import { useStockage } from '../lib/stockage';
import { useHotel } from '../components/Hotel';
import { useMaintenant } from '../lib/maintenant';
import { phase, dateLongue, majuscule, heureFr } from '../lib/temps';
import { JOURS_DU_SEJOUR } from '../data/sejour';
import { metres, minutesAPied } from '../lib/distances';
import { horaireDuJour, ouvertA } from '../lib/horaires';
import { morceaux } from '../lib/temps';

const Carte = lazy(() => import('../explorer/Carte'));
type Vue = 'lieux' | 'agenda';
/** « Sofía » et « sofia » se valent : sans accents ni majuscules. */
const sansAccents = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export function Explorer({ actif }: { actif: boolean }) {
  const { pathname } = useLocation();
  const naviguer = useNavigate();
  const maintenant = useMaintenant();
  const p = phase(maintenant);
  const dateDuJour = p.nom === 'pendant' ? JOURS_DU_SEJOUR[p.jour - 1]! : JOURS_DU_SEJOUR[0];
  const [hotel] = useHotel();
  const [favoris, setFavoris] = useStockage<string[]>('favoris', []);
  const [filtres, setFiltres] = useState<Categorie[]>([]);
  const [seulementFavoris, setSeulementFavoris] = useState(false);
  const [incontournables, setIncontournables] = useState(false);
  // Les bons plans : petits prix vérifiés et lieux gratuits (tout le temps ou à certaines heures).
  const [petitsPrix, setPetitsPrix] = useState(false);
  const [ouvertsMaintenant, setOuvertsMaintenant] = useState(false);
  // La recherche par nom, quartier ou rue : elle parcourt tous les lieux, filtres mis de côté le temps de chercher.
  const [recherche, setRecherche] = useState('');
  const mots = sansAccents(recherche).split(/\s+/).filter(Boolean);
  const [position, setPosition] = useState<{ lat: number; lon: number } | null>(null);
  const [messagePosition, setMessagePosition] = useState('');
  const m = morceaux(maintenant);
  const jourSemaine = new Date(Date.UTC(m.annee, m.mois - 1, m.jour, 12)).getUTCDay();
  const autourDeMoi = () => {
    if (position) { setPosition(null); return; }
    if (!('geolocation' in navigator)) { setMessagePosition('Ta position n’est pas disponible sur cet appareil.'); return; }
    setMessagePosition('Je cherche ta position…');
    navigator.geolocation.getCurrentPosition(
      (p2) => { setPosition({ lat: p2.coords.latitude, lon: p2.coords.longitude }); setMessagePosition(''); },
      () => setMessagePosition('Position refusée ou introuvable : active la localisation pour Safari dans Réglages.'),
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 },
    );
  };
  const [vue, setVue] = useState<Vue>('lieux');
  const [cran, setCran] = useState<Cran>('milieu');
  const [masque, setMasque] = useState(380);
  // Quand un autre onglet est devant, Explorer garde son adresse (et sa fiche ouverte) : on le retrouve tel quel.
  const [chemin, setChemin] = useState(pathname);
  if (actif && pathname !== chemin) setChemin(pathname);
  const idChoisi = (actif ? pathname : chemin).split('/')[2] ?? null;
  const choisi = idChoisi ? lieuParId(decodeURIComponent(idChoisi)) ?? null : null;
  // Le plan, une fois ouvert, reste monté (caché avec l'écran) : il n'est pas reconstruit à chaque retour.
  const [planVu, setPlanVu] = useState(false);
  if (!planVu && (actif || choisi)) setPlanVu(true);

  // L'heure ne compte que pour « Ouvert maintenant » : sinon la liste ne change pas quand l'horloge avance.
  const minute = ouvertsMaintenant ? m.heure * 60 + m.minute : -1;
  const cherche = mots.join(' ');
  const lieux = useMemo(() => {
    const termes = cherche ? cherche.split(' ') : [];
    const trouve = (l: (typeof LIEUX)[number]) => { const t = sansAccents(`${l.nom} ${l.quartier} ${l.adresse}`); return termes.every((m) => t.includes(m)); };
    // Pendant une recherche, les lieux dont le NOM répond passent devant ceux trouvés par leur rue ou leur quartier.
    const parLeNom = (l: (typeof LIEUX)[number]) => (termes.length && termes.every((m) => sansAccents(l.nom).includes(m)) ? 0 : 1);
    return (termes.length ? LIEUX.filter(trouve) : LIEUX
      .filter((l) => (filtres.length ? l.categories.some((c) => filtres.includes(c)) : true))
      .filter((l) => (seulementFavoris ? favoris.includes(l.id) : true))
      .filter((l) => (incontournables ? l.incontournable : true))
      .filter((l) => (petitsPrix ? l.petitPrix : true))
      .filter((l) => (ouvertsMaintenant ? ouvertA(l.horaires, jourSemaine, minute) === true : true)))
      .map((l) => ({ l, m: metres(position ?? hotel, l) }))
      // Autour de moi : du plus proche au plus loin ; sinon les plus utiles d'abord.
      .sort((a, b) => parLeNom(a.l) - parLeNom(b.l) || (position ? a.m - b.m : b.l.pertinence - a.l.pertinence || a.m - b.m));
  }, [cherche, filtres, seulementFavoris, incontournables, petitsPrix, ouvertsMaintenant, favoris, hotel, position, jourSemaine, minute]);
  // Les points du plan : la même liste tant qu'elle ne change pas (le lieu choisi y est toujours, même filtré).
  const pointsDuPlan = useMemo(() => {
    const ls = lieux.map((x) => x.l);
    return choisi && !ls.includes(choisi) ? [...ls, choisi] : ls;
  }, [lieux, choisi]);

  const basculer = (c: Categorie) => setFiltres((f) => (f.includes(c) ? f.filter((x) => x !== c) : [...f, c]));
  const choisir = (id: string) => { naviguer(`/explorer/${id}`); setCran('milieu'); };

  const puce = (actif2: boolean) => `inline-flex min-h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[14px] font-semibold transition-colors duration-150 ${actif2 ? 'bg-ligne-fonce text-white' : 'bg-surface-2 text-encre shadow-[inset_0_0_0_1px_var(--filet)]'}`;

  const entete = choisi ? null : (
    <div className="px-[var(--marge)] pb-3">
      {/* Un vrai champ, visible d'emblée (pas une loupe à toucher) : taper un nom, un quartier ou une rue. */}
      <label className="relative mb-3 block">
        <Search aria-hidden size={18} strokeWidth={2} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-encre-3" />
        <input type="search" value={recherche} aria-label="Chercher un lieu" placeholder="Chercher un lieu, un quartier, une rue"
          enterKeyHint="search" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          onFocus={() => { setVue('lieux'); setCran('haut'); }} onChange={(e) => setRecherche(e.target.value)}
          // « Rechercher » sur le clavier : il se range, la liste trouvée apparaît en entier.
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
          className="min-h-11 w-full rounded-[12px] bg-surface-2 py-2.5 pl-10 pr-11 text-corps text-encre outline-none shadow-[inset_0_0_0_1px_var(--filet)] placeholder:text-encre-3 focus:shadow-[inset_0_0_0_2px_var(--ligne)] [&::-webkit-search-cancel-button]:hidden" />
        {recherche ? (
          <button type="button" aria-label="Effacer la recherche" onClick={() => setRecherche('')}
            className="absolute right-0 top-0 grid h-11 w-11 place-items-center text-encre-3"><XCircle aria-hidden size={18} /></button>
        ) : null}
      </label>
      <Segments<Vue> libelle="Explorer" valeur={vue} onChange={setVue} choix={[{ id: 'lieux', nom: 'Lieux' }, { id: 'agenda', nom: 'Agenda' }]} />
      {vue === 'lieux' && !mots.length ? (
        // Une seule rangée qu'on fait glisser du doigt (voulu, et contenu dans la feuille : la page ne bouge pas).
        <div data-defile-h className="-mx-[var(--marge)] mt-3 flex gap-1.5 overflow-x-auto px-[var(--marge)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button type="button" aria-pressed={incontournables} onClick={() => setIncontournables((v) => !v)} className={puce(incontournables)}>
            <Sparkles aria-hidden size={16} strokeWidth={2} /> Incontournables
          </button>
          <button type="button" aria-pressed={petitsPrix} onClick={() => setPetitsPrix((v) => !v)} className={puce(petitsPrix)}>
            <PiggyBank aria-hidden size={16} strokeWidth={2} /> Petits prix
          </button>
          <button type="button" aria-pressed={ouvertsMaintenant} onClick={() => setOuvertsMaintenant((v) => !v)} className={puce(ouvertsMaintenant)}>
            <Clock aria-hidden size={16} strokeWidth={2} /> Ouvert maintenant
          </button>
          <button type="button" aria-pressed={Boolean(position)} onClick={autourDeMoi} className={puce(Boolean(position))}>
            <LocateFixed aria-hidden size={16} strokeWidth={2} /> Autour de moi
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" aria-pressed={filtres.includes(c.id)} onClick={() => basculer(c.id)} className={puce(filtres.includes(c.id))}>
              <c.Icone aria-hidden size={16} strokeWidth={2} /> {c.nom}
            </button>
          ))}
          <button type="button" aria-pressed={seulementFavoris} onClick={() => setSeulementFavoris((s) => !s)} className={puce(seulementFavoris)}>
            <Heart aria-hidden size={16} strokeWidth={2} fill={seulementFavoris ? 'currentColor' : 'none'} /> Favoris
          </button>
        </div>
      ) : null}
    </div>
  );

  return (
    // La section qui porte l'écran a des marges pour l'heure et les onglets : le plan, lui, va jusqu'aux bords.
    <div className="absolute inset-0 overflow-hidden" style={{ top: 0 }}>
      <div className="absolute inset-0 bg-[var(--terres)]">
        {planVu ? (
          <Barriere repli={null}>
            <Suspense fallback={null}>
              <Carte lieux={pointsDuPlan} choisi={choisi} hotel={hotel} favoris={favoris} onChoisir={choisir} masqueBas={masque} />
            </Suspense>
          </Barriere>
        ) : null}
      </div>
      <Tiroir cran={cran} onCran={setCran} entete={entete} onHauteurVisible={setMasque} page={choisi ? `fiche:${choisi.id}` : vue}>
        {choisi ? (
          <Fiche lieu={choisi} hotel={hotel} dateDuJour={dateDuJour} onRetour={() => naviguer('/explorer')} jourParDefaut={p.nom === 'pendant' ? p.jour : 1} />
        ) : vue === 'lieux' ? (
          <ul aria-label="Lieux">
            <li className="px-[var(--marge)] pb-1 text-note text-encre-2">
              {mots.length ? `${lieux.length} lieu${lieux.length > 1 ? 'x' : ''} pour « ${recherche.trim()} », dans tous les lieux.`
                : messagePosition || (position ? `${lieux.length} lieux, du plus proche au plus loin de toi.` : `${lieux.length} lieux, les plus utiles d’abord. Horaires du ${dateLongue(dateDuJour).replace(' décembre', '')}.`)}
            </li>
            {/* Le filtre Shopping mène aussi au guide (liste, budget, tendances), pour ne pas le cacher dans Conseils. */}
            {filtres.includes('shopping') ? (
              <li className="px-[var(--marge)] pb-2 pt-1">
                <button type="button" onClick={() => naviguer('/conseils/shopping')}
                  className="flex min-h-11 w-full items-center justify-between rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold text-ligne-texte shadow-[inset_0_0_0_1px_var(--filet)]">
                  Ton guide shopping : liste, budget, tendances <ChevronRight aria-hidden size={17} />
                </button>
              </li>
            ) : null}
            {lieux.map(({ l, m }) => {
              const Icone = iconeDe(l);
              const horaire = horaireDuJour(l.horaires, dateDuJour);
              const fav = favoris.includes(l.id);
              return (
                <li key={l.id} className="flex items-stretch gap-1 pl-[var(--marge)] pr-2 [&+&>*:first-child]:shadow-[inset_0_1px_0_var(--filet)]">
                  <button type="button" onClick={() => choisir(l.id)} className="flex min-h-[64px] min-w-0 flex-1 items-center gap-3 py-2.5 text-left">
                    <Icone aria-hidden size={22} strokeWidth={1.8} className="shrink-0 text-encre-2" />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 text-corps font-semibold">
                        <span className="truncate">{l.nom}</span>
                        {l.statut === 'verifie' ? <BadgeCheck aria-label="vérifié" size={15} strokeWidth={2.2} className="shrink-0 text-ok" /> : null}
                      </span>
                      <span className="block truncate text-note text-encre-2">{genreDe(l)}, {minutesAPied(m)}{' '}min</span>
                      <span className={`block truncate text-note ${horaire === 'Fermé' ? 'text-attention' : 'text-encre-3'}`}>{horaire ?? 'Horaires à confirmer'}</span>
                    </span>
                  </button>
                  <button type="button" aria-pressed={fav} aria-label={fav ? `Retirer ${l.nom} des favoris` : `Garder ${l.nom} en favori`}
                    onClick={() => setFavoris((f) => (f.includes(l.id) ? f.filter((x) => x !== l.id) : [...f, l.id]))}
                    className={`grid w-11 shrink-0 place-items-center ${fav ? 'text-ligne-texte' : 'text-encre-3'}`}>
                    <Heart aria-hidden size={20} fill={fav ? 'currentColor' : 'none'} />
                  </button>
                </li>
              );
            })}
            {!lieux.length ? <li className="px-[var(--marge)] py-6 text-legende text-encre-2">{mots.length ? `Aucun lieu pour « ${recherche.trim()} ».` : 'Aucun lieu pour ces filtres. Touche une catégorie pour la retirer.'}</li> : null}
          </ul>
        ) : (
          <Agenda />
        )}
      </Tiroir>
    </div>
  );
}

function Agenda() {
  const enContinu = AGENDA.filter((e) => !e.date || e.du).sort((a, b) => b.pertinence - a.pertinence);
  const parJour = JOURS_DU_SEJOUR.map((d) => ({ d, evenements: AGENDA.filter((e) => e.date === d && !e.du).sort((a, b) => (a.heure ?? '').localeCompare(b.heure ?? '')) }));
  return (
    <div className="px-[var(--marge)]">
      <h2 className="mt-1 text-titre-3 font-bold tracking-[-0.02em]">Tout le séjour</h2>
      <ul className="mt-1">{enContinu.map((e) => <LigneEvenement key={e.id} e={e} />)}</ul>
      {parJour.filter((j) => j.evenements.length).map(({ d, evenements }) => (
        <section key={d} className="mt-5">
          <h2 className="text-titre-3 font-bold tracking-[-0.02em]">{majuscule(dateLongue(d))}</h2>
          <ul className="mt-1">{evenements.map((e) => <LigneEvenement key={e.id} e={e} />)}</ul>
        </section>
      ))}
    </div>
  );
}

function LigneEvenement({ e }: { e: Evenement }) {
  const [ouvert, setOuvert] = useState(false);
  const heure = e.heure && /^\d{1,2}:\d{2}/.test(e.heure) ? heureFr(e.heure.slice(0, 5)) : null;
  const periode = e.du || e.au ? `Jusqu’au ${e.au ? dateLongue(e.au).split(' ').slice(1).join(' ') : '?'}` : null;
  const maps = e.adresse ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.lieu}, ${e.adresse}`)}` : null;
  return (
    <li className="py-3 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
      <button type="button" onClick={() => setOuvert((o) => !o)} aria-expanded={ouvert} className="block min-h-11 w-full text-left">
        <p className="text-corps font-semibold">{e.titre}</p>
        <p className="text-note text-encre-2">{[heure ?? periode, e.lieu].filter(Boolean).join(', ')}</p>
        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-note">
          {e.prixAPartirDe ? <span className="text-encre-2">Dès {e.prixAPartirDe.replace(/^dès /i, '')}</span> : null}
          <BadgeVerif statut={e.statut} sources={e.sources} />
        </p>
      </button>
      {ouvert ? (
        <div className="mt-2 rounded-[14px] bg-surface-2 p-3 text-note text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
          {e.description ? <p className="text-legende text-encre">{e.description}</p> : null}
          {e.heure && !heure ? <p className="mt-1">{e.heure}</p> : null}
          {e.adresse ? <p className="mt-1 flex items-start gap-1.5"><MapPin aria-hidden size={15} className="mt-px shrink-0" /> {e.adresse}</p> : null}
          {e.aConfirmer.length ? <p className="mt-1 text-attention">Reste à confirmer : {e.aConfirmer.join(' ; ')}</p> : null}
          <p className="mt-1">Sources : {e.sources.map((s, i) => <a key={s.url} href={s.url} target="_blank" rel="noopener" className="underline underline-offset-2">{s.nom}{i < e.sources.length - 1 ? ', ' : ''}</a>)}</p>
        </div>
      ) : null}
      <div className="mt-1.5 flex gap-2">
        {e.billetterie ? <a href={e.billetterie} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-bouton bg-ligne-fonce px-3.5 text-legende font-semibold text-white"><Ticket aria-hidden size={17} /> Billets</a> : null}
        {maps ? <a href={maps} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1.5 rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)]"><MapPin aria-hidden size={17} /> Y aller</a> : null}
      </div>
    </li>
  );
}
