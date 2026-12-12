// Checklists cochables (cases gardées sur l'iPhone). Les éléments sourcés le disent dans Conseils.
import type { Source, Statut } from './types';

export interface ElementChecklist { id: string; titre: string; detail?: string }

export const CHECKLIST_DEPART: ElementChecklist[] = [
  { id: 'avant-hotel', titre: 'Réserver l’hôtel', detail: '5 nuits, petit-déjeuner inclus ; puis le saisir dans Réservations' },
  { id: 'avant-assurance', titre: 'Souscrire l’assurance Harel offerte', detail: '10 jours, sur le site de Cal' },
  { id: 'avant-ben-gurion', titre: 'Choisir l’avantage Ben Gurion', detail: 'Salon ASPIRE à prix réduit ou eSIM Airalo' },
  { id: 'avant-billets', titre: 'Acheter les billets des soirées', detail: 'Zahara et YASS! le 18 ; en option Raphael le 19, Melendi le 21' },
  { id: 'avant-enregistrement', titre: 'S’enregistrer en ligne', detail: 'Dès le mardi 15 décembre à 16 h 05' },
  { id: 'avant-coffre', titre: 'Remplir le Coffre', detail: 'Références FlyAll, PNR, billet et hôtel' },
  { id: 'avant-apps', titre: 'Préparer les apps du voyage', detail: 'Vols, métro, traduction, plan, sécurité : la liste est plus bas' },
  { id: 'avant-calendrier', titre: 'Mettre les rappels dans le Calendrier', detail: 'Enregistrements, vols et taxi de 5 h : le bouton est plus bas' },
  { id: 'avant-ecran-accueil', titre: 'Ajouter l’app à l’écran d’accueil', detail: 'Et l’ouvrir une fois en Wi-Fi pour tout garder hors ligne' },
];

/**
 * Ce que l'app ne peut pas faire en direct (sans serveur) : d'autres apps le font. Audit des apps de voyage du
 * 12/12/2026 (reports/, hors du dépôt) ; fiches App Store vérifiées le même jour dans les boutiques israélienne et espagnole.
 */
export interface AppAPreparer { nom: string; usage: string; appli: string | null; lien: string | null; sources: Source[]; statut: Statut }

const LE_12 = '2026-12-12';
export const APPS_A_PREPARER: AppAPreparer[] = [
  { nom: 'Flighty', appli: 'Flighty', lien: 'https://apps.apple.com/app/id1358823008', statut: 'verifie',
    usage: 'Ajoute tes deux vols : retards et portes d’embarquement en direct. La version payante est offerte pour le premier vol suivi.',
    sources: [{ nom: 'App Store : Flighty', url: 'https://apps.apple.com/us/app/flighty-live-flight-tracker/id1358823008', consulte: LE_12 }] },
  { nom: 'Citymapper', appli: 'Citymapper', lien: 'https://apps.apple.com/app/id469463298', statut: 'a-confirmer',
    usage: 'Métro, bus et trains de banlieue en temps réel, avec une alerte pour descendre au bon arrêt. Vérifie dans l’app que Madrid y est.',
    sources: [{ nom: 'datos.gob.es : Citymapper (2025)', url: 'https://datos.gob.es/en/aplicaciones/citymapper', consulte: LE_12 }, { nom: 'App Store : Citymapper', url: 'https://apps.apple.com/us/app/citymapper-all-live-transit/id469463298', consulte: LE_12 }] },
  { nom: 'Traduction hors ligne', appli: 'Google Traduction', lien: 'https://apps.apple.com/app/id414706506', statut: 'verifie',
    usage: 'Dans Traduire (déjà sur ton iPhone) ou Google Traduction, télécharge l’espagnol et le français en Wi-Fi : la traduction marche ensuite sans réseau, et Google lit les menus avec l’appareil photo.',
    sources: [{ nom: 'Apple : traduire sur l’iPhone', url: 'https://support.apple.com/guide/iphone/translate-text-voice-and-conversations-iphd74cb450f/ios', consulte: LE_12 }, { nom: 'Google Traduction : hors ligne', url: 'https://support.google.com/translate/answer/6142473?hl=en&co=GENIE.Platform%3DiOS', consulte: LE_12 }, { nom: 'Google Traduction : appareil photo', url: 'https://support.google.com/translate/answer/6142483?hl=en&co=GENIE.Platform%3DiOS', consulte: LE_12 }] },
  { nom: 'Plans hors ligne', appli: null, lien: null, statut: 'verifie',
    usage: 'Télécharge la carte de Madrid dans Plans (Cartes hors ligne, en Wi-Fi) : la marche guidée marche ensuite sans réseau.',
    sources: [{ nom: 'Apple : cartes hors ligne sur l’iPhone', url: 'https://support.apple.com/en-us/105084', consulte: LE_12 }] },
  { nom: 'AlertCops', appli: 'AlertCops', lien: 'https://apps.apple.com/app/id1273718252', statut: 'a-confirmer',
    usage: 'L’app officielle de la police espagnole, en français : bouton SOS (ta position et 10 secondes de son) et discussion avec la police, traduite. Inscris-toi avant de partir, et vérifie qu’elle accepte ton numéro israélien.',
    sources: [{ nom: 'App Store : AlertCops', url: 'https://apps.apple.com/bb/app/alertcops/id1273718252', consulte: LE_12 }, { nom: 'AlertCops, site officiel', url: 'https://alertcops.ses.mir.es/', consulte: LE_12 }] },
  { nom: 'Partager ta position', appli: null, lien: null, statut: 'verifie',
    usage: 'Dans Localiser ou Messages, partage ta position avec un proche pendant le voyage ; « Check In » dans Messages le prévient si tu n’es pas bien rentré.',
    sources: [{ nom: 'Apple : partager sa position', url: 'https://support.apple.com/en-us/105104', consulte: LE_12 }, { nom: 'Apple : Check In', url: 'https://support.apple.com/guide/personal-safety/ips56b5bc469/web', consulte: LE_12 }] },
];
