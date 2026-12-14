// Le styliste (choix de Victor, 15/12/2026) : une capsule de 8 pièces vérifiées qui fait 4 tenues, et ce qu'il
// lui manque selon ce qu'il a déjà. Écrit à la main : les prix et les liens viennent des relevés (data/shopping.ts),
// jamais d'ici. Chaque identifiant doit exister dans les relevés (vérifié par outils/eprouver-automates.mjs, test 34).
import { INDISPENSABLES, PIECES_COMPAREES } from './shopping';
import type { Indispensable } from './types';

export type Categorie = 'manteau' | 'baskets' | 'maille' | 'gants' | 'echarpe' | 'bonnet' | 'bottines' | 'jean' | 'pantalon' | 'chemise' | 'blouson' | 'veste';

/** Ce qu'il faut pour un séjour d'hiver à Madrid, du plus utile au moins utile. `court` : le nom de la case à cocher. */
export const CATEGORIES: { id: Categorie; nom: string; court: string; pourquoi: string }[] = [
  { id: 'manteau', nom: 'Un manteau chaud', court: 'Manteau chaud', pourquoi: 'Le froid de décembre, surtout le soir : c’est la pièce qui compte le plus.' },
  { id: 'baskets', nom: 'Des baskets pour marcher', court: 'Baskets pour marcher', pourquoi: 'Tu vas marcher toute la journée, parfois sous la pluie.' },
  { id: 'maille', nom: 'Un pull chaud', court: 'Pull chaud', pourquoi: 'Sous le manteau, c’est lui qui tient chaud.' },
  { id: 'gants', nom: 'Des gants', court: 'Gants', pourquoi: 'Le soir, les mains gèlent vite.' },
  { id: 'echarpe', nom: 'Une écharpe', court: 'Écharpe', pourquoi: 'Elle réchauffe une tenue légère en un geste.' },
  { id: 'bonnet', nom: 'Un bonnet ou une casquette', court: 'Bonnet ou casquette', pourquoi: 'Contre le froid et la bruine.' },
  { id: 'bottines', nom: 'Des bottines', court: 'Bottines', pourquoi: 'Plus habillées que des baskets : elles servent dans trois tenues.' },
  { id: 'jean', nom: 'Un jean', court: 'Jean', pourquoi: 'La base de deux tenues sur quatre.' },
  { id: 'pantalon', nom: 'Un pantalon habillé', court: 'Pantalon habillé', pourquoi: 'Pour le dîner et la balade du dimanche.' },
  { id: 'chemise', nom: 'Une chemise', court: 'Chemise', pourquoi: 'Sous un pull ou une veste, elle habille tout de suite.' },
  { id: 'blouson', nom: 'Un blouson', court: 'Blouson', pourquoi: 'La pièce forte du soir : le cuir est partout cet hiver.' },
  { id: 'veste', nom: 'Une veste ou un blazer', court: 'Veste ou blazer', pourquoi: 'Pour un dîner habillé, sans costume.' },
];

/** La sorte de chaque pièce relevée. Une pièce absente d'ici (la cravate) ne compte pas dans « Ce qu'il te manque ». */
export const CATEGORIE_DE: Record<string, Categorie> = {
  'zara-1': 'manteau', 'mango-2': 'manteau',
  'zara-3': 'blouson', 'bershka-4': 'blouson', 'eme-5': 'blouson', 'mango-6': 'blouson', 'zara-7': 'blouson', 'bershka-8': 'blouson', 'bershka-15': 'blouson',
  'zara-9': 'maille', 'mango-10': 'maille', 'bershka-11': 'maille', 'eme-12': 'maille', 'zara-2621': 'maille', 'zara-3920': 'maille',
  'eme-14': 'veste', 'mango-16': 'veste', 'zara-18': 'veste',
  'mango-17': 'pantalon', 'zara-0774': 'jean', 'zara-4519': 'chemise', 'zara-2042': 'bottines',
  'zara-13': 'echarpe', 'scuffers-1': 'gants', 'zara-20': 'bonnet', 'scuffers-2': 'bonnet', 'scuffers-3': 'bonnet',
  'nike-1': 'baskets', 'new-balance-1': 'baskets',
};

