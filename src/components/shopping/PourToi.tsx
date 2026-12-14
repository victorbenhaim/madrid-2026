// « Pour toi » : tes tailles (gardées sur l'iPhone), la cabine d'essayage, où l'Espagne vaut le coup (et ton
// budget réparti), ce qu'il faut savoir pour acheter à Madrid, et les marques espagnoles. Une phrase par sujet ;
// le détail et les sources s'ouvrent d'un toucher.
import { useNavigate } from 'react-router';
import { ChevronRight, Luggage, Receipt } from 'lucide-react';
import { useStockage } from '../../lib/stockage';
import { CLE_TAILLES, type Tailles } from '../../lib/shopping';
import { MARQUES, PRATIQUE_SHOPPING } from '../../data/shopping';
import { VOLS } from '../../data/sejour';
import { PiedSource } from '../PiedSource';
import { Depliable } from './Depliable';
import { EnCabine } from './Cabine';
import { OuAcheter } from './OuAcheter';

const titre = 'mb-2 text-titre-3 font-bold tracking-[-0.02em]';
const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';
const CHAMPS: [keyof Tailles, string, string][] = [['haut', 'Haut', 'M, 50…'], ['bas', 'Pantalon', '40, 32/32…'], ['chaussures', 'Chaussures', '43'], ['manteau', 'Manteau', 'L, 52…']];

export function PourToi({ voirListe }: { voirListe: () => void }) {
  const naviguer = useNavigate();
  const [tailles, setTailles] = useStockage<Tailles>(CLE_TAILLES, { haut: '', bas: '', chaussures: '', manteau: '' });
  const retour = VOLS[1];
  return (
    <div className="space-y-8">
      <section className="mx-[var(--marge)]">
        <h2 className={titre}>Mes tailles</h2>
        <div className="grid grid-cols-2 gap-2">
          {CHAMPS.map(([cle, nom, exemple]) => (
            <label key={cle} className="rounded-carte bg-surface px-3 py-2.5 shadow-carte">
              <span className="text-note font-semibold text-encre-2">{nom}</span>
              <input value={tailles[cle]} onChange={(e) => setTailles({ ...tailles, [cle]: e.target.value })} placeholder={exemple} enterKeyHint="done"
                className="mt-0.5 block w-full bg-transparent text-titre-3 font-bold outline-none placeholder:font-normal placeholder:text-encre-3" />
            </label>
          ))}
        </div>
        <p className="mx-1 mt-2 text-note text-encre-2">Gardées sur cet iPhone, à portée de main en cabine. Chez Zara, ce sont les mêmes tailles qu’en Israël.</p>
      </section>

      <EnCabine tailles={tailles} />

      <OuAcheter voirListe={voirListe} />

      <section className="mx-[var(--marge)]">
        <h2 className={titre}>Bon à savoir</h2>
        <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
          {retour ? (
            <li className={`flex gap-3 px-4 py-3.5 ${ligne}`}>
              <Luggage aria-hidden size={20} className="mt-0.5 shrink-0 text-ligne-texte" />
              <p className="text-legende leading-[1.4]"><b className="font-semibold">Ta valise du retour. </b><span className="text-encre-2">Ton billet : {retour.bagages.soute.toLowerCase()} et un {retour.bagages.cabine.toLowerCase()}. Garde de la place.</span></p>
            </li>
          ) : null}
          <li className={ligne}>
            <button type="button" onClick={() => naviguer('/conseils/detaxe')} className="flex w-full gap-3 px-4 py-3.5 text-left">
              <Receipt aria-hidden size={20} className="mt-0.5 shrink-0 text-ligne-texte" />
              <span className="min-w-0 flex-1 text-legende leading-[1.4]"><b className="font-semibold">Ton suivi de la détaxe. </b><span className="text-encre-2">Tes achats détaxés, et le rappel du 22 au terminal 1.</span></span>
              <ChevronRight aria-hidden size={18} className="mt-0.5 shrink-0 text-encre-3" />
            </button>
          </li>
          {PRATIQUE_SHOPPING.map((f) => (
            <Depliable key={f.id} titre={f.titre} bref={f.enBref ?? undefined}>
              <p className="text-legende leading-[1.45]">{f.fait}</p>
              {f.aConfirmer ? <p className="mt-1 text-note text-encre-2">{f.aConfirmer}</p> : null}
              <PiedSource statut={f.statut} sources={f.sources} />
            </Depliable>
          ))}
        </ul>
      </section>

      {MARQUES.length ? (
        <section className="mx-[var(--marge)]">
          <h2 className={titre}>Les marques espagnoles</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {MARQUES.map((m) => (
              <Depliable key={m.id} bref={m.style}
                titre={<span className="flex items-baseline justify-between gap-3"><span>{m.nom}</span><span className="num shrink-0 text-note font-semibold text-encre-2">{m.gamme}</span></span>}>
                {m.pourToi ? <p className="text-legende leading-[1.45]">{m.pourToi}</p> : null}
                {m.exemplePrix ? <p className="mt-1.5 text-note text-encre-2">{m.exemplePrix}</p> : null}
                {m.lieuIds[0] ? (
                  <button type="button" onClick={() => naviguer(`/explorer/${m.lieuIds[0]}`)}
                    className="mt-2 inline-flex min-h-11 items-center gap-1 rounded-bouton bg-surface-2 px-3.5 text-legende font-semibold text-ligne-texte shadow-[inset_0_0_0_1px_var(--filet)]">
                    Le magasin à Madrid <ChevronRight aria-hidden size={17} />
                  </button>
                ) : m.adresse ? <p className="mt-1.5 text-note text-encre-2">À Madrid : {m.adresse}</p> : null}
                <PiedSource statut={m.statut} sources={m.sources} />
              </Depliable>
            ))}
          </ul>
          <p className="mx-1 mt-2 text-note text-encre-2">Touche une marque pour son style, ses prix et son magasin.</p>
        </section>
      ) : null}
    </div>
  );
}
