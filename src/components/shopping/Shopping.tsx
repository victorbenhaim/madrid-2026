// Conseils › Shopping : une chose par écran, choisie en haut (ma liste, les tenues du styliste, les boutiques,
// à acheter, pour toi).
// Le dernier onglet ouvert est gardé sur l'iPhone.
import { Segments } from '../Segments';
import { useStockage } from '../../lib/stockage';
import { MaListe } from './MaListe';
import { Boutiques } from './Boutiques';
import { AAcheter } from './AAcheter';
import { PourToi } from './PourToi';
import { Tenues } from './Tenues';

type Vue = 'liste' | 'tenues' | 'boutiques' | 'tendances' | 'toi';

export function Shopping() {
  const [vue, setVue] = useStockage<Vue>('shopping-vue', 'liste');
  return (
    <div>
      <div className="mx-[var(--marge)] mb-6">
        <Segments<Vue> libelle="Shopping" valeur={vue} onChange={setVue}
          choix={[{ id: 'liste', nom: 'Ma liste' }, { id: 'tenues', nom: 'Tenues' }, { id: 'boutiques', nom: 'Boutiques' }, { id: 'tendances', nom: 'À acheter' }, { id: 'toi', nom: 'Pour toi' }]} />
      </div>
      {vue === 'liste' ? <MaListe /> : vue === 'tenues' ? <Tenues voirTendances={() => setVue('tendances')} /> : vue === 'boutiques' ? <Boutiques /> : vue === 'tendances' ? <AAcheter /> : <PourToi voirListe={() => setVue('liste')} />}
    </div>
  );
}