export interface Tenue { id: string; titre: string; pour: string; pieces: string[]; tesBaskets?: boolean; pourquoi: string }

/** 4 tenues pour le séjour, faites des 8 mêmes pièces (Zara, Mango, EME Studios). */
export const TENUES: Tenue[] = [
  { id: 'soir', titre: 'Le soir à Chueca', pour: 'La YASS! et les bars', pieces: ['zara-3', 'mango-10', 'zara-0774', 'zara-2042'],
    pourquoi: 'Le blouson court en cuir sur une maille fine : une ligne nette pour la nuit, chaude sans être lourde.' },
  { id: 'diner', titre: 'Le dîner habillé', pour: 'Un restaurant un peu chic', pieces: ['zara-18', 'mango-10', 'mango-17', 'zara-2042'],
    pourquoi: 'Un col roulé sous une veste croisée : l’élégance d’un costume, sans chemise ni cravate.' },
  { id: 'musees', titre: 'Musées sous la pluie', pour: 'Le Prado, le Thyssen, le palais', pieces: ['zara-1', 'eme-12', 'zara-0774'], tesBaskets: true,
    pourquoi: 'Le grand manteau de laine sur une grosse maille : chaud dehors, et tu l’ouvres dans les salles.' },
  { id: 'balade', titre: 'La balade du dimanche', pour: 'Marcher tout l’après-midi', pieces: ['zara-1', 'eme-12', 'mango-17', 'zara-2042'],
    pourquoi: 'Le manteau, la maille marine et le pantalon de laine : soigné pour le jour, sans costume.' },
];

const TOUTES: Indispensable[] = [...INDISPENSABLES, ...PIECES_COMPAREES];
export const piece = (id: string): Indispensable | undefined => TOUTES.find((x) => x.id === id);

/** Les pièces de la capsule, une seule fois chacune, dans l'ordre des tenues. */
export const CAPSULE: string[] = [...new Set(TENUES.flatMap((t) => t.pieces))].filter((id) => piece(id));

/** La pièce à proposer quand une sorte manque : celle de la capsule d'abord, sinon la moins chère. */
export function suggestion(c: Categorie): Indispensable | undefined {
  const dansCapsule = CAPSULE.find((id) => CATEGORIE_DE[id] === c);
  if (dansCapsule) return piece(dansCapsule);
  return TOUTES.filter((x) => CATEGORIE_DE[x.id] === c).sort((a, b) => a.prix - b.prix)[0];
}

/** Ce que Victor a déjà (gardé sur l'iPhone). `fait` : il a validé sa liste une fois. */
export interface GardeRobe { a: Categorie[]; fait: boolean }
export const CLE_GARDE_ROBE = 'garde-robe';
export const GARDE_ROBE_VIDE: GardeRobe = { a: [], fait: false };

/** La cabine d'essayage : ce qu'on essaie, les règles à vérifier (data/shopping.ts, CABINE) et la taille notée qui va avec. */
export type PieceEssayee = 'veste' | 'pantalon' | 'maille' | 'cuir' | 'chaussures';
export const ESSAYAGE: { id: PieceEssayee; nom: string; regles: string[]; taille: 'haut' | 'bas' | 'chaussures' | 'manteau' }[] = [
  { id: 'veste', nom: 'Veste ou manteau', regles: ['epaules', 'manches', 'manteau'], taille: 'manteau' },
  { id: 'pantalon', nom: 'Pantalon ou jean', regles: ['pantalon'], taille: 'bas' },
  { id: 'maille', nom: 'Pull', regles: ['maille'], taille: 'haut' },
  { id: 'cuir', nom: 'Cuir', regles: ['cuir', 'epaules'], taille: 'manteau' },
  { id: 'chaussures', nom: 'Chaussures', regles: ['chaussures'], taille: 'chaussures' },
];
