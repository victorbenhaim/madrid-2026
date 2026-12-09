// « Rentrer à l'hôtel » : l'itinéraire à pied d'un geste, et une carte à montrer au chauffeur de taxi,
// l'adresse en grand et une phrase en espagnol. L'hôtel vient de Réservations (gardé sur l'iPhone).
import { useState } from 'react';
import { BedDouble, Navigation, CarTaxiFront } from 'lucide-react';
import { useStockage } from '../lib/stockage';
import { HOTEL_PAR_DEFAUT } from '../data/sejour';
import type { Hotel } from '../data/types';
import { Feuille } from './Feuille';
import { BoutonEcouter } from './BoutonEcouter';

export function useCarteTaxi() {
  const [ouverte, setOuverte] = useState(false);
  const [hotel] = useStockage<Hotel>('hotel', HOTEL_PAR_DEFAUT);
  const [rue = hotel.adresse, ...reste] = hotel.adresse.split(',').map((x) => x.trim());
  const ville = reste.join(', ') || 'Madrid';
  const carte = (
    <Feuille ouverte={ouverte} onFermer={() => setOuverte(false)} titre="À montrer au taxi">
      <div lang="es" className="py-6 text-center">
        <p className="text-legende text-encre-2">Hola, ¿me lleva a esta dirección, por favor?</p>
        <p className="mt-5 text-[34px] font-bold leading-[1.1] tracking-[-0.03em]">{hotel.nom}</p>
        <p className="mt-2 text-titre-2 font-semibold">{rue}</p>
        <p className="text-titre-3 text-encre-2">{ville}</p>
      </div>
      <div className="flex items-center justify-center gap-1 pb-2">
        <BoutonEcouter texte={`Hola, ¿me lleva a esta dirección, por favor? ${hotel.nom}, ${rue}.`} libelle="Faire écouter la phrase au chauffeur" />
        <p className="text-note text-encre-2">Tourne l’écran vers le chauffeur, ou fais-lui écouter.</p>
      </div>
    </Feuille>
  );
  return { ouvrir: () => setOuverte(true), carte, hotel };
}

export function RentrerHotel() {
  const { ouvrir, carte, hotel } = useCarteTaxi();
  const aPied = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${hotel.nom}, ${hotel.adresse}`)}&travelmode=walking`;
  const bouton = 'flex min-h-[50px] items-center justify-center gap-2 rounded-bouton text-legende font-semibold active:scale-[0.97]';
  return (
    <section className="mx-[var(--marge)] mt-7 rounded-[18px] bg-surface p-4 shadow-carte" aria-label="Rentrer à l'hôtel">
      <h2 className="flex items-center gap-2 text-corps font-semibold"><BedDouble aria-hidden size={20} className="text-ligne-texte" /> Rentrer à l’hôtel</h2>
      <p className="mt-0.5 text-note text-encre-2">{hotel.nom}, {hotel.adresse.split(',')[0]}</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <a href={aPied} target="_blank" rel="noopener" className={`${bouton} bg-ligne-fonce text-white`}><Navigation aria-hidden size={18} /> À pied</a>
        <button type="button" onClick={ouvrir} className={`${bouton} bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)]`}><CarTaxiFront aria-hidden size={19} /> Pour le taxi</button>
      </div>
      {carte}
    </section>
  );
}
