// L'onglet Shopping (15/12, demande de Victor : « sa section à elle-même », ses marques en logos) :
//   /shopping                 la Vitrine de ses marques ;
//   /shopping/marque/<id>     la page d'une marque ;
//   /shopping/guide/<vue>     le guide (ma liste, tenues, boutiques, à acheter, pour toi), qui était dans Conseils.
// L'écran lit l'adresse lui-même, comme Conseils.
import { useLocation } from 'react-router';
import { EnTete } from '../components/EnTete';
import { GuideShopping, estVueGuide } from '../components/shopping/GuideShopping';

export function Shopping(_: { actif: boolean }) {
  const { pathname } = useLocation();
  const [, racine, page, id] = pathname.split('/');
  if (racine === 'shopping' && page === 'guide') return <GuideShopping vue={estVueGuide(id) ? id : undefined} />;
  return <EnTete titre="Shopping" />;
}
