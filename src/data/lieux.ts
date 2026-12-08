// Lieux : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :
// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.
import type { Lieu } from './types';

export const LIEUX: Lieu[] = [
 {
  "id": "bodega-de-la-ardosa",
  "nom": "Bodega de la Ardosa",
  "categories": [
   "tapas"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de Colón 13, 28004 Madrid",
  "lat": 40.42377,
  "lon": -3.70177,
  "pourquoi": "Taverne du quartier de Malasaña, connue pour sa tortilla de patatas et son vermouth à la pression ; ouverte tard le soir, donc pratique pour une soirée à Chueca/Malasaña.",
  "aFaire": [
   "Tortilla de patatas (avec oignon)",
   "Vermouth à la pression",
   "Salmorejo"
  ],
  "horaires": {
   "lun": "9:00-2:00",
   "mar": "9:00-2:00",
   "mer": "9:00-2:00",
   "jeu": "9:00-2:00",
   "ven": "9:00-2:30",
   "sam": "9:00-2:30",
   "dim": "9:00-2:00"
  },
  "horairesNote": "horaires habituels (esMadrid) ; Time Out donne 10:00 le week-end, Mes Prestiges 12:00-1:30",
  "bonHoraire": null,
  "prix": null,
  "site": "https://grupoardosa.es/la-ardosa/",
  "sources": [
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/node/94984",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/la-ardosa",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 5
 },
 {
  "id": "chocolateria-san-gines",
  "nom": "Chocolatería San Ginés",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol",
  "adresse": "Pasadizo de San Ginés 5, 28013 Madrid",
  "lat": 40.41677,
  "lon": -3.7068,
  "pourquoi": "Adresse historique du chocolate con churros (chocolat chaud et churros), proche de la Puerta del Sol ; ouverte toute la nuit en fin de semaine.",
  "aFaire": [
   "Chocolate con churros",
   "Porras (churros épais)"
  ],
  "horaires": {
   "lun": "8:00-23:59",
   "mar": "8:00-23:59",
   "mer": "8:00-23:59",
   "jeu": "0:00-23:59",
   "ven": "0:00-23:59",
   "sam": "0:00-23:59",
   "dim": "0:00-23:59"
  },
  "horairesNote": "Time Out : 24 h du jeudi au dimanche et veilles de fête ; lundi à mercredi 8:00-23:59",
  "bonHoraire": null,
  "prix": "environ 4,50 à 5,90 € la portion (guides 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/chocolateria-san-gines",
    "consulte": "2026-12-08"
   },
   {
    "nom": "La Maleta Inquieta (sept. 2026)",
    "url": "https://lamaletainquieta.com/churros-chocolate-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Quelques sources parlent de 24 h/24 tous les jours"
  ],
  "pertinence": 5
 },
 {
  "id": "el-rastro",
  "nom": "El Rastro (marché aux puces)",
  "categories": [
   "visite",
   "shopping"
  ],
  "quartier": "La Latina",
  "adresse": "Plaza de Cascorro y Calle de la Ribera de Curtidores, 28005 Madrid",
  "lat": 40.41058,
  "lon": -3.70732,
  "pourquoi": "Le grand marché aux puces de Madrid, tous les dimanches, autour de la Ribera de Curtidores.",
  "aFaire": [
   "Fouiller les stands de la Ribera de Curtidores",
   "Bières et tapas dans les bars de La Latina",
   "Antiquaires des galeries ouvertes en semaine"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "fermé",
   "sam": "fermé",
   "dim": "09:00-15:00"
  },
  "horairesNote": "Marché les dimanches et jours fériés, 9:00-15:00. Donc seul dimanche 20 décembre est utile dans le voyage ; fermé les autres jours (les boutiques fixes de la rue peuvent ouvrir en semaine). « Los Sábados del Rastro » n'a lieu que le premier samedi du mois, pas le 19 décembre. Très fréquenté, attention aux pickpockets.",
  "bonHoraire": "Arriver vers 9:30-10:00 pour éviter la foule de fin de matinée",
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : El Rastro",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/el-rastro",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "« Bonne heure » non sourcée (conseil de bon sens) ; si le 20/12 est un jour spécial, rien n'est annoncé."
  ],
  "pertinence": 5
 },
 {
  "id": "ll-show-bar",
  "nom": "LL Show Bar",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Pelayo 11, 28004 Madrid",
  "lat": 40.42234,
  "lon": -3.69884,
  "pourquoi": "Petit bar de Chueca avec spectacles de drag chaque soir depuis la fin des années 1990 ; ouvert tous les jours selon son site.",
  "aFaire": [
   "Shows de drag (chaque soir dès 22 h 30)",
   "Séance « tardeo » du samedi après-midi",
   "Entrée libre selon madridtourism.org"
  ],
  "horaires": {
   "lun": "22:00-3:00",
   "mar": "22:00-3:00",
   "mer": "22:00-3:00",
   "jeu": "22:00-3:00",
   "ven": "22:00-3:30",
   "sam": "19:00-3:30",
   "dim": "22:00-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": "Shows de drag chaque soir à partir de 22 h 30 (site officiel)",
  "prix": "entrée libre (madridtourism.org, juillet 2026)",
  "site": "https://llshowbar.com",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/LL+Bar/@40.4223736,-3.6989561,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288616c2bd5b:0x94026a67d7a081fc!8m2!3d40.4223736!4d-3.6989561!16s%2Fg%2F1hc7fhbzw?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "LL Show Bar (site officiel)",
    "url": "https://llshowbar.com",
    "consulte": "2026-12-08"
   },
   {
    "nom": "NightTours",
    "url": "https://www.nighttours.com/madrid/gayguide/ll-gay-show-bar-madrid.html",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Madrid Tourism",
    "url": "https://www.madridtourism.org/lgbtq-nightlife-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Numéro de rue (Pelayo 11) absent du site officiel, identique sur toutes les fiches tierces"
  ],
  "pertinence": 5
 },
 {
  "id": "malacatin",
  "nom": "Malacatín",
  "categories": [
   "restaurant"
  ],
  "quartier": "Embajadores (près du Rastro)",
  "adresse": "Calle de la Ruda 5, 28005 Madrid",
  "lat": 40.41032,
  "lon": -3.70764,
  "pourquoi": "Taverne centenaire proche du Rastro, spécialisée dans le cocido madrileño (pot-au-feu madrilène) ; utile pour le dimanche 20 décembre.",
  "aFaire": [
   "Cocido madrileño",
   "Callos (tripes)"
  ],
  "horaires": {
   "lun": "11:00-18:00",
   "mar": "11:00-18:00",
   "mer": "11:00-0:00",
   "jeu": "11:00-0:00",
   "ven": "11:00-0:00",
   "sam": "11:00-0:00",
   "dim": "11:00-18:00"
  },
  "horairesNote": "esMadrid, fiche mise à jour en avril 2026 (dimanche à mardi 11:00-18:00)",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/restaurants/malacatin",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/restaurantes/malacatin",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Réservation conseillée (souvent complet)"
  ],
  "pertinence": 5
 },
 {
  "id": "museo-reina-sofia",
  "nom": "Museo Nacional Centro de Arte Reina Sofía",
  "categories": [
   "visite"
  ],
  "quartier": "Atocha / Lavapiés",
  "adresse": "Calle de Santa Isabel 52, 28012 Madrid",
  "lat": 40.40805,
  "lon": -3.69442,
  "pourquoi": "Art moderne et contemporain espagnol, avec le Guernica de Picasso, Dalí et Miró.",
  "aFaire": [
   "Guernica de Picasso (salle 206)",
   "Salles Dalí et Miró",
   "Bâtiment Nouvel"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "fermé",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "10:00-14:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026.",
  "bonHoraire": null,
  "prix": "12 € plein tarif (18 € avec audioguide mobile) ; gratuit lun et mer-sam 19:00-21:00 et dim 12:30-14:30 (billet gratuit à réserver en ligne, visiteurs individuels seulement)",
  "site": "https://www.museoreinasofia.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Museo+Nacional+Centro+de+Arte+Reina+Sof%C3%ADa/@40.4079123,-3.6945569,17z/data=!3m1!4b1!4m6!3m5!1s0xd422628db3a07bd:0x309814d159babf71!8m2!3d40.4079123!4d-3.6945569!16zL20vMDFqY3lo?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Museo Reina Sofía : informations pratiques",
    "url": "https://www.museoreinasofia.es/visita",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Que.es : musées gratuits à Noël (3/12/2026)",
    "url": "https://www.que.es/2026/12/03/museos-gratis-navidad-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 5
 },
 {
  "id": "museo-del-prado",
  "nom": "Museo Nacional del Prado",
  "categories": [
   "visite"
  ],
  "quartier": "Barrio de los Jerónimos / Paseo del Arte",
  "adresse": "Paseo del Prado s/n, 28014 Madrid",
  "lat": 40.41379,
  "lon": -3.69204,
  "pourquoi": "Grand musée de peinture ancienne : Velázquez (Las Meninas), Goya, Le Greco, Bosch.",
  "aFaire": [
   "Las Meninas de Velázquez",
   "Les Majas et les Pintures negras de Goya",
   "Le Jardin des délices de Bosch"
  ],
  "horaires": {
   "lun": "10:00-20:00",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:00-20:00",
   "dim": "10:00-19:00"
  },
  "horairesNote": "Ouvert tous les jours du 17 au 21 décembre 2026 (aucune fermeture). Fermé les 25 décembre et 1er janvier ; horaire réduit 10:00-14:00 les 24 et 31 décembre. Horaires habituels d'esMadrid (guide du Tourisme de Madrid, 2026), le site officiel du musée refuse les robots.",
  "bonHoraire": null,
  "prix": "15 € plein tarif, 7,50 € tarif réduit ; gratuit lun-sam 18:00-20:00 et dim/jours fériés 17:00-19:00 (files longues, billet gratuit à retirer en billetterie ou à réserver en ligne) ; audioguide +5 €",
  "site": "https://www.museodelprado.es",
  "sources": [
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Museo del Prado",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/museo-del-prado",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Que.es : musées gratuits à Noël (3/12/2026)",
    "url": "https://www.que.es/2026/12/03/museos-gratis-navidad-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Réservation en ligne conseillée ; prix à reconfirmer sur museodelprado.es (une source tierce donne 18 €, jugée obsolète)."
  ],
  "pertinence": 5
 },
 {
  "id": "salmon-guru",
  "nom": "Salmon Guru",
  "categories": [
   "bar"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de Echegaray 21, 28014 Madrid",
  "lat": 40.4149,
  "lon": -3.69953,
  "pourquoi": "Bar à cocktails créatifs, présent chaque année depuis 2018 dans la liste The World's 50 Best Bars (11e du Top 500 en 2025).",
  "aFaire": [
   "Cocktail signature de la carte (fusion, présentation décalée)",
   "Version sans alcool (10 €)",
   "Arriver tôt : pas de réservation"
  ],
  "horaires": {
   "lun": "16:00-2:00",
   "mar": "16:00-2:00",
   "mer": "16:00-2:00",
   "jeu": "16:00-2:00",
   "ven": "16:00-2:30",
   "sam": "16:00-2:30",
   "dim": "16:00-2:00"
  },
  "horairesNote": "horaires du site officiel (dim-jeu 16 h-2 h, ven-sam 16 h-2 h 30) ; fermé les 24, 25 et 31 décembre et le 1er janvier, donc ouvert pendant votre séjour",
  "bonHoraire": "Pas de réservation : arriver à l'ouverture (16 h) ou en début de soirée pour éviter l'attente (Time Out)",
  "prix": "cocktails à partir de 12 € ; sans alcool 10 € (Time Out)",
  "site": "https://salmonguru.es/en",
  "sources": [
   {
    "nom": "Salmon Guru (site officiel)",
    "url": "https://salmonguru.es/en",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/salmon-guru",
    "consulte": "2026-12-08"
   },
   {
    "nom": "The World's 50 Best Bars",
    "url": "https://www.theworlds50best.com/bars/best-in-the-world/the-list/salmon-guru.html",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 5
 },
 {
  "id": "taberna-la-carmencita",
  "nom": "Taberna La Carmencita",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Libertad 16, 28004 Madrid",
  "lat": 40.42116,
  "lon": -3.69728,
  "pourquoi": "Taverne de 1854 en plein Chueca, cuisine traditionnelle revisitée ; la cuisine reste ouverte jusqu'à minuit en semaine, adaptée au dîner tardif du jeudi 17.",
  "aFaire": [
   "Croquetas (croquettes)",
   "Cocina castiza (plats traditionnels)"
  ],
  "horaires": {
   "lun": "12:30-17:00, 20:00-0:30",
   "mar": "12:30-17:00, 20:00-0:30",
   "mer": "12:30-0:30",
   "jeu": "12:30-0:30",
   "ven": "12:30-1:00",
   "sam": "12:30-1:00",
   "dim": "12:30-0:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "plats de 16 à 26 € (Frommer's)",
  "site": "https://tabernalacarmencita.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Taberna+La+Carmencita/@40.4211596,-3.6972845,17z/data=!3m1!4b1!4m6!3m5!1s0xd422885d04db1e9:0x84ae97365287ad5!8m2!3d40.4211596!4d-3.6972845!16s%2Fg%2F11f19sj4pr?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/taberna-la-carmencita",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Frommer's",
    "url": "https://www.frommers.com/destinations/madrid/restaurants/taberna-la-carmencita",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 5
 },
 {
  "id": "yass-party-sala-but",
  "nom": "YASS! Party à la Sala BUT",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Barceló 11, 28004 Madrid (Sala But)",
  "lat": 40.42702,
  "lon": -3.69971,
  "pourquoi": "Soirée LGBTIQ+ hebdomadaire du vendredi à la Sala BUT. Le site de la soirée annonce la date du vendredi 18 décembre 2026 à 00 h 15, lieu Sala But, Calle Barceló 11.",
  "aFaire": [
   "Soirée du vendredi 18 décembre, début 00 h 15",
   "Deux salles selon l'ancienne fiche Fever : pop/urbain et house",
   "Pas de dress code"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "23:59-6:00",
   "sam": "fermé",
   "dim": "fermé"
  },
  "horairesNote": "Soirée du vendredi soir (portes à 23 h 59, début à 0 h 15) ; les autres soirs, la Sala But accueille d’autres soirées.",
  "bonHoraire": "Avant 1 h 30 avec une invitation gratuite (places limitées)",
  "prix": "14 € en prévente (puis 16 €), 18 € sur place, une boisson comprise",
  "site": "https://yassparty.com/en/madrid/",
  "sources": [
   {
    "nom": "YASS! Party, billetterie officielle (Fourvenues, sur yassparty.com)",
    "url": "https://yassparty.com/en/evento-madrid/?id=r4a8amwwfotkus2w8ww1hbm8nz3nhxwt",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 5
 },
 {
  "id": "zara-gran-via-34",
  "nom": "Zara Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Calle Gran Vía 34, 28013 Madrid",
  "lat": 40.42036,
  "lon": -3.70414,
  "pourquoi": "Magasin Zara de la Gran Vía, à côté de Callao, ouvert tous les jours : étape simple pour le programme shopping du vendredi 18.",
  "aFaire": [
   "Parcourir les collections femme, homme et enfant",
   "Le guide Airbnb (contenu d'utilisateurs, à prendre avec prudence) parle d'un immeuble sur six étages"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "horaires habituels, lundi-dimanche 10 h-22 h (fiche esMadrid et localisateur Zara) ; pas d'horaire spécial de décembre publié",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.zara.com/es/en/stores-locator/zara-madrid-gran-via-s57",
  "sources": [
   {
    "nom": "Zara (localisateur de magasins)",
    "url": "https://www.zara.com/es/en/stores-locator/zara-madrid-gran-via-s57",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid, fiche Zara (Gran Vía)",
    "url": "https://www.esmadrid.com/compras/zara-gran-via",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Horaires de la semaine du 17 au 22 décembre (veille de fêtes) : vérifier le localisateur Zara"
  ],
  "pertinence": 5
 },
 {
  "id": "zara-plaza-de-espana-19",
  "nom": "Zara Plaza de España (Edificio España)",
  "categories": [
   "shopping"
  ],
  "quartier": "Plaza de España",
  "adresse": "Plaza de España 19, 28013 Madrid",
  "lat": 40.42401,
  "lon": -3.71117,
  "pourquoi": "Le plus grand Zara du monde, selon la presse à son ouverture : environ 7 700 m² sur quatre niveaux dans l'Edificio España (le reste de l'immeuble est l'hôtel Riu).",
  "aFaire": [
   "Libre-service de caisse et réservation de cabine d'essayage depuis l'application Zara (fiche esMadrid)",
   "Zara Home est dans le même immeuble, au deuxième étage (voir la fiche dédiée)"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.zara.com/es/en/stores-locator/zara-madrid-plaza-espa%C3%B1a-s14766",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/ZARA/@40.4238661,-3.7108072,17z/data=!3m1!4b1!4m6!3m5!1s0xd42293b7a2eda47:0x964e04f10f121e85!8m2!3d40.4238661!4d-3.7108072!16s%2Fg%2F11sp497vvj?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid, fiche Zara Plaza de España",
    "url": "https://www.esmadrid.com/compras/zara-plaza-espana",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Zara (localisateur de magasins)",
    "url": "https://www.zara.com/es/en/stores-locator/zara-madrid-plaza-espa%C3%B1a-s14766",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Modaes, ouverture du Zara de l'Edificio España",
    "url": "https://www.modaes.com/empresa/inditex-abrira-el-8-de-abril-el-mayor-zara-del-mundo-en-el-edificio-espana",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 5
 },
 {
  "id": "azotea-circulo-de-bellas-artes",
  "nom": "Azotea del Círculo de Bellas Artes",
  "categories": [
   "visite",
   "bar"
  ],
  "quartier": "Barrio de las Letras / Alcalá (près de l'hôtel Regina)",
  "adresse": "Calle de Alcalá 42, 28014 Madrid",
  "lat": 40.41872,
  "lon": -3.69608,
  "pourquoi": "Terrasse panoramique au sommet du Círculo de Bellas Artes, avec vue sur la Gran Vía, Alcalá et les toits de Madrid.",
  "aFaire": [
   "Coucher du soleil (vers 17:45) ou vue nocturne",
   "Verre au café-restaurant (table non garantie avec le billet)",
   "Expositions du bâtiment"
  ],
  "horaires": {
   "lun": "10:00-01:30",
   "mar": "10:00-01:30",
   "mer": "10:00-01:30",
   "jeu": "10:00-01:30",
   "ven": "10:00-02:00",
   "sam": "10:00-02:00",
   "dim": "10:00-01:30"
  },
  "horairesNote": "Horaires officiels dim-jeu 10:00-1:30 (dernier accès 0:30) et ven-sam 10:00-2:00 (dernier accès 1:00). Les horaires du restaurant diffèrent (10:00-1:00 / 1:30). Les heures de fermeture après minuit s'appliquent à la nuit suivante. Ouvert tous les jours du 17 au 21 décembre ; aucune fermeture de décembre indiquée.",
  "bonHoraire": null,
  "prix": "6 € plein tarif, 5 € réduit (billet de la terrasse, en ligne ou à la réception) ; billets en réception uniquement 14:00-16:00 et après 21:00",
  "site": "https://www.circulobellasartes.com/en/azotea/",
  "sources": [
   {
    "nom": "Círculo de Bellas Artes : azotea",
    "url": "https://www.circulobellasartes.com/en/azotea/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Tarif : une source tierce de 2026 donne 5,5 € ; l'officiel donne 6 €. Horaires des 24 et 31 décembre non indiqués."
  ],
  "pertinence": 4
 },
 {
  "id": "bar-cock",
  "nom": "Bar Cock",
  "categories": [
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Reina 16, 28004 Madrid",
  "lat": 40.41989,
  "lon": -3.6988,
  "pourquoi": "Bar à cocktails fondé en 1921, avec classiques et créations récentes.",
  "aFaire": [
   "Cocktail classique",
   "Dernier verre après Del Diego, deux portes plus loin"
  ],
  "horaires": {
   "lun": null,
   "mar": "19:00-3:00",
   "mer": "19:00-3:00",
   "jeu": "19:00-3:00",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": null
  },
  "horairesNote": "fiche esMadrid mise à jour en 2026 : mar-jeu 19 h-3 h, ven-sam 19 h-3 h 30, fermé les 24 et 31 décembre ; lundi et dimanche non précisés (une ancienne fiche donne 19 h-3 h tous les jours)",
  "bonHoraire": null,
  "prix": null,
  "site": "https://barcock.com",
  "sources": [
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/ja/naitoraifu/bar-cock",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.com/madrid/bars-and-pubs/bar-cock",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Ouverture le lundi 21 et le dimanche 20 décembre non précisée",
   "Prix non trouvés"
  ],
  "pertinence": 4
 },
 {
  "id": "barbanarama",
  "nom": "Barbanarama",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de San Bartolomé 8, 28004 Madrid",
  "lat": 40.42173,
  "lon": -3.69849,
  "pourquoi": "Bar gay à dominante pop (tubes des années 80, 90 et 2000) avec des shows de drag.",
  "aFaire": [
   "Pop queer des années 80-2000",
   "Show de drag"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "21:00-3:00",
   "ven": "20:00-3:30",
   "sam": "20:00-3:30",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Barbanarama/@40.4217161,-3.6984477,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288666864e23:0x1b60fd31e72fb048!8m2!3d40.4217161!4d-3.6984477!16s%2Fg%2F11bx1xv5r3?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/barbanarama",
    "consulte": "2026-12-08"
   },
   {
    "nom": "The Gay Agenda",
    "url": "https://www.thegayagenda.fyi/madrid/businesses/barbanarama",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 4
 },
 {
  "id": "bershka-gran-via-25",
  "nom": "Bershka Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 25, 28013 Madrid",
  "lat": 40.41988,
  "lon": -3.70217,
  "pourquoi": "Magasin amiral de Bershka, rouvert avec le nouveau concept de la marque : environ 1 200 m² sur trois niveaux au rez-de-chaussée d'un immeuble du XIXe siècle.",
  "aFaire": [
   "Voir le nouveau concept de magasin de la marque (Modaes, FashionUnited)"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.bershka.com/es/store-locator.html",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Bershka/@40.4199434,-3.7021649,17z/data=!3m1!4b1!4m6!3m5!1s0xd422887707179db:0xc7c9f9c162b08bb1!8m2!3d40.4199434!4d-3.7021649!16s%2Fg%2F1thx9yb6?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes, réouverture du magasin amiral Gran Vía",
    "url": "https://www.modaes.com/empresas/bershka-reabre-su-flagship-de-gran-via-de-madrid-bajo-su-nueva-identidad-de-marca",
    "consulte": "2026-12-08"
   },
   {
    "nom": "FashionUnited, nouveau concept Bershka Gran Vía",
    "url": "https://fashionunited.es/noticias/retail/bershka-estrena-su-nuevo-concepto-de-tienda-en-gran-via/2024093044081",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "casa-alberto",
  "nom": "Casa Alberto",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Huertas / Barrio de las Letras",
  "adresse": "Calle de las Huertas 18, 28014 Madrid",
  "lat": 40.41382,
  "lon": -3.70009,
  "pourquoi": "Taverne de 1827 avec comptoir et salle, connue pour son rabo de toro (queue de bœuf mijotée) ; ouverte le dimanche midi.",
  "aFaire": [
   "Rabo de toro",
   "Albóndigas (boulettes)",
   "Vermouth"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "12:00-23:00",
   "mer": "12:00-23:00",
   "jeu": "12:00-23:00",
   "ven": "12:00-23:00",
   "sam": "12:00-23:00",
   "dim": "12:00-16:00"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche du 4 décembre 2026 : taverne mardi-samedi 12:00-23:00, dimanche 12:00-16:00, fermé le lundi et le dimanche soir ; salle à manger mardi-samedi 13:30-16:00 et 20:00-23:00, dimanche 13:30-16:00",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/casa-alberto",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Réservation seulement pour la salle"
  ],
  "pertinence": 4
 },
 {
  "id": "casa-labra",
  "nom": "Casa Labra",
  "categories": [
   "tapas"
  ],
  "quartier": "Sol",
  "adresse": "Calle de Tetuán 12, 28013 Madrid",
  "lat": 40.41716,
  "lon": -3.70461,
  "pourquoi": "Taverne historique à deux pas de la Puerta del Sol, réputée pour ses tranches de morue panée et ses croquetas, mangées debout au comptoir.",
  "aFaire": [
   "Tajadas de bacalao (morue panée)",
   "Croquetas (croquettes)",
   "Bière à la pression"
  ],
  "horaires": {
   "lun": "18:30-22:30",
   "mar": "11:30-15:30, 18:30-22:30",
   "mer": "11:30-15:30, 18:30-22:30",
   "jeu": "11:30-15:30, 18:30-22:30",
   "ven": "11:30-15:30, 18:30-22:30",
   "sam": "11:30-15:30, 18:30-22:30",
   "dim": "11:30-15:30, 18:30-22:30"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche mise à jour le 4 décembre 2026 : taverne 11:30-15:30 et 18:30-22:30, fermée le lundi matin ; Time Out la dit ouverte tous les jours sauf le 1er janvier ; trop tôt pour le dîner tardif du jeudi",
  "bonHoraire": null,
  "prix": "16 à 30 € par personne (esMadrid, indicatif)",
  "site": "http://www.casalabra.es",
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/casa-labra",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Le restaurant à l'étage est fermé ; seule la taverne est à retenir"
  ],
  "pertinence": 4
 },
 {
  "id": "casa-lucio",
  "nom": "Casa Lucio",
  "categories": [
   "restaurant"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de la Cava Baja 35, 28005 Madrid",
  "lat": 40.41209,
  "lon": -3.70967,
  "pourquoi": "Restaurant traditionnel de la Cava Baja, célèbre pour ses huevos rotos (œufs cassés sur des pommes de terre frites).",
  "aFaire": [
   "Huevos rotos",
   "Cocina castiza (cuisine madrilène traditionnelle)"
  ],
  "horaires": {
   "lun": "13:00-16:00, 20:00-23:45",
   "mar": "13:00-16:00, 20:00-23:45",
   "mer": "13:00-16:00, 20:00-23:45",
   "jeu": "13:00-16:00, 20:00-23:45",
   "ven": "13:00-16:00, 20:00-23:45",
   "sam": "13:00-16:00, 20:00-23:45",
   "dim": "13:00-16:00, 20:00-23:45"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche du 9 octobre 2026 : tous les jours 13:00-16:00 et 20:00-23:45 ; fermé en août",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/casa-lucio",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Réservation conseillée le week-end"
  ],
  "pertinence": 4
 },
 {
  "id": "casa-macareno",
  "nom": "Casa Macareno",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de San Vicente Ferrer 44, 28004 Madrid",
  "lat": 40.4259,
  "lon": -3.70488,
  "pourquoi": "Taverne de Malasaña, tapas et plats andalous, ouverte tard pour un dîner de soirée dans le quartier.",
  "aFaire": [
   "Tapas andalouses",
   "Vins au verre"
  ],
  "horaires": {
   "lun": "12:30-17:00",
   "mar": "12:30-1:30",
   "mer": "12:30-1:30",
   "jeu": "12:30-1:30",
   "ven": "12:30-1:30",
   "sam": "12:30-1:30",
   "dim": "12:30-1:30"
  },
  "horairesNote": "Mes Prestiges, fiche relue en juin 2026 : lundi 12:30-17:00, mardi à dimanche 12:30-1:30",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Mes Prestiges (juin 2026)",
    "url": "https://mesprestiges.com/en/madrid/places/casa-macareno",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Plats exacts à vérifier sur place"
  ],
  "pertinence": 4
 },
 {
  "id": "casa-revuelta",
  "nom": "Casa Revuelta",
  "categories": [
   "tapas"
  ],
  "quartier": "Sol / Austrias",
  "adresse": "Calle de Latoneros 3, 28005 Madrid",
  "lat": 40.41392,
  "lon": -3.70783,
  "pourquoi": "Bar de quartier spécialisé dans la morue panée, ouvert le dimanche matin et midi.",
  "aFaire": [
   "Bacalao rebozado (morue panée)",
   "Bonito (thon)"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "10:30-16:00, 19:00-23:00",
   "mer": "10:30-16:00, 19:00-23:00",
   "jeu": "10:30-16:00, 19:00-23:00",
   "ven": "10:30-16:00, 19:00-23:00",
   "sam": "10:30-16:00, 19:00-23:00",
   "dim": "10:30-16:00"
  },
  "horairesNote": "Mes Prestiges, fiche relue en juin 2026 ; fermé le lundi",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Mes Prestiges (juin 2026)",
    "url": "https://mesprestiges.com/en/madrid/places/casa-revuelta",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "la-campana-calamares",
  "nom": "Cervecería La Campana",
  "categories": [
   "tapas"
  ],
  "quartier": "Sol",
  "adresse": "Calle de las Botoneras 6, 28012 Madrid",
  "lat": 40.41485,
  "lon": -3.70683,
  "pourquoi": "Adresse classique du bocadillo de calamares (sandwich aux calamars frits), à côté de la Plaza Mayor ; service rapide au comptoir.",
  "aFaire": [
   "Bocadillo de calamares",
   "Caña (bière pression)"
  ],
  "horaires": {
   "lun": "10:00-23:00",
   "mar": "10:00-23:00",
   "mer": "10:00-23:00",
   "jeu": "fermé",
   "ven": "10:00-23:00",
   "sam": "10:00-23:00",
   "dim": "10:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "environ 4,50 € le bocadillo, paiement en espèces seulement (guide de septembre 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Cervecer%C3%ADa+La+Campana/@40.4149117,-3.7068219,17z/data=!4m6!3m5!1s0xd42287f228ad10f:0xce01fda329a51776!8m2!3d40.4149117!4d-3.7068219!16s%2Fg%2F1td7dg71?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/la-campana",
    "consulte": "2026-12-08"
   },
   {
    "nom": "La Maleta Inquieta (2026)",
    "url": "https://lamaletainquieta.com/bocadillo-de-calamares-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Espèces seulement"
  ],
  "pertinence": 4
 },
 {
  "id": "dlro-live-ex-delirio",
  "nom": "DLRO Live (ex-Delirio)",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Pelayo 59, 28004 Madrid",
  "lat": 40.42489,
  "lon": -3.69689,
  "pourquoi": "Club de Chueca d'abord connu sous le nom de Delirio puis DLRO Live ; shows de drag et go-go du jeudi au samedi selon TravelGay Asia.",
  "aFaire": [
   "Shows de drag et go-go (jeu-sam)",
   "Danse après minuit"
  ],
  "horaires": {
   "lun": "0:00-5:30",
   "mar": "0:00-5:30",
   "mer": "0:00-5:30",
   "jeu": "0:00-5:30",
   "ven": "0:00-6:00",
   "sam": "0:00-6:00",
   "dim": "0:00-5:30"
  },
  "horairesNote": "site officiel (deliriochueca.com) : dim-jeu minuit-5 h 30, ven, sam et veilles de jour férié minuit-6 h ; billets via Mutick",
  "bonHoraire": "Une source locale note que le club se remplit après 2 h, même en semaine (NightTours)",
  "prix": "non publié (Time Out : « consulter shows »)",
  "site": "https://deliriochueca.com",
  "sources": [
   {
    "nom": "DLRO Live (site officiel)",
    "url": "https://deliriochueca.com",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/dlro-live",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/clubs/dlro-live",
    "consulte": "2026-12-08"
   },
   {
    "nom": "TravelGay Asia",
    "url": "https://www.travelgayasia.com/venue/dlro-live",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Aucune programmation de décembre 2026 trouvée (page /proximos-eventos du site)",
   "Le Delirio d'origine (Calle de la Libertad 28) est marqué fermé par Time Out : ne pas s'y rendre",
   "Prix non publiés"
  ],
  "pertinence": 4
 },
 {
  "id": "el-corte-ingles-callao-gourmet-experience",
  "nom": "El Corte Inglés Callao et Gourmet Experience",
  "categories": [
   "shopping"
  ],
  "quartier": "Callao / Preciados",
  "adresse": "Plaza de Callao s/n, 28013 Madrid",
  "lat": 40.4196,
  "lon": -3.70511,
  "pourquoi": "Grand magasin du centre ; à l'étage supérieur, la Gourmet Experience (environ 1 500 m², dix adresses) a vue sur la Gran Vía, le Palais royal et la Plaza de España.",
  "aFaire": [
   "Monter à la Gourmet Experience pour la vue sur la Gran Vía et le Palais royal",
   "Pintxos à Imanol, huîtres et cocktails au Juanillo Club, glace Amorino",
   "Terrasse du dernier étage : horaires de fermeture à vérifier"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.elcorteingles.es/centroscomerciales/es/eci/centros/centro-comercial-preciados-callao",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/El+Corte+Ingl%C3%A9s+Preciados-+Callao+Edificio+Electr%C3%B3nica/@40.4179409,-3.7050751,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287db986ff27:0x30550cddc705e4e8!8m2!3d40.4179409!4d-3.7050751!16s%2Fg%2F11bw2g7h_p?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid Tourism (ex-esMadrid), Gourmet Experience Callao",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/gourmet-experience-callao",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid, Gourmet Experience",
    "url": "https://www.timeout.com/madrid/shops/gourmet-experience",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "fulanita-de-tal",
  "nom": "Fulanita de Tal",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Regueros 9, 28004 Madrid",
  "lat": 40.42465,
  "lon": -3.69647,
  "pourquoi": "Bar de référence de la nuit LGBTIQ+ de Chueca, né petit bar lesbien devenu une marque ; concerts via « Fulanita en Vivo », majoritairement par des artistes femmes.",
  "aFaire": [
   "Verre au bar",
   "Concert ou séance DJ",
   "Séance de tardeo « Flashback by Fulanita »"
  ],
  "horaires": {
   "lun": null,
   "mar": null,
   "mer": null,
   "jeu": "22:00-3:30",
   "ven": "22:00-3:30",
   "sam": "22:00-3:30",
   "dim": "22:00-3:30"
  },
  "horairesNote": "fiche Madrid City Tourism (ex-esMadrid) mise à jour le 9 octobre 2026 : jeu-dim 22 h-3 h 30, également les veilles de jour férié ; lundi à mercredi non précisés (la même fiche dit « ouvert 365 jours » et « du mercredi au dimanche »)",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/fulanita-de-tal",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.com/madrid/clubs/fulanita-de-tal",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/fulanita-de-tal",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Ouverture le mercredi non tranchée (sans effet sur jeu. 17 à dim. 20)",
   "Programme de concerts de décembre 2026 non trouvé",
   "Prix non trouvés"
  ],
  "pertinence": 4
 },
 {
  "id": "juana-la-loca",
  "nom": "Juana la Loca",
  "categories": [
   "tapas"
  ],
  "quartier": "La Latina",
  "adresse": "Plaza de la Puerta de Moros 4, 28005 Madrid",
  "lat": 40.41137,
  "lon": -3.71105,
  "pourquoi": "Bar à pintxos de La Latina, connu pour sa tortilla ; ouvert le dimanche midi.",
  "aFaire": [
   "Tortilla de patatas",
   "Pintxos"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "13:00-17:00, 20:00-0:30",
   "mer": "13:00-17:00, 20:00-0:30",
   "jeu": "13:00-17:00, 20:00-0:30",
   "ven": "13:00-17:00, 20:00-0:30",
   "sam": "13:00-17:00, 20:00-0:30",
   "dim": "13:00-17:00"
  },
  "horairesNote": "Time Out ; une autre source donne des horaires différents",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/juana-la-loca",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Horaires divergents entre sources"
  ],
  "pertinence": 4
 },
 {
  "id": "la-casa-del-abuelo",
  "nom": "La Casa del Abuelo",
  "categories": [
   "tapas"
  ],
  "quartier": "Sol",
  "adresse": "Calle de la Victoria 12, 28012 Madrid",
  "lat": 40.41574,
  "lon": -3.70176,
  "pourquoi": "Bar centenaire près de Sol, célèbre pour ses gambas al ajillo (crevettes à l'ail).",
  "aFaire": [
   "Gambas al ajillo",
   "Gambas a la plancha",
   "Vin doux El Abuelo"
  ],
  "horaires": {
   "lun": "12:00-23:00",
   "mar": "12:00-23:00",
   "mer": "12:00-23:00",
   "jeu": "12:00-23:00",
   "ven": "12:00-23:00",
   "sam": "12:00-23:00",
   "dim": "12:00-23:00"
  },
  "horairesNote": "esMadrid, fiche du 20/04/2026 ; Trip.com donne jusqu'à 0:00/1:00",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/restaurantes/casa-abuelo",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Fermeture du soir : 23:00 ou 0:00 selon les sources"
  ],
  "pertinence": 4
 },
 {
  "id": "la-tasquita-de-enfrente",
  "nom": "La Tasquita de Enfrente",
  "categories": [
   "restaurant"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de la Ballesta 6, 28004 Madrid",
  "lat": 40.42134,
  "lon": -3.70353,
  "pourquoi": "Table reconnue du Guide Michelin, cuisine de produits du marché, à quelques minutes de Chueca et de la Gran Vía.",
  "aFaire": [
   "Menu selon le marché",
   "Produits de saison"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "13:30-16:30, 20:30-23:00",
   "mer": "13:30-16:30, 20:30-23:00",
   "jeu": "13:30-16:30, 20:30-23:00",
   "ven": "13:30-16:30, 20:30-23:00",
   "sam": "13:30-16:30, 20:30-23:00",
   "dim": "fermé"
  },
  "horairesNote": "Guide Michelin (dîner jusqu'à 23:00) ; Time Out indique jusqu'à minuit",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Guide Michelin",
    "url": "https://guide.michelin.com/en/comunidad-de-madrid/madrid/restaurant/la-tasquita-de-enfrente",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/restaurantes/la-tasquita-de-enfrente",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Réservation indispensable ; pas adapté au dîner de 22:30 (dernier service 23:00)",
   "Fermé dimanche et lundi"
  ],
  "pertinence": 4
 },
 {
  "id": "la-venencia",
  "nom": "La Venencia",
  "categories": [
   "bar"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de Echegaray 7, 28014 Madrid",
  "lat": 40.41579,
  "lon": -3.69957,
  "pourquoi": "Taverne spécialisée dans les xérès (vins de Jerez) servis au verre, sans réservation ni pourboire selon les avis.",
  "aFaire": [
   "Fino ou manzanilla au verre",
   "Amontillado",
   "Accompagner de conserves et fromage"
  ],
  "horaires": {
   "lun": "12:30-15:30, 19:30-24:00",
   "mar": "12:30-15:30, 19:30-24:00",
   "mer": "12:30-15:30, 19:30-24:00",
   "jeu": "12:30-15:30, 19:30-24:00",
   "ven": "12:30-15:30, 19:30-24:00",
   "sam": "12:30-15:30, 19:30-24:00",
   "dim": "12:30-15:30, 19:30-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Venencia/@40.4158357,-3.6995633,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228810eb286a1:0x2b84d4360e8a4a30!8m2!3d40.4158357!4d-3.6995633!16s%2Fg%2F1z44b9wtw?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/restaurantes/venencia",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/la-venencia",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés",
   "Pas de source datée de décembre 2026"
  ],
  "pertinence": 4
 },
 {
  "id": "mercado-de-san-anton",
  "nom": "Mercado de San Antón",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Augusto Figueroa 24, 28004 Madrid",
  "lat": 40.42194,
  "lon": -3.69758,
  "pourquoi": "Marché couvert de Chueca avec stands de cuisine et une terrasse au dernier étage ; ouvert jusqu'à minuit, idéal pour un dîner tardif à deux pas de l'hôtel de la zone.",
  "aFaire": [
   "Grignoter aux stands gastronomiques (étage 2)",
   "Dîner ou verre à la terrasse du 3e étage"
  ],
  "horaires": {
   "lun": "12:00-0:00",
   "mar": "12:00-0:00",
   "mer": "12:00-0:00",
   "jeu": "12:00-0:00",
   "ven": "12:00-0:00",
   "sam": "12:00-0:00",
   "dim": "12:00-0:00"
  },
  "horairesNote": "stands gastronomiques 12:00-0:00 tous les jours ; restaurant/terrasse 13:00-1:00 ; étals du marché fermés le dimanche (esMadrid)",
  "bonHoraire": null,
  "prix": null,
  "site": "https://mercadosananton.com",
  "sources": [
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/node/70920",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/restaurantes/mercado-de-san-anton",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Terrasse sans réservation"
  ],
  "pertinence": 4
 },
 {
  "id": "museo-chicote",
  "nom": "Museo Chicote",
  "categories": [
   "bar"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 12, 28013 Madrid",
  "lat": 40.41964,
  "lon": -3.69882,
  "pourquoi": "Bar à cocktails historique de la Gran Vía, dans un décor d'époque ; brunch avec DJ le week-end.",
  "aFaire": [
   "Cocktail classique au comptoir",
   "Brunch du week-end (13 h environ)"
  ],
  "horaires": {
   "lun": "16:00-3:00",
   "mar": "16:00-3:00",
   "mer": "16:00-3:00",
   "jeu": "16:00-3:00",
   "ven": "16:00-3:30",
   "sam": "13:00-3:30",
   "dim": "13:00-3:00"
  },
  "horairesNote": "deux sources actuelles divergent : site officiel (lun-jeu 16 h-3 h, ven 16 h-3 h 30, sam 13 h-3 h 30, dim 13 h-3 h) ; fiche Madrid City Tourism du 9 octobre 2026 (lun-jeu 19 h-3 h, ven 19 h-3 h 30, sam 16 h-3 h 30, dim 19 h-3 h)",
  "bonHoraire": null,
  "prix": null,
  "site": "https://museochicote.com",
  "sources": [
   {
    "nom": "Museo Chicote (site officiel)",
    "url": "https://museochicote.com",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/museo-chicote",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/museo-chicote",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Madrid City Tourism",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/museo-chicote",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Heure d'ouverture : 16 h (site officiel) ou 19 h (Madrid City Tourism, octobre 2026) en semaine ; 13 h ou 16 h le samedi ; 13 h ou 19 h le dimanche",
   "Prix non trouvés"
  ],
  "pertinence": 4
 },
 {
  "id": "museo-thyssen-bornemisza",
  "nom": "Museo Thyssen-Bornemisza",
  "categories": [
   "visite"
  ],
  "quartier": "Barrio de las Letras / Paseo del Arte",
  "adresse": "Paseo del Prado 8, 28014 Madrid",
  "lat": 40.41622,
  "lon": -3.69493,
  "pourquoi": "Collection allant de la Renaissance au pop art, qui complète le Prado et le Reina Sofía.",
  "aFaire": [
   "Parcours chronologique depuis le 2e étage",
   "Impressionnistes et post-impressionnistes",
   "Expositions temporaires du rez-de-chaussée"
  ],
  "horaires": {
   "lun": "12:00-16:00",
   "mar": "10:00-19:00",
   "mer": "10:00-19:00",
   "jeu": "10:00-19:00",
   "ven": "10:00-19:00",
   "sam": "10:00-23:00",
   "dim": "10:00-19:00"
  },
  "horairesNote": "Horaires d'hiver du site officiel. Lundi : ouverture réduite 12:00-16:00, entièrement gratuite (donc lundi 21 décembre : seulement ces 4 heures). Exception : l'exposition « L'univers freudien de Dalí » est fermée le lundi. 24 et 31 décembre : 10:00-15:00 ; fermé le 25.",
  "bonHoraire": null,
  "prix": "14 € plein tarif, 10 € réduit ; gratuit le lundi 12:00-16:00 et le samedi 21:00-23:00 (Thyssen Nights) ; audioguide +5,50 €",
  "site": "https://www.museothyssen.org",
  "sources": [
   {
    "nom": "Museo Thyssen : horaires et tarifs",
    "url": "https://www.museothyssen.org/en/visit/opening-hours-and-prices",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Billet en ligne conseillé ; créneau horaire obligatoire seulement pour l'exposition temporaire à capacité limitée du rez-de-chaussée."
  ],
  "pertinence": 4
 },
 {
  "id": "palacio-real-de-madrid",
  "nom": "Palacio Real de Madrid",
  "categories": [
   "visite"
  ],
  "quartier": "Palacio / Austrias",
  "adresse": "Calle de Bailén s/n, 28071 Madrid",
  "lat": 40.41674,
  "lon": -3.71362,
  "pourquoi": "Résidence officielle de la famille royale (utilisée pour les cérémonies d'État), avec salle du Trône, Armurerie royale et Pharmacie.",
  "aFaire": [
   "Salle du Trône et Salon de Gasparini",
   "Armería Real (armures)",
   "Relève de la garde (gratuite, extérieur)"
  ],
  "horaires": {
   "lun": "10:00-18:00",
   "mar": "10:00-18:00",
   "mer": "10:00-18:00",
   "jeu": "10:00-18:00",
   "ven": "10:00-18:00",
   "sam": "10:00-18:00",
   "dim": "10:00-16:00"
  },
  "horairesNote": "Horaires d'hiver (octobre-mars), dernière entrée 1 h avant la fermeture. Ouvert tous les jours du 17 au 21 décembre, mais fermetures possibles sans préavis pour des cérémonies officielles. Fermé le 25 décembre ; fermé dès 15:00 les 24 et 31.",
  "bonHoraire": null,
  "prix": "18 € plein tarif (visite libre), 9 € réduit (5-16 ans, plus de 65 ans, étudiants jusqu'à 25 ans) ; gratuit lun-jeu 16:00-18:00 pour citoyens UE, ibéro-américains et résidents, billet à retirer en billetterie",
  "site": "https://www.patrimonionacional.es/visitas/palacio-real-de-madrid",
  "sources": [
   {
    "nom": "Patrimonio Nacional : billetterie officielle",
    "url": "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Madrid City Tourism : Palacio Real",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/palacio-real",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Vérifier la liste des fermetures pour actes officiels avant d'y aller ; billet en ligne conseillé (le week-end surtout)."
  ],
  "pertinence": 4
 },
 {
  "id": "parque-del-retiro",
  "nom": "Parque del Retiro",
  "categories": [
   "visite"
  ],
  "quartier": "Retiro",
  "adresse": "Plaza de la Independencia 7, 28001 Madrid",
  "lat": 40.41495,
  "lon": -3.68328,
  "pourquoi": "Grand parc du centre : bassin et monument à Alphonse XII, Bosque del Recuerdo. Le Palacio de Cristal est fermé pour travaux (voir note).",
  "aFaire": [
   "Promenade autour de l'estanque et du monument à Alphonse XII",
   "Extérieur du Palacio de Cristal (recouvert de l'œuvre Fardo)",
   "Dimanche : balade avant ou après El Rastro"
  ],
  "horaires": {
   "lun": "06:00-22:00",
   "mar": "06:00-22:00",
   "mer": "06:00-22:00",
   "jeu": "06:00-22:00",
   "ven": "06:00-22:00",
   "sam": "06:00-22:00",
   "dim": "06:00-22:00"
  },
  "horairesNote": "Horaires d'hiver (octobre-mars), ouvert tous les jours. ATTENTION : le Palacio de Cristal est FERMÉ au public pour restauration, réouverture annoncée vers 2027 ; il reste visible de l'extérieur, enveloppé de l'installation Fardo d'Andrea Canepa jusqu'au 1er janvier 2027. Le Palacio de Velázquez (même régime Reina Sofía) : 10:00-18:00 en hiver, non confirmé pour décembre.",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": "https://www.madrid.es/retiro",
  "sources": [
   {
    "nom": "Madrid City Tourism : Parque del Retiro",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/parque-del-retiro",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid : Palacio de Cristal fermé jusqu'en 2027",
    "url": "https://www.timeout.es/madrid/es/noticias/el-palacio-de-cristal-del-retiro-estara-cerrado-por-obras-hasta-2027-082124",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Museo Reina Sofía : sites du Retiro",
    "url": "https://www.museoreinasofia.es/visita",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Palacio de Velázquez : ouverture en décembre non confirmée (page officielle ambiguë)."
  ],
  "pertinence": 4
 },
 {
  "id": "plaza-mayor",
  "nom": "Plaza Mayor",
  "categories": [
   "visite"
  ],
  "quartier": "Austrias / Sol",
  "adresse": "Plaza Mayor, 28012 Madrid",
  "lat": 40.41539,
  "lon": -3.707,
  "pourquoi": "Place arcadée du XVIIe siècle, centre historique ; son marché de Noël y est installé en décembre.",
  "aFaire": [
   "Marché de Noël (voir agenda)",
   "Bocadillo de calamares aux alentours",
   "Fresques de la Casa de la Panadería"
  ],
  "horaires": {
   "lun": "00:00-24:00",
   "mar": "00:00-24:00",
   "mer": "00:00-24:00",
   "jeu": "00:00-24:00",
   "ven": "00:00-24:00",
   "sam": "00:00-24:00",
   "dim": "00:00-24:00"
  },
  "horairesNote": "Place en accès libre jour et nuit ; seuls les commerces et les stands du marché de Noël ont des horaires (voir agenda.json).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : marché de Noël de la Plaza Mayor",
    "url": "https://www.madridcitytourism.com/agenda/mercado-de-navidad-de-la-plaza-mayor",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "primark-gran-via-32",
  "nom": "Primark Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 32, 28013 Madrid",
  "lat": 40.42031,
  "lon": -3.70345,
  "pourquoi": "Grand magasin Primark de la Gran Vía, présenté comme occupant le plus grand bloc de l'avenue (presse), près des métros Callao et Gran Vía.",
  "aFaire": [
   "Mode à petits prix",
   "Bon contrepoint aux enseignes Inditex voisines"
  ],
  "horaires": {
   "lun": "9:30-22:00",
   "mar": "9:30-22:00",
   "mer": "9:30-22:00",
   "jeu": "9:30-22:00",
   "ven": "9:30-22:00",
   "sam": "9:30-22:30",
   "dim": "9:30-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.primark.com/es-es/stores/madrid",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Primark/@40.4205637,-3.7034011,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287d82b94b69:0xd17e97e7d0276924!8m2!3d40.4205637!4d-3.7034011!16s%2Fg%2F11c3sqy76l?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Salir.com, Primark Gran Vía",
    "url": "https://www.salir.com/primark-gran-via-madrid-neg-126876.html",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid, Compras Gran Vía",
    "url": "https://www.madridcitytourism.com/en/editorial/gran-via-compras",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "taberna-tempranillo",
  "nom": "Taberna El Tempranillo",
  "categories": [
   "tapas"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de la Cava Baja 38, 28005 Madrid",
  "lat": 40.41198,
  "lon": -3.71015,
  "pourquoi": "Taverne à vins de la Cava Baja, ouverte le dimanche, bonne option pour la tournée de tapas du 20 décembre.",
  "aFaire": [
   "Vins au verre",
   "Jamón (jambon)",
   "Tapas à partager"
  ],
  "horaires": {
   "lun": "13:00-16:00, 20:00-0:00",
   "mar": "13:00-16:00, 20:00-0:00",
   "mer": "13:00-16:00, 20:00-0:00",
   "jeu": "13:00-16:00, 20:00-0:00",
   "ven": "13:00-16:00, 20:00-0:00",
   "sam": "13:00-16:00, 20:00-0:00",
   "dim": "13:00-16:00, 20:00-0:00"
  },
  "horairesNote": "Mes Prestiges, fiche relue en mai 2026 : tous les jours 13:00-16:00 et 20:00-0:00 (Time Out concorde)",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Mes Prestiges (mai 2026)",
    "url": "https://mesprestiges.com/en/madrid/places/taberna-tempranillo",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "taberna-la-bola",
  "nom": "Taberna La Bola",
  "categories": [
   "restaurant"
  ],
  "quartier": "Palacio / Ópera",
  "adresse": "Calle de la Bola 5, 28013 Madrid",
  "lat": 40.42,
  "lon": -3.71051,
  "pourquoi": "Maison de 1870 réputée pour son cocido madrileño, cuit en pot individuel.",
  "aFaire": [
   "Cocido madrileño",
   "Callos a la madrileña"
  ],
  "horaires": {
   "lun": "13:00-16:00",
   "mar": "13:00-16:00",
   "mer": "13:00-16:00",
   "jeu": "12:00-20:30",
   "ven": "12:00-20:30",
   "sam": "12:00-20:30",
   "dim": "13:00-16:00"
  },
  "horairesNote": "site officiel labola.es (non daté) : dimanche à mercredi 13:00-16:00, jeudi à samedi 12:00-20:30 ; l'ancienne fiche Time Out donnait un service du soir, qui n'apparaît plus sur le site officiel",
  "bonHoraire": null,
  "prix": "menus de 39,90 à 47 € par personne (site officiel, non daté)",
  "site": "https://labola.es",
  "sources": [
   {
    "nom": "La Bola (site officiel)",
    "url": "https://labola.es",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Le site officiel n'indique ni service du soir ni jours de service du cocido : à confirmer par la réservation",
   "Réserver plusieurs jours à l'avance"
  ],
  "pertinence": 4
 },
 {
  "id": "why-not",
  "nom": "Why Not?",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de San Bartolomé 7, 28004 Madrid",
  "lat": 40.42171,
  "lon": -3.69862,
  "pourquoi": "Lieu historique de la communauté LGBT de Madrid selon Time Out ; musique pop, disco et house, public mixte avec une clientèle hétéro croissante.",
  "aFaire": [
   "Danser sur du pop, disco et house",
   "Enchaîner avec You&Me, Barbanarama et Escape, dans le même quartier"
  ],
  "horaires": {
   "lun": "22:00-3:30",
   "mar": "22:00-3:30",
   "mer": "22:00-3:30",
   "jeu": "22:00-3:30",
   "ven": "22:00-3:30",
   "sam": "22:00-3:30",
   "dim": "22:00-3:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": "pas de prix d'entrée trouvé ; cocktails jugés chers par un avis",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Why+Not/@40.4216733,-3.6986217,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288667c4260f:0x8daa21c4efba007a!8m2!3d40.4216733!4d-3.6986217!16s%2Fg%2F1z44bdfdm?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/why-not",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Schlouk Map",
    "url": "https://www.schlouk-map.com/en/places/why-not",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix d'entrée"
  ],
  "pertinence": 4
 },
 {
  "id": "1862-dry-bar",
  "nom": "1862 Dry Bar",
  "categories": [
   "bar"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle del Pez 27, 28004 Madrid",
  "lat": 40.42414,
  "lon": -3.70651,
  "pourquoi": "Bar à cocktails de Malasaña ouvert en mai 2012, orienté cocktails classiques.",
  "aFaire": [
   "Cocktail classique",
   "Voisin de la rue du Pez : enchaîner avec un bar de Malasaña"
  ],
  "horaires": {
   "lun": "16:00-2:00",
   "mar": "16:00-2:00",
   "mer": "16:00-2:00",
   "jeu": "16:00-2:00",
   "ven": "16:00-2:30",
   "sam": "15:00-2:30",
   "dim": "15:00-2:00"
  },
  "horairesNote": "horaires de la fiche Madrid City Tourism (ex-esMadrid) mise à jour le 9 octobre 2026",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/1862-dry-bar",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Mes Prestiges",
    "url": "https://mesprestiges.com/en/madrid/places/1862-dry-bar",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Difford's Guide",
    "url": "https://www.diffordsguide.com/bars/9NMA67/1862-dry-bar",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "360-rooftop-riu-plaza-espana",
  "nom": "360º Rooftop Bar (Riu Plaza España)",
  "categories": [
   "bar"
  ],
  "quartier": "Plaza de España",
  "adresse": "Gran Vía 84, 28013 Madrid",
  "lat": 40.42419,
  "lon": -3.71103,
  "pourquoi": "Rooftop de l'hôtel Riu Plaza España, vue panoramique sur la ville ; Guías Viajar signale une fermeture vitrée en hiver.",
  "aFaire": [
   "Vue à 360° sur la Gran Vía et le Palais Royal",
   "Cocktail au bar du dernier étage"
  ],
  "horaires": {
   "lun": "11:00-1:00",
   "mar": "11:00-1:00",
   "mer": "11:00-1:00",
   "jeu": "11:00-1:00",
   "ven": "11:00-1:00",
   "sam": "11:00-1:00",
   "dim": "11:00-1:00"
  },
  "horairesNote": "horaires d'un article Time Out ; la fiche esMadrid du « Sky Bar » donne 19 h-3 h avec dernière entrée à minuit",
  "bonHoraire": "Entrée à 10 € de 17 h à minuit en semaine (Time Out) : y aller en fin d'après-midi pour la vue au coucher du soleil (indication générale)",
  "prix": "entrée 5 € en semaine avant 17 h, 10 € ensuite ; week-end 10 € (Time Out) ou 20 € (autre source) ; cocktail environ 12-14 € (Riu, 2021)",
  "site": "https://www.riu.com/blog/terraza-riu-plaza-espana-faq/",
  "sources": [
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/que-hacer/aperitivo-vistas-sin-esperas-nuevo-planazo-hotel-riu-plaza-espana",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/360deg-rooftop-bar",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Zone intérieure ou fermée en décembre non confirmée",
   "Prix d'entrée et horaires divergents"
  ],
  "pertinence": 3
 },
 {
  "id": "angelita",
  "nom": "Angelita (bar à cocktails du sous-sol)",
  "categories": [
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Reina 4, 28004 Madrid",
  "lat": 40.42035,
  "lon": -3.70037,
  "pourquoi": "Bar à cocktails en sous-sol, sous un restaurant et bar à vins ; distingué comme meilleur bar à cocktails d'Espagne 2021 par Fibar selon une fiche.",
  "aFaire": [
   "Cocktail d'auteur",
   "Dîner au restaurant à l'étage avant"
  ],
  "horaires": {
   "lun": "17:30-2:00",
   "mar": "17:30-2:00",
   "mer": "17:30-2:00",
   "jeu": "17:30-2:00",
   "ven": "17:30-2:30",
   "sam": "fermé",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Angelita+Madrid/@40.4203613,-3.700395,17z/data=!3m1!4b1!4m6!3m5!1s0xd422887020233b1:0x73f9d03c5fe29da!8m2!3d40.4203613!4d-3.700395!16s%2Fg%2F11cmmwbdf2?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/angelita-madrid",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Difford's Guide",
    "url": "https://www.diffordsguide.com/bars/9lvNoz/angelita",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/angelita-madrid",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "bears-bar",
  "nom": "Bears Bar",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Pelayo 4, 28004 Madrid",
  "lat": 40.4219,
  "lon": -3.69905,
  "pourquoi": "Bar bear de Chueca qui accueille aussi les rencontres MAD.BEAR ; la semaine MAD.BEAR 2026 se termine le 10 décembre, avant votre séjour.",
  "aFaire": [
   "Verre dans l'ambiance bear",
   "Entrée gratuite habituelle pour les bars de Chueca (guide général)"
  ],
  "horaires": {
   "lun": "19:00-1:00",
   "mar": "19:00-2:00",
   "mer": "19:00-2:00",
   "jeu": "19:00-2:00",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": "19:00-2:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (position identique à notre fiche).",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Bears+Bar/@40.4219645,-3.6990047,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228866ab3917d:0x3584f8fd7f2c3026!8m2!3d40.4219645!4d-3.6990047!16s%2Fg%2F11ckvvc3gp?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/bears-bar",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/bears-bar",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "cafe-comercial",
  "nom": "Café Comercial",
  "categories": [
   "cafe"
  ],
  "quartier": "Chueca / Bilbao",
  "adresse": "Glorieta de Bilbao 7, 28004 Madrid",
  "lat": 40.42871,
  "lon": -3.70197,
  "pourquoi": "Café historique de 1887 à Glorieta de Bilbao, repris par le groupe El Escondite, avec brunch et horaires étendus.",
  "aFaire": [
   "Café et petit-déjeuner",
   "Brunch (le matin)",
   "Vermouth"
  ],
  "horaires": {
   "lun": "8:30-1:00",
   "mar": "8:30-1:00",
   "mer": "8:30-1:00",
   "jeu": "8:30-1:00",
   "ven": "8:30-1:00",
   "sam": "8:30-1:00",
   "dim": "8:30-1:00"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche du 9 octobre 2026 : tous les jours 8:30-1:00",
  "bonHoraire": null,
  "prix": null,
  "site": "https://cafecomercialmadrid.com",
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/cafe-comercial",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "camper-serrano-24",
  "nom": "Camper Serrano",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 24, 28001 Madrid",
  "lat": 40.42386,
  "lon": -3.6879,
  "pourquoi": "Magasin amiral Camper à Madrid : les collections Camper et CAMPERLAB y occupent deux espaces distincts mais reliés (site de la marque).",
  "aFaire": [
   "Voir à la fois Camper et CAMPERLAB",
   "Chaussures de la marque majorquine"
  ],
  "horaires": {
   "lun": "12:00-20:00",
   "mar": "12:00-20:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.camper.com/en_GB/content/serrano-madrid",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Camper+Serrano/@40.4237716,-3.6878924,17z/data=!3m1!4b1!4m6!3m5!1s0xd422890abf5a163:0x43041a57485ba3e2!8m2!3d40.4237716!4d-3.6878924!16s%2Fg%2F1thxmcml?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Camper, magasin Serrano Madrid",
    "url": "https://www.camper.com/en_GB/content/serrano-madrid",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid, Camper",
    "url": "https://www.timeout.es/madrid/es/tiendas/camper",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "casa-camacho",
  "nom": "Casa Camacho",
  "categories": [
   "bar"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de San Andrés 4, 28004 Madrid",
  "lat": 40.42563,
  "lon": -3.70383,
  "pourquoi": "Bar de vermouth à la pression de Malasaña, connu pour son mélange maison « yayo » (vermouth, gin, soda).",
  "aFaire": [
   "Yayo (vermouth, gin et soda)",
   "Vermouth à la pression",
   "Tapas généreuses"
  ],
  "horaires": {
   "lun": "12:30-2:00",
   "mar": "fermé",
   "mer": "12:30-2:00",
   "jeu": "12:30-2:00",
   "ven": "12:30-2:00",
   "sam": "12:30-2:00",
   "dim": "9:00-17:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Casa+Camacho/@40.4256372,-3.7038162,17z/data=!3m1!4b1!4m6!3m5!1s0xd422862621941c9:0xe2f05c206882c60d!8m2!3d40.4256372!4d-3.7038162!16s%2Fg%2F1ttpj5ty?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/casa-camacho",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/restaurantes/casa-camacho",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "catedral-de-la-almudena",
  "nom": "Catedral de la Almudena",
  "categories": [
   "visite"
  ],
  "quartier": "Palacio / Austrias",
  "adresse": "Calle de Bailén 10, 28013 Madrid",
  "lat": 40.41571,
  "lon": -3.71459,
  "pourquoi": "Cathédrale de Madrid, face au Palais royal, avec crypte néo-romane, musée et coupole panoramique.",
  "aFaire": [
   "Nef néogothique et crypte",
   "Musée et coupole avec vue sur le Palais royal",
   "Promenade avec le Palais royal à côté"
  ],
  "horaires": {
   "lun": "10:00-20:30",
   "mar": "10:00-20:30",
   "mer": "10:00-20:30",
   "jeu": "10:00-20:30",
   "ven": "10:00-20:30",
   "sam": "10:00-20:30",
   "dim": "10:00-20:30"
  },
  "horairesNote": "Horaires de la cathédrale (septembre-juin) ; pas de visite pendant les offices. Le musée et la coupole : lundi-samedi 10:00-14:30 seulement, FERMÉS le dimanche (donc dimanche 20 décembre). La crypte : tous les jours 10:00-14:00 et 16:30-20:00. Aucune fermeture de décembre indiquée.",
  "bonHoraire": null,
  "prix": "Cathédrale gratuite (don de 1 € demandé) ; musée + coupole : 8 € plein tarif, 5 € réduit",
  "site": "https://www.catedraldelaalmudena.es",
  "sources": [
   {
    "nom": "Madrid City Tourism : Catedral de la Almudena",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/catedral-de-la-almudena",
    "consulte": "2026-12-08"
   },
   {
    "nom": "La Maleta Inquieta : horaires 2026 (maj. 1/12/2026)",
    "url": "https://lamaletainquieta.com/?p=4755",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Pas de réservation nécessaire ; le site officiel de la cathédrale n'a pas pu être lu, tarifs à reconfirmer sur place."
  ],
  "pertinence": 3
 },
 {
  "id": "chocolateria-valor",
  "nom": "Chocolatería Valor",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol / Ópera",
  "adresse": "Calle del Postigo de San Martín 7, 28013 Madrid",
  "lat": 40.4192,
  "lon": -3.70618,
  "pourquoi": "Chocolatier proche de la Gran Vía, alternative plus calme à San Ginés pour le chocolat chaud et les churros.",
  "aFaire": [
   "Chocolate con churros",
   "Chocolat chaud"
  ],
  "horaires": {
   "lun": "8:00-22:30",
   "mar": "8:00-22:30",
   "mer": "8:00-22:30",
   "jeu": "8:00-22:30",
   "ven": "8:00-0:00",
   "sam": "9:00-1:00",
   "dim": "9:00-22:30"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche du 9 octobre 2026 : lundi-jeudi 8:00-22:30, vendredi et veilles de fête 8:00-0:00, samedi 9:00-1:00, dimanche et jours fériés 9:00-22:30",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/chocolateria-valor-postigo-de-san-martin",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "del-diego",
  "nom": "Del Diego Cocktail Bar",
  "categories": [
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Reina 12, 28004 Madrid",
  "lat": 40.42002,
  "lon": -3.69922,
  "pourquoi": "Bar à cocktails de Chueca, à deux pas de la Gran Vía, classé dans le Top 500 Bars (Falstaff).",
  "aFaire": [
   "Cocktail classique au comptoir",
   "Combiner avec Bar Cock, dans la même rue"
  ],
  "horaires": {
   "lun": "19:00-3:00",
   "mar": "19:00-3:00",
   "mer": "19:00-3:00",
   "jeu": "19:00-3:00",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": "fermé"
  },
  "horairesNote": "horaires de la fiche Madrid City Tourism (ex-esMadrid) mise à jour le 9 octobre 2026 ; dimanche fermé sauf veille de jour férié",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/cocteleria-del-diego",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/it/vita-notturna/cocteleria-del-diego",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/del-diego",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "ecoalf-flagship-santa-barbara",
  "nom": "Ecoalf flagship (Santa Bárbara Palace)",
  "categories": [
   "shopping"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Mejía Lequerica 2, 28004 Madrid",
  "lat": 40.42716,
  "lon": -3.6988,
  "pourquoi": "Magasin amiral de la marque espagnole de mode durable Ecoalf, près de Chueca ; la marque possède aussi un magasin rue Hermosilla 28 (Salamanca).",
  "aFaire": [
   "Vêtements issus de matériaux recyclés (marque durable)"
  ],
  "horaires": {
   "lun": "10:30-20:00",
   "mar": "10:30-20:00",
   "mer": "10:30-20:00",
   "jeu": "10:30-20:00",
   "ven": "10:30-20:00",
   "sam": "10:30-20:00",
   "dim": null
  },
  "horairesNote": "page officielle Ecoalf (08/12/2026) : lundi-samedi 10 h 30-20 h, fermé les 15 et 16 août ; dimanche non indiqué, supposé fermé : à confirmer avant d'y compter",
  "bonHoraire": null,
  "prix": null,
  "site": "https://ecoalf.com/en/pages/madrid",
  "sources": [
   {
    "nom": "Ecoalf, magasins de Madrid",
    "url": "https://ecoalf.com/en/pages/madrid",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Ouverture le dimanche non précisée (la page officielle ne liste que lundi-samedi) ; coordonnées au niveau de la rue seulement."
  ],
  "pertinence": 3
 },
 {
  "id": "el-jardin-de-diana-hyatt-centric",
  "nom": "El Jardín de Diana (Hyatt Centric Gran Vía)",
  "categories": [
   "bar"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 31, 28013 Madrid",
  "lat": 40.42,
  "lon": -3.70375,
  "pourquoi": "Bar du 10e étage de l'hôtel Hyatt Centric, présenté par Time Out comme une azotea vitrée, refuge en hiver, avec vue sur le centre.",
  "aFaire": [
   "Cocktail à partager",
   "Vue sur la Gran Vía depuis le 10e étage"
  ],
  "horaires": {
   "lun": "17:00-1:00",
   "mar": "17:00-1:00",
   "mer": "17:00-1:00",
   "jeu": "17:00-1:00",
   "ven": "17:00-2:00",
   "sam": "17:00-2:00",
   "dim": "17:00-1:00"
  },
  "horairesNote": "horaires d'une fiche Time Out (tiers) ; l'hôtel indique un accès toute l'année, une autre page parle d'un bar d'été",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.hyatt.com/en-US/hotel/spain/hyatt-centric-gran-via-madrid/madct/dining",
  "sources": [
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.com/madrid/bars-and-pubs/el-jardin-de-diana",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Hyatt",
    "url": "https://www.hyatt.com/en-US/hotel/spain/hyatt-centric-gran-via-madrid/madct/dining",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Ouverture en décembre et réservation éventuelle : téléphoner à l'hôtel (+34 91 837 12 34)",
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "el-moderno-concept-store",
  "nom": "El Moderno Concept Store",
  "categories": [
   "shopping"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle Corredera Baja de San Pablo 19, 28004 Madrid",
  "lat": 40.4223,
  "lon": -3.7042,
  "pourquoi": "Concept store de Malasaña côté Gran Vía : décoration, petit mobilier, papeterie et cadeaux, avec des créations de marques et de créateurs locaux (esMadrid, Time Out).",
  "aFaire": [
   "Objets de décoration et papeterie de créateurs",
   "Cadeaux à rapporter"
  ],
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "11:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://elmoderno.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/El+Moderno+Concept+Store/@40.4223706,-3.7043407,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287d3844baaf:0xed4ca159c84f0267!8m2!3d40.4223706!4d-3.7043407!16s%2Fg%2F11cs0f3nfp?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid, El Moderno Concept Store",
    "url": "https://www.timeout.es/madrid/es/tiendas/el-moderno-concept-store",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid, El Moderno Concept Store",
    "url": "https://www.esmadrid.com/compras/moderno-concept-store",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "sidreria-el-tigre",
  "nom": "El Tigre",
  "categories": [
   "tapas"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de las Infantas 23, 28004 Madrid",
  "lat": 40.42036,
  "lon": -3.69785,
  "pourquoi": "Sidrerie de Chueca où chaque boisson est servie avec des tapas offertes ; très fréquentée, surtout le week-end.",
  "aFaire": [
   "Sidra ou caña avec tapas incluses",
   "Racion de jamón ou de tortilla"
  ],
  "horaires": {
   "lun": "12:00-0:30",
   "mar": "12:00-0:30",
   "mer": "12:00-0:30",
   "jeu": "12:00-0:30",
   "ven": "12:00-1:00",
   "sam": "12:00-1:00",
   "dim": "12:00-0:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026. Il y a plusieurs bars El Tigre dans cette rue : celui-ci est au numéro 23.",
  "bonHoraire": null,
  "prix": "tapas incluses avec la boisson (Time Out)",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/El+Tigre+Sidra+Bar/@40.4203579,-3.6978537,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288685e1ab21:0xe3121cc3b13ea7f2!8m2!3d40.4203579!4d-3.6978537!16s%2Fg%2F11cn5rxp6h?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/el-tigre",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/restaurantes/tigre",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Le plus ancien des trois établissements est au 30 (autres au 23)"
  ],
  "pertinence": 3
 },
 {
  "id": "escape-fluide",
  "nom": "Escape (Fluide Escape)",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Gravina 13, 28004 Madrid",
  "lat": 40.42296,
  "lon": -3.69725,
  "pourquoi": "Club queer de Chueca « votre lieu queer de confiance » selon son compte Instagram cité par Time Out ; actif surtout du jeudi au samedi.",
  "aFaire": [
   "Danser jusqu'à 5 h 30 ou 6 h",
   "Jeudi 17 décembre, nuit d'arrivée : sortie possible tard"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "22:00-24:00",
   "sam": "0:00-6:00, 22:00-24:00",
   "dim": "0:00-6:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Escape/@40.4229433,-3.69724,17z/data=!3m1!4b1!4m6!3m5!1s0xd422885fa23fb17:0xc5e9c3009a1935df!8m2!3d40.4229433!4d-3.69724!16s%2Fg%2F1hc5txbzq?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/clubs/escape",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/fluide-escape",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix d'entrée non trouvé"
  ],
  "pertinence": 3
 },
 {
  "id": "federal-cafe-comendadoras",
  "nom": "Federal Café (Comendadoras)",
  "categories": [
   "cafe"
  ],
  "quartier": "Malasaña",
  "adresse": "Plaza de las Comendadoras 9, 28015 Madrid",
  "lat": 40.42705,
  "lon": -3.70924,
  "pourquoi": "Café-brunch de Malasaña, petit-déjeuner et brunch servis le week-end.",
  "aFaire": [
   "Brunch",
   "Café"
  ],
  "horaires": {
   "lun": "9:00-21:00",
   "mar": "9:00-21:00",
   "mer": "9:00-21:00",
   "jeu": "9:00-21:00",
   "ven": "9:00-21:00",
   "sam": "9:00-21:00",
   "dim": "9:00-19:00"
  },
  "horairesNote": "site officiel federalcafe.es (non daté) : lundi-samedi 9:00-21:00, dimanche 9:00-19:00",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.federalcafe.es",
  "sources": [
   {
    "nom": "Federal Café (site officiel)",
    "url": "https://www.federalcafe.es/madrid-comendadoras",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "kluster-rebel-club",
  "nom": "Kluster (au club Rebel)",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chamberí (au nord de Chueca)",
  "adresse": "Calle de Covarrubias 42, 28010 Madrid",
  "lat": 40.43168,
  "lon": -3.69818,
  "pourquoi": "Soirée gay du samedi soir, house et musique électronique, avec quatre bars ; la fiche est de juin 2025.",
  "aFaire": [
   "Soirée house du samedi 19 décembre",
   "Entrée avec boisson incluse selon Wanderlog"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "fermé",
   "sam": "23:30-24:00",
   "dim": "0:00-6:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": "Soirée de minuit à 6 h (Gay Passport)",
  "prix": "non publié (entrée avec boisson incluse selon Wanderlog, sans montant)",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/KLUSTER/@40.4316595,-3.6981632,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288b6479666f:0x1b4d1822bbc8e241!8m2!3d40.4316595!4d-3.6981632!16s%2Fg%2F11bccjk_07?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "The Gay Passport",
    "url": "https://thegaypassport.com/venue/kluster-rebel/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Source de 2025 : confirmer que la soirée existe encore en décembre 2026",
   "Prix d'entrée"
  ],
  "pertinence": 3
 },
 {
  "id": "la-bicicleta-cafe",
  "nom": "La Bicicleta Café",
  "categories": [
   "cafe"
  ],
  "quartier": "Malasaña",
  "adresse": "Plaza de San Ildefonso 9, 28004 Madrid",
  "lat": 40.42378,
  "lon": -3.70225,
  "pourquoi": "Café et brunch sur une place de Malasaña, ambiance de quartier et terrasse.",
  "aFaire": [
   "Brunch (week-end)",
   "Café",
   "Bière à la pression"
  ],
  "horaires": {
   "lun": "9:00-0:00",
   "mar": "9:00-0:00",
   "mer": "9:00-0:00",
   "jeu": "9:00-0:00",
   "ven": "9:00-0:00",
   "sam": "9:00-0:00",
   "dim": "9:00-0:00"
  },
  "horairesNote": "Mes Prestiges, fiche relue en mai 2026 : tous les jours 9:00-0:00 (Time Out donnait d'autres horaires, plus anciens)",
  "bonHoraire": null,
  "prix": "environ 5 à 10 € à la carte (Citylife)",
  "site": null,
  "sources": [
   {
    "nom": "Mes Prestiges (mai 2026)",
    "url": "https://mesprestiges.com/en/madrid/places/la-bicicleta-cafe",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "la-gloria-de-montera",
  "nom": "La Gloria de Montera",
  "categories": [
   "restaurant"
  ],
  "quartier": "Sol / Gran Vía",
  "adresse": "Calle de Caballero de Gracia 10, 28013 Madrid",
  "lat": 40.41946,
  "lon": -3.70089,
  "pourquoi": "Restaurant en retrait de la Gran Vía, entre Sol et Chueca ; service du soir jusqu'à 23:45.",
  "aFaire": [
   "Menu du jour (semaine)",
   "Menu du soir/week-end"
  ],
  "horaires": {
   "lun": "13:00-23:00",
   "mar": "13:00-23:00",
   "mer": "13:00-23:00",
   "jeu": "13:00-23:00",
   "ven": "13:00-23:30",
   "sam": "13:00-23:30",
   "dim": "13:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Gloria+de+Montera/@40.4194528,-3.7007693,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288718dc67b9:0x894bd93a667642e4!8m2!3d40.4194528!4d-3.7007693!16s%2Fg%2F1tvs00dj?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/restaurantes-y-cafes/la-gloria-de-montera",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "la-perejila",
  "nom": "La Perejila",
  "categories": [
   "tapas"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de la Cava Baja 25, 28005 Madrid",
  "lat": 40.41231,
  "lon": -3.70927,
  "pourquoi": "Taverne traditionnelle de la Cava Baja, ouverte tous les jours, y compris le dimanche.",
  "aFaire": [
   "Tapas de la maison",
   "Vermouth"
  ],
  "horaires": {
   "lun": "13:00-16:00, 20:15-24:00",
   "mar": "13:00-16:00, 20:15-24:00",
   "mer": "13:00-16:00, 20:15-24:00",
   "jeu": "13:00-16:00, 20:15-24:00",
   "ven": "13:00-16:00, 20:15-24:00",
   "sam": "13:00-16:00, 20:15-24:00",
   "dim": "13:00-16:00, 20:15-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Perejila/@40.4123164,-3.7092258,17z/data=!3m1!4b1!4m6!3m5!1s0xd4227d618a87d9b:0x39985efc55370452!8m2!3d40.4123164!4d-3.7092258!16s%2Fg%2F12qf6p29r?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/la-perejila",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Une seule source, non datée ; plats à vérifier sur place"
  ],
  "pertinence": 3
 },
 {
  "id": "lhardy",
  "nom": "Lhardy",
  "categories": [
   "restaurant"
  ],
  "quartier": "Sol / Carrera de San Jerónimo",
  "adresse": "Carrera de San Jerónimo 8, 28014 Madrid",
  "lat": 40.41662,
  "lon": -3.70138,
  "pourquoi": "Restaurant de 1839 près de Sol, connu pour son cocido madrileño et son comptoir de tapas.",
  "aFaire": [
   "Cocido madrileño",
   "Croquetas (croquettes)",
   "Consommé au comptoir"
  ],
  "horaires": {
   "lun": "13:00-0:00",
   "mar": "13:00-0:00",
   "mer": "13:00-0:00",
   "jeu": "13:00-0:00",
   "ven": "13:00-0:00",
   "sam": "13:00-0:00",
   "dim": "13:00-16:00"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche du 30 novembre 2026 : restaurant lundi-samedi 13:00-0:00, dimanche 13:00-16:00, fermé le dimanche soir ; boutique-comptoir lundi-samedi 9:00-23:00, dimanche 10:00-17:00",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/lhardy",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Jours de service du cocido non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "casa-loewe-serrano-34",
  "nom": "Loewe Serrano 34",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 34, 28001 Madrid",
  "lat": 40.42521,
  "lon": -3.68768,
  "pourquoi": "Magasin amiral de Loewe à Madrid d'après esMadrid (trois niveaux, environ 1 000 m²). Le magasin historique de la Gran Vía 8 est indiqué « fermé pour travaux » sur esMadrid.",
  "aFaire": [
   "Maroquinerie et prêt-à-porter de la maison espagnole",
   "Marcher ensuite sur Serrano vers Camper et Adolfo Domínguez"
  ],
  "horaires": {
   "lun": "10:30-21:00",
   "mar": "10:30-21:00",
   "mer": "10:30-21:00",
   "jeu": "10:30-21:00",
   "ven": "10:30-21:00",
   "sam": "10:30-21:00",
   "dim": "12:00-19:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.loewe.com",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/CASA+LOEWE+Madrid/@40.4251492,-3.6876601,17z/data=!3m1!4b1!4m6!3m5!1s0xd42289734cdaa7b:0x4dd92ece160af53c!8m2!3d40.4251492!4d-3.6876601!16s%2Fg%2F11xdfwqy7?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid, Loewe",
    "url": "https://www.timeout.com/madrid/shops/loewe",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid, Loewe Gran Vía (fermé pour travaux)",
    "url": "https://www.esmadrid.com/en/shopping/loewe-gran-via",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "macera-taller-bar",
  "nom": "Macera Taller Bar",
  "categories": [
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de San Mateo 21, 28004 Madrid",
  "lat": 40.42617,
  "lon": -3.69808,
  "pourquoi": "Bar à cocktails qui distille ses propres alcools (plus de 20 distillats artisanaux selon Time Out) ; figure sur la liste d'esMadrid.",
  "aFaire": [
   "Cocktail aux distillats maison",
   "Gin tonic",
   "Sandwich ou pâtisserie"
  ],
  "horaires": {
   "lun": "19:00-1:00",
   "mar": "19:00-2:00",
   "mer": "19:00-2:00",
   "jeu": "19:00-2:30",
   "ven": "17:00-3:30",
   "sam": "17:00-3:30",
   "dim": "19:00-1:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "environ 10 € le cocktail selon des avis (non officiel)",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/MACERA+TALLER+BAR/@40.426179,-3.698088,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228892ea08ee7:0xe2a4335d3b7f29c2!8m2!3d40.426179!4d-3.698088!16s%2Fg%2F11b862z_qg?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/macera",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/macera-taller-bar",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non officiels"
  ],
  "pertinence": 3
 },
 {
  "id": "mercado-de-san-miguel",
  "nom": "Mercado de San Miguel",
  "categories": [
   "visite",
   "tapas"
  ],
  "quartier": "Austrias / Sol",
  "adresse": "Plaza de San Miguel s/n, 28005 Madrid",
  "lat": 40.41537,
  "lon": -3.70902,
  "pourquoi": "Marché couvert en fer de 1916 transformé en halle gourmande : tapas, fruits de mer, vermouth, à deux pas de la Plaza Mayor.",
  "aFaire": [
   "Croquetas (croquettes)",
   "Ostras et fruits de mer",
   "Pinchos et vermouth debout au comptoir"
  ],
  "horaires": {
   "lun": "10:00-24:00",
   "mar": "10:00-24:00",
   "mer": "10:00-24:00",
   "jeu": "10:00-24:00",
   "ven": "10:00-1:00",
   "sam": "10:00-1:00",
   "dim": "10:00-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "Entrée gratuite ; consommation à partir de quelques euros par tapa",
  "site": "https://mercadodesanmiguel.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Mercado+de+San+Miguel/@40.4153794,-3.7089697,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287921196e2d:0x162fe6d34dd190e8!8m2!3d40.4153794!4d-3.7089697!16s%2Fm%2F0h3v9yq?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "La Maleta Inquieta : Mercado de San Miguel 2026",
    "url": "https://lamaletainquieta.com/?p=4763",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Madrid Informa (elDiario.es) : réouverture",
    "url": "https://madridinforma.eldiario.es/?p=48238",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "puerta-del-sol",
  "nom": "Puerta del Sol",
  "categories": [
   "visite"
  ],
  "quartier": "Sol / Centro",
  "adresse": "Puerta del Sol, 28013 Madrid",
  "lat": 40.41686,
  "lon": -3.70388,
  "pourquoi": "Place centrale de Madrid : kilomètre zéro, statue de l'Ours et de l'arbousier, horloge des douze raisins du Nouvel An.",
  "aFaire": [
   "Plaque du kilomètre zéro",
   "Statue El Oso y el Madroño",
   "Cortylandia à côté (agenda)"
  ],
  "horaires": {
   "lun": "00:00-24:00",
   "mar": "00:00-24:00",
   "mer": "00:00-24:00",
   "jeu": "00:00-24:00",
   "ven": "00:00-24:00",
   "sam": "00:00-24:00",
   "dim": "00:00-24:00"
  },
  "horairesNote": "Place en accès libre jour et nuit.",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Cortylandia (Preciados-Callao, proche de Sol)",
    "url": "https://www.madridcitytourism.com/agenda/cortylandia-el-corte-ingles-preciados-callao",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "pull-and-bear-gran-via-32",
  "nom": "Pull&Bear Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 32, 28013 Madrid",
  "lat": 40.42033,
  "lon": -3.70373,
  "pourquoi": "Magasin amiral Pull&Bear de la Gran Vía, voisin du Primark ; environ 800 à 1 000 m² selon les sources.",
  "aFaire": [
   "Enchaîner avec le Primark voisin"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.pullandbear.com/es/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Pull%26Bear/@40.4203677,-3.7037652,17z/data=!3m1!4b1!4m6!3m5!1s0xd42297a68434f79:0xc8863d24ec1535f0!8m2!3d40.4203677!4d-3.7037652!16s%2Fg%2F11txn4c00s?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid, fiche Pull & Bear",
    "url": "https://www.esmadrid.com/compras/pull-bear",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Modaes, flagship Pull&Bear Gran Vía",
    "url": "https://www.modaes.com/empresas/pullbear-lleva-su-nueva-imagen-a-la-gran-via-de-madrid-con-un-flagship",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "sala-de-despiece",
  "nom": "Sala de Despiece",
  "categories": [
   "restaurant"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Ponzano 11, 28010 Madrid",
  "lat": 40.43796,
  "lon": -3.6995,
  "pourquoi": "Table moderne au décor de boucherie, cuisine créative de produits de saison, dans la rue de tapas la plus animée de Chamberí.",
  "aFaire": [
   "Menú de degustación",
   "Plats du jour au comptoir"
  ],
  "horaires": {
   "lun": "13:00-17:00, 19:30-0:30",
   "mar": "13:00-17:00, 19:30-0:30",
   "mer": "13:00-17:00, 19:30-0:30",
   "jeu": "13:00-17:00, 19:30-0:30",
   "ven": "13:00-17:00, 19:30-0:30",
   "sam": null,
   "dim": "13:00-18:00"
  },
  "horairesNote": "Mes Prestiges (juin 2026) confirme lundi-jeudi 13:00-17:00 et 19:30-0:30 ; vendredi à dimanche non précisés",
  "bonHoraire": null,
  "prix": null,
  "site": "https://saladedespiece.com",
  "sources": [
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/restaurantes/sala-de-despiece",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Guía Repsol",
    "url": "https://www.guiarepsol.com/es/fichas/sala-de-despiece-sdd1-60123/",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Mes Prestiges (juin 2026)",
    "url": "https://mesprestiges.com/en/madrid/places/sala-de-despiece",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Horaires du vendredi, samedi et dimanche non confirmés par une source actuelle",
   "Adresse confirmée (Calle de Ponzano 11) mais ouverture en 2026 seulement attestée par une fiche non datée de Time Out",
   "Hors Chueca : environ 2 km au nord"
  ],
  "pertinence": 3
 },
 {
  "id": "sobrino-de-botin",
  "nom": "Sobrino de Botín",
  "categories": [
   "restaurant"
  ],
  "quartier": "Plaza Mayor",
  "adresse": "Calle de Cuchilleros 17, 28005 Madrid",
  "lat": 40.41417,
  "lon": -3.70798,
  "pourquoi": "Un des restaurants les plus anciens de la ville, fondé en 1725, spécialiste du cochinillo (cochon de lait rôti) et de l'agneau rôti.",
  "aFaire": [
   "Cochinillo asado",
   "Cordero asado"
  ],
  "horaires": {
   "lun": "13:00-23:30",
   "mar": "13:00-23:30",
   "mer": "13:00-23:30",
   "jeu": "13:00-23:30",
   "ven": "13:00-23:30",
   "sam": "13:00-23:30",
   "dim": "13:00-23:30"
  },
  "horairesNote": "madridcitytourism.com (ex-esMadrid), fiche du 4 décembre 2026 : tous les jours 13:00-23:30",
  "bonHoraire": null,
  "prix": "cochinillo 27,15 € (Time Out, ancien)",
  "site": null,
  "sources": [
   {
    "nom": "madridcitytourism.com (ex-esMadrid)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/botin",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non daté",
   "Réserver"
  ],
  "pertinence": 3
 },
 {
  "id": "stradivarius-gran-via-30",
  "nom": "Stradivarius Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 30, 28013 Madrid",
  "lat": 40.42027,
  "lon": -3.70289,
  "pourquoi": "Magasin Stradivarius rouvert avec le nouveau concept « Wave », dans un espace qui était un ancien foyer de théâtre (FashionUnited, Modaes).",
  "aFaire": [
   "Voir le nouveau concept de magasin (FashionUnited)"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.stradivarius.com/es/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Stradivarius/@40.4202477,-3.7025515,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287d80908daf:0x4e15be269fc942ab!8m2!3d40.4202477!4d-3.7025515!16s%2Fg%2F1tjcqrsb?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid, Stradivarius",
    "url": "https://www.timeout.com/madrid/shops/stradivarius",
    "consulte": "2026-12-08"
   },
   {
    "nom": "FashionUnited, Stradivarius Gran Vía",
    "url": "https://fashionunited.es/noticias/retail/stradivarius-estrena-concepto-de-tienda-en-gran-via/2024032242846",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "taberna-angel-sierra",
  "nom": "Taberna de Ángel Sierra",
  "categories": [
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Gravina 11, 28004 Madrid",
  "lat": 40.42302,
  "lon": -3.69746,
  "pourquoi": "Taverne de la place de Chueca, réputée pour son vermouth à la pression.",
  "aFaire": [
   "Vermouth à la pression",
   "Tapas au comptoir"
  ],
  "horaires": {
   "lun": "12:00-2:30",
   "mar": "12:00-2:30",
   "mer": "12:00-2:30",
   "jeu": "12:00-2:30",
   "ven": "12:00-2:30",
   "sam": "12:00-2:30",
   "dim": "12:00-1:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Taberna+de+Angel+Sierra/@40.4230118,-3.6974145,17z/data=!3m1!4b1!4m6!3m5!1s0xd422885f8d8d66f:0x883f6338c93ff549!8m2!3d40.4230118!4d-3.6974145!16s%2Fg%2F1tg82s60?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Salir",
    "url": "https://www.salir.com/taberna-de-angel-sierra-madrid-neg-13209.html",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://timeout.com/madrid/bars-and-pubs/angel-sierra",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "templo-de-debod",
  "nom": "Templo de Debod",
  "categories": [
   "visite"
  ],
  "quartier": "Argüelles / Parque del Oeste",
  "adresse": "Calle de Ferraz 1, 28008 Madrid",
  "lat": 40.42407,
  "lon": -3.71761,
  "pourquoi": "Temple égyptien du IIe siècle av. J.-C. offert à l'Espagne, réputé pour le coucher du soleil sur le Parque del Oeste.",
  "aFaire": [
   "Coucher de soleil depuis les jardins (vers 17:45 mi-décembre)",
   "Visite de l'intérieur (réservation)",
   "Vue sur la Casa de Campo"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:00-20:00",
   "dim": "10:00-20:00"
  },
  "horairesNote": "Horaires d'hiver (16 septembre-14 juin), dernier accès à 19:30. L'intérieur est FERMÉ le lundi (donc lundi 21 décembre) ; les jardins extérieurs restent en accès libre. Fermé les 24, 25 et 31 décembre. D'anciens guides donnent un horaire coupé 10-19 h / 18-20 h, jugé obsolète.",
  "bonHoraire": null,
  "prix": "Gratuit ; réservation conseillée pour l'intérieur (capacité limitée) sur madrid.es/debodreservas, ouverture des places le 15 du mois précédent",
  "site": "https://www.madrid.es/debodreservas",
  "sources": [
   {
    "nom": "Madrid City Tourism : Templo de Debod",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/templo-de-debod",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Heure exacte du coucher du soleil non sourcée (estimation) ; confirmer le planning de réservation sur madrid.es."
  ],
  "pertinence": 3
 },
 {
  "id": "thick-madrid",
  "nom": "THICK Madrid",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de San Marcos 16, 28004 Madrid",
  "lat": 40.42152,
  "lon": -3.69891,
  "pourquoi": "Grand bar gay de Chueca, ouvert récemment à l'emplacement de l'ancien bar Fu3l selon Misterb&b.",
  "aFaire": [
   "Verre en début ou milieu de soirée",
   "Enchaîner avec les bars de la rue Pelayo"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "20:00-3:30",
   "sam": "20:00-3:30",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/THICK+Bar+Madrid/@40.4215145,-3.6989412,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228866974627d:0xdf5dfd9d07c30402!8m2!3d40.4215145!4d-3.6989412!16s%2Fg%2F11dyxt8hxx?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Schlouk Map",
    "url": "https://www.schlouk-map.com/en/places/thick",
    "consulte": "2026-12-08"
   },
   {
    "nom": "The Gay Passport",
    "url": "https://thegaypassport.com/?p=6066200",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "toma-cafe",
  "nom": "Toma Café",
  "categories": [
   "cafe"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de la Palma 49, 28004 Madrid",
  "lat": 40.42648,
  "lon": -3.70581,
  "pourquoi": "Café de spécialité de Malasaña avec brunch.",
  "aFaire": [
   "Café de spécialité",
   "Brunch"
  ],
  "horaires": {
   "lun": "8:30-19:30",
   "mar": "8:30-19:30",
   "mer": "8:30-19:30",
   "jeu": "8:30-19:30",
   "ven": "8:30-19:30",
   "sam": "9:30-19:30",
   "dim": "10:00-18:00"
  },
  "horairesNote": "Mes Prestiges, fiche relue en mai 2026 ; les fiches plus anciennes donnaient jusqu'à 20:00",
  "bonHoraire": null,
  "prix": null,
  "site": "https://tomacafe.es",
  "sources": [
   {
    "nom": "Mes Prestiges (mai 2026)",
    "url": "https://mesprestiges.com/en/madrid/places/toma-cafe",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "viva-madrid",
  "nom": "Viva Madrid",
  "categories": [
   "bar"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de Manuel Fernández y González 7, 28014 Madrid",
  "lat": 40.41526,
  "lon": -3.69982,
  "pourquoi": "Taverne centenaire (plus de 150 ans d'histoire selon esMadrid) à la façade de carreaux peints dans les années 1920.",
  "aFaire": [
   "Verre au comptoir dans le décor historique",
   "Photo de la façade en azulejos"
  ],
  "horaires": {
   "lun": "12:00-2:00",
   "mar": "12:00-2:00",
   "mer": "12:00-2:00",
   "jeu": "12:00-2:00",
   "ven": "12:00-2:30",
   "sam": "12:00-2:30",
   "dim": "12:00-2:00"
  },
  "horairesNote": "horaires du site officiel (dim-jeu 12 h-2 h, ven-sam 12 h-2 h 30 ; cuisine 12 h-1 h) ; fermé les 24, 25 et 31 décembre et le 1er janvier",
  "bonHoraire": null,
  "prix": null,
  "site": "https://vivamadrid1856.com",
  "sources": [
   {
    "nom": "Viva Madrid (site officiel)",
    "url": "https://vivamadrid1856.com",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/viva-madrid",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://w3.esmadrid.com/en/print/pdf/node/2082",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "you-and-me",
  "nom": "You&Me",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de San Bartolomé 6, 28004 Madrid",
  "lat": 40.42158,
  "lon": -3.69858,
  "pourquoi": "Bar de Chueca au grand salon pop avec DJ ; recommandé pour les cocktails du début de soirée par Nomadic Boys (décembre 2026).",
  "aFaire": [
   "Cocktails XXL en début de soirée",
   "Pop avec DJ"
  ],
  "horaires": {
   "lun": "20:00-3:00",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "20:00-3:30",
   "sam": "18:00-3:30",
   "dim": "17:00-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026.",
  "bonHoraire": "Idéal pour l'apéritif avant de sortir : ouvre à 20 h en semaine, 17-18 h le week-end",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/YOU%26ME+Gay+Bar+Chueca+Madrid/@40.4215886,-3.6985976,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228866e886c7d:0x25a6c18144b2708e!8m2!3d40.4215886!4d-3.6985976!16s%2Fg%2F11hc_56d03?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "The Gay Passport",
    "url": "https://thegaypassport.com/venue/youme/",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Nomadic Boys",
    "url": "https://nomadicboys.com/gay-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
  "pertinence": 3
 },
 {
  "id": "zara-preciados-18",
  "nom": "Zara Preciados",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol / Preciados",
  "adresse": "Calle Preciados 18, 28013 Madrid",
  "lat": 40.41834,
  "lon": -3.70478,
  "pourquoi": "Zara de la rue piétonne Preciados, entre Sol et Callao ; se combine avec El Corte Inglés et les autres enseignes du centre.",
  "aFaire": [
   "Se glisser entre Sol et Callao en une seule balade piétonne"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "10 h-22 h selon le localisateur Zara ; la fiche esMadrid (mise à jour le 17/07/2025) donne la même plage tous les jours, mais le bloc d'horaires cite aussi un autre magasin",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.zara.com/es/en/stores-locator/zara-madrid-preciados-s62",
  "sources": [
   {
    "nom": "Zara (localisateur de magasins)",
    "url": "https://www.zara.com/es/en/stores-locator/zara-madrid-preciados-s62",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid, fiche Zara (Preciados)",
    "url": "https://www.esmadrid.com/compras/zara-preciados",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "adolfo-dominguez-serrano-40",
  "nom": "Adolfo Domínguez Serrano 40",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 40, 28001 Madrid",
  "lat": 40.42606,
  "lon": -3.68754,
  "pourquoi": "Magasin amiral ouvert en octobre 2022 avec le nouveau concept de la marque galicienne, d'environ 750 m² (Modaes).",
  "aFaire": [
   "Mode sobre d'un créateur espagnol, en lin et fibres naturelles (positionnement de la marque)"
  ],
  "horaires": {
   "lun": null,
   "mar": null,
   "mer": null,
   "jeu": null,
   "ven": null,
   "sam": null,
   "dim": null
  },
  "horairesNote": "aucun horaire fiable ; d'anciens annuaires donnent d'autres adresses (Serrano 96, Serrano 5)",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.adolfodominguez.com",
  "sources": [
   {
    "nom": "Modaes, ouverture à Serrano",
    "url": "https://www.modaes.com/empresas/adolfo-dominguez-abre-en-serrano-con-su-nuevo-concepto-de-tienda",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Localisateur officiel de la marque inaccessible (erreur 403) le 08/12 ; les anciennes fiches esMadrid redirigent désormais vers une page générique, donc non utilisables ; Horaires non trouvés ; Source de 2022 : confirmer que le magasin est toujours ouvert (une fiche Time Out marque un autre magasin comme fermé)"
  ],
  "pertinence": 2
 },
 {
  "id": "bimba-y-lola-serrano-22",
  "nom": "Bimba y Lola Serrano",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 22, 28001 Madrid",
  "lat": 40.42351,
  "lon": -3.688,
  "pourquoi": "Boutique madrilène de la marque espagnole de mode et d'accessoires Bimba y Lola, sur la rue Serrano.",
  "aFaire": [
   "Sacs et accessoires de la marque"
  ],
  "horaires": {
   "lun": "10:00-20:30",
   "mar": "12:00-20:00",
   "mer": "10:00-20:30",
   "jeu": "10:00-20:30",
   "ven": "10:00-20:30",
   "sam": "10:00-20:30",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.bimbaylola.com",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/BIMBA+Y+LOLA/@40.4235527,-3.6879833,17z/data=!3m1!4b1!4m6!3m5!1s0xd42289a074df677:0xe68797768ed61481!8m2!3d40.4235527!4d-3.6879833!16s%2Fg%2F1v1kr4w4?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid, Bimba y Lola",
    "url": "https://www.esmadrid.com/compras/bimba-lola",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Modaes, Bimba y Lola Serrano",
    "url": "https://www.modaes.com/empresas/bimba-y-lola-reabre-su-establecimiento-de-la-madrilena-calle-serrano-con-su-nuevo-concepto",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 },
 {
  "id": "malva-serrano-12",
  "nom": "Malva (concept store latino-américain)",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 12, 28001 Madrid",
  "lat": 40.42213,
  "lon": -3.68801,
  "pourquoi": "Première boutique européenne de l'enseigne colombienne Malva : environ 1 200 m² et une centaine de marques de créateurs latino-américains (FashionUnited, Modaes).",
  "aFaire": [
   "Créateurs latino-américains (prix de 60 € à 2 000 € selon la presse)",
   "Mélange avec des marques espagnoles (Time Out)"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "de 60 € à 2 000 € selon la presse",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Malva+Serrano/@40.4221493,-3.6881563,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229004658448f:0xbe2df24d01efac81!8m2!3d40.4221493!4d-3.6881563!16s%2Fg%2F11ntgt77qz?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited, Malva ouvre à Madrid (04/12/2026)",
    "url": "https://fashionunited.es/noticias/retail/malva-desembarca-en-europa-y-abre-en-madrid-una-tienda-puente-para-la-moda-latinoamericana/2026120451464",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Modaes, Malva à Serrano",
    "url": "https://www.modaes.com/empresas/malva-la-embajada-de-la-moda-latinoamericana-entra-en-europa-con-apertura-en-serrano",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 },
 {
  "id": "massimo-dutti-goya-67",
  "nom": "Massimo Dutti Goya 67",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Goya 67, 28001 Madrid",
  "lat": 40.42514,
  "lon": -3.67966,
  "pourquoi": "Magasin déménagé du numéro 85 au 67 de la rue Goya, d'environ 1 150 m², formé de deux locaux réunis (Modaes) ; la marque n'a pas de magasin sur la Gran Vía dans les sources consultées.",
  "aFaire": [
   "Collection Massimo Dutti sur l'axe Goya-Serrano",
   "La page Massimo Dutti Paper décrit un espace avec des œuvres d'art mêlées aux collections"
  ],
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "12:00-20:00",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.massimodutti.com/es/store-locator",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Massimo+Dutti/@40.4251565,-3.6795747,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228a4e9f471d1:0x93183d64619b38a!8m2!3d40.4251565!4d-3.6795747!16s%2Fg%2F1tmkm8ng?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes, Massimo Dutti déménage au 67 Goya",
    "url": "https://www.modaes.com/empresa/massimo-dutti-se-mueve-en-goya-se-traslada-al-67-para-ganar-superficie",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Massimo Dutti Paper, Goya 67",
    "url": "https://social.massimodutti.com/paper/move-on-goya-67",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 },
 {
  "id": "picalagartos-sky-bar",
  "nom": "Picalagartos Sky Bar (NH Collection Gran Vía)",
  "categories": [
   "bar"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 21, 28013 Madrid",
  "lat": 40.41975,
  "lon": -3.70135,
  "pourquoi": "Sky bar et restaurant au sommet de l'hôtel NH Collection, avec vue à 360° ; esMadrid précise que la terrasse sert surtout d'avril à octobre.",
  "aFaire": [
   "Verre avec vue sur la Gran Vía",
   "Salle intérieure si le temps est froid"
  ],
  "horaires": {
   "lun": "10:00-0:30",
   "mar": "10:00-0:30",
   "mer": "10:00-0:30",
   "jeu": "10:00-0:30",
   "ven": "10:00-1:30",
   "sam": "10:00-1:30",
   "dim": "10:00-0:30"
  },
  "horairesNote": "fiche Madrid City Tourism (ex-esMadrid) mise à jour le 9 octobre 2026 : ces horaires sont ceux du restaurant du 8e étage (dim-jeu 10 h-0 h 30, ven-sam 10 h-1 h 30) ; le sky bar de la terrasse du 9e étage n'ouvre qu'environ d'avril à octobre, donc fermé en décembre",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/picalagartos-sky-bar-restaurant",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid",
    "url": "https://www.esmadrid.com/en/nightlife/picalagartos-sky-bar-restaurant",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Difford's Guide",
    "url": "https://www.diffordsguide.com/bars/zLejW7/picalagartos-sky-bar-and-restaurant-at-hotel-nh-collection",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Sky bar de la terrasse fermé en décembre : seul le restaurant intérieur est ouvert",
   "Prix non trouvés"
  ],
  "pertinence": 2
 },
 {
  "id": "zara-home-plaza-de-espana",
  "nom": "Zara Home Plaza de España (Edificio España)",
  "categories": [
   "shopping"
  ],
  "quartier": "Plaza de España",
  "adresse": "Plaza de España 19, 2e étage, 28013 Madrid",
  "lat": 40.42401,
  "lon": -3.71117,
  "pourquoi": "Zara Home sur environ 1 000 m² au deuxième étage de l'Edificio España, au-dessus du grand Zara (Modaes).",
  "aFaire": [
   "Maison et décoration, dans le même immeuble que le grand Zara"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.zarahome.com/es/store-locator/madrid/plaza-de-espa%C3%B1a-zh-in-zara-16090",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/ZARA+HOME/@40.4237532,-3.7107668,17z/data=!3m1!4b1!4m6!3m5!1s0xd42298b42332549:0x4cce7c1a10706a59!8m2!3d40.4237532!4d-3.7107668!16s%2Fg%2F11sb73979n?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes, Zara Home dans l'Edificio España",
    "url": "https://www.modaes.com/empresas/inditex-abre-las-puertas-de-un-zara-home-en-la-segunda-planta-del-edificio-espana",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 }
];

export const lieuParId = (id: string) => LIEUX.find((l) => l.id === id);
