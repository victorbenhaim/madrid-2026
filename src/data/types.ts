// Modèle de données de l'app. Une donnée introuvable reste vide (null) avec le statut « a-confirmer » :
// on n'invente jamais un lieu, un prix, un horaire ou une adresse.

export type Statut = 'verifie' | 'a-confirmer';

export interface Source {
  nom: string;
  url: string;
  /** Date de vérification, AAAA-MM-JJ. */
  consulte: string;
}

export type Categorie = 'restaurant' | 'tapas' | 'cafe' | 'bar' | 'lgbt' | 'soiree' | 'shopping' | 'visite' | 'photo' | 'healthy' | 'casher';

export type CleJour = 'lun' | 'mar' | 'mer' | 'jeu' | 'ven' | 'sam' | 'dim';

/** Plages « HH:MM-HH:MM » séparées par des virgules, « fermé », ou null si inconnu. */
export type Horaires = Record<CleJour, string | null>;

export interface Lieu {
  id: string;
  nom: string;
  categories: Categorie[];
  quartier: string;
  adresse: string;
  lat: number;
  lon: number;
  pourquoi: string;
  aFaire: string[];
  horaires: Horaires | null;
  horairesNote: string | null;
  bonHoraire: string | null;
  prix: string | null;
  site: string | null;
  sources: Source[];
  statut: Statut;
  aConfirmer: string[];
  pertinence: number;
  /** À voir lors d'une première visite à Madrid. */
  incontournable?: boolean;
  /** Une boutique de chaussures ou de sneakers (Shopping › Boutiques, en tête). */
  chaussures?: boolean;
  /** Un bon plan pour dépenser moins : petit prix vérifié, ou gratuit (tout le temps ou à certaines heures). */
  petitPrix?: boolean;
  /** L'audioguide (musées et monuments) : comment l'avoir, combien, en quelle langue. */
  audioguide?: { texte: string; lien: string | null; sources: Source[]; statut: Statut };
}

export interface Evenement {
  id: string;
  titre: string;
  /** Un jour (AAAA-MM-JJ) ou une période. */
  date: string | null;
  du?: string | null;
  au?: string | null;
  heure: string | null;
  lieu: string;
  adresse: string | null;
  lat: number | null;
  lon: number | null;
  prixAPartirDe: string | null;
  billetterie: string | null;
  description: string;
  sources: Source[];
  statut: Statut;
  aConfirmer: string[];
  pertinence: number;
}

/** Comment on rejoint l'étape suivante : le trait de la ligne en dépend. */
export type Mode = 'ligne' | 'vol' | 'pied' | null;

export interface Etape {
  id: string;
  /** « HH:MM », heure locale du lieu de l'étape. */
  heure: string;
  titre: string;
  detail?: string;
  lieuId?: string;
  /** Les autres boutiques que l'étape nomme (« Serrano : On, Nike, adidas Originals, Zara ») : la page de chaque marque y voit son passage. */
  passePar?: string[];
  evenementId?: string;
  /** Lien Google Maps (ou billetterie) pour y aller. */
  lien?: string;
  vers: Mode;
  /** Étape facultative (concert en option). */
  option?: boolean;
  /** Fuseau de l'heure affichée quand ce n'est pas Madrid. */
  fuseau?: 'Asia/Jerusalem';
  /** Étape pas encore vérifiée (horaire, lieu ou événement) : badge « à confirmer ». */
  aConfirmer?: boolean;
  /** Ajoutée par Victor depuis Explorer (on peut la retirer). */
  ajout?: boolean;
  /** On y va pour le dehors (jardins, façade, vue) : les horaires du bâtiment ne comptent pas. */
  exterieur?: boolean;
  /** Heure fixe : ne glisse pas avec le réveil (un créneau gratuit, une réservation, un départ de bus). */
  fixe?: boolean;
  /** Décalée par le réveil du matin (src/lib/reveil.ts) : l'heure prévue au départ. */
  heurePrevue?: string;
  /** Décalée par le réveil, elle ne tient plus avant la prochaine heure fixe. */
  plusLeTemps?: boolean;
  /** Décalée par le réveil, son lieu est fermé à la nouvelle heure. */
  fermee?: boolean;
}

export interface Jour {
  numero: 1 | 2 | 3 | 4 | 5 | 6;
  /** AAAA-MM-JJ */
  date: string;
  titre: string;
  /** Ligne de métro dont le jour prend la couleur. */
  ligne: string;
  etapes: Etape[];
  /** Entre deux étapes : changement de fuseau (« À Madrid, une heure de moins »). */
  changementFuseau?: { apres: string; texte: string };
  /** Une phrase pour finir la journée (rappel du lendemain, coucher tôt). */
  note?: string;
  /** Le programme prévu porte ce nom ; les variantes proposent d'autres journées complètes. */
  nomPrevu?: string;
  variantes?: Variante[];
  /** La journée commence avant 5 h (le départ) : ses heures du petit matin sont celles du jour même, pas de la nuit d'après. */
  debutTot?: boolean;
}

