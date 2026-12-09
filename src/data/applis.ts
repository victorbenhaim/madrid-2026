// Applis de transport : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :
// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.
import type { Source, Statut } from './types';

export interface Appli { nom: string; groupe: 'transports' | 'itineraires' | 'taxi'; usage: string; editeur: string; lien: string | null; sources: Source[]; statut: Statut }

export const APPLIS: Appli[] = [
 {
  "nom": "Official Metro de Madrid",
  "groupe": "transports",
  "usage": "L’appli officielle du métro : plan, itinéraires, trafic en direct.",
  "editeur": "Metro de Madrid, S.A.",
  "lien": "https://apps.apple.com/app/id481638277",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/app/id481638277",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Metro de Madrid - apps",
    "url": "https://www.metromadrid.es/en/travel-in-the-metro/apps",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "EMT Madrid",
  "groupe": "transports",
  "usage": "Les bus de la ville : arrêts proches et temps d’attente en direct.",
  "editeur": "EMT Madrid (Empresa Municipal de Transportes de Madrid)",
  "lien": "https://apps.apple.com/app/id332237215",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/fr/app/emt-madrid/id332237215",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Madrid Mobility 360",
  "groupe": "transports",
  "usage": "L’appli de l’EMT qui combine bus, métro, train, vélo et taxi ; elle vend aussi le billet de bus.",
  "editeur": "EMT Madrid",
  "lien": "https://apps.apple.com/app/id1540600891",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/madrid-mobility-360/id1540600891",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "BiciMAD",
  "groupe": "transports",
  "usage": "Les vélos électriques en libre-service : compte, déverrouillage, stations.",
  "editeur": "EMT Madrid",
  "lien": "https://apps.apple.com/app/id1263402487",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/pl/app/bicimad/id1263402487",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Tarjeta Transporte",
  "groupe": "transports",
  "usage": "Lit le solde et recharge une carte de transport en plastique ; elle n’est plus mise à jour.",
  "editeur": "Comunidad de Madrid (Consorcio Regional de Transportes de Madrid, CRTM)",
  "lien": "https://apps.apple.com/app/id1619770175",
  "sources": [
   {
    "nom": "CRTM - apps",
    "url": "https://www.crtm.es/apps?lang=en",
    "consulte": "2026-12-09"
   },
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/us/app/id1619770175",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Renfe Cercanías",
  "groupe": "transports",
  "usage": "Les trains de banlieue : horaires et trains en direct.",
  "editeur": "Renfe Viajeros",
  "lien": "https://apps.apple.com/app/id953441960",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/renfe/id953441960",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Comunidad de Madrid - apps",
    "url": "https://www.comunidad.madrid/servicios/transporte/apps-transporte-publico",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Google Maps",
  "groupe": "itineraires",
  "usage": "Itinéraires en transports avec horaires en direct.",
  "editeur": "Google LLC",
  "lien": "https://apps.apple.com/app/id585027354",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/google-maps-transporte-y-comida/id585027354",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "nom": "Plans",
  "groupe": "itineraires",
  "usage": "Déjà sur ton iPhone, avec des itinéraires en transports en commun.",
  "editeur": "Apple",
  "lien": null,
  "sources": [
   {
    "nom": "Apple - fonctionnalités Plans",
    "url": "https://www.apple.com/ios/maps/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer"
 },
 {
  "nom": "Citymapper",
  "groupe": "itineraires",
  "usage": "Itinéraires en transports en commun : métro, bus EMT et Cercanías.",
  "editeur": "Citymapper Limited",
  "lien": "https://apps.apple.com/app/id469463298",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/citymapper-transporte-p%C3%BAblico/id469463298",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Moovit",
  "groupe": "itineraires",
  "usage": "Itinéraires en transports en commun : métro, bus EMT et BiciMAD.",
  "editeur": "Moovit App Global LTD",
  "lien": "https://apps.apple.com/app/id498477945",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/moovit-transporte-p%C3%BAblico/id498477945",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "TxMad",
  "groupe": "taxi",
  "usage": "L’appli officielle des taxis de la mairie : prix du trajet, suppléments, stations proches.",
  "editeur": "Ayuntamiento de Madrid",
  "lien": "https://apps.apple.com/app/id1253402459",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/txmad/id1253402459",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid - taxi",
    "url": "https://www.esmadrid.com/fr/madrid-en-taxi",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "FreeNow",
  "groupe": "taxi",
  "usage": "Commander un taxi ou une course.",
  "editeur": "Intelligent Apps GmbH",
  "lien": "https://apps.apple.com/app/id357852748",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/app/freenow/id357852748",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Cabify",
  "groupe": "taxi",
  "usage": "Taxi ou VTC, avec le prix estimé avant de partir.",
  "editeur": "Cabify (Cabify Inc.)",
  "lien": "https://apps.apple.com/app/id476087442",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/cabify/id476087442",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 },
 {
  "nom": "Uber",
  "groupe": "taxi",
  "usage": "VTC et Uber Taxi, prix affiché avant de confirmer.",
  "editeur": "Uber Technologies, Inc.",
  "lien": "https://apps.apple.com/app/id368677368",
  "sources": [
   {
    "nom": "App Store",
    "url": "https://apps.apple.com/es/app/uber-solicita-un-viaje/id368677368",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie"
 }
];
