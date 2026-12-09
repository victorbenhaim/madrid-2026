// Conseils › Shopping : une chose par écran, choisie en haut (ma liste, les boutiques, les tendances, pour toi).
// Le dernier onglet ouvert est gardé sur l'iPhone.
import { Segments } from '../Segments';
import { useStockage } from '../../lib/stockage';
import { MaListe } from './MaListe';
import { Boutiques } from './Boutiques';
import { Tendances } from './Tendances';
import { PourToi } from './PourToi';

type Vue = 'liste' | 'boutiques' | 'tendances' | 'toi';

export function Shopping() {
  const [vue, setVue] = useStockage<Vue>('shopping-vue', 'liste');
  return (
    <div>
      <div className="mx-[var(--marge)] mb-6">
        <Segments<Vue> libelle="Shopping" valeur={vue} onChange={setVue}
          choix={[{ id: 'liste', nom: 'Ma liste' }, { id: 'boutiques', nom: 'Boutiques' }, { id: 'tendances', nom: 'Tendances' }, { id: 'toi', nom: 'Pour toi' }]} />
      </div>
      {vue === 'liste' ? <MaListe /> : vue === 'boutiques' ? <Boutiques /> : vue === 'tendances' ? <Tendances /> : <PourToi />}
    </div>
  );
}
