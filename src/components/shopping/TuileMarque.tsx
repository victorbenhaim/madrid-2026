// La tuile d'une marque : son vrai logo sur fond blanc, dans les deux thèmes, comme une icône d'app.
// Sans logo, le nom de la marque s'écrit dans la tuile. Le logo est décoratif (alt vide) : le nom est écrit à côté.
import type { MarqueVitrine } from '../../data/marques';

/** Encre fixe : la tuile reste blanche en thème sombre, son texte doit rester foncé. */
const ENCRE_TUILE = '#16181d';

export function TuileMarque({ m, hauteur, largeur = '100%', rayon = 18 }: { m: MarqueVitrine; hauteur: number; largeur?: number | string; rayon?: number }) {
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden bg-white shadow-[0_0_0_0.5px_rgb(0_0_0/0.08),0_1px_3px_rgb(0_0_0/0.10)]"
      style={{ width: largeur, height: hauteur, borderRadius: rayon }}>
      {m.logo
        ? <img src={m.logo.url} alt="" draggable={false} className="max-h-[52%] max-w-[80%] object-contain" style={m.foncer ? { filter: 'brightness(0)' } : undefined} />
        : <span className="px-1.5 text-center font-bold leading-[1.05] tracking-[-0.02em]" style={{ color: ENCRE_TUILE, fontSize: Math.max(11, Math.min(17, hauteur / 4.4)) }}>{m.nom}</span>}
    </span>
  );
}
