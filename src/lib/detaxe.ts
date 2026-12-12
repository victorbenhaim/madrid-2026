// Les achats détaxés notés par Victor (gardés sur l'iPhone, clé « detaxe »). Ce suivi fait foi : un article de
// « Ma liste » est détaxé quand son achat y figure, sous l'identifiant « liste-<article> ».
export interface AchatDetaxe { id: string; magasin: string; montant: number; der: boolean }

export const CLE_DETAXE = 'detaxe';
export const idDansLeSuivi = (articleId: string) => `liste-${articleId}`;

/** Les achats qui comptent : ceux notés à la main, et ceux de la liste encore cochés comme achetés. */
export function achatsDuSuivi(achats: AchatDetaxe[], articles: { id: string; achete: boolean }[]): AchatDetaxe[] {
  const achetes = new Set(articles.filter((a) => a.achete).map((a) => idDansLeSuivi(a.id)));
  return achats.filter((x) => !x.id.startsWith('liste-') || achetes.has(x.id));
}
