// La tuile d'une marque : son vrai logo sur fond blanc, dans les deux thèmes, comme une icône d'app.
// Sans logo, le nom de la marque s'écrit dans la tuile. Le logo est décoratif (alt vide) : le nom est écrit à côté.
import type { MarqueVitrine } from '../../data/marques';

/** Encre fixe : la tuile reste blanche en thème sombre, son texte doit rester foncé. */
const ENCRE_TUILE = '#16181d';

export function TuileMarque({ m, hauteur, largeur = '100%', rayon = 18 }: { m: MarqueVitrine; hauteur: number; largeur?: number | string; rayon?: number }) {
  return (
    <span data-sans-logo={m.logo ? undefined : ''} className="@container grid shrink-0 place-items-center overflow-hidden bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.08),0_1px_3px_rgb(0_0_0/0.10)]"
      style={{ width: largeur, height: hauteur, borderRadius: rayon }}>
      {m.logo
        ? <img src={m.logo.url} alt="" draggable={false} className="max-h-[52%] max-w-[80%] object-contain" style={m.foncer ? { filter: 'brightness(0)' } : undefined} />
        // Le nom est déjà écrit à côté de la tuile (VoiceOver ne le lit qu'une fois). Sa taille suit la largeur de la
        // tuile (15 % : « Springfield », le plus long mot sans logo, tient dans la tuile de 84 px de la page de marque).
        : <span aria-hidden className="px-1.5 text-center font-bold leading-[1.05] tracking-[-0.02em]" style={{ color: ENCRE_TUILE, fontSize: `max(10px, min(${Math.max(11, Math.min(17, hauteur / 4.4))}px, 15cqi))` }}>{m.nom}</span>}
    </span>
  );
}
