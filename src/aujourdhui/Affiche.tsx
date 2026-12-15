// L'affiche du jour (sa demande du 15/12, direction « Magazine ») : en haut d'Aujourd'hui, une fois à Madrid,
// une grande photo du jour avec la date, l'idée de la journée et la météo de l'heure. Chaque photo porte son auteur.
import type { ReactNode } from 'react';
import type { Jour } from '../data/types';
import type { Photo } from '../lib/photos';
import { dateLongue, majuscule } from '../lib/temps';

/** Une photo de lieu et son crédit (« Photo : auteur, licence ») posé dessus, en bas à droite ou sous l'heure de l'iPhone. */
export function PhotoLieu({ photo, className = '', legende = 'bas', prioritaire = false }: {
  photo: Photo; className?: string; legende?: 'haut' | 'bas'; prioritaire?: boolean;
}) {
  return (
    <figure className={`photo-lieu overflow-hidden bg-surface-2 ${className}`}>
      <img src={photo.url} alt="" decoding="async" loading={prioritaire ? 'eager' : 'lazy'} fetchPriority={prioritaire ? 'high' : 'auto'}
        className="h-full w-full object-cover" />
      {/* Un voile sombre sous le crédit : lisible même sur un ciel blanc. */}
      <figcaption className={`pointer-events-none absolute max-w-[78%] rounded-[5px] bg-black/60 px-1.5 py-px text-right text-[10px] leading-[13px] text-white [overflow-wrap:anywhere] ${
        legende === 'haut' ? 'right-[var(--marge)] top-[calc(var(--haut)+30px)]' : 'bottom-2 right-2'}`}>
        Photo : {photo.credit.auteur}, {photo.credit.licence}
      </figcaption>
    </figure>
  );
}

export function AfficheDuJour({ jour, titre, photo, meteo }: { jour: Jour; titre: string; photo: Photo | null; meteo: ReactNode }) {
  return (
    <div className="affiche-du-jour relative isolate h-[min(62dvh,500px)] overflow-hidden bg-surface-2">
      {photo ? <PhotoLieu photo={photo} legende="haut" prioritaire className="absolute inset-0" /> : null}
      {/* L'heure et la batterie de l'iPhone (qui suivent son thème) restent lisibles au-dessus de la photo. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[calc(var(--haut)+26px)]"
        style={{ background: 'linear-gradient(to bottom, color-mix(in srgb, var(--fond) 82%, transparent), transparent)' }} />
      {/* Le voile monte jusqu'au texte : la date et le titre restent lisibles même sur la pierre claire de la Puerta del Sol
          (contraste mesuré sous chaque ligne par l'essai 44 : 4,5:1 en moyenne, 3:1 au pire). */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_12%,rgb(0_0_0/0.5)_48%,rgb(0_0_0/0.82)_100%)]" />
      {/* Le bas garde la place de « Maintenant », posé à cheval sur la photo. */}
      <div className="affiche-texte absolute inset-x-0 bottom-0 px-[var(--marge)] pb-[76px] text-white">
        <p className="text-legende font-semibold">{majuscule(dateLongue(jour.date))}, jour {jour.numero} sur 6</p>
        <p className={`mt-0.5 font-bold tracking-[-0.03em] [overflow-wrap:anywhere] [text-wrap:balance] ${titre.length > 44 ? 'text-[25px] leading-[1.12]' : 'text-[32px] leading-[1.06]'}`}>
          {titre}
        </p>
        {/* La météo garde sa place (40 px) avant d'arriver : le titre ne remonte pas. */}
        <div className="mt-1.5 min-h-[40px] text-legende">{meteo}</div>
      </div>
    </div>
  );
}
