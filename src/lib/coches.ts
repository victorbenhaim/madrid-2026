// Les cases cochées, avec une exception : « Réserver l'hôtel » suit le statut de l'hôtel (Réservations),
// pour qu'une seule action suffise, d'un côté comme de l'autre.
import { useStockage } from './stockage';
import type { Hotel } from '../data/types';
import { HOTEL_PAR_DEFAUT } from '../data/sejour';

export function useCoches() {
  const [coches, setCoches] = useStockage<string[]>('coches', []);
  const [hotel, setHotel] = useStockage<Hotel>('hotel', HOTEL_PAR_DEFAUT);
  const estFait = (id: string) => (id === 'avant-hotel' ? hotel.statut === 'reserve' : coches.includes(id));
  const basculer = (id: string) => {
    if (id === 'avant-hotel') setHotel({ ...hotel, statut: hotel.statut === 'reserve' ? 'a-reserver' : 'reserve' });
    else setCoches((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  };
  return { coches, estFait, basculer };
}
