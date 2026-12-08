// Les catégories d'Explorer, leur nom et leur icône (le même trait Lucide que tout le reste).
import { Utensils, Wine, Coffee, Martini, Rainbow, PartyPopper, ShoppingBag, Landmark, type LucideIcon } from 'lucide-react';
import type { Categorie, Lieu } from '../data/types';

export const CATEGORIES: { id: Categorie; nom: string; Icone: LucideIcon }[] = [
  { id: 'restaurant', nom: 'Restaurants', Icone: Utensils },
  { id: 'tapas', nom: 'Tapas', Icone: Wine },
  { id: 'cafe', nom: 'Cafés et brunch', Icone: Coffee },
  { id: 'bar', nom: 'Bars', Icone: Martini },
  { id: 'lgbt', nom: 'LGBTQ+', Icone: Rainbow },
  { id: 'soiree', nom: 'Soirées', Icone: PartyPopper },
  { id: 'shopping', nom: 'Shopping', Icone: ShoppingBag },
  { id: 'visite', nom: 'Visites', Icone: Landmark },
];

const NOM: Record<Categorie, string> = { restaurant: 'Restaurant', tapas: 'Tapas', cafe: 'Café', bar: 'Bar', lgbt: 'LGBTQ+', soiree: 'Soirée', shopping: 'Shopping', visite: 'Visite' };

export const iconeDe = (l: Lieu) => (CATEGORIES.find((c) => c.id === l.categories[0])?.Icone ?? Landmark);
export const genreDe = (l: Lieu) => `${l.categories.map((c) => NOM[c]).join(', ')}, ${l.quartier.split('/')[0]!.trim()}`;

/** Le titre de la liste « à faire » selon le genre de lieu. */
export function titreAFaire(l: Lieu): string {
  if (l.categories.includes('shopping')) return 'À chercher';
  if (l.categories.includes('visite')) return 'À voir';
  if (l.categories.some((c) => c === 'restaurant' || c === 'tapas' || c === 'cafe' || c === 'bar')) return 'Quoi commander';
  return 'À savoir';
}