/** Une autre façon de vivre la même journée : Victor choisit, rien n'est imposé. */
export interface Variante {
  id: string;
  nom: string;
  /** L'idée de la journée, en une phrase. */
  idee: string;
  etapes: Etape[];
}

export interface Vol {
  id: 'aller' | 'retour';
  sens: string;
  numero: string;
  compagnie: string;
  depart: { code: string; ville: string; aeroport: string; terminal: string | null; iso: string; fuseau: string };
  arrivee: { code: string; ville: string; aeroport: string; terminal: string | null; iso: string; fuseau: string };
  direct: boolean;
  tarif: string;
  formule: string;
  bagages: { soute: string; cabine: string };
  /** Ouverture de l'enregistrement en ligne (48 h avant). */
  enregistrement: string;
  sources: Source[];
}

export interface Hotel {
  statut: 'a-reserver' | 'reserve';
  nom: string;
  adresse: string;
  lat: number;
  lon: number;
  nuits: number;
  petitDejeuner: boolean;
  arrivee: string;
  depart: string;
  bagagerie: string;
  site: string | null;
  /** L'adresse que les coordonnées (lat, lon) placent vraiment, si elle diffère de `adresse` : la nouvelle
   *  adresse n'a pas encore été trouvée sur le plan, et le prochain enregistrement réessaie. */
  adressePlacee?: string;
}

export interface Avantage {
  id: string;
  titre: string;
  detail: string;
  action?: { libelle: string; url: string };
  aFaireAvantDepart: boolean;
}

/** Shopping (Conseils › Shopping) : tendances de la saison, marques espagnoles, faits pratiques, prix comparés. */
/** `casual` : une tendance de l'audit casual du 15/12 (son style, entre Zara et EME Studios), montrée en premier. */
export interface Tendance { id: string; titre: string; quoi: string; commentLePorter: string; pieces: string[]; ouChercher: string[]; sources: Source[]; statut: Statut; casual?: boolean }
export interface CouleurSaison { nom: string; hex: string; sources: Source[] }
export interface Marque {
  id: string; nom: string; groupe: string; style: string; gamme: string; exemplePrix: string | null; pourToi: string;
  lieuIds: string[]; adresse: string | null; sources: Source[]; statut: Statut;
}
export interface FaitShopping { id: string; titre: string; enBref: string | null; fait: string; sources: Source[]; statut: Statut; aConfirmer: string | null }
export interface ComparaisonPrix {
  articles: { nom: string; reference: string; prixEspagne: number; prixIsrael: number; urlEs: string; urlIl: string }[];
  ecartMoyenPourcent: number | null; taux: number; consulte: string; statut: Statut; note: string;
}
/** Une pièce relevée sur la boutique en ligne espagnole d'une marque (lien direct, prix du jour du relevé). */
export interface Indispensable { id: string; marque: string; nom: string; nomBoutique: string; prix: number; url: string; tendance: string | null; pourquoi: string; consulte: string }
/** Une règle d'essayage du styliste (15/12) : le texte, avec les sources qui le confirment. */
export interface RegleCabine { id: string; regle: string; sources: Source[]; statut: Statut }
/** Un même article (même référence, même couleur) sur le site officiel espagnol et israélien de sa marque. */
export interface ArticleCompare { marque: string; nom: string; reference: string; couleur: string; prixEspagne: number; prixIsrael: number; urlEs: string; urlIl: string; consulte: string; note: string; statut: Statut }
/** Espagne ou Israël hors Zara (15/12) : les articles, le taux du jour du relevé, et les marques qu'on n'a pas pu comparer. */
export interface ComparaisonMarques { taux: number; tauxDate: string; tauxSource: Source | null; articles: ArticleCompare[]; nonCompares: { marque: string; raison: string }[] }
/** Une marque espagnole est-elle vendue en Israël (boutique, livraison) ? null : on ne sait pas. */
export interface MarqueIsrael { marque: string; boutique: boolean | null; livraison: boolean | null; sources: Source[]; statut: Statut }
/** Comment une marque taille, d'après son guide des tailles officiel. */
export interface TailleMarque { marque: string; resume: string; detail: string[]; sources: Source[]; statut: Statut }
/** Ce qu'il se dit sur internet d'une pièce ou d'une marque (presse, avis d'internautes), avec ses sources. */
export interface Buzz { id: string; marque: string; piece: string; ceQuOnEnDit: string; ton: 'positif' | 'mitige' | 'negatif'; sources: Source[]; statut: Statut }
export interface FicheMarque { bref: string; lieuId: string | null; quoi: string; style: string; exemplePrix: string | null; site: string | null; magasinMadrid: string | null; sources: Source[]; statut: Statut }

