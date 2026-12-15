// « Ta journée », une fois à Madrid : une grande carte par étape, avec la photo du lieu (ou de sa rue), l'heure, le
// détail et l'heure de fermeture ; entre deux cartes, le chemin. La prochaine étape est entourée ; « fait » d'un toucher.
// Tout ce que disait la ligne du jour reste : « en option », « à confirmer », l'heure décalée par le réveil (l'ancienne
// barrée), « plus le temps », « fermé à cette heure-là », le changement d'heure des jours de vol.
import { Check, Clock, Footprints, TrainFront, type LucideIcon } from 'lucide-react';
import type { Etape, Jour } from '../data/types';
import { REPERES } from '../data/reperes';
import { heureFr } from '../lib/temps';
import { trajetVers } from '../lib/etapes';
import { fermeA } from '../lib/horaires';
import { photoEtape, type Photo } from '../lib/photos';
import { PhotoLieu } from './Affiche';

export function Journee({ jour, etapes, coches, prochaineId, onCocher, dejaVue, hotel }: {
  jour: Jour; etapes: Etape[]; coches: string[]; prochaineId: string | null; onCocher: (id: string) => void;
  /** Le nom de l'hôtel enregistré : sa photo n'est montrée que si c'est le bon. */
  hotel: string;
  /** La photo déjà en haut de l'écran : elle ne revient pas sur une carte. */
  dejaVue: string | null;
}) {
  // Une photo ne revient pas deux fois dans la journée (deux boutiques de la même rue, l'hôtel, la photo du haut).
  const vues = new Set(dejaVue ? [dejaVue] : []);
  const photos = etapes.map((e) => {
    const p = photoEtape(e, hotel);
    if (!p || vues.has(p.cle)) return null;
    vues.add(p.cle);
    return p;
  });
  return (
    <ol>
      {etapes.map((e, i) => (
        <li key={e.id}>
          <CarteEtape etape={e} photo={photos[i] ?? null} date={jour.date} faite={coches.includes(e.id)} prochaine={e.id === prochaineId}
            onCocher={() => onCocher(e.id)} />
          {i < etapes.length - 1
            ? <Chemin etape={e} suivante={etapes[i + 1]!} fuseau={jour.changementFuseau?.apres === e.id ? jour.changementFuseau.texte : null} />
            : null}
        </li>
      ))}
    </ol>
  );
}

function CarteEtape({ etape: e, photo, date, faite, prochaine, onCocher }: {
  etape: Etape; photo: Photo | null; date: string; faite: boolean; prochaine: boolean; onCocher: () => void;
}) {
  const ferme = fermeA(REPERES[e.lieuId ?? e.evenementId ?? '']?.horaires, date);
  const pale = faite || e.plusLeTemps;
  return (
    <article data-etape={e.id}
      className={`relative overflow-hidden rounded-carte bg-surface shadow-carte ${prochaine ? 'outline outline-2 outline-offset-0 outline-ligne-fonce' : ''}`}>
      {photo ? <PhotoLieu photo={photo} className={`relative aspect-[16/9] ${pale ? 'opacity-55' : ''}`} /> : null}
      <div className="flex items-start gap-1 py-3.5 pl-4 pr-1.5">
        <div className="min-w-0 flex-1 pt-0.5">
          {prochaine ? <p className="mb-0.5 text-note font-semibold text-ligne-texte">Prochaine station</p> : null}
          {e.plusLeTemps ? <p className="mb-0.5 text-note font-semibold text-attention">Plus le temps aujourd’hui, avec ton réveil</p> : null}
          {e.fermee ? <p className="mb-0.5 text-note font-semibold text-attention">Fermé à cette heure-là</p> : null}
          <div className={pale ? 'opacity-55' : ''}>
            <p className="num text-legende font-semibold text-encre-2">
              {heureFr(e.heure)}
              {e.heurePrevue ? <> <span className="sr-only">prévu à {heureFr(e.heurePrevue)}</span><s aria-hidden className="font-normal text-encre-3">{heureFr(e.heurePrevue)}</s></> : null}
            </p>
            <h3 className={`text-titre-3 font-bold leading-[1.2] tracking-[-0.02em] ${faite ? 'text-encre-3' : ''}`}>
              {e.titre}{e.option ? <span className="ml-2 align-[2px] text-mini font-semibold text-encre-2">en option</span> : null}
            </h3>
            {e.detail ? <p className="mt-1 text-legende leading-[1.45] text-encre-2">{e.detail}</p> : null}
            {e.aConfirmer ? <p className="mt-1 text-mini font-semibold text-attention">À confirmer</p> : null}
            {ferme ? (
              <p className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-surface-2 px-2.5 py-1 text-note font-medium text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
                <Clock aria-hidden size={14} strokeWidth={2} /> {ferme}
              </p>
            ) : null}
          </div>
        </div>
        <button type="button" onClick={onCocher} aria-pressed={faite}
          aria-label={faite ? `${e.titre} : fait, toucher pour décocher` : `Marquer « ${e.titre} » comme fait`}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full transition-transform duration-100 active:scale-[0.92]">
          <span className={`grid h-[26px] w-[26px] place-items-center rounded-full ${faite ? 'bg-ligne-fonce text-white' : 'shadow-[inset_0_0_0_2px_var(--filet-fort)]'}`}>
            {faite ? <Check aria-hidden size={15} strokeWidth={3} /> : null}
          </span>
        </button>
      </div>
    </article>
  );
}

/** Une étape qui a un endroit à elle : un lieu, un événement, ou l'hôtel (pas « Réveil », « Taxi », un terminal). */
const aUnLieu = (e: Etape) => Boolean(REPERES[e.lieuId ?? e.evenementId ?? '']) || /h[ôo]tel/i.test(e.titre);

/** Entre deux cartes : comment on va à la suivante (le trait dit le mode, comme sur la ligne du jour). Le chemin
 *  n'est écrit qu'entre deux endroits : de l'aéroport au décollage, ou du réveil au taxi, le trait suffit. */
function Chemin({ etape, suivante, fuseau }: { etape: Etape; suivante: Etape; fuseau: string | null }) {
  const aPied = trajetVers(etape, suivante);
  const [Icone, texte, trait]: [LucideIcon | null, string | null, string] = etape.vers === 'vol' ? [null, null, 'border-dashed']
    : etape.vers === 'ligne' ? (aUnLieu(etape) && aUnLieu(suivante) ? [TrainFront, 'Puis en métro ou en bus', 'border-solid'] : [null, null, 'border-solid'])
      : aPied ? [Footprints, `Puis ${aPied}`, 'border-dotted'] : [null, null, 'border-dotted'];
  return (
    <div className="flex gap-3 pl-[25px]">
      <span aria-hidden className={`w-0 shrink-0 border-l-[3px] border-ligne ${trait}`} />
      <div className="flex min-h-[30px] flex-col items-start justify-center gap-1.5 py-2">
        {Icone && texte ? <p className="flex items-center gap-1.5 text-note text-encre-2"><Icone aria-hidden size={15} strokeWidth={1.9} className="shrink-0" /> {texte}</p> : null}
        {fuseau ? (
          <p className="inline-flex items-center gap-1.5 rounded-segment bg-surface-2 px-2.5 py-1 text-note font-semibold text-encre-2 shadow-[inset_0_0_0_1px_var(--filet)]">
            <Clock aria-hidden size={14} strokeWidth={2} /> {fuseau}
          </p>
        ) : null}
      </div>
    </div>
  );
}
