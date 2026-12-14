// Shopping › le guide : une chose par écran, choisie en haut (ma liste, les tenues du styliste, les boutiques,
// à acheter, pour toi). Depuis le 15/12, c'est une page de l'onglet Shopping : /shopping/guide/<vue>.
// L'adresse dit l'onglet ouvert ; sans onglet dans l'adresse, le dernier ouvert (gardé sur l'iPhone).
import { useNavigate } from 'react-router';
import { ChevronLeft } from 'lucide-react';
import { Segments } from '../Segments';
import { EnTete } from '../EnTete';
import { useStockage } from '../../lib/stockage';
import { MaListe } from './MaListe';
import { Boutiques } from './Boutiques';
import { AAcheter } from './AAcheter';
import { PourToi } from './PourToi';
import { Tenues } from './Tenues';

export type VueGuide = 'liste' | 'tenues' | 'boutiques' | 'tendances' | 'toi';
const VUES: { id: VueGuide; nom: string }[] = [{ id: 'liste', nom: 'Ma liste' }, { id: 'tenues', nom: 'Tenues' }, { id: 'boutiques', nom: 'Boutiques' }, { id: 'tendances', nom: 'À acheter' }, { id: 'toi', nom: 'Pour toi' }];
export const estVueGuide = (v: string | undefined): v is VueGuide => VUES.some((x) => x.id === v);

export function GuideShopping({ vue: vueAdresse }: { vue?: VueGuide }) {
  const naviguer = useNavigate();
  const [gardee, setGardee] = useStockage<VueGuide>('shopping-vue', 'liste');
  const vue = vueAdresse ?? gardee;
  const choisir = (v: VueGuide) => { setGardee(v); naviguer(`/shopping/guide/${v}`, { replace: true }); };
  return (
    <div>
      <div className="px-2 pt-1">
        <button type="button" onClick={() => naviguer('/shopping')} className="inline-flex min-h-11 items-center gap-0.5 pr-3 text-legende font-semibold text-ligne-texte">
          <ChevronLeft aria-hidden size={22} /> Shopping
        </button>
      </div>
      <EnTete titre="Ton guide shopping" />
      <div className="mx-[var(--marge)] mb-6 mt-4">
        <Segments<VueGuide> libelle="Shopping" valeur={vue} onChange={choisir} choix={VUES} />
      </div>
      {vue === 'liste' ? <MaListe /> : vue === 'tenues' ? <Tenues voirTendances={() => choisir('tendances')} /> : vue === 'boutiques' ? <Boutiques />
        : vue === 'tendances' ? <AAcheter /> : <PourToi voirListe={() => choisir('liste')} />}
    </div>
  );
}
