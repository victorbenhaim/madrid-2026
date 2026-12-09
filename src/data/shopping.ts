// Shopping : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :
// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.
import type { Tendance, CouleurSaison, Marque, FaitShopping, ComparaisonPrix, Source, Indispensable, Buzz, FicheMarque } from './types';

export const TENDANCES: Tendance[] = [
 {
  "id": "costume-ajuste",
  "titre": "Le costume ajusté",
  "quoi": "Après des saisons d'oversize, le costume revient, plus près du corps, avec des épaules plus nettes. Deux ou trois pièces, pantalon à pinces, souvent avec une cravate.",
  "commentLePorter": "Prends un costume gris ou marine en laine, ajusté sans serrer. À Madrid, mets un col roulé fin dessous ; à Tel Aviv, porte la veste seule sur un jean, avec des baskets en cuir.",
  "pieces": [
   "costume deux pièces ajusté",
   "pantalon à pinces",
   "costume à fines rayures",
   "gants en cuir",
   "sac porte-documents"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "The Impression",
    "url": "https://theimpression.com/the-fall-2026-mens-season-overview/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "grand-manteau",
  "titre": "Le grand manteau",
  "quoi": "Le manteau long et bien coupé est la pièce clé de la saison, surtout à Paris. On le voit en camel, en marine ou en noir, porté sur un jean un peu usé.",
  "commentLePorter": "Choisis un manteau en laine camel ou marine qui couvre les cuisses, sur un pull et un jean : parfait à Madrid entre 1 et 12 °C. À Tel Aviv, il ne sortira que les soirs frais, donc évite les laines trop épaisses.",
  "pieces": [
   "manteau long en laine camel",
   "manteau long marine ou noir",
   "jean un peu usé"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Associated Press (via KSAT)",
    "url": "https://www.ksat.com/entertainment/2026/01/25/paris-mens-fashion-week-in-5-trends-rebuilt-tailoring-quiet-craft-and-clothes-built-to-last/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "cuir-partout",
  "titre": "Le cuir partout",
  "quoi": "Le cuir s'impose, parfois de la tête aux pieds, chez Saint Laurent ou Hermès. Il quitte aussi le noir pour le fauve, le camel et le marron doux.",
  "commentLePorter": "Une seule pièce suffit : un blouson court en cuir marron, ou effet cuir pour un petit budget. Avec un col roulé et une écharpe à Madrid ; sur un simple t-shirt à Tel Aviv.",
  "pieces": [
   "blouson court en cuir",
   "surchemise en cuir",
   "blazer en cuir",
   "gants en cuir fauve"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Lyst",
    "url": "https://www.lyst.com/stories/mens-fashion-week-fw-26-trends/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "TimesLIVE",
    "url": "https://www.timeslive.co.za/lifestyle/2026-07-06-autumnwinter-2026-menswear-is-all-about-intent/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "mouton-fausse-fourrure",
  "titre": "Mouton et fausse fourrure",
  "quoi": "La fausse fourrure et le mouton retourné réchauffent les tenues : gros cols, étoles, poignets et blousons doublés. On en a vu chez Louis Vuitton, Dior et Saint Laurent.",
  "commentLePorter": "Le plus simple : un blouson aviateur à col en mouton, vrai ou synthétique. Il tient chaud à Madrid et reste assez léger pour l'hiver de Tel Aviv.",
  "pieces": [
   "blouson aviateur à col en mouton",
   "manteau à grand col en fausse fourrure",
   "étole en fausse fourrure"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Out",
    "url": "https://www.out.com/fashion/menswear-trends-fall-winter-2026",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Associated Press (via KSAT)",
    "url": "https://www.ksat.com/entertainment/2026/01/25/paris-mens-fashion-week-in-5-trends-rebuilt-tailoring-quiet-craft-and-clothes-built-to-last/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "grosse-maille",
  "titre": "La grosse maille",
  "quoi": "La maille épaisse est partout : pulls à motif Fair Isle, cardigans douillets, cols roulés en grosse laine, gilets sans manches. Le pull se porte même jeté sur les épaules.",
  "commentLePorter": "Un col roulé épais, crème ou marron, remplace la chemise sous une veste à Madrid. À Tel Aviv, un pull jacquard sur les épaules suffit pour les soirées fraîches.",
  "pieces": [
   "col roulé en grosse laine",
   "pull jacquard Fair Isle",
   "cardigan épais",
   "gilet sans manches en maille"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "The Impression",
    "url": "https://theimpression.com/the-fall-2026-mens-season-overview/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Lyst",
    "url": "https://www.lyst.com/stories/mens-fashion-week-fw-26-trends/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "tartan-carreaux",
  "titre": "Tartan et carreaux",
  "quoi": "Le tartan revient en grand format et en contrastes forts, sur les manteaux et les costumes (Dior, Zegna, AMI). Les carreaux se portent aussi en écharpe, autour du cou.",
  "commentLePorter": "Une seule pièce à carreaux par tenue. Une surchemise en laine fait une veste légère à Tel Aviv ; à Madrid, une écharpe tartan sur un manteau uni.",
  "pieces": [
   "manteau tartan",
   "costume à carreaux",
   "écharpe à carreaux",
   "surchemise à carreaux en laine"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Lyst",
    "url": "https://www.lyst.com/stories/mens-fashion-week-fw-26-trends/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "cravate",
  "titre": "La cravate revient",
  "quoi": "La cravate est revenue sur presque tous les défilés. Elle se porte fine, glissée sous un manteau ou dans le pantalon, souvent de la couleur de la chemise (rouge sur rouge chez Louis Vuitton).",
  "commentLePorter": "Essaie une chemise et une cravate de la même couleur, marron, gris ou marine, sous un pull. C'est habillé sans faire costume, parfait pour un dîner à Madrid.",
  "pieces": [
   "cravate fine unie",
   "chemise de la même couleur que la cravate",
   "pull ou cardigan par-dessus"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Coveteur",
    "url": "https://coveteur.com/tie-trend-fw26",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "chapeaux-casquettes",
  "titre": "Chapeaux et casquettes",
  "quoi": "Le couvre-chef devient le point fort de la tenue : casquette gavroche penchée chez Prada, bonnets en maille duveteuse, casquettes à oreillettes. Paul Smith et Dries Van Noten en ont aussi montré.",
  "commentLePorter": "Prends une casquette gavroche en laine ou un bonnet épais, dans la couleur de ton manteau. Utile les matins froids de Madrid ; à Tel Aviv, la casquette en laine suffit les soirs de pluie.",
  "pieces": [
   "casquette gavroche en laine",
   "bonnet en maille épaisse",
   "casquette à oreillettes"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Out",
    "url": "https://www.out.com/fashion/menswear-trends-fall-winter-2026",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Lyst",
    "url": "https://www.lyst.com/stories/mens-fashion-week-fw-26-trends/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Associated Press (via KSAT)",
    "url": "https://www.ksat.com/entertainment/2026/01/25/paris-mens-fashion-week-in-5-trends-rebuilt-tailoring-quiet-craft-and-clothes-built-to-last/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 }
];

export const COULEURS: CouleurSaison[] = [
 {
  "nom": "Rouge",
  "hex": "#a8202c",
  "sources": [
   {
    "nom": "Numéro",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Hypebeast",
    "url": "https://hypebeast.com/2026/3/rip-quiet-luxury-fw26-runway-fall-2026-trends",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Out",
    "url": "https://www.out.com/fashion/menswear-trends-fall-winter-2026",
    "consulte": "2026-12-09"
   }
  ]
 },
 {
  "nom": "Marron chocolat",
  "hex": "#4a2f23",
  "sources": [
   {
    "nom": "Heuritech",
    "url": "https://heuritech.com/market-reports/fw-26-men-fashion-weeks-report/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Coveteur",
    "url": "https://coveteur.com/tie-trend-fw26",
    "consulte": "2026-12-09"
   }
  ]
 },
 {
  "nom": "Camel",
  "hex": "#c19a6b",
  "sources": [
   {
    "nom": "FashionUnited (DPA)",
    "url": "https://fashionunited.es/noticias/moda/del-jersey-de-cuello-alto-al-bluson-estas-son-las-tendencias-en-moda-masculina-para-otono-e-invierno/2026081750352",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Lyst",
    "url": "https://www.lyst.com/stories/mens-fashion-week-fw-26-trends/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Associated Press (via KSAT)",
    "url": "https://www.ksat.com/entertainment/2026/01/25/paris-mens-fashion-week-in-5-trends-rebuilt-tailoring-quiet-craft-and-clothes-built-to-last/",
    "consulte": "2026-12-09"
   }
  ]
 },
 {
  "nom": "Gris",
  "hex": "#8a8d90",
  "sources": [
   {
    "nom": "The Impression",
    "url": "https://theimpression.com/the-fall-2026-mens-season-overview/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Coveteur",
    "url": "https://coveteur.com/tie-trend-fw26",
    "consulte": "2026-12-09"
   }
  ]
 },
 {
  "nom": "Bleu cobalt",
  "hex": "#0047ab",
  "sources": [
   {
    "nom": "Hypebeast",
    "url": "https://hypebeast.com/2026/3/rip-quiet-luxury-fw26-runway-fall-2026-trends",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Heuritech",
    "url": "https://heuritech.com/market-reports/fw-26-men-fashion-weeks-report/",
    "consulte": "2026-12-09"
   }
  ]
 },
 {
  "nom": "Jaune",
  "hex": "#f2c230",
  "sources": [
   {
    "nom": "Hypebeast",
    "url": "https://hypebeast.com/2026/3/rip-quiet-luxury-fw26-runway-fall-2026-trends",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Out",
    "url": "https://www.out.com/fashion/menswear-trends-fall-winter-2026",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Lyst",
    "url": "https://www.lyst.com/stories/mens-fashion-week-fw-26-trends/",
    "consulte": "2026-12-09"
   }
  ]
 }
];

export const COULEUR_ANNEE: { nom: string; annee: number; sources: Source[] } | null = {
 "nom": "Aqua Splash",
 "annee": 2027,
 "sources": [
  {
   "nom": "FashionUnited",
   "url": "https://fashionunited.com/news/fashion/what-is-pantones-color-of-the-year-2027-meet-aqua-splash/2026120176035",
   "consulte": "2026-12-09"
  },
  {
   "nom": "Creative Boom",
   "url": "https://www.creativeboom.com/news/pantones-colour-of-the-year-for-2027/",
   "consulte": "2026-12-09"
  }
 ]
};

export const MARQUES: Marque[] = [];

export const PRATIQUE_SHOPPING: FaitShopping[] = [];

export const COMPARAISON: ComparaisonPrix | null = null;

/** Relevés le 9 décembre 2026 sur les boutiques en ligne espagnoles (zara.com/es, bershka.com/es, shop.mango.com/es, emestudios.com/es) dans le navigateur de Victor. Les collections changent vite : une pièce peut disparaître ou changer de prix. */
export const INDISPENSABLES: Indispensable[] = [
 {
  "id": "zara-1",
  "marque": "Zara",
  "nom": "Manteau ample 100 % laine",
  "nomBoutique": "ABRIGO RELAXED FIT 100% LANA",
  "prix": 129,
  "url": "https://www.zara.com/es/es/abrigo-relaxed-fit-100-lana-p09621126.html",
  "tendance": "grand-manteau",
  "pourquoi": "La pièce clé de la saison, en pure laine.",
  "consulte": "2026-12-09"
 },
 {
  "id": "mango-2",
  "marque": "Mango",
  "nom": "Manteau croisé en laine",
  "nomBoutique": "Abrigo lana cruzado botones",
  "prix": 119.99,
  "url": "https://shop.mango.com/es/es/p/hombre/abrigos/abrigos/abrigo-lana-cruzado-botones/37047884/57/00",
  "tendance": "grand-manteau",
  "pourquoi": "Le manteau long et croisé, plus habillé.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-3",
  "marque": "Zara",
  "nom": "Blouson court en cuir",
  "nomBoutique": "CAZADORA CROPPED FIT PIEL",
  "prix": 149,
  "url": "https://www.zara.com/es/es/cazadora-cropped-fit-piel-p04720800.html",
  "tendance": "cuir-partout",
  "pourquoi": "Une seule pièce en cuir suffit à faire la tenue.",
  "consulte": "2026-12-09"
 },
 {
  "id": "bershka-4",
  "marque": "Bershka",
  "nom": "Blouson boxy effet cuir",
  "nomBoutique": "CAZADORA BOXY EFECTO PIEL",
  "prix": 39.99,
  "url": "https://www.bershka.com/es/cazadora-boxy-efecto-piel-c0p252950180.html",
  "tendance": "cuir-partout",
  "pourquoi": "Le cuir de la saison, en version petit budget.",
  "consulte": "2026-12-09"
 },
 {
  "id": "eme-5",
  "marque": "Emé Studios",
  "nom": "Veste Sess, couleur fauve",
  "nomBoutique": "Sess Fawn Leather Jacket",
  "prix": 169,
  "url": "https://emestudios.com/es/es/product/sess-fawn-leather-jacket",
  "tendance": "cuir-partout",
  "pourquoi": "Le fauve, la couleur qui remplace le noir cet hiver.",
  "consulte": "2026-12-09"
 },
 {
  "id": "mango-6",
  "marque": "Mango",
  "nom": "Blouson en cuir nappa, col façon mouton amovible",
  "nomBoutique": "Cazadora piel napa cuello borreguito desmontable",
  "prix": 199.99,
  "url": "https://shop.mango.com/es/es/p/hombre/chaquetas/cazadoras/cazadora-piel-napa-cuello-borreguito-desmontable/47091346/30/00",
  "tendance": "mouton-fausse-fourrure",
  "pourquoi": "Le cuir et le col chaud de l’aviateur en une pièce.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-7",
  "marque": "Zara",
  "nom": "Blouson effet cuir doublé sherpa",
  "nomBoutique": "CAZADORA EFECTO PIEL BORREGUILLO",
  "prix": 45.95,
  "url": "https://www.zara.com/es/es/cazadora-efecto-piel-borreguillo-p03548760.html",
  "tendance": "mouton-fausse-fourrure",
  "pourquoi": "L’esprit aviateur sans se ruiner.",
  "consulte": "2026-12-09"
 },
 {
  "id": "bershka-8",
  "marque": "Bershka",
  "nom": "Blouson effet cuir, capuche effet fourrure",
  "nomBoutique": "CAZADORA EFECTO PIEL CAPUCHA PELO",
  "prix": 59.99,
  "url": "https://www.bershka.com/es/cazadora-efecto-piel-capucha-pelo-c0p226931763.html",
  "tendance": "mouton-fausse-fourrure",
  "pourquoi": "La fausse fourrure là où elle se voit : au col.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-9",
  "marque": "Zara",
  "nom": "Pull torsadé 100 % laine, Aaron Levine x Zara",
  "nomBoutique": "JERSEY 100% LANA TRENZAS AARON LEVINE X ZARA",
  "prix": 79.95,
  "url": "https://www.zara.com/es/es/jersey-100-lana-trenzas-aaron-levine-x-zara-p05755374.html",
  "tendance": "grosse-maille",
  "pourquoi": "La grosse maille de la collection signée Aaron Levine.",
  "consulte": "2026-12-09"
 },
 {
  "id": "mango-10",
  "marque": "Mango",
  "nom": "Col roulé 100 % laine mérinos",
  "nomBoutique": "Jersey 100% lana merino cuello alto",
  "prix": 49.99,
  "url": "https://shop.mango.com/es/es/p/hombre/jerseis-y-cardigans/100-lana/jersey-100-lana-merino-cuello-alto/47001384/99/00",
  "tendance": "grosse-maille",
  "pourquoi": "Le col roulé qui remplace la chemise sous une veste.",
  "consulte": "2026-12-09"
 },
 {
  "id": "bershka-11",
  "marque": "Bershka",
  "nom": "Pull jacquard col rond",
  "nomBoutique": "JERSEY CUELLO REDONDO JACQUARD",
  "prix": 35.99,
  "url": "https://www.bershka.com/es/jersey-cuello-redondo-jacquard-c0p247653883.html",
  "tendance": "grosse-maille",
  "pourquoi": "Le motif jacquard de la saison, à petit prix.",
  "consulte": "2026-12-09"
 },
 {
  "id": "eme-12",
  "marque": "Emé Studios",
  "nom": "Pull en maille Selvedge, marine",
  "nomBoutique": "Selvedge Navy Knit Sweater",
  "prix": 85,
  "url": "https://emestudios.com/es/es/product/selvedge-navy-knit-sweater",
  "tendance": "grosse-maille",
  "pourquoi": "Nouveauté de la marque madrilène, en marine.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-13",
  "marque": "Zara",
  "nom": "Écharpe à carreaux",
  "nomBoutique": "BUFANDA CUADROS",
  "prix": 22.95,
  "url": "https://www.zara.com/es/es/bufanda-cuadros-p05875403.html",
  "tendance": "tartan-carreaux",
  "pourquoi": "Les carreaux autour du cou, sur un manteau uni.",
  "consulte": "2026-12-09"
 },
 {
  "id": "eme-14",
  "marque": "Emé Studios",
  "nom": "Blazer à carreaux Ernst",
  "nomBoutique": "Ernst Plaid Blazer",
  "prix": 129,
  "url": "https://emestudios.com/es/es/product/ernst-plaid-blazer",
  "tendance": "tartan-carreaux",
  "pourquoi": "Le tartan sur une veste, la pièce forte de la tenue.",
  "consulte": "2026-12-09"
 },
 {
  "id": "bershka-15",
  "marque": "Bershka",
  "nom": "Blouson zippé à carreaux, à capuche",
  "nomBoutique": "CAZADORA CAPUCHA CREMALLERA CUADROS",
  "prix": 45.99,
  "url": "https://www.bershka.com/es/cazadora-capucha-cremallera-cuadros-c0p247653533.html",
  "tendance": "tartan-carreaux",
  "pourquoi": "Les carreaux en version décontractée.",
  "consulte": "2026-12-09"
 },
 {
  "id": "mango-16",
  "marque": "Mango",
  "nom": "Veste de costume Turín, laine vierge, slim",
  "nomBoutique": "Americana traje Turín 100% lana virgen slim fit",
  "prix": 129.99,
  "url": "https://shop.mango.com/es/es/p/hombre/americanas/traje/americana-traje-turin-100-lana-virgen-slim-fit/47021420/56/00",
  "tendance": "costume-ajuste",
  "pourquoi": "Le costume ajusté de la saison, avec son pantalon assorti.",
  "consulte": "2026-12-09"
 },
 {
  "id": "mango-17",
  "marque": "Mango",
  "nom": "Pantalon de costume Turín, laine vierge, slim",
  "nomBoutique": "Pantalón traje Turín 100% lana virgen slim fit",
  "prix": 69.99,
  "url": "https://shop.mango.com/es/es/p/hombre/pantalones/slim-fit/pantalon-traje-turin-100-lana-virgen-slim-fit/47031420/56/00",
  "tendance": "costume-ajuste",
  "pourquoi": "Le pantalon de la veste Turín.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-18",
  "marque": "Zara",
  "nom": "Veste croisée 100 % laine, Aaron Levine x Zara",
  "nomBoutique": "BLAZER CRUZADA TRAJE 100% LANA AARON LEVINE X ZARA",
  "prix": 119,
  "url": "https://www.zara.com/es/es/blazer-cruzada-traje-100-lana-aaron-levine-x-zara-p06410216.html",
  "tendance": "costume-ajuste",
  "pourquoi": "La veste croisée de la collaboration Aaron Levine.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-19",
  "marque": "Zara",
  "nom": "Cravate 100 % laine",
  "nomBoutique": "CORBATA 100%  LANA",
  "prix": 29.95,
  "url": "https://www.zara.com/es/es/corbata-100--lana-p02241407.html",
  "tendance": "cravate",
  "pourquoi": "La cravate de l’hiver, en laine plutôt qu’en soie.",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-20",
  "marque": "Zara",
  "nom": "Casquette rigide 100 % laine",
  "nomBoutique": "GORRA RÍGIDA LANA 100%",
  "prix": 19.95,
  "url": "https://www.zara.com/es/es/gorra-rigida-lana-100-p00653256.html",
  "tendance": "chapeaux-casquettes",
  "pourquoi": "La casquette en laine, pour les matins froids.",
  "consulte": "2026-12-09"
 }
];

export const BUZZ: Buzz[] = [];

export const EME_STUDIOS: FicheMarque | null = null;
