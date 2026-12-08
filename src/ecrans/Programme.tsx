// Écran « Programme » : construit à son tour, après le socle (plan, section 5).
import { EnTete } from '../components/EnTete';

export function Programme(_: { actif: boolean }) {
  return <EnTete titre="Programme" sous="En construction" />;
}
