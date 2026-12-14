// L'hôtel : le Regina, réservé (14/12) ; tout se modifie ici et reste sur l'iPhone. Tant que c'est le Regina,
// la fiche dit aussi sa chambre, ses services et les trajets à pied mesurés par Victor sur Google Maps.
// Une nouvelle adresse est placée sur le plan (OpenStreetMap) pour recalculer les distances à pied.
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Navigation, Pencil, Coffee, Luggage, Moon, BedDouble, Dumbbell, TrainFront, ChevronRight } from 'lucide-react';
import type { Hotel as H } from '../data/types';
import { HOTEL_PAR_DEFAUT, REGINA, hotelAJour } from '../data/sejour';
import { useStockage } from '../lib/stockage';
import { Feuille } from './Feuille';
import { Segments } from './Segments';
import { LigneCoffre } from './Coffre';
import { useCarteTaxi } from './RentrerHotel';
import { PiedSource } from './PiedSource';

/** « 12 h » ne se coupe jamais en fin de ligne, même saisi avec une espace ordinaire (gardé ainsi sur l'iPhone). */
const insecable = (t: string) => t.replace(/(\d) (h|min)\b/g, '$1 $2');

export function useHotel(): [H, (v: H | ((ancien: H) => H)) => void] {
  const [garde, setHotel] = useStockage<H>('hotel', HOTEL_PAR_DEFAUT);
  // Un Regina gardé « à réserver » avant le 14/12 est réservé (voir hotelAJour) : le même objet tant qu'il ne change pas.
  const hotel = useMemo(() => hotelAJour(garde), [garde]);
  return [hotel, setHotel];
}

