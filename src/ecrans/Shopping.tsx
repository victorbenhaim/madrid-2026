// L'onglet Shopping (15/12, demande de Victor : « sa section à elle-même », ses marques en logos) :
//   /shopping                 la Vitrine de ses marques ;
//   /shopping/marque/<id>     la page d'une marque ;
//   /shopping/guide/<vue>     le guide (ma liste, tenues, boutiques, à acheter, pour toi), qui était dans Conseils.
// L'écran lit l'adresse lui-même, comme Conseils.
import { useState } from 'react';
import { useLocation } from 'react-router';
import { GuideShopping, estVueGuide } from '../components/shopping/GuideShopping';
import { Vitrine } from '../components/shopping/Vitrine';
import { PageMarque } from '../components/shopping/PageMarque';
import { marqueParId } from '../data/marques';

export function Shopping({ actif }: { actif: boolean }) {
  const { pathname } = useLocation();
  // Quand un autre onglet est devant, Shopping garde son adresse (comme Explorer) : on retrouve sa page telle
  // quelle, avec ce qu'on était en train d'écrire dans Ma liste.
  const [chemin, setChemin] = useState(pathname);
  if (actif && pathname !== chemin) setChemin(pathname);
  const [, racine, page, id] = (actif ? pathname : chemin).split('/');
  if (racine === 'shopping' && page === 'guide') return <GuideShopping vue={estVueGuide(id) ? id : undefined} />;
  const marque = racine === 'shopping' && page === 'marque' && id ? marqueParId(id) : undefined;
  if (marque) return <PageMarque m={marque} />;
  return <Vitrine />;
}
