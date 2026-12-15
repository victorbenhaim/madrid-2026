// Shopping : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :
// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.
import type { Tendance, CouleurSaison, Marque, FaitShopping, ComparaisonPrix, Source, Indispensable, Buzz, FicheMarque, RegleCabine, TailleMarque, ComparaisonMarques, MarqueIsrael, Statut } from './types';

export const TENDANCES: Tendance[] = [
 {
  "id": "casual-blouson",
  "titre": "Le blouson court (bomber)",
  "quoi": "Le blouson qui s'arrête à la taille est une pièce forte de l'hiver. On le voit en nylon, en daim, en laine ou à carreaux.",
  "commentLePorter": "Un bomber noir ou marine sur un pull en maille, avec un jean droit et tes baskets.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "FashionUnited Allemagne (DPA), « Herbst und Winter: Das sind die Trends in der Männermode » (17/08/2026)",
    "url": "https://fashionunited.de/nachrichten/mode/herbst-und-winter-das-sind-die-trends-in-der-mannermode/2026081768112",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Apparel Resources, « Bomber jacket grows » (26/09/2026)",
    "url": "https://apparelresources.com/fashion-news/trends/bomber-jacket-grows/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "TimesLive, « Autumn/winter 2026 menswear is all about intent » (06/07/2026)",
    "url": "https://www.timeslive.co.za/lifestyle/2026-07-06-autumnwinter-2026-menswear-is-all-about-intent/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-veste-travail",
  "titre": "La veste de travail",
  "quoi": "La veste de travail (« chore jacket ») est droite et carrée, avec de grandes poches. Elle remplace parfois le manteau en laine.",
  "commentLePorter": "Ouverte sur un sweat ou un pull fin, avec un jean ; ajoute un manteau les soirs froids.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Apparel Resources, « Chore coats lead workwear-inspired outerwear » (31/08/2026)",
    "url": "https://apparelresources.com/fashion-news/trends/chore-coats-lead-workwear-inspired-outerwear-fall-winter-2026/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Shortlist, « Autumn's most wearable menswear trends » (18/08/2026)",
    "url": "https://www.shortlist.com/style/as-a-36-year-old-father-who-needs-both-style-and-comfort-these-are-autumns-most-wearable-menswear-trends",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Hypebeast, « RIP Quiet Luxury: FW26 Wants to Be Seen » (20/03/2026)",
    "url": "https://hypebeast.com/2026/3/rip-quiet-luxury-fw26-runway-fall-2026-trends",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-survetement-retro",
  "titre": "La veste de survêtement rétro",
  "quoi": "La veste de survêtement zippée sort du sport. Les défilés la portent sur une chemise, ou en ensemble avec le pantalon.",
  "commentLePorter": "Une seule pièce sport à la fois : la veste à bandes sur une chemise blanche et un jean droit.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Numéro, « 11 trends spotted at the fall-winter 2026-2027 men's fashion week » (06/02/2026, mis à jour le 31/08/2026)",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "TimesLive, « Autumn/winter 2026 menswear is all about intent » (06/07/2026)",
    "url": "https://www.timeslive.co.za/lifestyle/2026-07-06-autumnwinter-2026-menswear-is-all-about-intent/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-polo-maille",
  "titre": "Le polo en maille",
  "quoi": "Le polo tricoté remplace le pull classique. Il est léger et se porte seul ou par-dessus un t-shirt.",
  "commentLePorter": "Un polo en laine rentré dans un jean droit, avec un blouson ou une veste de travail par-dessus.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "END. (magasin), « The Fall Knitwear Report 2026 » (07/10/2026)",
    "url": "https://www.endclothing.com/blogs/features/the-fall-knitwear-report-2026",
    "consulte": "2026-12-09"
   },
   {
    "nom": "TimesLive, « Autumn/winter 2026 menswear is all about intent » (06/07/2026)",
    "url": "https://www.timeslive.co.za/lifestyle/2026-07-06-autumnwinter-2026-menswear-is-all-about-intent/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-jean-droit",
  "titre": "Le jean droit",
  "quoi": "Sur les défilés, le jean revient à une jambe droite, brut ou un peu délavé. Le très large perd du terrain.",
  "commentLePorter": "Un jean droit bleu brut ou bleu moyen, avec le blouson, le polo ou la veste de travail.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "FashionUnited, « Men's denim FW26 highlights » (28/02/2026)",
    "url": "https://fashionunited.com/news/fashion/mens-denim-fw26-highlights-dior-homme-juun-j-dsquared2-and-more/2026022870732",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited Allemagne (DPA), « Herbst und Winter: Das sind die Trends in der Männermode » (17/08/2026)",
    "url": "https://fashionunited.de/nachrichten/mode/herbst-und-winter-das-sind-die-trends-in-der-mannermode/2026081768112",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-rouge",
  "titre": "Le rouge",
  "quoi": "Le rouge est la couleur forte de l'hiver, du rouge vif au rouge vin. Il prend la place du marron et du bordeaux des saisons passées.",
  "commentLePorter": "Une seule pièce rouge par tenue, par exemple un pull, avec un jean et une veste neutre.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Numéro, « 11 trends spotted at the fall-winter 2026-2027 men's fashion week » (06/02/2026, mis à jour le 31/08/2026)",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Hypebeast, « RIP Quiet Luxury: FW26 Wants to Be Seen » (20/03/2026)",
    "url": "https://hypebeast.com/2026/3/rip-quiet-luxury-fw26-runway-fall-2026-trends",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited Allemagne (DPA), « Herbst und Winter: Das sind die Trends in der Männermode » (17/08/2026)",
    "url": "https://fashionunited.de/nachrichten/mode/herbst-und-winter-das-sind-die-trends-in-der-mannermode/2026081768112",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-velours-cotele",
  "titre": "Le velours côtelé",
  "quoi": "Les matières qu'on a envie de toucher reviennent : velours côtelé, velours, grosse laine. Chez Zara, le côtelé se trouve en pantalon, en surchemise et en veste.",
  "commentLePorter": "Un pantalon droit en velours côtelé à la place du jean, avec un pull en maille et des baskets.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "FashionUnited Allemagne (DPA), « Herbst und Winter: Das sind die Trends in der Männermode » (17/08/2026)",
    "url": "https://fashionunited.de/nachrichten/mode/herbst-und-winter-das-sind-die-trends-in-der-mannermode/2026081768112",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Shortlist, « Autumn's most wearable menswear trends » (18/08/2026)",
    "url": "https://www.shortlist.com/style/as-a-36-year-old-father-who-needs-both-style-and-comfort-these-are-autumns-most-wearable-menswear-trends",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "casual": true
 },
 {
  "id": "casual-outdoor",
  "titre": "La veste outdoor des années 90",
  "quoi": "Le vêtement technique de montagne, façon années 90, quitte la montagne pour la ville. Une seule source datée de 2026 le dit clairement.",
  "commentLePorter": "Une doudoune ou une veste avec polaire sur un sweat et un jean : pratique pour marcher toute la journée à Madrid.",
  "pieces": [],
  "ouChercher": [],
  "sources": [
   {
    "nom": "FashionUnited España, « Estas son las tendencias que arrasarás en las tiendas este Otoño/Invierno 2026 » (06/08/2026)",
    "url": "https://fashionunited.es/noticias/moda/estas-son-las-tendencias-que-arrasaras-en-las-tiendas-este-otono-invierno-2026/2026080650241",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Numéro, accessoires utilitaires seulement (06/02/2026, mis à jour le 31/08/2026)",
    "url": "https://numero.com/en/fashion/fashion-week-en/11-trends-spotted-at-the-fall-winter-2026-2027-mens-fashion-week/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Ape to Gentleman, « 10 Men's Jacket & Coat Trends … Fall/Winter 2026 » (non daté)",
    "url": "https://www.apetogentleman.com/mens-jacket-trends-fall-winter/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer",
  "casual": true
 },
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
 },
 {
  "id": "chaussures-baskets-fines",
  "titre": "Les baskets fines à profil bas",
  "quoi": "Semelle fine, silhouette basse et rétro, esprit football en salle (futsal) et années 70 : elles remplacent les grosses semelles.",
  "commentLePorter": "Choisis un modèle bas à semelle fine : la Handball Spezial grise d’adidas, présentée comme une évolution de la Samba, la PUMA Speedcat OG ou l’Onitsuka Tiger MEXICO 66 (la marque n’a pas de boutique à Madrid).",
  "pieces": [
   "adidas Handball Spezial",
   "PUMA Speedcat OG",
   "Onitsuka Tiger MEXICO 66",
   "adidas Japan"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Ape to Gentleman : 6 tendances de baskets homme, automne-hiver 2026",
    "url": "https://www.apetogentleman.com/sneaker-trends-fall-winter/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Marie Claire España : mocassins, bottes et chaussures AH 2026-27 (27/09/2026)",
    "url": "https://www.marie-claire.es/moda/mocasines-botas-zapatos-tendencia-otono-invierno-2026-27.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Sneakerjagers : tendances baskets de l’automne 2026 (28/10/2026)",
    "url": "https://www.sneakerjagers.com/en/n/sneaker-trends-fall-2026/8086",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Canarias en Red (Diario de Avisos) : six tendances de baskets cet hiver (26/11/2026)",
    "url": "https://diariodeavisos.elespanol.com/canariasenred/seis-tendencias-en-zapatillas-que-se-van-a-ver-este-invierno/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trendencias : adidas Handball Spezial grise en velours (01/09/2026)",
    "url": "https://www.trendencias.com/sneakers/adidas-se-cuela-oficina-sus-nuevas-zapatillas-retro-vestir-color-gris-terciopelo-elegantes-que-cualquier-samba",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "chaussures-daim-marron-bordeaux",
  "titre": "Le daim marron et bordeaux",
  "quoi": "Le marron (chocolat, tabac, expresso) remplace le blanc, le gris et le noir ; le bordeaux sert d’accent. Les matières sont chaudes : daim, velours, tweed.",
  "commentLePorter": "Une basket marron chocolat, en daim ou en velours, comme la New Balance 530 chocolat ou la HOFF Bridget Velvet Chocolate ; ou une paire bordeaux pour la touche de couleur.",
  "pieces": [
   "New Balance 530 chocolat",
   "adidas Tokyo noisette",
   "HOFF Bridget Velvet Chocolate",
   "adidas Samba « Earth Strata »",
   "baskets en daim bordeaux"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Ape to Gentleman : 6 tendances de baskets homme, automne-hiver 2026",
    "url": "https://www.apetogentleman.com/sneaker-trends-fall-winter/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Sneakerjagers : tendances baskets de l’automne 2026 (28/10/2026)",
    "url": "https://www.sneakerjagers.com/en/n/sneaker-trends-fall-2026/8086",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Marie Claire España : baskets tendance AH 2026-27 (25/08/2026)",
    "url": "https://www.marie-claire.es/moda/zapatillas-tendencia-otono-invierno-2026-27.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Canarias en Red (Diario de Avisos) : six tendances de baskets cet hiver (26/11/2026)",
    "url": "https://diariodeavisos.elespanol.com/canariasenred/seis-tendencias-en-zapatillas-que-se-van-a-ver-este-invierno/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Complex : les baskets de l’automne 2026 (23/09/2026)",
    "url": "https://www.complex.com/sneakers/a/victor-deng/best-sneakers-to-buy-for-fall-2026",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trendencias : baskets couleur café (09/12/2026)",
    "url": "https://www.trendencias.com/shopping/zapatillas-color-cafe-elegantes-para-llevar-vaqueros-vestidos-pantalones-diciembre-2026",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "chaussures-runners-retro-trail",
  "titre": "Les runners rétro et le trail",
  "quoi": "Les chaussures de course des années 2000 (mesh, renforts argentés, amorti visible) et les baskets de trail, souvent imperméables (GORE-TEX), se portent en ville.",
  "commentLePorter": "Côté rétro, la Nike Zoom Vomero 5 ou l’ASICS GEL-KAYANO 14 ; pour la pluie, une version GORE-TEX, comme la Salomon XT-6 GORE-TEX.",
  "pieces": [
   "Nike Zoom Vomero 5",
   "ASICS GEL-KAYANO 14",
   "New Balance 1906R",
   "Salomon XT-6",
   "Nike ACG Zegama Hike"
  ],
  "ouChercher": [],
  "sources": [
   {
    "nom": "Ape to Gentleman : 6 tendances de baskets homme, automne-hiver 2026",
    "url": "https://www.apetogentleman.com/sneaker-trends-fall-winter/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Canarias en Red (Diario de Avisos) : six tendances de baskets cet hiver (26/11/2026)",
    "url": "https://diariodeavisos.elespanol.com/canariasenred/seis-tendencias-en-zapatillas-que-se-van-a-ver-este-invierno/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Nike Espagne : Zoom Vomero 5",
    "url": "https://www.nike.com/es/t/zoom-vomero-5-zapatillas-C4sLLb/BV1358-003",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Complex : les baskets de l’automne 2026 (23/09/2026)",
    "url": "https://www.complex.com/sneakers/a/victor-deng/best-sneakers-to-buy-for-fall-2026",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Sneakerjagers : tendances baskets de l’automne 2026 (28/10/2026)",
    "url": "https://www.sneakerjagers.com/en/n/sneaker-trends-fall-2026/8086",
    "consulte": "2026-12-14"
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

export const MARQUES: Marque[] = [
 {
  "id": "zara",
  "nom": "Zara",
  "groupe": "Inditex",
  "style": "La marque phare d'Inditex : tendances du moment, basiques et collaborations (Zara / Kolor, Aaron Levine au menu homme).",
  "gamme": "€€",
  "exemplePrix": "Pulls homme de 27,95 € (pull regular fit basique) à 129 € (pull 100 % cachemire), jean slim basique à 25,95 € ; relevé le 9 décembre sur zara.com/es.",
  "pourToi": "Ta marque de base : sur 6 articles identiques comparés le 9 décembre, Zara Israël est en moyenne 84 % plus cher qu'ici.",
  "lieuIds": [
   "zara-gran-via-34",
   "zara-preciados-18",
   "zara-plaza-de-espana-19",
   "zara-serrano-23",
   "zara-fuencarral-126"
  ],
  "adresse": "Gran Vía 34, 28013 Madrid (autres magasins : Preciados 18, Plaza de España 19, Serrano 23, Fuencarral 126-128)",
  "sources": [
   {
    "nom": "Zara Espagne, pulls homme (prix)",
    "url": "https://www.zara.com/es/es/hombre-punto-l681.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Espagne, jeans homme (prix)",
    "url": "https://www.zara.com/es/es/hombre-jeans-l659.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara (localisateur de magasins) (lieu zara-gran-via-34)",
    "url": "https://www.zara.com/es/en/stores-locator/zara-madrid-gran-via-s57",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Inditex, nos marques",
    "url": "https://www.inditex.com/itxcomweb/es/es/marcas",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "massimo-dutti",
  "nom": "Massimo Dutti",
  "groupe": "Inditex",
  "style": "Le versant classique et chic d'Inditex, avec beaucoup de laine, de mérinos et de cachemire.",
  "gamme": "€€",
  "exemplePrix": "Pulls et cardigans homme de 39,95 € à 169 € (polo 100 % cachemire) ; relevé le 9 décembre sur massimodutti.com/es.",
  "pourToi": "Si tu aimes Zara mais veux des matières plus nobles pour l'hiver, sans changer de groupe.",
  "lieuIds": [
   "massimo-dutti-goya-67"
  ],
  "adresse": "Calle de Goya 67, 28001 Madrid",
  "sources": [
   {
    "nom": "Massimo Dutti Espagne, pulls homme (prix)",
    "url": "https://www.massimodutti.com/es/hombre/jerseis-n1384",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement (lieu massimo-dutti-goya-67)",
    "url": "https://www.google.com/maps/place/Massimo+Dutti/@40.4251565,-3.6795747,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228a4e9f471d1:0x93183d64619b38a!8m2!3d40.4251565!4d-3.6795747!16s%2Fg%2F1tmkm8ng?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes, Massimo Dutti déménage au 67 Goya (lieu massimo-dutti-goya-67)",
    "url": "https://www.modaes.com/empresa/massimo-dutti-se-mueve-en-goya-se-traslada-al-67-para-ganar-superficie",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Massimo Dutti Paper, Goya 67 (lieu massimo-dutti-goya-67)",
    "url": "https://social.massimodutti.com/paper/move-on-goya-67",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Inditex, nos marques",
    "url": "https://www.inditex.com/itxcomweb/es/es/marcas",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "pull-and-bear",
  "nom": "Pull&Bear",
  "groupe": "Inditex",
  "style": "Décontracté et streetwear, avec des licences (NHL, Disney x F1, Dickies).",
  "gamme": "€",
  "exemplePrix": "Pulls homme de 19,99 € (pull côtelé) à 45,99 € (pull à capuche Dickies), la plupart entre 25,99 € et 35,99 € ; polo en laine en collaboration à 89,99 € ; quelques modèles en promotion ; relevé le 9 décembre sur pullandbear.com/es.",
  "pourToi": "Pour les pulls graphiques et sous licence, presque tous sous 50 €.",
  "lieuIds": [
   "pull-and-bear-gran-via-32"
  ],
  "adresse": "Gran Vía 32, 28013 Madrid",
  "sources": [
   {
    "nom": "Pull&Bear Espagne, pulls homme (prix)",
    "url": "https://www.pullandbear.com/es/hombre/ropa/punto/jerseis-n6378",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement (lieu pull-and-bear-gran-via-32)",
    "url": "https://www.google.com/maps/place/Pull%26Bear/@40.4203677,-3.7037652,17z/data=!3m1!4b1!4m6!3m5!1s0xd42297a68434f79:0xc8863d24ec1535f0!8m2!3d40.4203677!4d-3.7037652!16s%2Fg%2F11txn4c00s?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid, fiche Pull & Bear (lieu pull-and-bear-gran-via-32)",
    "url": "https://www.esmadrid.com/compras/pull-bear",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Modaes, flagship Pull&Bear Gran Vía (lieu pull-and-bear-gran-via-32)",
    "url": "https://www.modaes.com/empresas/pullbear-lleva-su-nueva-imagen-a-la-gran-via-de-madrid-con-un-flagship",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Inditex, nos marques",
    "url": "https://www.inditex.com/itxcomweb/es/es/marcas",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "bershka",
  "nom": "Bershka",
  "groupe": "Inditex",
  "style": "Jeune et tendance : coupes boxy, imprimés, collaborations (Zoo York).",
  "gamme": "€",
  "exemplePrix": "Pulls et gilets homme de 19,99 € à 49,99 € (cardigan à brandebourgs), quelques modèles en promotion ; relevé le 9 décembre sur bershka.com/es.",
  "pourToi": "Pour les pièces mode du moment à moins de 50 €, avec deux grands magasins sur ton trajet Gran Vía et Preciados.",
  "lieuIds": [
   "bershka-gran-via-25",
   "bershka-preciados-13"
  ],
  "adresse": "Gran Vía 25, 28013 Madrid (et Calle de Preciados 13)",
  "sources": [
   {
    "nom": "Bershka Espagne, pulls et gilets homme (prix)",
    "url": "https://www.bershka.com/es/hombre/ropa/jerseis-y-chaquetas-n3710.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement (lieu bershka-gran-via-25)",
    "url": "https://www.google.com/maps/place/Bershka/@40.4199434,-3.7021649,17z/data=!3m1!4b1!4m6!3m5!1s0xd422887707179db:0xc7c9f9c162b08bb1!8m2!3d40.4199434!4d-3.7021649!16s%2Fg%2F1thx9yb6?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes, réouverture du magasin amiral Gran Vía (lieu bershka-gran-via-25)",
    "url": "https://www.modaes.com/empresas/bershka-reabre-su-flagship-de-gran-via-de-madrid-bajo-su-nueva-identidad-de-marca",
    "consulte": "2026-12-08"
   },
   {
    "nom": "FashionUnited, nouveau concept Bershka Gran Vía (lieu bershka-gran-via-25)",
    "url": "https://fashionunited.es/noticias/retail/bershka-estrena-su-nuevo-concepto-de-tienda-en-gran-via/2024093044081",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Inditex, nos marques",
    "url": "https://www.inditex.com/itxcomweb/es/es/marcas",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "lefties",
  "nom": "Lefties",
  "groupe": "Inditex",
  "style": "La marque à petits prix d'Inditex : basiques homme autour de 20 €.",
  "gamme": "€",
  "exemplePrix": "Pulls homme de 19,99 € à 25,99 €, jean droit 19,99 €, veste de costume 49,99 € ; relevé le 9 décembre sur la page « nouveautés homme » de lefties.com/es.",
  "pourToi": "Pour compléter ta valise à très petit prix, à deux pas de la Puerta del Sol.",
  "lieuIds": [
   "lefties-montera-45"
  ],
  "adresse": "Calle de la Montera 25, 28013 Madrid (Lefties Digital Store)",
  "sources": [
   {
    "nom": "Lefties Espagne, nouveautés homme (prix)",
    "url": "https://www.lefties.com/es/hombre/novedades-c1030267564.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement (lieu lefties-montera-45)",
    "url": "https://www.google.com/maps/place/Lefties/@40.4187742,-3.7023859,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229034ad64b35:0x41162708b65b7d1a!8m2!3d40.4187742!4d-3.7023859!16s%2Fg%2F11scr4sc1v?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism, fiche Lefties Digital Store Montera (lieu lefties-montera-45)",
    "url": "https://www.esmadrid.com/compras/lefties-digital-store-montera-madrid",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Inditex, nos marques",
    "url": "https://www.inditex.com/itxcomweb/es/es/marcas",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "mango-man",
  "nom": "Mango (Mango Man)",
  "groupe": "Mango",
  "style": "Basiques et maille en laine (mérinos, laine italienne), presque tout sous 70 €.",
  "gamme": "€€",
  "exemplePrix": "Pulls et cardigans homme de 29,99 € (pull coton maille fine) à 69,99 € (pull 100 % laine italienne col roulé) ; relevé le 9 décembre sur shop.mango.com/es.",
  "pourToi": "L'alternative directe à Zara, à comparer pour la maille en laine.",
  "lieuIds": [
   "mango-serrano-60"
  ],
  "adresse": "Calle de Serrano 60, 28001 Madrid",
  "sources": [
   {
    "nom": "Mango Espagne, pulls et cardigans homme (prix)",
    "url": "https://shop.mango.com/es/es/c/hombre/jerseis-y-cardigans/89e09112",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement (lieu mango-serrano-60)",
    "url": "https://www.google.com/maps/place/MANGO/@40.4288789,-3.686975,17z/data=!3m1!4b1!4m6!3m5!1s0xd422894973e0a4b:0x36c474e2b41fdd73!8m2!3d40.4288789!4d-3.686975!16s%2Fg%2F11btlzq7z0?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "scalpers",
  "nom": "Scalpers",
  "groupe": "Scalpers",
  "style": "Chic décontracté, avec le crâne (calavera) comme emblème, jusque dans son programme de fidélité « Skulls ».",
  "gamme": "€€",
  "exemplePrix": "Pulls homme de 65,99 € à 169 € (pull cachemire col V) ; plusieurs modèles à -30 % le 9 décembre, dès 48,99 € ; relevé sur scalperscompany.com (boutique Espagne, prix en euros).",
  "pourToi": "Pour changer d'Inditex : un grand magasin sur la Gran Vía, sur ton trajet du vendredi.",
  "lieuIds": [],
  "adresse": "Gran Vía 27 (rez-de-chaussée, Edificio Matesanz), 28013 Madrid",
  "sources": [
   {
    "nom": "Scalpers Espagne, pulls et cardigans homme (prix)",
    "url": "https://scalperscompany.com/collections/hombre-nueva-coleccion-ropa-jerseis-cardigans-1086",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche Scalpers Gran Vía 27",
    "url": "https://www.google.com/maps/place/Scalpers/@40.4198704,-3.7027218,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229eda0f27121:0x90ab2ac61293dfc6!8m2!3d40.4198704!4d-3.7027218!16s%2Fg%2F11vbbsyw1v?hl=es",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "el-ganso",
  "nom": "El Ganso",
  "groupe": "El Ganso",
  "style": "Classiques colorés d'inspiration vintage (description de sa fiche Google Maps).",
  "gamme": "€€",
  "exemplePrix": "Pulls homme de 59,90 € (pull col V basique) à 79,90 € (pull mérinos col rond) ; gilets sans manches 49,90 € ; relevé le 9 décembre sur elganso.com/es.",
  "pourToi": "Pour des couleurs franches et des cols camionneur, dans une boutique de Fuencarral à quelques pas de Gran Vía.",
  "lieuIds": [],
  "adresse": "Calle de Fuencarral 20, 28013 Madrid",
  "sources": [
   {
    "nom": "El Ganso Espagne, pulls homme (prix)",
    "url": "https://www.elganso.com/es/hombre/jerseis.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche El Ganso Fuencarral 20",
    "url": "https://www.google.com/maps/place/El+Ganso/@40.4218419,-3.7008539,17z/data=!3m1!4b1!4m6!3m5!1s0xd422887b7dea5a7:0xca5c2b4c40878bed!8m2!3d40.4218419!4d-3.7008539!16s%2Fg%2F1ptxgsb_b?hl=es",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "sfera",
  "nom": "Sfera",
  "groupe": "El Corte Inglés",
  "style": "Basiques à petits prix, vendus dans les magasins Sfera et sur le site d'El Corte Inglés.",
  "gamme": "€",
  "exemplePrix": "Pulls homme de 23,99 € à 39,99 € ; relevé le 9 décembre sur la boutique Sfera d'elcorteingles.es.",
  "pourToi": "Des pulls simples souvent moins chers que chez Zara, en plein Preciados.",
  "lieuIds": [
   "sfera-preciados-4"
  ],
  "adresse": "Calle de Preciados 4, 28013 Madrid",
  "sources": [
   {
    "nom": "El Corte Inglés, pulls homme Sfera (prix)",
    "url": "https://www.elcorteingles.es/marcas/sfera/moda-hombre/ropa/jerseis-y-cardigans/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "El Corte Inglés, magasin Sfera Madrid Preciados (adresse, ouvert ce jour 10:00-22:00)",
    "url": "https://www.elcorteingles.es/centroscomerciales/es/sfera/centros/sfera-madrid-preciados",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "springfield",
  "nom": "Springfield",
  "groupe": "Tendam",
  "style": "Mode décontractée pour jeunes adultes, entre formel et urbain (fiche Google Maps).",
  "gamme": "€",
  "exemplePrix": "Pulls homme affichés de 24,99 € à 49,99 € (prix initial) ; le 9 décembre, promotion « Special Christmas » jusqu'à -50 % (ex. pull col camionneur 42,99 € ramené à 24,99 €) ; relevé sur myspringfield.com/es.",
  "pourToi": "Basiques à petit prix, avec une promotion de Noël en cours le 9 décembre (à revérifier avant ton passage).",
  "lieuIds": [],
  "adresse": "Calle de Fuencarral 21, 28013 Madrid",
  "sources": [
   {
    "nom": "Springfield Espagne, pulls homme (prix)",
    "url": "https://myspringfield.com/es/es/hombre/jerseis",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche Springfield Fuencarral 21",
    "url": "https://www.google.com/maps/place/Springfield/@40.42145,-3.7012269,17z/data=!3m1!4b1!4m6!3m5!1s0xd422887bbb867a3:0xdc705c89cdc71150!8m2!3d40.42145!4d-3.7012269!16s%2Fg%2F11cmy_jp8n?hl=es",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Tendam, fiche Pedro del Hierro (liste des marques du groupe)",
    "url": "https://www.tendam.es/en/brands/pedro-del-hierro/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "pedro-del-hierro",
  "nom": "Pedro del Hierro",
  "groupe": "Tendam",
  "style": "Luxe accessible à l'espagnole, selon Tendam, le groupe propriétaire.",
  "gamme": "€€",
  "exemplePrix": "Pulls et cardigans homme affichés de 49,99 € à 129 € (prix initial), vendus de 39,90 € à 69,99 € le 9 décembre pendant une promotion (jusqu'à -54 %) ; relevé sur pedrodelhierro.com/es.",
  "pourToi": "Pour une tenue plus habillée (sortie, dîner), en promotion le 9 décembre (à revérifier avant ton passage).",
  "lieuIds": [],
  "adresse": "Calle de Goya 29, 28001 Madrid",
  "sources": [
   {
    "nom": "Pedro del Hierro Espagne, pulls et cardigans homme (prix)",
    "url": "https://pedrodelhierro.com/es/es/hombre/jerseis-y-cardigans",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche Pedro del Hierro Goya 29",
    "url": "https://www.google.com/maps/place/Pedro+del+Hierro/@40.4254,-3.68489,17z/data=!3m1!4b1!4m6!3m5!1s0xd422897a6617191:0xfeda76783bdf2fc!8m2!3d40.4254!4d-3.68489!16s%2Fg%2F11bbwyq4_5?hl=es",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Tendam, fiche Pedro del Hierro (liste des marques du groupe)",
    "url": "https://www.tendam.es/en/brands/pedro-del-hierro/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "adolfo-dominguez",
  "nom": "Adolfo Domínguez",
  "groupe": "Adolfo Domínguez",
  "style": "Mode de créateur (« diseño propio »), avec beaucoup de coton bio et de laine mérinos.",
  "gamme": "€€€",
  "exemplePrix": "Pulls homme de 75 € à 150 € au prix plein ; certains réduits (pull col rond en maille 85 € ramené à 55 €), le site annonçant une vente privée jusqu'à -50 % ; relevé le 9 décembre sur adolfodominguez.com/es-es.",
  "pourToi": "Pour des pièces sobres en matières naturelles, à viser pendant la vente privée.",
  "lieuIds": [
   "adolfo-dominguez-serrano-40"
  ],
  "adresse": "Calle de Serrano 40, 28001 Madrid",
  "sources": [
   {
    "nom": "Adolfo Domínguez Espagne, maille homme (prix)",
    "url": "https://www.adolfodominguez.com/es-es/hombre/rebajas/punto/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, résultat Adolfo Domínguez Serrano 40 (fiche active, horaires affichés)",
    "url": "https://www.google.com/maps/search/Adolfo+Dom%C3%ADnguez+Serrano+40+Madrid/@40.4237011,-3.6880998,17z?hl=es",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "ecoalf",
  "nom": "Ecoalf",
  "groupe": "Ecoalf",
  "style": "Mode durable (« diseño, innovación & sostenibilidad », selon la marque) : manteaux et maille.",
  "gamme": "€€€",
  "exemplePrix": "Pulls homme de 99,90 € à 169,90 € ; relevé le 9 décembre sur ecoalf.com (boutique Espagne, prix en euros).",
  "pourToi": "Une marque espagnole engagée, avec un flagship dans le palais Santa Bárbara.",
  "lieuIds": [
   "ecoalf-flagship-santa-barbara"
  ],
  "adresse": "Calle de Mejía Lequerica 2, 28004 Madrid",
  "sources": [
   {
    "nom": "Ecoalf Espagne, maille et pulls homme (prix)",
    "url": "https://ecoalf.com/collections/punto-y-jerseys-260-hombre",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Ecoalf, magasins de Madrid (lieu ecoalf-flagship-santa-barbara)",
    "url": "https://ecoalf.com/en/pages/madrid",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "camper",
  "nom": "Camper",
  "groupe": "Camper",
  "style": "Chaussures espagnoles, des baskets Runner et Pelotas aux bottines Peu.",
  "gamme": "€€€",
  "exemplePrix": "Chaussures homme de 110 € (baskets Runner) à 270 € (bottines Peu) ; Pelotas de 210 € à 240 € ; relevé le 9 décembre sur camper.com/es_ES.",
  "pourToi": "Pour compléter avec des chaussures, dans la même rue que Zara Serrano, Mango et Loewe.",
  "lieuIds": [
   "camper-serrano-24"
  ],
  "adresse": "Calle de Serrano 24, 28001 Madrid",
  "sources": [
   {
    "nom": "Camper Espagne, chaussures homme (prix)",
    "url": "https://www.camper.com/es_ES/hombre/zapatos",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement (lieu camper-serrano-24)",
    "url": "https://www.google.com/maps/place/Camper+Serrano/@40.4237716,-3.6878924,17z/data=!3m1!4b1!4m6!3m5!1s0xd422890abf5a163:0x43041a57485ba3e2!8m2!3d40.4237716!4d-3.6878924!16s%2Fg%2F1thxmcml?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Camper, magasin Serrano Madrid (lieu camper-serrano-24)",
    "url": "https://www.camper.com/en_GB/content/serrano-madrid",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid, Camper (lieu camper-serrano-24)",
    "url": "https://www.timeout.es/madrid/es/tiendas/camper",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "scuffers",
  "nom": "Scuffers",
  "groupe": "Scuffers",
  "style": "Streetwear espagnol fondé en 2018 par Jaime Cruz et Javier López : sweats à capuche, mailles, doudounes et accessoires.",
  "gamme": "€€",
  "exemplePrix": "Sweats à capuche 79 €, pulls 82 à 89 €, doudounes 159 à 189 € ; relevé sur scuffers.com (prix en euros) le 12 décembre 2026.",
  "pourToi": "Sa boutique est au 74 de Fuencarral, dans la même rue qu’EME Studios (au 47) : les deux marques espagnoles de streetwear se font dans la même promenade.",
  "lieuIds": [
   "scuffers-fuencarral-74",
   "scuffers-las-rozas-village"
  ],
  "adresse": "Calle de Fuencarral 74, 28004 Madrid",
  "sources": [
   {
    "nom": "Scuffers, nouveautés homme (prix)",
    "url": "https://scuffers.com/collections/new-arrivals-men",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Scuffers, page des boutiques",
    "url": "https://scuffers.com/pages/stores",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Modaes (7 octobre 2024)",
    "url": "https://www.modaes.com/empresas/scuffer-abre-en-fuencarral-y-apunta-a-su-tercera-tienda-en-barcelona",
    "consulte": "2026-12-12"
   }
  ],
  "statut": "verifie"
 }
];

export const PRATIQUE_SHOPPING: FaitShopping[] = [
 {
  "id": "cal-travel-bons",
  "titre": "Tes bons Cal.Travel",
  "enBref": "Achète ton bon juste avant d’entrer : 10 % chez Primark, H&M, Sephora, Adidas, Nike… mais pas chez Zara.",
  "fait": "Avec ta carte Cal, Cal.Travel vend des bons d’achat en euros 10 % moins cher, valables dans les magasins d’Espagne de Primark, H&M, Sephora, Adidas, Nike, Foot Locker, Decathlon, Pandora, Tezenis, Calzedonia et Intimissimi, et cumulables avec leurs promotions. Exemple pour Primark : un bon de 100 € coûte 90 €, de 5 à 200 € par bon, sans date d’expiration, envoyé par e-mail, WhatsApp ou SMS après paiement, à montrer en caisse. Achète le bon juste avant d’entrer dans le magasin. Zara, Bershka et le reste d’Inditex ne sont pas couverts en Espagne. Bolt (taxi du 22) a aussi ses bons. Offre valable jusqu’au 31 décembre 2026 ou jusqu’à épuisement de 300 bons, pour les cartes de crédit Cal non bancaires.",
  "sources": [
   {
    "nom": "Ton compte Cal.Travel, pages Espagne et Madrid, lu le 9 décembre pour ton guide du séjour",
    "url": "https://www.cal-travel.co.il/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": "Lu dans ton compte pour ton guide, pas relu ici (page réservée aux clients). À demander en caisse : plusieurs bons sur un même achat, et la détaxe sur la part payée en bon."
 },
 {
  "id": "ouverture-dimanche-feries",
  "titre": "Dimanches et jours fériés",
  "enBref": "Le dimanche 20, chaque magasin choisit d’ouvrir ou non : regarde son horaire dans Boutiques.",
  "fait": "Dans la Communauté de Madrid, chaque commerce choisit librement ses jours et heures d'ouverture, dimanches et jours fériés compris, depuis le 15 juillet 2012 (loi 2/2012, article 6). Le dimanche 20 décembre, l'ouverture dépend donc de chaque magasin : regarde son horaire avant d'y aller.",
  "sources": [
   {
    "nom": "Comunidad de Madrid, activité commerciale (page mise à jour le 27/11/2026)",
    "url": "https://www.comunidad.madrid/comercio/actividad-comercial-madrid",
    "consulte": "2026-12-09"
   },
   {
    "nom": "BOE, loi 2/2012 de dynamisation du commerce de la Comunidad de Madrid, article 6",
    "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2012-12814",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": null
 },
 {
  "id": "soldes-hiver-2027",
  "titre": "Soldes d'hiver 2026-2027",
  "enBref": "Pas encore de date ; l’an dernier, les soldes Inditex ont commencé le 7 janvier, après ton séjour.",
  "fait": "Au 9 décembre 2026, ni Inditex ni El Corte Inglés n'ont publié la date de leurs soldes d'hiver. L'an dernier, Inditex a lancé les soldes en ligne le 6 janvier 2026 à 18 h (Massimo Dutti dès le 5 au soir) et en magasin le 7 janvier. Si ce calendrier se répète, les soldes commenceront après ton séjour.",
  "sources": [
   {
    "nom": "El Español (Quincemil), soldes d'hiver 2026 chez Inditex, 05/01/2026",
    "url": "https://www.elespanol.com/quincemil/economia/comercio-local/20260105/rebajas-invierno-inditex-hora-descuentos-online-zara-resto-marcas-trt/1003744078306_0.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": "Aucune date officielle pour 2026-2027 trouvée le 9 décembre ; le calendrier 2026 vient d'un article de presse, pas d'un communiqué d'Inditex."
 },
 {
  "id": "promos-avant-noel",
  "titre": "Promotions déjà en cours",
  "enBref": "Déjà des réductions chez Springfield, Pedro del Hierro, Scalpers et Adolfo Domínguez.",
  "fait": "Le 9 décembre, plusieurs marques espagnoles affichaient déjà des réductions sur leur site : Springfield (« Special Christmas » jusqu'à -50 %), Pedro del Hierro (jusqu'à -54 % sur les pulls), Scalpers (-30 % sur une sélection) et Adolfo Domínguez (vente privée annoncée jusqu'à -50 %). Chez Zara, seuls quelques articles étaient réduits (ex. jean straight barrel fit 35,95 € ramené à 19,99 €).",
  "sources": [
   {
    "nom": "Zara Espagne, jeans homme (article réduit)",
    "url": "https://www.zara.com/es/es/hombre-jeans-l659.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Springfield Espagne, pulls homme",
    "url": "https://myspringfield.com/es/es/hombre/jerseis",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Pedro del Hierro Espagne, pulls et cardigans homme",
    "url": "https://pedrodelhierro.com/es/es/hombre/jerseis-y-cardigans",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Scalpers Espagne, pulls et cardigans homme",
    "url": "https://scalperscompany.com/collections/hombre-nueva-coleccion-ropa-jerseis-cardigans-1086",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Adolfo Domínguez Espagne, maille homme",
    "url": "https://www.adolfodominguez.com/es-es/hombre/rebajas/punto/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": null
 },
 {
  "id": "el-corte-ingles-touristes",
  "titre": "El Corte Inglés et touristes",
  "enBref": "Détaxe Global Blue sur place (Preciados 3, 1er étage) et une carte qui rend 10 % aux non-résidents.",
  "fait": "El Corte Inglés a un Tax Free Lounge Global Blue au 1er étage de Preciados-Callao (Calle de Preciados 3) et dans le magasin de Serrano 47 : on y touche le remboursement de TVA des bordereaux Global Blue, au guichet ou à des bornes. Pour les non-résidents en Espagne, une « 10% Reward Card » se retire à l'International Desk (à Madrid : Paseo de la Castellana 71 et Serrano 47) : 10 % de la valeur du premier achat sont rendus en crédit, à utiliser lors d'un achat suivant. La marque annonce un remboursement de TVA jusqu'à 15,7 % et aucun minimum d'achat en Espagne ; les conditions détaillées de la carte sont à demander au comptoir.",
  "sources": [
   {
    "nom": "El Corte Inglés, Tax Free Lounge Global Blue",
    "url": "https://www.elcorteingles.es/centroscomerciales/es/eci/servicios/tax-free-lounge",
    "consulte": "2026-12-09"
   },
   {
    "nom": "El Corte Inglés, services exclusifs (10% Reward Card, International Desk, Tax Refund)",
    "url": "https://www.luxe.elcorteingles.com/exclusive-services",
    "consulte": "2026-12-09"
   },
   {
    "nom": "El Corte Inglés, Tax Free Shopping (aucun minimum en Espagne)",
    "url": "https://www.luxe.elcorteingles.com/uk-tax-free-shopping",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": null
 },
 {
  "id": "retours-zara-israel",
  "titre": "Retours Zara en Israël",
  "enBref": "Un achat Zara fait en Espagne ne se rend ni ne s’échange en Israël : essaie tout sur place.",
  "fait": "Non : Zara Espagne et Zara Israël exigent tous les deux que le retour se fasse dans le même pays (« mercado/región ») que l'achat, sous 30 jours, avec le ticket ou le QR Zara. Zara Israël ne fait de toute façon aucun échange (seulement remboursement puis nouvel achat), et Zara Espagne impose aussi l'échange dans le pays d'achat. Essaie donc tout à Madrid et échange sur place avant le 22.",
  "sources": [
   {
    "nom": "Zara Espagne, comment retourner",
    "url": "https://www.zara.com/es/es/help-center/HowToReturn",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Espagne, comment échanger",
    "url": "https://www.zara.com/es/es/help-center/HowToExchange",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Israël, How to return",
    "url": "https://www.zara.com/il/en/help-center/HowToReturn",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Israël, How to exchange",
    "url": "https://www.zara.com/il/en/help-center/HowToExchange",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": null
 },
 {
  "id": "tailles-espagne-israel",
  "titre": "Tailles Espagne et Israël",
  "enBref": "Les tailles Zara sont les mêmes qu’en Israël.",
  "fait": "Chez Zara, les tailles sont les mêmes en Espagne et en Israël : sur 3 articles comparés le 9 décembre (jean 36 à 48, pull S à XL, bottines 39 à 45), les étiquettes et les mesures en cm du guide « Medidas del producto » sont identiques. Garde ta taille habituelle ; en cas de doute, compare les cm du guide sur la fiche produit.",
  "sources": [
   {
    "nom": "Zara Espagne, jean slim fit basique (guide des mesures)",
    "url": "https://www.zara.com/es/es/jeans-slim-fit-basico-p00774333.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Israël, basic slim fit jeans (guide des mesures)",
    "url": "https://www.zara.com/il/en/basic-slim-fit-jeans-p00774333.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Espagne, pull regular fit basique (guide des mesures)",
    "url": "https://www.zara.com/es/es/jersey-regular-fit-basico-p02621302.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Israël, basic regular fit jumper (guide des mesures)",
    "url": "https://www.zara.com/il/en/basic-regular-fit-jumper-p02621302.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Espagne, bottines chelsea cuir (guide des mesures)",
    "url": "https://www.zara.com/es/es/bota-chelsea-piel-p12042820.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Israël, leather chelsea boots (guide des mesures)",
    "url": "https://www.zara.com/il/en/leather-chelsea-boots-p12042820.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": null
 },
 {
  "id": "detaxe-zara",
  "titre": "Détaxe chez Zara",
  "enBref": "Demande le document tax free en caisse, passeport et carte d’identité israéliens en main ; pas de minimum.",
  "fait": "En Espagne, c'est le magasin qui établit le document électronique de remboursement (DER) au moment de l'achat, après avoir vérifié ton identité et ta résidence hors UE (pour toi : passeport israélien et carte d’identité israélienne, voir Conseils › Détaxe) ; les articles doivent quitter l'UE dans les 3 mois. La loi espagnole ne fixe aucun montant minimum d'achat (El Corte Inglés l'écrit aussi). Zara ne décrit pas sa procédure de détaxe sur son site : demande en caisse, documents israéliens en main, si le magasin émet le DER et par quel opérateur.",
  "sources": [
   {
    "nom": "Agencia Tributaria, informations générales sur la détaxe (page mise à jour le 24/11/2026)",
    "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/informacion-general-sobre-devolucion-iva-viajeros.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "BOE, loi 37/1992 sur la TVA, article 21 (aucun seuil d'achat)",
    "url": "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740",
    "consulte": "2026-12-09"
   },
   {
    "nom": "El Corte Inglés, Tax Free Shopping (aucun minimum en Espagne)",
    "url": "https://www.luxe.elcorteingles.com/uk-tax-free-shopping",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Espagne, centre d'aide (aucune rubrique détaxe)",
    "url": "https://www.zara.com/es/es/help-center",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": "Procédure propre à Zara et Inditex non publiée sur zara.com : savoir si chaque magasin émet le DER, et avec quel opérateur ou commission, reste à demander en caisse."
 },
 {
  "id": "foule-sol-preciados",
  "titre": "Foule à Sol et Preciados",
  "enBref": "Jusqu’au 7 janvier, Preciados et Carmen peuvent passer en sens unique pour les piétons.",
  "fait": "Du 21 novembre 2026 au 7 janvier 2027, la mairie applique un dispositif de contrôle des flux de piétons et de voitures dans le centre (Puerta del Sol, Preciados, Carmen, Celenque, Gran Vía). En cas de forte affluence, Preciados et Carmen passent en sens unique pour les piétons, et des drones surveillent les foules. La mairie conseille les transports en commun.",
  "sources": [
   {
    "nom": "Ayuntamiento de Madrid, mesures de Noël 2026-2027, informations générales",
    "url": "https://www.madrid.es/portales/munimadrid/es/Inicio/Movilidad-y-transportes/Medidas-especiales-de-trafico-durante-la-Navidad-2026-2027/?vgnextfmt=default&vgnextoid=2114c4def05e1a10VgnVCM100000891ecb1aRCRD&vgnextchannel=220e31d3b28fe410VgnVCM1000000b205a0aRCRD&idCapitulo=50487705",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Ayuntamiento de Madrid, questions fréquentes Noël 2026-2027 (sens unique piéton)",
    "url": "https://www.madrid.es/portales/munimadrid/es/Inicio/Movilidad-y-transportes/Preguntas-frecuentes-sobre-las-medidas-especiales-de-trafico-y-seguridad-durante-las-Navidades-2026-2027/?vgnextfmt=default&vgnextoid=d933fcdb24fe1a10VgnVCM100000891ecb1aRCRD&vgnextchannel=220e31d3b28fe410VgnVCM1000000b205a0aRCRD",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": null
 }
];

export const COMPARAISON: ComparaisonPrix | null = {
 "articles": [
  {
   "nom": "Pull regular fit basique (Jersey regular fit básico)",
   "reference": "2621/302/251",
   "prixEspagne": 27.95,
   "prixIsrael": 169.9,
   "urlEs": "https://www.zara.com/es/es/jersey-regular-fit-basico-p02621302.html",
   "urlIl": "https://www.zara.com/il/en/basic-regular-fit-jumper-p02621302.html"
  },
  {
   "nom": "Jean slim fit basique (Jeans slim fit básico)",
   "reference": "0774/333/400",
   "prixEspagne": 25.95,
   "prixIsrael": 169.9,
   "urlEs": "https://www.zara.com/es/es/jeans-slim-fit-basico-p00774333.html",
   "urlIl": "https://www.zara.com/il/en/basic-slim-fit-jeans-p00774333.html"
  },
  {
   "nom": "Chemise soft regular fit (Camisa soft regular fit)",
   "reference": "4519/047/044",
   "prixEspagne": 29.95,
   "prixIsrael": 199.9,
   "urlEs": "https://www.zara.com/es/es/camisa-soft-regular-fit-p04519047.html",
   "urlIl": "https://www.zara.com/il/en/soft-regular-fit-shirt-p04519047.html"
  },
  {
   "nom": "Pull 100 % cachemire torsadé (Jersey 100% cashmere torzal)",
   "reference": "3920/134/807",
   "prixEspagne": 129,
   "prixIsrael": 859,
   "urlEs": "https://www.zara.com/es/es/jersey-100-cashmere-torzal-p03920134.html",
   "urlIl": "https://www.zara.com/il/en/100-cashmere-twisted-yarn-jumper-p03920134.html"
  },
  {
   "nom": "Manteau relaxed fit 100 % laine (Abrigo relaxed fit 100% lana)",
   "reference": "9621/126/807",
   "prixEspagne": 129,
   "prixIsrael": 859,
   "urlEs": "https://www.zara.com/es/es/abrigo-relaxed-fit-100-lana-p09621126.html",
   "urlIl": "https://www.zara.com/il/en/100-wool-relaxed-fit-coat-p09621126.html"
  },
  {
   "nom": "Bottines chelsea en cuir (Bota chelsea piel)",
   "reference": "2042/820/800",
   "prixEspagne": 69.95,
   "prixIsrael": 459,
   "urlEs": "https://www.zara.com/es/es/bota-chelsea-piel-p12042820.html",
   "urlIl": "https://www.zara.com/il/en/leather-chelsea-boots-p12042820.html"
  }
 ],
 "ecartMoyenPourcent": 84.2,
 "taux": 3.5457,
 "consulte": "2026-12-09",
 "statut": "verifie",
 "note": "Prix lus le 9 décembre 2026 sur les fiches produit officielles zara.com/es et zara.com/il : même référence et même couleur, prix normaux, aucun article en promotion. Écart = prix israélien ÷ (prix espagnol × 3,5457) - 1, soit pull regular fit basique +71,4 %, jean slim fit basique +84,7 %, chemise soft regular fit +88,2 %, pull 100 % cachemire torsadé +87,8 %, manteau relaxed fit 100 % laine +87,8 %, bottines chelsea en cuir +85,1 %. Les 6 articles coûtent 411,80 € en Espagne (environ 1460 ₪) contre 2716,70 ₪ en Israël (environ 766 €). La détaxe, non comptée ici, baisserait encore le prix espagnol. Taux BCE du 8 décembre vérifié sur le site de la BCE."
};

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
  "marque": "EME Studios",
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
  "marque": "EME Studios",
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
  "marque": "EME Studios",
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
 },
 {
  "id": "scuffers-1",
  "marque": "Scuffers",
  "nom": "Gants en cuir marron",
  "nomBoutique": "Rattler Brown Gloves",
  "prix": 55,
  "url": "https://scuffers.com/products/rattler-brown-gloves",
  "tendance": "cuir-partout",
  "pourquoi": "100 % cuir, doublés laine et acrylique : les gants en cuir de la saison.",
  "consulte": "2026-12-12"
 },
 {
  "id": "scuffers-2",
  "marque": "Scuffers",
  "nom": "Casquette noire",
  "nomBoutique": "Manny Black Cap",
  "prix": 45,
  "url": "https://scuffers.com/products/manny-grey-cap",
  "tendance": "chapeaux-casquettes",
  "pourquoi": "Nylon et polyester, de la collection automne-hiver 2026 de la marque.",
  "consulte": "2026-12-12"
 },
 {
  "id": "scuffers-3",
  "marque": "Scuffers",
  "nom": "Bonnet noir en maille fine",
  "nomBoutique": "Fog Black Beanie",
  "prix": 35,
  "url": "https://scuffers.com/products/fog-black-beanie",
  "tendance": "chapeaux-casquettes",
  "pourquoi": "100 % coton, porté ample, avec le logo de la marque en jacquard gris.",
  "consulte": "2026-12-12"
 },
 {
  "id": "nike-1",
  "marque": "Nike",
  "nom": "Zoom Vomero 5 noire (homme)",
  "nomBoutique": "Nike Zoom Vomero 5 (Negro/Negro, BV1358-003)",
  "prix": 159.99,
  "url": "https://www.nike.com/es/t/zoom-vomero-5-zapatillas-C4sLLb/BV1358-003",
  "tendance": "chaussures-runners-retro-trail",
  "pourquoi": "Le runner rétro des années 2000 de la saison, au prix officiel de nike.com/es.",
  "consulte": "2026-12-14"
 },
 {
  "id": "new-balance-1",
  "marque": "New Balance",
  "nom": "FuelCell Venym, trail (homme)",
  "nomBoutique": "FuelCell Venym",
  "prix": 93,
  "url": "https://www.thebicestercollection.com/las-rozas-village/es/marcas/new-balance",
  "tendance": "chaussures-runners-retro-trail",
  "pourquoi": "Une basket de trail à 93 € au lieu de 140 € à l’outlet New Balance de Las Rozas Village (prix affiché sur la page du Village, décembre 2026).",
  "consulte": "2026-12-14"
 },
 {
  "id": "zara-casual-1",
  "marque": "Zara",
  "nom": "Bomber déperlant",
  "nomBoutique": "CAZADORA BOMBER REGULAR FIT WATER REPELLENT",
  "prix": 49.95,
  "url": "https://www.zara.com/es/es/cazadora-bomber-regular-fit-water-repellent-p03918215.html",
  "tendance": "casual-blouson",
  "pourquoi": "Le bomber classique, en noir ou marine, qui ne craint pas la pluie.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-2",
  "marque": "Zara",
  "nom": "Bomber effet daim",
  "nomBoutique": "CAZADORA BOMBER EFECTO ANTE",
  "prix": 49.95,
  "url": "https://www.zara.com/es/es/cazadora-bomber-efecto-ante-p03918411.html",
  "tendance": "casual-blouson",
  "pourquoi": "Apparel Resources note que le bomber se fait maintenant aussi en daim.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-3",
  "marque": "Zara",
  "nom": "Bomber technique",
  "nomBoutique": "CAZADORA BOMBER TÉCNICA",
  "prix": 29.95,
  "url": "https://www.zara.com/es/es/cazadora-bomber-tecnica-p04302360.html",
  "tendance": "casual-blouson",
  "pourquoi": "Le moins cher des trois, en plusieurs couleurs dont noir et marine.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-4",
  "marque": "Zara",
  "nom": "Surchemise à poches",
  "nomBoutique": "SOBRECAMISA REGULAR FIT BOLSILLOS",
  "prix": 59.95,
  "url": "https://www.zara.com/es/es/sobrecamisa-regular-fit-bolsillos-p04258320.html",
  "tendance": "casual-veste-travail",
  "pourquoi": "Une surchemise à poches, l'esprit veste de travail, à porter ouverte.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-5",
  "marque": "Zara",
  "nom": "Surchemise coupe carrée",
  "nomBoutique": "SOBRECAMISA BOXY FIT",
  "prix": 49.95,
  "url": "https://www.zara.com/es/es/sobrecamisa-boxy-fit-p08281730.html",
  "tendance": "casual-veste-travail",
  "pourquoi": "La coupe carrée de la veste de travail, en noir, marron ou grenat.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-6",
  "marque": "Zara",
  "nom": "Veste de survêtement rétro à bandes",
  "nomBoutique": "CHAQUETA CHÁNDAL RETRO BANDA CONTRASTES",
  "prix": 39.95,
  "url": "https://www.zara.com/es/es/chaqueta-chandal-retro-contrastes-p00526334.html",
  "tendance": "casual-survetement-retro",
  "pourquoi": "La veste zippée à bandes des défilés, en vert, bleu acier ou grenat.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-7",
  "marque": "Zara",
  "nom": "Pantalon de survêtement rétro à bandes",
  "nomBoutique": "PANTALÓN CHÁNDAL RETRO BANDA CONTRASTE",
  "prix": 39.95,
  "url": "https://www.zara.com/es/es/pantalon-chandal-retro-banda-contraste-p00526335.html",
  "tendance": "casual-survetement-retro",
  "pourquoi": "Le pantalon assorti, pour l'ensemble complet ; sinon, garde la veste avec un jean.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-8",
  "marque": "Zara",
  "nom": "Polo en maille 100 % laine",
  "nomBoutique": "POLO PUNTO 100% LANA",
  "prix": 49.95,
  "url": "https://www.zara.com/es/es/polo-punto-100-lana-p04696320.html",
  "tendance": "casual-polo-maille",
  "pourquoi": "Le plus chaud des trois polos, tout en laine.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-9",
  "marque": "Zara",
  "nom": "Polo en maille laine mélangée",
  "nomBoutique": "POLO PUNTO REGULAR FIT MEZCLA LANA",
  "prix": 39.95,
  "url": "https://www.zara.com/es/es/polo-punto-regular-fit-mezcla-lana-p02893371.html",
  "tendance": "casual-polo-maille",
  "pourquoi": "Un polo en laine mélangée, en couleurs neutres comme l'écru, le chocolat ou le noir.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-10",
  "marque": "Zara",
  "nom": "Polo en maille douce",
  "nomBoutique": "POLO PUNTO SOFT",
  "prix": 29.95,
  "url": "https://www.zara.com/es/es/polo-punto-relaxed-fit-soft-p05536340.html",
  "tendance": "casual-polo-maille",
  "pourquoi": "Le moins cher, et il existe en rouge, la couleur de l'hiver.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-11",
  "marque": "Zara",
  "nom": "Jean droit",
  "nomBoutique": "JEANS STRAIGHT FIT",
  "prix": 29.95,
  "url": "https://www.zara.com/es/es/jeans-straight-fit-p00774360.html",
  "tendance": "casual-jean-droit",
  "pourquoi": "La jambe droite des défilés, en bleu moyen, bleu marine, noir ou gris.",
  "consulte": "2026-12-15"
 },
 {
  "id": "eme-casual-1",
  "marque": "EME Studios",
  "nom": "Jean brut coupe barrel",
  "nomBoutique": "Beisic Raw Denim",
  "prix": 89,
  "url": "https://emestudios.com/es/es/product/beisic-raw-denim",
  "tendance": "casual-jean-droit",
  "pourquoi": "Le denim brut de la saison chez EME ; attention, la coupe est « Barrel » (jambe arrondie), pas droite.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-12",
  "marque": "Zara",
  "nom": "Pull col V en laine mélangée",
  "nomBoutique": "JERSEY CUELLO PICO MEZCLA LANA",
  "prix": 49.95,
  "url": "https://www.zara.com/es/es/jersey-cuello-pico-mezcla-lana-p02893355.html",
  "tendance": "casual-rouge",
  "pourquoi": "Il existe en rouge : la pièce rouge facile à porter avec un jean.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-13",
  "marque": "Zara",
  "nom": "Pull délavé coupe ample",
  "nomBoutique": "JERSEY RELAXED FIT LAVADO",
  "prix": 25.95,
  "url": "https://www.zara.com/es/es/jersey-relaxed-fit-lavado-p02621490.html",
  "tendance": "casual-rouge",
  "pourquoi": "Le rouge à petit prix, existe aussi en bleu et en noir.",
  "consulte": "2026-12-15"
 },
 {
  "id": "eme-casual-2",
  "marque": "EME Studios",
  "nom": "Sweat à capuche bordeaux",
  "nomBoutique": "Trace Burgundy Hoodie",
  "prix": 75,
  "url": "https://emestudios.com/es/es/product/trace-burgundy-hoodie",
  "tendance": "casual-rouge",
  "pourquoi": "Le rouge vin version EME, dans les nouveautés homme de la marque.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-14",
  "marque": "Zara",
  "nom": "Pantalon droit en velours côtelé",
  "nomBoutique": "PANTALÓN STRAIGHT FIT PANA",
  "prix": 39.95,
  "url": "https://www.zara.com/es/es/pantalon-straight-fit-pana-p04391205.html",
  "tendance": "casual-velours-cotele",
  "pourquoi": "Le velours côtelé en jambe droite : deux tendances en une pièce.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-15",
  "marque": "Zara",
  "nom": "Blouson matelassé en velours côtelé",
  "nomBoutique": "CAZADORA PANA ACOLCHADA RELAXED FIT",
  "prix": 59.95,
  "url": "https://www.zara.com/es/es/cazadora-pana-acolchada-relaxed-fit-p08281406.html",
  "tendance": "casual-velours-cotele",
  "pourquoi": "Une veste en côtelé doublée pour l'hiver, en bleu ou en marron clair.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-16",
  "marque": "Zara",
  "nom": "Surchemise matelassée en velours côtelé",
  "nomBoutique": "SOBRECAMISA ACOLCHADA PANA",
  "prix": 39.95,
  "url": "https://www.zara.com/es/es/sobrecamisa-acolchada-pana-p03715823.html",
  "tendance": "casual-velours-cotele",
  "pourquoi": "Entre la surchemise et la veste de travail, en côtelé.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-17",
  "marque": "Zara",
  "nom": "Veste technique avec polaire",
  "nomBoutique": "CHAQUETA TÉCNICA COMBINADO POLAR",
  "prix": 59.95,
  "url": "https://www.zara.com/es/es/chaqueta-tecnica-combinado-polar-p03121300.html",
  "tendance": "casual-outdoor",
  "pourquoi": "Le mélange de veste technique et de polaire, typique du style outdoor.",
  "consulte": "2026-12-15"
 },
 {
  "id": "zara-casual-18",
  "marque": "Zara",
  "nom": "Doudoune en duvet déperlante",
  "nomBoutique": "CAZADORA 80% PLUMÓN - 20% PLUMA WATER REPELLENT",
  "prix": 99.95,
  "url": "https://www.zara.com/es/es/cazadora-80-plumon---20-pluma-water-repellent-p03411001.html",
  "tendance": "casual-outdoor",
  "pourquoi": "La plus chaude de la liste (80 % de duvet), en noir, moutarde, bleu, kaki ou marron.",
  "consulte": "2026-12-15"
 }
];

/** Les pièces du comparatif Zara, reprises par le styliste. */
export const PIECES_COMPAREES: Indispensable[] = [
 {
  "id": "zara-2621",
  "marque": "Zara",
  "nom": "Pull regular fit basique",
  "nomBoutique": "Jersey regular fit básico",
  "prix": 27.95,
  "url": "https://www.zara.com/es/es/jersey-regular-fit-basico-p02621302.html",
  "tendance": null,
  "pourquoi": "",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-0774",
  "marque": "Zara",
  "nom": "Jean slim fit basique",
  "nomBoutique": "Jeans slim fit básico",
  "prix": 25.95,
  "url": "https://www.zara.com/es/es/jeans-slim-fit-basico-p00774333.html",
  "tendance": null,
  "pourquoi": "",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-4519",
  "marque": "Zara",
  "nom": "Chemise soft regular fit",
  "nomBoutique": "Camisa soft regular fit",
  "prix": 29.95,
  "url": "https://www.zara.com/es/es/camisa-soft-regular-fit-p04519047.html",
  "tendance": null,
  "pourquoi": "",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-3920",
  "marque": "Zara",
  "nom": "Pull 100 % cachemire torsadé",
  "nomBoutique": "Jersey 100% cashmere torzal",
  "prix": 129,
  "url": "https://www.zara.com/es/es/jersey-100-cashmere-torzal-p03920134.html",
  "tendance": null,
  "pourquoi": "",
  "consulte": "2026-12-09"
 },
 {
  "id": "zara-2042",
  "marque": "Zara",
  "nom": "Bottines chelsea en cuir",
  "nomBoutique": "Bota chelsea piel",
  "prix": 69.95,
  "url": "https://www.zara.com/es/es/bota-chelsea-piel-p12042820.html",
  "tendance": null,
  "pourquoi": "",
  "consulte": "2026-12-09"
 }
];

/** La cabine d'essayage : les règles et leurs sources. */
export const CABINE: RegleCabine[] = [
 {
  "id": "epaules",
  "regle": "La couture de l’épaule dépasse à peine l’os de l’épaule ; pour un manteau, un peu plus, mais pas trop, sinon il fait des plis.",
  "sources": [
   {
    "nom": "Gentleman’s Gazette, How A Suit Should Fit (Sven Raphael Schneider)",
    "url": "https://www.gentlemansgazette.com/how-a-suit-should-fit/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Gentleman’s Gazette, How To Buy An Overcoat (Sven Raphael Schneider)",
    "url": "https://www.gentlemansgazette.com/how-to-buy-an-overcoat/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "manches",
  "regle": "La manche laisse voir environ 1,25 cm de chemise, un peu plus si tu aimes.",
  "sources": [
   {
    "nom": "Gentleman’s Gazette, Sleeve Length Guide For Suits, Jackets And Shirts",
    "url": "https://www.gentlemansgazette.com/sleeve-length-suits-shirts-jackets/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "manteau",
  "regle": "Essaie-le avec ce que tu mettras dessous, gros pull ou veste ; boutonné, s’il fait des plis en X, il est trop serré.",
  "sources": [
   {
    "nom": "Gentleman’s Gazette, How To Buy An Overcoat (Sven Raphael Schneider)",
    "url": "https://www.gentlemansgazette.com/how-to-buy-an-overcoat/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "pantalon",
  "regle": "Le bas casse à peine sur la chaussure, ou pas du tout.",
  "sources": [
   {
    "nom": "Gentleman’s Gazette, How A Suit Should Fit (Sven Raphael Schneider)",
    "url": "https://www.gentlemansgazette.com/how-a-suit-should-fit/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "maille",
  "regle": "Regarde l’étiquette et cherche la laine ; elle s’étire puis reprend sa forme, et l’air qu’elle retient garde la chaleur.",
  "sources": [
   {
    "nom": "Woolmark (organisme de la filière laine), What is the Wool Fibre?",
    "url": "https://www.woolmark.com/fibre/what-is-the-wool-fibre/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "cuir",
  "regle": "Il se détend un peu en se portant ; prends-le ajusté plutôt qu’ample.",
  "sources": [],
  "statut": "a-confirmer"
 },
 {
  "id": "chaussures",
  "regle": "Essaie-les en fin de journée, avec des chaussettes aussi épaisses que celles que tu porteras ; il faut environ 1,3 cm devant le plus long orteil, et le talon ne doit pas glisser.",
  "sources": [
   {
    "nom": "OrthoInfo, Académie américaine des chirurgiens orthopédistes (AAOS), Shoes: Finding the Right Fit",
    "url": "https://www.orthoinfo.org/en/staying-healthy/shoes-finding-the-right-fit",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 }
];

/** La taille selon la marque, d'après les guides officiels. */
export const TAILLES_MARQUES: TailleMarque[] = [
 {
  "marque": "Scuffers",
  "resume": "Coupe large : en M, le sweat fait 65 cm de large ; le mannequin de 1,87 m porte un M.",
  "detail": [
   "Largeur de poitrine du vêtement, d’un côté à l’autre : 63 cm en S, 65 cm en M, 67 cm en L, 70 cm en XL.",
   "Longueur totale : 66,5 cm en M, 69,5 cm en L.",
   "Mannequin homme : 1,87 m, taille M."
  ],
  "sources": [
   {
    "nom": "Scuffers, fiche et guide des tailles du sweat Altered Burgundy Hoodie",
    "url": "https://scuffers.com/products/altered-burgundy-hoodie",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "marque": "EME Studios",
  "resume": "Pour un effet ample, prends une taille au-dessus, conseille la marque.",
  "detail": [
   "Fiche du pull Master Navy : « pour un fit oversize, choisis une taille de plus ».",
   "Mannequin homme : 1,85 m, taille L."
  ],
  "sources": [
   {
    "nom": "EME Studios, fiche Master Navy Knit Sweater",
    "url": "https://emestudios.com/es/es/product/master-navy-knit-sweater",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "marque": "Nike",
  "resume": "Entre deux tailles, prends la plus grande ; l’Air Force 1 taille grand : une demi-taille de moins.",
  "detail": [
   "Guide homme : 42 = US 8,5 = UK 7,5 ; 43 = US 9,5 = UK 8,5 ; 44 = US 10 = UK 9.",
   "Longueur du pied, donnée en pouces et convertie : 42 ≈ 25,9 cm ; 43 ≈ 26,7 cm ; 44 ≈ 27,1 cm.",
   "Fiche Air Force 1 ’07 : le modèle est large, Nike conseille une demi-taille de moins que d’habitude."
  ],
  "sources": [
   {
    "nom": "Nike, guide des tailles chaussures homme (page internationale)",
    "url": "https://www.nike.com/size-fit/mens-footwear",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Nike Espagne, fiche Air Force 1 ’07",
    "url": "https://www.nike.com/es/t/air-force-1-07-zapatillas-jBrhbr/CW2288-111",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "marque": "adidas",
  "resume": "La Samba taille normalement : prends ta taille habituelle. Les pointures vont par tiers.",
  "detail": [
   "Guide chaussures : 42 = UK 8 = US 8,5 (pied 25,9 cm) ; 42 2/3 = US 9 (26,3 cm) ; 43 1/3 = US 9,5 (26,7 cm) ; 44 = US 10 (27,1 cm).",
   "Fiche Samba OG : taille standard, choisis ta taille habituelle. Le site israélien dit la même chose."
  ],
  "sources": [
   {
    "nom": "adidas Espagne, fiche Samba OG et guide des tailles chaussures",
    "url": "https://www.adidas.es/zapatilla-samba-og/B75806.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "adidas Israël, fiche Samba OG",
    "url": "https://www.adidas.co.il/en/samba-og-shoes/B75806.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "marque": "Mango",
  "resume": "Coupe droite ; le mannequin de 1,85 m porte un M.",
  "detail": [
   "Fiche « Jersey 100% lana merino cuello alto » : « silhouette droite », tailles du S au XXL.",
   "Le mannequin mesure 1,85 m et porte un M."
  ],
  "sources": [
   {
    "nom": "Mango Espagne, fiche Jersey 100% lana merino cuello alto",
    "url": "https://shop.mango.com/es/es/p/hombre/jerseis-y-cardigans/100-lana/jersey-100-lana-merino-cuello-alto/47001384/99/00",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "Bershka",
  "resume": "Coupe large (boxy) ; le mannequin de 1,87 m porte un L.",
  "detail": [
   "Fiche « Jersey cuello redondo boxy », référence 2348/376/811.",
   "Mannequin : 1,87 m, taille L. Le site israélien dit la même chose."
  ],
  "sources": [
   {
    "nom": "Bershka Espagne, fiche Jersey cuello redondo boxy",
    "url": "https://www.bershka.com/es/jersey-cuello-redondo-boxy-c0p252950175.html?colorId=811",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Bershka Israël, même fiche",
    "url": "https://www.bershka.com/il/%D7%A1%D7%95%D7%95%D7%93%D7%A8-%D7%A6%D7%95%D7%95%D7%90%D7%A8%D7%95%D7%9F-%D7%A2%D7%92%D7%95%D7%9C-%D7%91%D7%92%D7%96%D7%A8%D7%94-%D7%9E%D7%A8%D7%95%D7%91%D7%A2%D7%AA-c0p252950175.html?colorId=811",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "Pull&Bear",
  "resume": "Le mannequin de 1,78 m porte un S.",
  "detail": [
   "Fiche « Jersey básico punto suave », référence 7540323420.",
   "Mannequin : 1,78 m, taille S. Le site israélien dit la même chose."
  ],
  "sources": [
   {
    "nom": "Pull&Bear Espagne, fiche Jersey básico punto suave",
    "url": "https://www.pullandbear.com/es/jersey-basico-punto-suave-l07540323?cS=420",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "Massimo Dutti",
  "resume": "Le mannequin de 1,87 m porte un M, ou un L selon la couleur.",
  "detail": [
   "Fiche « Jersey punto cuello redondo mezcla algodón », référence 0905/211.",
   "Coloris noir : mannequin de 1,87 m en M, comme sur le site israélien. La fiche du coloris marron indique un L."
  ],
  "sources": [
   {
    "nom": "Massimo Dutti Espagne, fiche Jersey punto cuello redondo mezcla algodón",
    "url": "https://www.massimodutti.com/es/jersey-punto-cuello-redondo-mezcla-algodon-l00905211?pelement=70854392",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "New Balance",
  "resume": "La 530 taille un peu petit : une demi-taille de plus, selon le site israélien.",
  "detail": [
   "Fiche israélienne de la 530 (MR530EWB) : « un peu petites, commande une demi-taille de plus ».",
   "La fiche espagnole du même modèle n’affiche pas de conseil de taille."
  ],
  "sources": [
   {
    "nom": "New Balance Israël, fiche 530 MR530EWB",
    "url": "https://www.newbalance.co.il/he/unisex/MR530EWB.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "New Balance Espagne, fiche 530 MR530EWB",
    "url": "https://www.newbalance.es/es/pd/530/MR530-46991-PMG-EMEA.html?dwvar_MR530-46991-PMG-EMEA_style=MR530EWB",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 }
];

/** Espagne ou Israël hors Zara (sites officiels, taux du jour du relevé). */
export const COMPARAISON_MARQUES: ComparaisonMarques | null = {
 "taux": 3.5647,
 "tauxDate": "2026-12-14",
 "tauxSource": {
  "nom": "Banque d'Israël, taux représentatif EUR (API publique)",
  "url": "https://boi.org.il/PublicApi/GetExchangeRate?key=EUR",
  "consulte": "2026-12-14"
 },
 "articles": [
  {
   "marque": "Massimo Dutti",
   "nom": "Pull col rond en maille, mélange coton",
   "reference": "0905/211",
   "couleur": "noir",
   "prixEspagne": 49.95,
   "prixIsrael": 329,
   "urlEs": "https://www.massimodutti.com/es/jersey-punto-cuello-redondo-mezcla-algodon-l00905211?pelement=70854392",
   "urlIl": "https://www.massimodutti.com/il/cotton-blend-knit-sweater-with-round-neck-l00905211?pelement=70854392",
   "consulte": "2026-12-15",
   "note": "Coloris noir lu sur la page israélienne ; en Espagne, d'après le titre de la page.",
   "statut": "a-confirmer"
  },
  {
   "marque": "Bershka",
   "nom": "Pull col rond coupe boxy",
   "reference": "2348/376/811",
   "couleur": "gris",
   "prixEspagne": 25.99,
   "prixIsrael": 159.9,
   "urlEs": "https://www.bershka.com/es/jersey-cuello-redondo-boxy-c0p252950175.html?colorId=811",
   "urlIl": "https://www.bershka.com/il/%D7%A1%D7%95%D7%95%D7%93%D7%A8-%D7%A6%D7%95%D7%95%D7%90%D7%A8%D7%95%D7%9F-%D7%A2%D7%92%D7%95%D7%9C-%D7%91%D7%92%D7%96%D7%A8%D7%94-%D7%9E%D7%A8%D7%95%D7%91%D7%A2%D7%AA-c0p252950175.html?colorId=811",
   "consulte": "2026-12-15",
   "note": "",
   "statut": "verifie"
  },
  {
   "marque": "Pull&Bear",
   "nom": "Pull basique en maille douce",
   "reference": "7540323420",
   "couleur": "bleu roi",
   "prixEspagne": 22.99,
   "prixIsrael": 149.9,
   "urlEs": "https://www.pullandbear.com/es/jersey-basico-punto-suave-l07540323?cS=420",
   "urlIl": "https://www.pullandbear.com/il/jersey-basico-punto-suave-l07540323?cS=420",
   "consulte": "2026-12-15",
   "note": "Prix israélien lu à côté du titre de la fiche ; la page affiche aussi les prix d'autres articles.",
   "statut": "a-confirmer"
  },
  {
   "marque": "Nike",
   "nom": "Air Force 1 '07 blanche",
   "reference": "CW2288-111",
   "couleur": "blanc",
   "prixEspagne": 119.99,
   "prixIsrael": 529.9,
   "urlEs": "https://www.nike.com/es/t/air-force-1-07-zapatillas-jBrhbr/CW2288-111",
   "urlIl": "https://www.nike.com/il/t/air-force-1-07-mens-shoes-jBrhbr/CW2288-111",
   "consulte": "2026-12-15",
   "note": "Exclue des promotions sur les deux sites.",
   "statut": "verifie"
  },
  {
   "marque": "adidas",
   "nom": "Samba OG",
   "reference": "B75806",
   "couleur": "blanc et noir",
   "prixEspagne": 120,
   "prixIsrael": 499.9,
   "urlEs": "https://www.adidas.es/zapatilla-samba-og/B75806.html",
   "urlIl": "https://www.adidas.co.il/en/samba-og-shoes/B75806.html",
   "consulte": "2026-12-15",
   "note": "",
   "statut": "verifie"
  },
  {
   "marque": "New Balance",
   "nom": "530",
   "reference": "MR530EWB",
   "couleur": "blanc et noir",
   "prixEspagne": 120,
   "prixIsrael": 669,
   "urlEs": "https://www.newbalance.es/es/pd/530/MR530-46991-PMG-EMEA.html?dwvar_MR530-46991-PMG-EMEA_style=MR530EWB",
   "urlIl": "https://www.newbalance.co.il/he/unisex/MR530EWB.html",
   "consulte": "2026-12-15",
   "note": "Le coloris MR530SG, blanc et indigo, à 120 € en Espagne, n'existe pas sur le site israélien.",
   "statut": "verifie"
  }
 ],
 "nonCompares": [
  {
   "marque": "Mango",
   "raison": "en Israël, son site ne vend que la femme"
  },
  {
   "marque": "Levi's",
   "raison": "pas de site officiel en Israël"
  }
 ]
};

/** Les marques espagnoles vendues ou non en Israël. */
export const MARQUES_ISRAEL: MarqueIsrael[] = [
 {
  "marque": "Scuffers",
  "boutique": false,
  "livraison": false,
  "sources": [
   {
    "nom": "Scuffers, accueil",
    "url": "https://scuffers.com/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Scuffers, boutiques",
    "url": "https://scuffers.com/pages/stores",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "marque": "EME Studios",
  "boutique": null,
  "livraison": null,
  "sources": [
   {
    "nom": "EME Studios, politique d’envoi",
    "url": "https://emestudios.com/es/es/politica-de-envios",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "Morrison",
  "boutique": false,
  "livraison": false,
  "sources": [
   {
    "nom": "Morrison, accueil",
    "url": "https://morrisonshoes.com/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Morrison, boutiques",
    "url": "https://morrisonshoes.com/pages/morrison-shops",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "marque": "Munich",
  "boutique": null,
  "livraison": true,
  "sources": [
   {
    "nom": "Munich, boutique en ligne",
    "url": "https://www.munichsports.com/es/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Munich, envois",
    "url": "https://www.munichsports.com/envios-cambios",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "Duuo",
  "boutique": false,
  "livraison": null,
  "sources": [
   {
    "nom": "Duuo, boutiques",
    "url": "https://www.duuoshop.com/pages/tiendas-duuo",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Duuo, politique d’envoi",
    "url": "https://www.duuoshop.com/policies/shipping-policy",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "marque": "Pompeii",
  "boutique": null,
  "livraison": null,
  "sources": [
   {
    "nom": "Pompeii, questions fréquentes",
    "url": "https://pompeiibrand.com/en/pages/faqs",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Pompeii, accueil",
    "url": "https://pompeiibrand.com/en",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 }
];

/** L'audit casual du 15/12 : ce qui manquait à l'app pour son style. */
export const AUDIT_CASUAL: { lignes: string[]; consulte: string } = {
 "lignes": [
  "L’app couvre bien les manteaux, le cuir, la grosse maille, le tartan et les baskets.",
  "Pour un style casual, il manque les vestes courtes de tous les jours : le blouson, la veste de travail et la veste de survêtement rétro.",
  "Il manque aussi le jean : les défilés de 2026 reviennent au jean droit, ni slim ni très large.",
  "Le rouge est la couleur de l’hiver selon trois sources de 2026, et l’app n’en parle pas.",
  "À ajouter en priorité : le blouson, la veste de travail et le jean droit, faciles à trouver chez Zara entre 30 et 60 €.",
  "Côté boutiques, il manque Carhartt WIP, Levi’s, COS, The North Face et Nude Project, toutes à Madrid.",
  "Le sweat oversize et le cargo sont écartés : une source de 2026 dit l’oversize dépassé, et aucune ne cite le cargo.",
  "La veste outdoor des années 90 reste à confirmer : une seule source de 2026 la cite clairement."
 ],
 "consulte": "2026-12-15"
};

/** Les marques ajoutées par l'audit : pourquoi elles collent à son style, avec leurs sources. */
export const MARQUES_AUDIT: { id: string; nom: string; pourquoi: string; sources: Source[]; statut: Statut }[] = [
 {
  "id": "carhartt-wip",
  "nom": "Carhartt WIP",
  "pourquoi": "Le spécialiste de la veste de travail : Apparel Resources la cite pour la « chore jacket » de cet hiver.",
  "sources": [
   {
    "nom": "Carhartt WIP Newsroom, « Carhartt WIP Madrid Store Opening » (19/12/2024)",
    "url": "https://newsroom.carhartt-wip.com/carhartt-wip-madrid-store-opening",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Apparel Resources, « Chore coats lead workwear-inspired outerwear » (31/08/2026)",
    "url": "https://apparelresources.com/fashion-news/trends/chore-coats-lead-workwear-inspired-outerwear-fall-winter-2026/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "levis",
  "nom": "Levi's",
  "pourquoi": "Le spécialiste du jean, pour trouver un jean droit à ta taille ; la boutique Callao Preciados fait aussi les retouches.",
  "sources": [
   {
    "nom": "Levi's, localisateur officiel (Fuencarral)",
    "url": "https://locations.levi.com/en-es/es-md/madrid/denim_madrid_es-md_4082.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Levi's, localisateur officiel (Callao Preciados)",
    "url": "https://locations.levi.com/en-es/es-md/madrid/denim_madrid_es-md_5213.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "cos",
  "nom": "COS",
  "pourquoi": "Des vêtements simples et sobres, un cran au-dessus de Zara ; la boutique de Claudio Coello vend la collection homme.",
  "sources": [
   {
    "nom": "Grazia España, « COS reabre en Madrid con un concepto renovado » (16/10/2025)",
    "url": "https://graziamagazine.com/es/articles/cos-reabre-en-madrid-con-un-concepto-renovado/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited España, « H&M refuerza COS en España, con una nueva tienda en Madrid » (18/08/2026, adresse non lue)",
    "url": "https://fashionunited.es/noticias/retail/h-m-refuerza-cos-en-espana-con-una-nueva-tienda-en-madrid/2026081850362",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "the-north-face",
  "nom": "The North Face",
  "pourquoi": "Pour la veste outdoor : doudounes, polaires et vestes techniques à porter en ville.",
  "sources": [
   {
    "nom": "The North Face Espagne, page « Rebajas en tiendas »",
    "url": "https://www.thenorthface.com/es-es/store-sale",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "nude-project",
  "nom": "Nude Project",
  "pourquoi": "Du streetwear espagnol dans l’esprit d’EME et de Scuffers ; IFEMA la classe parmi les marques streetwear les plus influentes de Madrid.",
  "sources": [
   {
    "nom": "Forbes España, « Nude Project se expande en España con la apertura de su primera flagship en Madrid » (07/04/2025)",
    "url": "https://forbes.es/economia/675785/nude-project-se-expande-en-espana-con-la-apertura-de-su-primera-flagship-en-madrid/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "IFEMA MADRID, « Mejores tiendas de streetwear en Madrid » (mis à jour le 20/01/2026)",
    "url": "https://www.ifema.es/visita-madrid/turismo/mejores-tiendas-streetwear-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 }
];

export const BUZZ: Buzz[] = [
 {
  "id": "zara-galliano-reform",
  "marque": "Zara",
  "piece": "Collection Re{form} de John Galliano (sans genre : manteaux, pantalons, chemises)",
  "ceQuOnEnDit": "Sortie le 1er octobre 2026, cette collection sans genre a été en grande partie épuisée en quelques heures, à des prix rares chez Zara (pantalon à 239 €, manteaux près de 500 €). Good On You relève beaucoup de matières synthétiques, et une partie du rejet rappelle le renvoi de Galliano de chez Dior pour des propos de sympathie nazie.",
  "ton": "mitige",
  "sources": [
   {
    "nom": "Sky TG24 (2 octobre 2026)",
    "url": "https://tg24.sky.it/spettacolo/2026/10/02/john-galliano-x-zara",
    "consulte": "2026-12-09"
   },
   {
    "nom": "desired.de (9 octobre 2026)",
    "url": "https://www.desired.de/fashion/719-euro-fuer-ein-zara-kleid-warum-die-ersten-kollektion-von-john-galliano-trotzdem-alle-haben-wollten--01M3VPTNQKY2N49TCHST7SDC93",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Good On You (12 octobre 2026)",
    "url": "https://goodonyou.eco/polyester-in-john-galliano-zara-collaboration/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Ara (23 mars 2026)",
    "url": "https://es.ara.cat/estilo/zara-galliano-lujo-no_129_5687388.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "zara-kolor",
  "marque": "Zara",
  "piece": "Collection Zara x Kolor (duffle-coat à brandebourgs, trench à contrastes, pulls torsadés, pantalon de charpentier)",
  "ceQuOnEnDit": "Arrivée le 3 décembre 2026 en ligne et dans certaines boutiques, cette collaboration avec la marque japonaise Kolor habille hommes, femmes et enfants, avec des manteaux hybrides et beaucoup de superpositions. Wallpaper cite des prix de 79,99 £ (pull torsadé) à 229 £ (duffle-coat) ; elle est trop récente pour savoir si elle part en rupture.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Wallpaper (3 décembre 2026)",
    "url": "https://www.wallpaper.com/fashion-beauty/zara-kolor-collaboration",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Business Today (30 novembre 2026)",
    "url": "https://www.businesstoday.com.my/2026/11/30/zara-and-kolor-join-forces-for-a-cross-category-fashion-collection/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "zara-vestes-brandebourgs",
  "marque": "Zara",
  "piece": "Vestes homme à brandebourgs (alamares)",
  "ceQuOnEnDit": "En novembre 2026, Trendencias et Que.es repèrent quatre vestes homme à brandebourgs chez Zara, d'inspiration militaire et marine, de 35,99 € (effet denim usé, soldée) à 59,95 € (matelassée à col fausse fourrure). Que.es trouve la version matelassée moins réussie et conseille de toucher le tissu et de vérifier les coutures des boucles, qui peuvent s'effilocher.",
  "ton": "mitige",
  "sources": [
   {
    "nom": "Trendencias, rubrique homme (18 novembre 2026)",
    "url": "https://www.trendencias.com/vestido-ellos/cremalleras-botones-alamares-detalle-que-esta-conquistando-chaquetas-masculinas-zara",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Que.es (15 novembre 2026)",
    "url": "https://www.que.es/2026/11/15/chaquetas-zara-hombre-alamares/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara, fiche « Cazadora relaxed fit alamares metálicos » (boutique Costa Rica, vue dans l'index de recherche)",
    "url": "https://www.zara.com/cr/es/cazadora-relaxed-fit-alamares-metalicos-p04302370.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "zara-santa-eulalia-chemises",
  "marque": "Zara",
  "piece": "Chemises Santa Eulalia Barcelona 1843 x Zara (6 modèles)",
  "ceQuOnEnDit": "Six chemises de tailleur en édition limitée, créées avec la maison barcelonaise Santa Eulalia (fondée en 1843), à 59,95 € pièce, en coton italien avec coutures anglaises. FashionUnited y voit Zara qui exporte la « marque Espagne » ; aucune rupture signalée.",
  "ton": "positif",
  "sources": [
   {
    "nom": "FashionUnited (13 octobre 2026)",
    "url": "https://fashionunited.com/news/fashion/santa-eulalia-x-zara-how-inditex-is-exporting-brand-spain/2026101375137",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara Espagne, fiche produit (vue dans l'index de recherche)",
    "url": "https://www.zara.com/es/en/santa-eulalia-barcelona-1843-x-zara-regular-fit-shirt-p05679381.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "bershka-bomber-retro",
  "marque": "Bershka",
  "piece": "Blouson bomber effet cuir à graphismes rétro (49,99 €)",
  "ceQuOnEnDit": "Trendencias le dit viral et adopté par beaucoup d'hommes, et Que.es l'a vu passer trois fois en une semaine sur les réseaux sociaux : blocs de couleur années 80 et lettrage façon campus américain. Coupe ample, à porter avec un jean ou un pantalon à pinces.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Trendencias, rubrique homme (10 novembre 2026)",
    "url": "https://www.trendencias.com/vestido-ellos/bershka-firma-chaqueta-bomber-viral-inspiracion-preppy-para-amantes-looks-retro",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Que.es (6 novembre 2026)",
    "url": "https://www.que.es/2026/11/06/chaqueta-bomber-bershka/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "bershka-blazer-elordi",
  "marque": "Bershka",
  "piece": "Blazer carré à carreaux marron, inspiré de Jacob Elordi (69,99 €)",
  "ceQuOnEnDit": "Inspiré d'une veste Chanel portée par Jacob Elordi fin janvier, pendant la promotion des Hauts de Hurlevent, ce blazer en laine mélangée marron a un revers contrasté et une coupe carrée, assez sobre pour le bureau. Que.es affirme que ce genre de pièce part vite une fois sur les réseaux, sans chiffre à l'appui.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Trendencias, rubrique homme (13 novembre 2026)",
    "url": "https://www.trendencias.com/vestido-ellos/bershka-tiene-chaqueta-inspirada-emblematico-look-jacob-elordi-para-darle-giro-elegante-a-tu-armario-este-invierno",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Que.es (11 novembre 2026)",
    "url": "https://www.que.es/2026/11/11/chaqueta-bershka-jacob-elordi/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "id": "pullbear-dickies-veste-jaune",
  "marque": "Pull&Bear",
  "piece": "Veste jaune Pull&Bear x Dickies (69,99 €)",
  "ceQuOnEnDit": "Pièce phare de la première collaboration avec la marque de vêtements de travail Dickies (automne-hiver 2026) : col montant, poche kangourou, sergé, logo au dos, coupe ample esprit années 90. Que.es et Trendencias la disent virale, sans chiffre de vente.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Que.es (16 octobre 2026)",
    "url": "https://www.que.es/2026/10/16/chaqueta-pull-bear-dickies-viral/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Trendencias, rubrique homme (20 octobre 2026)",
    "url": "https://www.trendencias.com/vestido-ellos/pull-bear-tiene-chaqueta-viral-que-le-planta-cara-al-mal-clima-pieza-su-colaboracion-dickies-para-looks-que-no-pasaran-desapercibidos",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "lefties-basiques-homme",
  "marque": "Lefties",
  "piece": "Pantalon baggy (23 €), t-shirt épais à manches longues (12 €), pull torsadé (23 €)",
  "ceQuOnEnDit": "Le magazine en ligne Kluid juge la qualité très bonne pour le prix et trouve que les mailles tiennent bien au lavage, face à Zara, Pull&Bear ou Bershka au même tarif. Les tailles sont normales (standard Inditex) ; le denim se détend après quelques heures, donc inutile de prendre une taille au-dessus.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Kluid Magazine (26 octobre 2026)",
    "url": "https://kluidmagazine.com/moda/ropa-hombre-lefties/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "id": "lefties-blazer-pied-de-poule",
  "marque": "Lefties",
  "piece": "Blazer pied-de-poule (49,99 €) et surchemise à carreaux (29,99 €)",
  "ceQuOnEnDit": "Trendencias les propose pour un look preppy à petit prix : le blazer coupe classique avec un pull marron clair et un chino à pinces, la surchemise ample façon années 90 sur une chemise Oxford. L'article ne dit rien de la qualité ni des ventes.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Trendencias, rubrique homme (11 novembre 2026)",
    "url": "https://www.trendencias.com/vestido-ellos/lefties-deja-lado-cuadros-camisa-lenador-para-darle-giro-preppy-a-nuestro-look-chaquetas-elegantes-otono",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "id": "massimo-dutti-avis-qualite",
  "marque": "Massimo Dutti",
  "piece": "Manteaux, blazers et pulls : la qualité en question",
  "ceQuOnEnDit": "Sur Trustpilot, la marque a une note de 1,3 sur 5 (3 343 avis). Fin 2026, un acheteur y raconte que les brandebourgs de son manteau homme à 450 £ se sont décousus en quelques jours, et un autre qu'un pull à 100 € boulochait au bout de deux jours.",
  "ton": "negatif",
  "sources": [
   {
    "nom": "Trustpilot, avis clients Massimo Dutti",
    "url": "https://www.trustpilot.com/review/massimodutti.com",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "mango-caban-gris",
  "marque": "Mango",
  "piece": "Caban croisé en laine gris (119,99 €)",
  "ceQuOnEnDit": "Trendencias (rubrique homme) et Que.es le citent dans leurs sélections de cabans de novembre 2026 ; Que.es le juge le plus polyvalent, entre le caban H&M à 89,99 € et celui de Galliano pour Zara à 399 €, le plus commenté. Aucun avis client ni chiffre de vente trouvé.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Trendencias, rubrique homme (10 novembre 2026)",
    "url": "https://www.trendencias.com/vestido-ellos/no-quieres-llevar-chaqueta-siempre-abrigo-marinero-se-convierte-alternativa-sofisticada-elegante-para-tus-looks-otono",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Que.es (6 novembre 2026)",
    "url": "https://www.que.es/2026/11/06/abrigo-marinero-tendencia-otono/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "id": "mango-essentials-vincent-cassel",
  "marque": "Mango",
  "piece": "Ligne Essentials homme (chemises en coton, pantalons droits, blazers déstructurés, pulls fins)",
  "ceQuOnEnDit": "Mango a choisi l'acteur Vincent Cassel comme ambassadeur de sa ligne Essentials homme, avec la campagne « Craft Your Own Story ». C'est la mise en avant de la marque pour l'homme, pas une pièce virale : aucun avis ni rupture trouvé.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Mango, page de la campagne (vue dans l'index de recherche, le site refuse la lecture automatique)",
    "url": "https://shop.mango.com/es/es/e/hombre/craft-your-own-story-featuring-vincent-cassel/2db0d8e6",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "springfield-back-to-office",
  "marque": "Springfield",
  "piece": "Collection homme Back to Office (mailles texturées, chemises effet daim, denim ample)",
  "ceQuOnEnDit": "El Español décrit une ligne homme axée sur le confort : coupes amples, denim, mailles texturées pour le froid, chemises effet daim, polos rayés et vestes à motif graphique dans le dos. Aucune pièce virale, rupture ou avis client trouvé pour Springfield cet automne.",
  "ton": "positif",
  "sources": [
   {
    "nom": "El Español (2 septembre 2026)",
    "url": "https://www.elespanol.com/mujer/moda/20260902/nueva-coleccion-back-to-office-springfield-viste-tendencia-vuelta-trabajo-comodidad-estilo-casual/1003744369480_0.html",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "id": "scalpers-man-hiver-2026",
  "marque": "Scalpers",
  "piece": "Bomber camel à micro-carreaux, veste technique imperméable, vestes en daim",
  "ceQuOnEnDit": "Selon El Español, l'hiver de Scalpers Man tourne autour d'un bomber camel à micro-carreaux, d'une veste technique imperméable, d'une veste enduite à col en velours côtelé et de vestes en daim marine ou caramel. La campagne automne-hiver a pour visage le pilote de F1 argentin Franco Colapinto.",
  "ton": "positif",
  "sources": [
   {
    "nom": "El Español (20 août 2026)",
    "url": "https://www.elespanol.com/corazon/estilo/20260820/camisa-cuadro-chaqueta-claves-scalpers-man-vestir-impecable-invierno/1003744357092_0.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (10 septembre 2026)",
    "url": "https://fashionunited.es/press/moda/scalpers-saca-a-colapinto-del-circuito-para-su-campana/2026091050609",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "id": "eme-studios-archie",
  "marque": "EME Studios",
  "piece": "Collection Archie : veste de survêtement rétro, pulls à col marin, mailles zippées",
  "ceQuOnEnDit": "Neo2 met en avant une veste de survêtement rétro en nylon façon film Marty Supreme, des pulls à col marin et des mailles zippées un peu preppy, vendus en boutique à Madrid et en ligne. Sur le site officiel, les pulls coûtent par exemple 69 € (Sailor) ou 89 € (Master) ; pour le Master, la marque conseille une taille au-dessus pour un effet oversize.",
  "ton": "positif",
  "sources": [
   {
    "nom": "Neo2 (16 septembre 2026)",
    "url": "https://www.neo2.com/el-fondo-de-armario-de-eme-studios-para-fw26-es-mucho-mas-que-solo-basicos/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "EME Studios, fiche Sailor Navy Knit Sweater (site officiel)",
    "url": "https://emestudios.com/es/es/product/sailor-navy-knit-sweater",
    "consulte": "2026-12-09"
   },
   {
    "nom": "EME Studios, fiche Master Navy Knit Sweater (site officiel)",
    "url": "https://emestudios.com/es/es/product/master-navy-knit-sweater",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "id": "eme-studios-avis-clients",
  "marque": "EME Studios",
  "piece": "Mailles, jeans et service après-vente (avis d'acheteurs)",
  "ceQuOnEnDit": "Sur Trustpilot (2,5 sur 5, 33 avis), en novembre 2026, un acheteur loue une maille zippée et un autre trouve la maille moyenne mais les jeans solides ; les plaintes portent surtout sur les retours (avoir au lieu d'un remboursement, frais de douane hors Union européenne). La boutique de Fuencarral affiche 4,2 sur 5 sur Google Maps (954 avis).",
  "ton": "mitige",
  "sources": [
   {
    "nom": "Trustpilot, avis clients EME Studios",
    "url": "https://www.trustpilot.com/review/emestudios.com",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche EMESTUDIOS",
    "url": "https://www.google.com/maps/place/EMESTUDIOS/@40.4236212,-3.7008114,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229ccba89fabd:0x29f5e44354b5d0e6!8m2!3d40.4236212!4d-3.7008114!16s%2Fg%2F11y56sdc7x",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 }
];

export const EME_STUDIOS: FicheMarque | null = {
 "bref": "Streetwear espagnol né à Elche en 2017 : mailles, sweats oversize, denim et vestes, avec une boutique à Madrid.",
 "lieuId": "eme-studios-fuencarral-47",
 "quoi": "Marque espagnole de streetwear fondée en 2017 à Elche (Alicante) par Conra Martínez, d'abord boutique en ligne d'accessoires, relancée vers 2019 comme marque de mode avec Gabriel Morón. Environ 33 millions d'euros de ventes en 2025 (+175 %), boutiques à Madrid, Barcelone et Valence, pop-up ouvert à Amsterdam le 16 octobre 2026.",
 "style": "Streetwear de créateur pour homme et femme : sweats et tee-shirts oversize, mailles, denim et vestes, en collections pensées comme des récits (la marque dit fonctionner plus comme un artiste que comme une marque classique).",
 "exemplePrix": "Pull en maille Master Navy Knit Sweater : 89 € ; veste zippée Forus Navy Track Full Zip : 79 € (site officiel, boutique Espagne, relevé le 9 décembre 2026).",
 "site": "https://emestudios.com/es/es",
 "magasinMadrid": "Calle de Fuencarral 47, 28004 Madrid",
 "sources": [
  {
   "nom": "FashionUnited (16 octobre 2026)",
   "url": "https://fashionunited.es/noticias/retail/eme-studios-desembarca-en-amsterdam-con-una-pop-up/2026101650955",
   "consulte": "2026-12-09"
  },
  {
   "nom": "EME Studios, site officiel (page Sobre nosotros)",
   "url": "https://emestudios.com/es/es/sobre-nosotros",
   "consulte": "2026-12-09"
  },
  {
   "nom": "EME Studios, fiche Master Navy Knit Sweater (site officiel)",
   "url": "https://emestudios.com/es/es/product/master-navy-knit-sweater",
   "consulte": "2026-12-09"
  },
  {
   "nom": "EME Studios, fiche Forus Navy Track Full Zip (site officiel)",
   "url": "https://emestudios.com/es/es/product/forus-navy-track-full-zip",
   "consulte": "2026-12-09"
  },
  {
   "nom": "Google Maps, fiche EMESTUDIOS",
   "url": "https://www.google.com/maps/place/EMESTUDIOS/@40.4236212,-3.7008114,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229ccba89fabd:0x29f5e44354b5d0e6!8m2!3d40.4236212!4d-3.7008114!16s%2Fg%2F11y56sdc7x",
   "consulte": "2026-12-09"
  }
 ],
 "statut": "verifie"
};