async function placer(adresse: string): Promise<{ lat: number; lon: number } | null> {
  try {
    const r = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=es&q=${encodeURIComponent(adresse)}`);
    const d = await r.json();
    return d[0] ? { lat: Number(d[0].lat), lon: Number(d[0].lon) } : null;
  } catch {
    return null;
  }
}

export function CarteHotel({ editionDemandee = false }: { editionDemandee?: boolean }) {
  const [hotel, setHotel] = useHotel();
  const [edition, setEdition] = useState(editionDemandee);
  const naviguer = useNavigate();
  useEffect(() => { if (editionDemandee) setEdition(true); }, [editionDemandee]);
  const fermer = () => { setEdition(false); if (editionDemandee) naviguer('/reservations/hotel', { replace: true }); };
  const reserve = hotel.statut === 'reserve';
  const regina = hotel.nom.trim() === HOTEL_PAR_DEFAUT.nom;
  const taxi = useCarteTaxi();
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${hotel.nom}, ${hotel.adresse}`)}`;
  return (
    <article className="overflow-hidden rounded-billet bg-surface shadow-carte">
      <div className="px-5 pt-5">
        <span className={`inline-flex rounded-full px-2.5 py-1 text-note font-semibold ${reserve ? 'bg-[color-mix(in_srgb,var(--ok)_14%,transparent)] text-ok' : 'bg-[color-mix(in_srgb,var(--attention)_14%,transparent)] text-attention'}`}>
          {reserve ? 'Réservé' : 'À réserver'}
        </span>
        <h2 className="mt-2.5 text-titre-1 font-bold tracking-[-0.03em]">{hotel.nom}</h2>
        <p className="mt-0.5 text-legende text-encre-2">{hotel.adresse}</p>
        {regina ? <p className="mt-1 text-note text-encre-2">{REGINA.note}</p> : null}
        {pasPlacee(hotel) ? <p className="mt-1 text-note text-attention">Pas encore trouvée sur le plan : les distances partent de l’ancienne adresse. Enregistre-la à nouveau avec du réseau.</p> : null}
        <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] bg-[var(--filet)] text-legende">
          <div className="bg-surface-2 p-3"><dt className="text-note text-encre-2">Arrivée</dt><dd className="font-semibold">Jeudi 17, {insecable(hotel.arrivee)}
            {regina ? <span className="mt-0.5 block text-note font-normal text-encre-2">{REGINA.arriveeNote}</span> : null}</dd></div>
          <div className="bg-surface-2 p-3"><dt className="text-note text-encre-2">Départ</dt><dd className="font-semibold">Mardi 22, {insecable(hotel.depart)}
            {regina ? <span className="mt-0.5 block text-note font-normal text-encre-2">{REGINA.departNote}</span> : null}</dd></div>
        </dl>
        <ul className="mt-4 space-y-2.5 text-legende">
          <li className="flex items-center gap-2.5"><Moon aria-hidden size={19} className="shrink-0 text-encre-2" /> {hotel.nuits} nuits</li>
          {regina ? <li className="flex items-start gap-2.5"><BedDouble aria-hidden size={19} className="mt-px shrink-0 text-encre-2" /><span>{REGINA.chambre}<span className="block text-note text-encre-2">{REGINA.lit}</span></span></li> : null}
          {hotel.petitDejeuner ? <li className="flex items-center gap-2.5"><Coffee aria-hidden size={19} className="shrink-0 text-encre-2" /> {regina ? REGINA.petitDejeuner : 'Petit-déjeuner inclus'}</li> : null}
          <li className="flex items-center gap-2.5"><Luggage aria-hidden size={19} className="shrink-0 text-encre-2" /> {insecable(hotel.bagagerie)}</li>
          {regina ? <li className="flex items-center gap-2.5"><Dumbbell aria-hidden size={19} className="shrink-0 text-encre-2" /> {REGINA.sport}</li> : null}
          {regina ? <li className="flex items-center gap-2.5"><TrainFront aria-hidden size={19} className="shrink-0 text-encre-2" /> {REGINA.metro}</li> : null}
        </ul>
        {regina ? (
          <section className="mt-5" aria-label="À pied de l’hôtel">
            <h3 className="text-corps font-semibold">À pied de l’hôtel</h3>
            <p className="text-note text-encre-2">Mesuré sur Google Maps ; touche une ligne pour l’itinéraire.</p>
            <ul className="mt-1.5">
              {REGINA.aPied.map((t) => (
                <li key={t.vers} className="[&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                  <a href={t.lien} target="_blank" rel="noopener" aria-label={`${t.vers} : ${t.temps} à pied, itinéraire dans Google Maps`}
                    className="flex min-h-11 items-center gap-3 py-2 text-legende active:opacity-60">
                    <span className="min-w-0 flex-1">{t.vers}</span>
                    <span className="num shrink-0 font-semibold">{t.temps}</span>
                    <ChevronRight aria-hidden size={17} className="shrink-0 text-encre-3" />
                  </a>
                </li>
              ))}
            </ul>
            <PiedSource statut="verifie" sources={REGINA.sources} />
          </section>
        ) : null}
        <button type="button" onClick={taxi.ouvrir} className="mt-5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-bouton bg-surface-2 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)] active:scale-[0.97]">Adresse à montrer au taxi</button>
        {taxi.carte}
        <div className="mt-2 grid grid-cols-2 gap-2 pb-4">
          <a href={maps} target="_blank" rel="noopener" className="flex min-h-[50px] items-center justify-center gap-2 rounded-bouton bg-ligne-fonce text-legende font-semibold text-white active:scale-[0.97]"><Navigation aria-hidden size={18} /> Itinéraire</a>
          <button type="button" onClick={() => setEdition(true)} className="flex min-h-[50px] items-center justify-center gap-2 rounded-bouton bg-surface-2 text-legende font-semibold shadow-[inset_0_0_0_1px_var(--filet)] active:scale-[0.97]"><Pencil aria-hidden size={17} /> Modifier</button>
        </div>
      </div>
      <div className="mx-1 mb-1 rounded-b-[20px] bg-surface-2"><LigneCoffre cle="hotel" sansBordure /></div>
      <EditionHotel ouverte={edition} onFermer={fermer} hotel={hotel} onEnregistrer={setHotel} reserveParDefaut={editionDemandee} />
    </article>
  );
}

/** Les coordonnées gardées sont celles d'une ancienne adresse (la nouvelle n'a pas été trouvée sur le plan). */
const pasPlacee = (h: H) => h.adressePlacee !== undefined && h.adressePlacee.trim() !== h.adresse.trim();

function EditionHotel({ ouverte, onFermer, hotel, onEnregistrer, reserveParDefaut }: { ouverte: boolean; onFermer: () => void; hotel: H; onEnregistrer: (h: H) => void; reserveParDefaut: boolean }) {
  const [b, setB] = useState(hotel);
  const [attente, setAttente] = useState(false);
  const [message, setMessage] = useState('');
  // Le formulaire repart de l'hôtel gardé à l'ouverture de la feuille seulement : enregistrer ne l'efface pas
  // (sinon l'avertissement « adresse introuvable » disparaissait aussitôt).
  // Arrivé par « C'est réservé » : le statut est déjà sur « Réservé », il ne reste qu'à vérifier le nom et l'adresse.
  const [ouverteAvant, setOuverteAvant] = useState(false);
  if (ouverte !== ouverteAvant) {
    setOuverteAvant(ouverte);
    if (ouverte) { setB(reserveParDefaut ? { ...hotel, statut: 'reserve' } : hotel); setMessage(''); }
  }
  const champ = 'mt-1 w-full rounded-[12px] bg-surface-2 px-3.5 py-3 text-corps outline-none shadow-[inset_0_0_0_1px_var(--filet)] focus:shadow-[inset_0_0_0_2px_var(--ligne)]';
  const enregistrer = async () => {
    let suivant = b;
    let introuvable = false;
    // L'adresse que les coordonnées placent vraiment : tant qu'elle diffère de celle saisie, on (re)cherche.
    const placee = hotel.adressePlacee ?? hotel.adresse;
    if (b.adresse.trim() !== placee.trim()) {
      setAttente(true);
      const lieu = await placer(b.adresse);
      setAttente(false);
      if (lieu) suivant = { ...b, ...lieu, adressePlacee: b.adresse };
      else { suivant = { ...b, adressePlacee: placee }; introuvable = true; }
    }
    onEnregistrer(suivant);
    if (introuvable) setMessage('Enregistré, mais adresse introuvable sur le plan : les distances restent celles de l’ancienne adresse.');
    else onFermer();
  };
  return (
    <Feuille ouverte={ouverte} onFermer={onFermer} titre="Ton hôtel">
      <form className="mt-2 space-y-4" onSubmit={(e) => { e.preventDefault(); void enregistrer(); }}>
        <Segments libelle="Statut" valeur={b.statut} onChange={(statut) => setB({ ...b, statut })} choix={[{ id: 'a-reserver', nom: 'À réserver' }, { id: 'reserve', nom: 'Réservé' }]} />
        <label className="block text-note text-encre-2">Nom<input className={champ} value={b.nom} onChange={(e) => setB({ ...b, nom: e.target.value })} /></label>
        <label className="block text-note text-encre-2">Adresse<input className={champ} value={b.adresse} onChange={(e) => { setB({ ...b, adresse: e.target.value }); setMessage(''); }} /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-note text-encre-2">Arrivée<input className={champ} value={b.arrivee} onChange={(e) => setB({ ...b, arrivee: e.target.value })} /></label>
          <label className="block text-note text-encre-2">Départ<input className={champ} value={b.depart} onChange={(e) => setB({ ...b, depart: e.target.value })} /></label>
        </div>
        <label className="flex min-h-11 items-center justify-between text-corps">Petit-déjeuner inclus
          <input type="checkbox" checked={b.petitDejeuner} onChange={(e) => setB({ ...b, petitDejeuner: e.target.checked })} className="h-6 w-6 accent-[var(--ligne-fonce)]" />
        </label>
        {message ? <p className="text-note text-attention">{message}</p> : null}
        <button type="submit" disabled={attente} className="flex min-h-[52px] w-full items-center justify-center rounded-grand-bouton bg-ligne-fonce text-corps font-semibold text-white disabled:opacity-60">
          {attente ? 'Placement sur le plan…' : 'Enregistrer'}
        </button>
        <p className="text-center text-note text-encre-3">Gardé sur cet iPhone seulement.</p>
      </form>
    </Feuille>
  );
}
