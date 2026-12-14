// Contrôle segmenté façon iOS : la pastille glisse d'un choix à l'autre (ressort sans rebond).
// Largeurs égales quand tout tient ; sinon un mot long garde sa largeur et les autres se partagent
// le reste (minmax(max-content, 1fr)). À 5 choix, le texte passe à 13 px, la taille d'iOS.
// Sous 375 px (petit iPhone avec le zoom d'affichage), le texte rétrécit avec la barre (unités cqi).
import { motion } from 'motion/react';
import { useId } from 'react';

export function Segments<T extends string>({ choix, valeur, onChange, libelle }: {
  choix: { id: T; nom: string }[];
  valeur: T;
  onChange: (v: T) => void;
  libelle: string;
}) {
  const id = useId();
  return (
    <div role="tablist" aria-label={libelle} className="@container grid rounded-[11px] bg-[var(--gris-ui)] p-[3px]" style={{ gridTemplateColumns: `repeat(${choix.length}, minmax(max-content, 1fr))` }}>
      {choix.map((c) => {
        const actif = c.id === valeur;
        return (
          <button key={c.id} type="button" role="tab" aria-selected={actif} onClick={() => onChange(c.id)}
            className={`relative min-h-11 whitespace-nowrap rounded-segment px-[clamp(3px,1.75cqi,6px)] ${choix.length >= 5 ? 'text-[length:clamp(11px,3.9cqi,13px)]' : 'text-[length:clamp(11px,4.2cqi,14px)]'} font-semibold transition-colors duration-200 ${actif ? 'text-encre' : 'text-encre-2'}`}>
            {actif ? (
              <motion.span layoutId={`pastille-${id}`} className="absolute inset-0 rounded-segment bg-surface shadow-[0_1px_3px_rgb(0_0_0/0.12),0_0_0_0.5px_rgb(0_0_0/0.04)]"
                transition={{ type: 'spring', bounce: 0, duration: 0.35 }} />
            ) : null}
            <span className="relative">{c.nom}</span>
          </button>
        );
      })}
    </div>
  );
}
