// Les cases cochées (gardées sur l'iPhone). « Réserver l'hôtel » n'en est plus une : l'hôtel est réservé (14/12).
import { useStockage } from './stockage';

export function useCoches() {
  const [coches, setCoches] = useStockage<string[]>('coches', []);
  const estFait = (id: string) => coches.includes(id);
  const basculer = (id: string) => setCoches((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  return { coches, estFait, basculer };
}
