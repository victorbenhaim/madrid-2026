// Checklists cochables (cases gardées sur l'iPhone). Les éléments sourcés le disent dans Conseils.
export interface ElementChecklist { id: string; titre: string; detail?: string }

export const CHECKLIST_DEPART: ElementChecklist[] = [
  { id: 'avant-hotel', titre: 'Réserver l’hôtel', detail: '5 nuits, petit-déjeuner inclus ; puis le saisir dans Réservations' },
  { id: 'avant-assurance', titre: 'Souscrire l’assurance Harel offerte', detail: '10 jours, sur le site de Cal' },
  { id: 'avant-ben-gurion', titre: 'Choisir l’avantage Ben Gurion', detail: 'Salon ASPIRE à prix réduit ou eSIM Airalo' },
  { id: 'avant-billets', titre: 'Acheter les billets des soirées', detail: 'Zahara et YASS! le 18 ; en option Raphael le 19, Melendi le 21' },
  { id: 'avant-enregistrement', titre: 'S’enregistrer en ligne', detail: 'Dès le mardi 15 décembre à 16 h 05' },
  { id: 'avant-coffre', titre: 'Remplir le Coffre', detail: 'Références FlyAll, PNR, billet et hôtel' },
  { id: 'avant-ecran-accueil', titre: 'Ajouter l’app à l’écran d’accueil', detail: 'Et l’ouvrir une fois en Wi-Fi pour tout garder hors ligne' },
];
