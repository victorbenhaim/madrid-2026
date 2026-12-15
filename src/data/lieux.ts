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
  "id": "calle-de-fuencarral",
  "nom": "Calle de Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Fuencarral, 28004 Madrid (de la Gran Vía à la glorieta de Bilbao et Quevedo)",
  "lat": 40.42798,
  "lon": -3.70183,
  "pourquoi": "Rue piétonne en bas, limite entre Chueca et Malasaña : mode jeune et streetwear, très proche de l'hôtel côté Chueca.",
  "aFaire": [
   "Boutiques de la partie piétonne : New Balance, Puma, Levi's, Diesel, Adolfo Domínguez, Desigual, El Ganso, Aristocrazy",
   "Zara (n° 126-128), Oysho (n° 124) et Sfera (n° 118) plus au nord, vers Bilbao et Quevedo",
   "Mango (n° 70, selon Time Out)",
   "Les créateurs de Triball (Triángulo de Ballesta) à côté"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Chueca-Malasaña-Fuencarral, compras",
    "url": "https://www.madridcitytourism.com/en/editorial/chueca-malasana-fuencarral-compras",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid : Calle de Fuencarral",
    "url": "https://www.timeout.es/madrid/es/lugares-de-interes/calle-de-fuencarral",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Pull&Bear, Massimo Dutti et Kling cités par une source secondaire pour le tronçon Bilbao-Quevedo : non confirmés."
  ],
  "pertinence": 5,
  "incontournable": true
 },
 {
  "id": "calle-de-preciados",
  "nom": "Calle de Preciados",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol / Callao",
  "adresse": "Calle de Preciados, 28013 Madrid (de la Puerta del Sol à la plaza de Callao)",
  "lat": 40.4199,
  "lon": -3.70748,
  "pourquoi": "Rue piétonne entre Sol et Callao, l'axe le plus fréquenté du centre : y sont réunis Zara, Bershka, Sfera, Mango, Fnac et El Corte Inglés.",
  "aFaire": [
   "Zara (déjà dans l'app), Bershka (n° 13), Sfera (n° 4), Mango (n° 8 ou 10 selon la source)",
   "Fnac Callao (n° 28) et El Corte Inglés Preciados-Callao",
   "Finir place de Callao puis monter la Gran Vía"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Gran Vía et centre, compras",
    "url": "https://www.esmadrid.com/en/gran-via-compras",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes : Mango, macrotienda de Preciados",
    "url": "https://www.modaes.com/empresas/mango-sube-la-persiana-de-una-macrotienda-en-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Numéro exact du Mango de Preciados (8 ou 10) non tranché ; point GPS placé à la hauteur du n° 44 de la rue, le milieu approximatif."
  ],
  "pertinence": 5,
  "incontournable": true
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
  "id": "centrocentro-mirador",
  "nom": "Mirador du Palacio de Cibeles (CentroCentro)",
  "categories": [
   "visite",
   "photo"
  ],
  "quartier": "Paseo del Prado / Retiro",
  "adresse": "Plaza de Cibeles 1, 28014 Madrid",
  "lat": 40.41885,
  "lon": -3.69181,
  "pourquoi": "Terrasse panoramique au sommet de l'ex-palais des postes, avec une vue à 360° sur Gran Vía, la Castellana et le Retiro. Accès par un escalier de 88 marches depuis le 6e étage.",
  "aFaire": [
   "Monter au mirador pour la vue sur Cibeles et la Gran Vía",
   "Visiter les expositions gratuites de CentroCentro",
   "Visite guidée gratuite proposée certains jours (mar. et jeu. 11:30, mer. et ven. 17:00 selon Madrid City Tourism)"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "4 € (Madrid City Tourism) ou 3 € (Time Out) ; +0,50 € en ligne ; réduits 2 € et 1 €",
  "site": "https://www.centrocentro.org",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/CentroCentro/@40.4190383,-3.6920752,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287ceae21055:0x47ac9a234545f9b2!8m2!3d40.4190383!4d-3.6920752!16s%2Fg%2F1hm3wy716?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid : Mirador Madrid",
    "url": "https://www.esmadrid.com/informacion-turistica/mirador-madrid",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid : CentroCentro",
    "url": "https://www.timeout.es/madrid/es/museos-y-lugares-de-interes/centrocentro",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix 3 € ou 4 € selon la source",
   "Escalier de 88 marches depuis le 6e étage, non accessible en fauteuil",
   "Fermeture possible par mauvais temps"
  ],
  "pertinence": 5,
  "incontournable": true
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
  "pertinence": 5,
  "petitPrix": true,
  "audioguide": {
   "texte": "Un appareil coûte 6 € ; le billet avec l’audioguide sur ton téléphone coûte 18 €, en ligne seulement. Le français existe pour l’étage 2.",
   "lien": null,
   "statut": "verifie",
   "sources": [
    {
     "nom": "Museo Reina Sofía : audioguides",
     "url": "https://www.museoreinasofia.es/en/visit/audioguides-radioguides",
     "consulte": "2026-12-12"
    }
   ]
  }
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
  "pertinence": 5,
  "petitPrix": true,
  "audioguide": {
   "texte": "L’app officielle « Museo Nacional del Prado » est gratuite et en français : parcours d’une, deux ou trois heures. Télécharge-la en Wi-Fi avant d’y aller, et prends des écouteurs.",
   "lien": "https://apps.apple.com/app/id6504261994",
   "statut": "verifie",
   "sources": [
    {
     "nom": "App Store : Museo Nacional del Prado (audioguide officiel)",
     "url": "https://apps.apple.com/es/app/museo-nacional-del-prado/id6504261994",
     "consulte": "2026-12-12"
    }
   ]
  }
 },
 {
  "id": "palacio-de-cibeles-cibeles",
  "nom": "Plaza de Cibeles et Palacio de Cibeles (illuminations)",
  "categories": [
   "photo"
  ],
  "quartier": "Paseo del Prado / Retiro",
  "adresse": "Plaza de Cibeles, 28014 Madrid",
  "lat": 40.41885,
  "lon": -3.69181,
  "pourquoi": "Fontaine de Cibeles face au palais ; pour Noël 2026, grand sapin sur la place et nouvelle illumination en rideaux de microlampes LED sur la façade du palais. Le point de départ officiel de l'éclairage de la ville.",
  "aFaire": [
   "Photographier la fontaine avec la façade illuminée du palais à la nuit tombée",
   "Cadrer le sapin de la place avec le palais",
   "Monter ensuite au mirador du palais (voir fiche CentroCentro)"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": "https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid",
  "sources": [
   {
    "nom": "Time Out Madrid : luces de Navidad 2026",
    "url": "https://www.timeout.es/madrid/es/noticias/luces-de-navidad-2026-en-madrid-fechas-horarios-mapa-novedades-y-todo-lo-que-debes-saber-111826",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid : luces de Navidad",
    "url": "https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Heures d'allumage non trouvées ; lumières en place du 21 novembre au 6 janvier 2027."
  ],
  "pertinence": 5,
  "incontournable": true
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
  "id": "el-brillante",
  "nom": "Bar El Brillante",
  "categories": [
   "restaurant"
  ],
  "quartier": "Atocha / Lavapiés",
  "adresse": "Plaza del Emperador Carlos V 8, 28012 Madrid",
  "lat": 40.40861,
  "lon": -3.69285,
  "pourquoi": "La référence madrilène du bocadillo de calamares, maison familiale de 1952 face à la gare d’Atocha, loin des bars à touristes de la Plaza Mayor.",
  "aFaire": [
   "Le bocadillo de calamares (sandwich aux calamars frits), un peu plus cher en terrasse",
   "Ouvert tous les jours du séjour, dès 8 h et tard le soir"
  ],
  "horaires": {
   "lun": "8:00-23:30",
   "mar": "8:00-23:30",
   "mer": "8:00-23:30",
   "jeu": "8:00-23:30",
   "ven": "8:00-0:30",
   "sam": "8:00-0:30",
   "dim": "8:00-23:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. OKDiario (2025) le dit fermé le mardi.",
  "bonHoraire": null,
  "prix": "Bocadillo de calamares 7 € (OKDiario, novembre 2025)",
  "site": "http://www.barelbrillante.es/",
  "sources": [
   {
    "nom": "OKDiario : le meilleur bocadillo de calamares de Madrid (08/11/2025)",
    "url": "https://okdiario.com/gastronomia/bar-mejor-bocata-calamares-madrid-segun-expertos-no-esta-plaza-lleva-75-anos-abierto-15654478",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Cronista : le bocadillo de calamares à 7 € (21/08/2024)",
    "url": "https://www.cronista.com/espana/viajes-recetas/madrid-tiene-el-bocata-de-calamar-mas-famoso-de-espana-y-puedes-probarlo-por-solo-7-euros",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Bar El Brillante : site officiel",
    "url": "http://www.barelbrillante.es/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Bar El Brillante",
    "url": "https://www.google.com/maps/place/Bar+El+Brillante/@40.4086125,-3.6928462,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix 2026 du bocadillo non trouvé"
  ],
  "pertinence": 4,
  "petitPrix": true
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
  "id": "bershka-preciados-13",
  "nom": "Bershka Preciados (flagship)",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol / Callao",
  "adresse": "Calle de Preciados 13, 28013 Madrid",
  "lat": 40.41867,
  "lon": -3.70519,
  "pourquoi": "Second Bershka du centre, flagship ouvert sur Preciados dans un immeuble du XIXe siècle, avec l'image de magasin la plus récente de la marque.",
  "aFaire": [
   "Collections jeune femme et homme",
   "Le combiner avec Zara Preciados et Sfera, à quelques mètres"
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
    "url": "https://www.google.com/maps/place/Bershka/@40.41866,-3.705204,17z/data=!3m1!4b1!4m6!3m5!1s0xd42293dcbd2b0cb:0x5347fbf5c9468717!8m2!3d40.41866!4d-3.705204!16s%2Fg%2F1tgnszb1?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes : Bershka, flagship de Preciados",
    "url": "https://www.modaes.com/empresas/inditex-sube-su-apuesta-por-el-retail-y-abre-un-flagship-de-bershka-en-preciados",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid : Bershka abrirá una gran flagship en Preciados",
    "url": "https://www.timeout.es/madrid/es/noticias/bershka-abrira-una-gran-flagship-en-la-calle-preciados-030221",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "calle-de-serrano",
  "nom": "Calle de Serrano",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano, 28001 Madrid (Milla de Oro)",
  "lat": 40.42881,
  "lon": -3.68688,
  "pourquoi": "L'avenue du luxe de Madrid, dans le quartier de Salamanca, avec des marques espagnoles (Loewe, Bimba y Lola, Adolfo Domínguez, Tous) et Zara et Mango.",
  "aFaire": [
   "Zara (n° 23), Mango (n° 60), Bimba y Lola (n° 22), Loewe (n° 34), Adolfo Domínguez (n° 5)",
   "Centre commercial El Corte Inglés Serrano 47 (Ferragamo, etc.)",
   "Tous (n° 50) et Yusty (n° 54), marques espagnoles de bijoux et de chaussures"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism (ex-esMadrid), Salamanca",
    "url": "https://www.madridcitytourism.com/en/editorial/barrio-de-salamanca-compras",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism : Luxury shopping",
    "url": "https://www.esmadrid.com/en/luxury-shopping-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Liste de numéros issue d'une page officielle mais non recoupée magasin par magasin."
  ],
  "pertinence": 4
 },
 {
  "id": "campo-del-moro",
  "nom": "Campo del Moro",
  "categories": [
   "visite",
   "photo"
  ],
  "quartier": "Palacio / Oriente",
  "adresse": "Paseo de la Virgen del Puerto 1, 28013 Madrid",
  "lat": 40.41826,
  "lon": -3.7173,
  "pourquoi": "Les jardins sous le Palais royal, gratuits et ouverts même le lundi.",
  "aFaire": [
   "Lun. 21 de 10 h à 18 h, avant le Palais royal gratuit de 16 h (citoyens de l’UE)",
   "Entrée habituelle par le Paseo de la Virgen del Puerto"
  ],
  "horaires": {
   "lun": "10:00-18:00",
   "mar": "10:00-18:00",
   "mer": "10:00-18:00",
   "jeu": "10:00-18:00",
   "ven": "10:00-18:00",
   "sam": "10:00-18:00",
   "dim": "10:00-18:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont les horaires d’hiver (d’octobre à mars) selon Madrid City Tourism.",
  "bonHoraire": null,
  "prix": "Gratuit (Madrid City Tourism, fiche du 10 décembre 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Campo del Moro (mise à jour du 10/12/2026)",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/campo-del-moro",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Campo del Moro",
    "url": "https://www.google.com/maps/place/Campo+del+Moro/@40.4182622,-3.7172954,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Fermeture possible pour la météo ou un événement officiel"
  ],
  "pertinence": 4,
  "petitPrix": true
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
  "id": "casa-ciriaco",
  "nom": "Casa Ciriaco",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Austrias / Ópera",
  "adresse": "Calle Mayor 84, 28013 Madrid",
  "lat": 40.41529,
  "lon": -3.71232,
  "pourquoi": "Une maison historique de la Calle Mayor (1929) : ses grands plats madrilènes coûtent bien moins cher au comptoir qu’en salle.",
  "aFaire": [
   "Au comptoir : croqueta de jamón ibérico à 2 € pièce et bocatín de calamares (petit sandwich aux calamars) à 6 €",
   "Le plat primé : gallina en pepitoria (poule en sauce aux amandes), 14,50 € au comptoir contre 21 € en salle",
   "Lun. 21 : viens à midi, le site officiel annonce une fermeture à 16 h ce jour-là"
  ],
  "horaires": {
   "lun": "10:00-23:00",
   "mar": "10:00-23:00",
   "mer": "10:00-23:00",
   "jeu": "10:00-23:00",
   "ven": "10:00-23:00",
   "sam": "10:00-23:00",
   "dim": "10:00-16:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Le site officiel et Madrid City Tourism indiquent 10:00-16:00 le dimanche, le lundi et le mardi, et 10:00-23:00 du mercredi au samedi.",
  "bonHoraire": null,
  "prix": "Au comptoir : 2 à 15 € (croqueta 2 €, bocatín de calamares 6 €, gallina en pepitoria 14,50 € ; carte du comptoir lue le 14/12/2026)",
  "site": "https://casaciriaco.es/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Casa Ciriaco",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/casa-ciriaco",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Ciriaco : site officiel",
    "url": "https://casaciriaco.es/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Ciriaco : carte du comptoir",
    "url": "https://casaciriaco.es/carta-barra",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Ciriaco : carte de la salle",
    "url": "https://casaciriaco.es/carta-restaurante",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Casa Ciriaco",
    "url": "https://www.google.com/maps/place/Casa+Ciriaco/@40.4152865,-3.7123157,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Lundi 21 au soir : ouvert jusqu’à 23 h selon Google Maps, fermé dès 16 h selon le site officiel"
  ],
  "pertinence": 4,
  "petitPrix": true
 },
 {
  "id": "casa-hernanz",
  "nom": "Casa Hernanz (espadrilles)",
  "categories": [
   "shopping"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de Toledo 18, 28005 Madrid",
  "lat": 40.41422,
  "lon": -3.70765,
  "pourquoi": "Boutique d'espadrilles (alpargatas) cousues à la main, adresse historique du quartier de La Latina, avec plus de 500 modèles selon Time Out.",
  "aFaire": [
   "Alpargatas classiques à semelle plate (meilleure vente)",
   "Éviter le samedi, jour de forte affluence"
  ],
  "horaires": {
   "lun": "9:30-13:30, 16:30-20:00",
   "mar": "9:30-13:30, 16:30-20:00",
   "mer": "9:30-13:30, 16:30-20:00",
   "jeu": "9:30-13:30, 16:30-20:00",
   "ven": "9:30-13:30, 16:30-20:00",
   "sam": "10:00-14:00",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Casa+Hernanz/@40.4142266,-3.7076353,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287f3427b585:0xf25eb031c17ef8aa!8m2!3d40.4142266!4d-3.7076353!16s%2Fg%2F1tfqbjgv?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism : Casa Hernánz",
    "url": "https://www.esmadrid.com/compras/casa-hernanz",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid : Casa Hernanz",
    "url": "https://www.timeout.es/madrid/es/tiendas/casa-hernanz",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Année de fondation divergente selon les sources (1840, 1845 ou 1860) : ne pas l'afficher."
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
  "id": "casa-mingo",
  "nom": "Casa Mingo",
  "categories": [
   "restaurant"
  ],
  "quartier": "Príncipe Pío",
  "adresse": "Paseo de la Florida 34, 28008 Madrid",
  "lat": 40.42496,
  "lon": -3.7253,
  "pourquoi": "Une sidrería de 1888 récompensée d’un « Solete » Repsol, où le poulet rôti coûte moins de 10 € au comptoir.",
  "aFaire": [
   "Au comptoir : pollo asado (poulet rôti) à 9,80 € et une bouteille de sidra (cidre) à 6 €",
   "Chorizo a la sidra (chorizo au cidre), 4,70 € au comptoir",
   "Dim. 20 : avec l’Ermita de San Antonio de la Florida, juste à côté (gratuite)"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Le site officiel indique de 11 h à minuit tous les jours, cuisine sans interruption.",
  "bonHoraire": null,
  "prix": "Au comptoir : pollo asado 9,80 €, bouteille de sidra 6 € (carte officielle en ligne, date de mise à jour inconnue)",
  "site": "https://www.casamingo.es/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Casa Mingo",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/casa-mingo",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Mingo : site officiel",
    "url": "https://www.casamingo.es/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Mingo : carte",
    "url": "https://www.casamingo.es/menu/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Casa Mingo",
    "url": "https://www.google.com/maps/place/Casa+Mingo/@40.4249574,-3.7253009,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix de la carte en ligne : date de mise à jour inconnue (pied de page « 2019 »)"
  ],
  "pertinence": 4,
  "petitPrix": true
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
  "id": "chocolateria-1902",
  "nom": "Chocolatería 1902",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol",
  "adresse": "Calle de San Martín 2, 28013 Madrid",
  "lat": 40.41749,
  "lon": -3.70699,
  "pourquoi": "La plus ancienne famille de churreros de Madrid (4e génération), sur deux étages, à côté de San Ginés : des churros pour 4 à 6 €.",
  "aFaire": [
   "Chocolate con churros ou con porras (churros plus épais)",
   "Pestiños et floretas (pâtisseries frites)",
   "Ouvert tous les jours dès 7 h, jusqu’à minuit le vendredi et le samedi"
  ],
  "horaires": {
   "lun": "7:00-23:00",
   "mar": "7:00-23:00",
   "mer": "7:00-23:00",
   "jeu": "7:00-23:00",
   "ven": "7:00-0:00",
   "sam": "7:00-0:00",
   "dim": "7:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Chocolat et churros : environ 4 à 6 € la ration (La Maleta Inquieta, novembre 2026)",
  "site": "https://chocolateria1902.com/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Los Artesanos 1902",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/artesanos-1902-chocolateria-churreria",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Chocolatería 1902 : site officiel",
    "url": "https://chocolateria1902.com/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Maleta Inquieta : les churros de Madrid (mise à jour du 20/11/2026)",
    "url": "https://lamaletainquieta.com/churros-chocolate-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Madrid City Tourism : le chocolate con churros",
    "url": "https://www.madridcitytourism.com/editorial/el-chocolate-con-churros-en-madrid",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Chocolatería 1902",
    "url": "https://www.google.com/maps/place/Chocolater%C3%ADa+1902/@40.41749,-3.70699,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "petitPrix": true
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
  "id": "edificio-metropolis-gran-via",
  "nom": "Edificio Metrópolis (carrefour Alcalá - Gran Vía)",
  "categories": [
   "photo"
  ],
  "quartier": "Centro / Gran Vía",
  "adresse": "Calle de Alcalá 39, 28014 Madrid",
  "lat": 40.41877,
  "lon": -3.69739,
  "pourquoi": "Immeuble d'angle surmonté d'une coupole dorée, au point de rencontre de la Gran Vía et de la Calle de Alcalá, deux grandes artères décorées pour Noël (Gran Vía et Alcalá citées parmi les principaux parcours lumineux).",
  "aFaire": [
   "Photographier la coupole avec les guirlandes de la Gran Vía de nuit",
   "Marcher ensuite la Gran Vía jusqu'à Callao"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid : luces de Navidad 2026",
    "url": "https://www.timeout.es/madrid/es/noticias/luces-de-navidad-2026-en-madrid-fechas-horarios-mapa-novedades-y-todo-lo-que-debes-saber-111826",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid : luces de Navidad",
    "url": "https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Adresse exacte et nom de l'immeuble issus d'OpenStreetMap, pas d'une source touristique ; heures d'allumage non trouvées."
  ],
  "pertinence": 4,
  "incontournable": true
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
  "id": "fismuler",
  "nom": "Fismuler",
  "categories": [
   "restaurant"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Sagasta 29, 28004 Madrid",
  "lat": 40.42816,
  "lon": -3.69736,
  "pourquoi": "Cuisine madrilène traditionnelle revisitée, au Guide Michelin et avec un Soleil de la Guía Repsol ; souvent complet, à réserver tôt.",
  "aFaire": [
   "Escalope San Román",
   "Tarta de queso (au bleu et à l’Idiazábal)"
  ],
  "horaires": {
   "lun": "13:30-16:00, 20:00-23:00",
   "mar": "13:30-16:00, 20:00-23:00",
   "mer": "13:30-16:00, 20:00-23:00",
   "jeu": "13:30-16:00, 20:00-23:00",
   "ven": "13:30-16:00, 20:00-23:30",
   "sam": "13:00-16:00, 20:00-23:30",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": null,
  "prix": "€€ (Guide Michelin)",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Fismuler+%7C+Madrid/@40.4281598,-3.6973626,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288ea97a3a43:0xa5512eefb2c6c0e4!8m2!3d40.4281598!4d-3.6973626!16s%2Fg%2F11cncny089?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Guide Michelin : Fismuler",
    "url": "https://guide.michelin.com/kr/en/comunidad-de-madrid/madrid/restaurant/fismuler",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Guía Repsol : Fismuler (1 Soleil)",
    "url": "https://www.guiarepsol.com/es/fichas/restaurante/fismuler-15579/",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Infobae (19 mars 2026) : sa tarta de queso",
    "url": "https://www.infobae.com/espana/2026/03/19/la-tarta-de-queso-madrilena-que-ha-conquistado-a-la-guia-michelin-utilizamos-un-toque-de-azul-y-de-idiazabal-tiene-poco-azucar-y-no-empalaga/",
    "consulte": "2026-12-10"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Réserver plusieurs jours à l’avance : souvent complet"
  ],
  "pertinence": 4
 },
 {
  "id": "footdistrict-valverde-35",
  "nom": "Footdistrict Madrid",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral (Malasaña)",
  "adresse": "Calle de Valverde 35, 28004 Madrid",
  "lat": 40.42302,
  "lon": -3.70167,
  "pourquoi": "La boutique des sorties et collaborations Nike et Jordan, citée parmi les meilleures boutiques de mode urbaine d’Espagne (Neo2, 2026).",
  "aFaire": [
   "Vendredi 18 ou samedi 19 seulement : fermé le dimanche et le lundi",
   "Aussi Stone Island, Our Legacy, The North Face Black Series, Dr. Martens et Clarks"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "11:30-20:00",
   "mer": "11:30-20:00",
   "jeu": "11:30-20:00",
   "ven": "11:30-20:00",
   "sam": "11:30-20:00",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://footdistrict.com/en/footdistrict-madrid/",
  "sources": [
   {
    "nom": "Footdistrict : la boutique de Madrid",
    "url": "https://footdistrict.com/en/footdistrict-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Neo2 : les meilleures boutiques de mode urbaine d’Espagne en 2026",
    "url": "https://www.neo2.com/hemos-dado-con-las-mejores-tiendas-de-moda-urbana-en-espana-2026-para-que-hagas-tus-compras/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : FOOTDISTRICT MADRID",
    "url": "https://www.google.com/maps/place/FOOTDISTRICT+MADRID/@40.423023,-3.701674,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relevés"
  ],
  "pertinence": 4,
  "chaussures": true
 },
 {
  "id": "fuego-steakhouse-kosher",
  "nom": "Fuego Steakhouse (viande casher)",
  "categories": [
   "casher",
   "restaurant"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de San Lorenzo 9, 28004 Madrid",
  "lat": 40.42514,
  "lon": -3.69901,
  "pourquoi": "Grill de viande casher (basarí) en plein Chueca, sur la liste de la Comunidad Judía de Madrid. Le site déclare toute sa viande « Jalak Bet Yosef ».",
  "aFaire": [
   "Viandes grillées casher",
   "Réserver par téléphone, WhatsApp 658 63 02 95 ou sur le site"
  ],
  "horaires": {
   "lun": "12:00-23:00",
   "mar": "12:00-23:00",
   "mer": "12:00-23:00",
   "jeu": "12:00-23:00",
   "ven": "fermé",
   "sam": "20:00-22:30",
   "dim": "12:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://fuegosteakhousemadrid.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Fuego+Kosher+Steak+House+Madrid/@40.4251578,-3.6990328,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229592600f3f5:0x6433eecb2cea2a60!8m2!3d40.4251578!4d-3.6990328!16s%2Fg%2F11vjc7qym9?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Comunidad Judía de Madrid, Madrid Kosher",
    "url": "https://www.cjmadrid.org/madrid-kosher?lang=en",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Site officiel Fuego Steakhouse",
    "url": "https://fuegosteakhousemadrid.es",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Supervision : « Jalak Bet Yosef » (site du restaurant) ; l'organisme certificateur n'est pas nommé, la liste de la CJM n'indique aucune supervision."
  ],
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
  "id": "fundacion-mapfre-sala-recoletos",
  "nom": "Fundación MAPFRE, Sala Recoletos",
  "categories": [
   "visite"
  ],
  "quartier": "Recoletos",
  "adresse": "Paseo de Recoletos 23, 28004 Madrid",
  "lat": 40.42273,
  "lon": -3.69227,
  "pourquoi": "Le bon plan du lundi, quand presque tous les musées ferment : trois expositions, gratuites l’après-midi.",
  "aFaire": [
   "Lun. 21 de 14 h à 20 h : entrée gratuite",
   "Jusqu’au 10/01/2027 : « Prerrafaelismo. Itinerarios femeninos (1850-1914) », « La otra orilla de la vanguardia » et « Minor White »"
  ],
  "horaires": {
   "lun": "14:00-20:00",
   "mar": "11:00-20:00",
   "mer": "11:00-20:00",
   "jeu": "11:00-20:00",
   "ven": "11:00-20:00",
   "sam": "11:00-20:00",
   "dim": "11:00-19:00"
  },
  "horairesNote": "Horaires des pages de la Fundación MAPFRE lues le 14 décembre 2026 (pas de fiche Google Maps relevée) : le lundi non férié, ouvert et gratuit de 14 h à 20 h. Les 24 et 31 décembre 11:00-15:00, fermé le 25.",
  "bonHoraire": null,
  "prix": "5 € (réduit 3 €) ; gratuit le lundi non férié de 14 h à 20 h (site officiel)",
  "site": "https://www.fundacionmapfre.org/en/art-and-culture/exhibitions/recoletos-hall/women-artists-pathways-through-pre-raphaelitism/",
  "sources": [
   {
    "nom": "Fundación MAPFRE : l’exposition « Prerrafaelismo »",
    "url": "https://www.fundacionmapfre.org/en/art-and-culture/exhibitions/recoletos-hall/women-artists-pathways-through-pre-raphaelitism/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Fundación MAPFRE : les trois expositions de l’automne",
    "url": "https://www.fundacionmapfre.org/sala-de-prensa/fundacion-mapfre-presenta-tres-nuevas-exposiciones-otono-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Madrid City Tourism : l’exposition « Prerrafaelismo » (gratuité annoncée le mardi)",
    "url": "https://www.madridcitytourism.com/agenda/prerrafaelismo-itinerarios-femeninos-1850-1914-fundacion-mapfre-sala-recoletos",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Madrid City Tourism annonce la gratuité le mardi ; la page officielle dit le lundi",
   "Pas de fiche Google Maps relevée"
  ],
  "pertinence": 4,
  "petitPrix": true
 },
 {
  "id": "hoff-velazquez-37",
  "nom": "HOFF Flagship Velázquez",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca (Serrano)",
  "adresse": "Calle de Velázquez 37, 28001 Madrid",
  "lat": 40.42582,
  "lon": -3.68447,
  "pourquoi": "Le grand magasin de la marque espagnole HOFF (plus de 700 m²), où l’on fait aussi nettoyer, réparer ou personnaliser ses baskets.",
  "aFaire": [
   "« The Sneaker Lab » : nettoyage, réparation, personnalisation, lacets et écussons exclusifs",
   "Un café de spécialité ou un matcha au café « Sneaks », avec Yoyogi",
   "La Bridget Velvet Chocolate, dans la tendance du daim marron"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "150 à 160 € pour les modèles cités par la presse (2026)",
  "site": "https://us.thehoffbrand.com/pages/hoff-flagship-velazquez",
  "sources": [
   {
    "nom": "FashionUnited : la nouvelle boutique HOFF de Madrid (17/10/2025)",
    "url": "https://fashionunited.es/noticias/retail/un-paseo-virtual-por-la-nueva-tienda-de-hoff-en-madrid-cafeteria-obras-de-arte-y-taller-de-reparacion/2025101747369",
    "consulte": "2026-12-14"
   },
   {
    "nom": "HOFF : le flagship de Velázquez",
    "url": "https://us.thehoffbrand.com/pages/hoff-flagship-velazquez",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trendencias : baskets couleur café (09/12/2026)",
    "url": "https://www.trendencias.com/shopping/zapatillas-color-cafe-elegantes-para-llevar-vaqueros-vestidos-pantalones-diciembre-2026",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Marie Claire España : baskets tendance AH 2026-27 (25/08/2026)",
    "url": "https://www.marie-claire.es/moda/zapatillas-tendencia-otono-invierno-2026-27.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : HOFF",
    "url": "https://www.google.com/maps/place/HOFF/@40.425822,-3.6844717,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix lus dans la presse (le site de HOFF refuse les robots)"
  ],
  "pertinence": 4,
  "chaussures": true
 },
 {
  "id": "luces-carretas-espoz-y-mina",
  "nom": "Illuminations de Carretas et Espoz y Mina",
  "categories": [
   "photo"
  ],
  "quartier": "Sol / Centro",
  "adresse": "Calle de Carretas / Calle de Espoz y Mina, 28012 Madrid",
  "lat": 40.41564,
  "lon": -3.70323,
  "pourquoi": "Nouveauté 2026 : installation lumineuse signée Suma Cruz (structure de dix mètres, plus de 65 000 points de lumière selon une source), à deux pas de la Puerta del Sol.",
  "aFaire": [
   "Photographier la structure lumineuse de nuit",
   "Combiner avec Puerta del Sol et la Plaza Mayor en une boucle de Noël"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid : luces de Navidad 2026",
    "url": "https://www.timeout.es/madrid/es/noticias/luces-de-navidad-2026-en-madrid-fechas-horarios-mapa-novedades-y-todo-lo-que-debes-saber-111826",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Heures d'allumage non trouvées ; le chiffre de 65 000 points de lumière vient d'un seul guide."
  ],
  "pertinence": 4
 },
 {
  "id": "luces-plaza-de-chueca",
  "nom": "Illuminations de la Plaza de Chueca",
  "categories": [
   "photo",
   "lgbt"
  ],
  "quartier": "Chueca",
  "adresse": "Plaza de Chueca, 28004 Madrid",
  "lat": 40.42271,
  "lon": -3.69761,
  "pourquoi": "Le cœur du quartier gay décoré pour Noël (motifs signés Pablo Erroz selon la presse), à quelques minutes de l'hôtel Regina.",
  "aFaire": [
   "Photographier la place illuminée en soirée",
   "Finir la soirée en terrasse ou dans un bar des rues voisines"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid : luces de Navidad 2026",
    "url": "https://www.timeout.es/madrid/es/noticias/luces-de-navidad-2026-en-madrid-fechas-horarios-mapa-novedades-y-todo-lo-que-debes-saber-111826",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid : luces de Navidad",
    "url": "https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Impossible de confirmer si le motif 2026 est nouveau ; heures d'allumage non trouvées."
  ],
  "pertinence": 4
 },
 {
  "id": "jardines-de-sabatini",
  "nom": "Jardines de Sabatini",
  "categories": [
   "photo"
  ],
  "quartier": "Palacio / Oriente",
  "adresse": "Calle de Bailén 2, 28013 Madrid",
  "lat": 40.42056,
  "lon": -3.71398,
  "pourquoi": "Jardin néoclassique géométrique, à accès libre, juste au pied du Palais Royal, avec vue sur la façade nord du palais et sur la Casa de Campo.",
  "aFaire": [
   "Photographier le palais au-dessus des haies taillées et du bassin",
   "Venir en fin de journée pour le coucher de soleil sur la Casa de Campo (mentionné par l'office de tourisme)"
  ],
  "horaires": {
   "lun": "9:00-21:00",
   "mar": "9:00-21:00",
   "mer": "9:00-21:00",
   "jeu": "9:00-21:00",
   "ven": "9:00-21:00",
   "sam": "9:00-21:00",
   "dim": "9:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": "https://www.madridcitytourism.com/puntos-de-interes/jardines-de-sabatini",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Jardines+de+Sabatini/@40.420332,-3.7140039,17z/data=!4m6!3m5!1s0xd42287a7731addf:0xdae626504cda711!8m2!3d40.420332!4d-3.7140039!16zL20vMDh3OGNr?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Jardines de Sabatini",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/jardines-de-sabatini",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "incontournable": true
 },
 {
  "id": "juana-la-loca",
  "nom": "Juana la Loca",
  "categories": [
   "tapas"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Recoletos 10, 28001 Madrid",
  "lat": 40.42178,
  "lon": -3.69032,
  "pourquoi": "Bar à tapas connu pour sa tortilla, qui a quitté La Latina pour la Calle de Recoletos (son ancien local est devenu Alto Bardero) ; ouvert le dimanche midi.",
  "aFaire": [
   "Tortilla de patatas",
   "Pintxos"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "13:00-17:00",
   "mer": "fermé",
   "jeu": "13:00-17:00, 20:00-24:00",
   "ven": "13:00-17:00, 20:00-24:00",
   "sam": "13:00-17:00, 20:00-24:00",
   "dim": "13:00-17:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026, à sa nouvelle adresse.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Restaurante+Juana+La+Loca+Recoletos/@40.4217767,-3.6903157,17z/data=!3m1!4b1!4m6!3m5!1s0xd4227d7c81df91d:0xb5b5dce8394aa14d!8m2!3d40.4217767!4d-3.6903157!16s%2Fg%2F1tvtcn9p?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Forbes España (Europa Press) : Juana la Loca quitte La Latina pour Salamanca",
    "url": "https://forbes.es/?p=644774",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Tapas Magazine : fermeture du local de La Latina, remplacé par Alto Bardero",
    "url": "https://www.tapasmagazine.es/en/?p=277169",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Time Out Madrid (adresse de Recoletos)",
    "url": "https://www.timeout.es/madrid/es/bares-y-pubs/juana-la-loca",
    "consulte": "2026-12-10"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Mardi midi seulement et mercredi fermé sur la fiche Google, alors que d’autres sources donnent midi et soir du mardi au samedi : à confirmer en réservant"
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
  "id": "la-lulu-showbar",
  "nom": "La Lulú Showbar",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Pelayo 4, 28004 Madrid",
  "lat": 40.42195,
  "lon": -3.69902,
  "pourquoi": "Bar à spectacles drag de la rue Pelayo (l’ancien Kavu), recommandé par Nomadic Boys pour les shows ; au même numéro que le Bears Bar.",
  "aFaire": [
   "Spectacle drag"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "21:30-3:00",
   "jeu": "21:30-3:00",
   "ven": "21:30-3:30",
   "sam": "21:30-3:30",
   "dim": "21:30-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Lul%C3%BA+Showbar/@40.4219522,-3.699018,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228861549259d:0x2220a80a89a50638!8m2!3d40.4219522!4d-3.699018!16s%2Fg%2F11cns8t1zq?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Nomadic Boys, guide gay de Madrid (9 décembre 2026)",
    "url": "https://nomadicboys.com/gay-madrid/",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "la-tasca-suprema",
  "nom": "La Tasca Suprema",
  "categories": [
   "restaurant"
  ],
  "quartier": "Chueca (Las Salesas)",
  "adresse": "Calle de Argensola 7, 28004 Madrid",
  "lat": 40.42514,
  "lon": -3.69516,
  "pourquoi": "Une taverne de 1890 de cuisine madrilène maison, avec un plat du jour dont les prix 2026 sont publiés.",
  "aFaire": [
   "Ven. 18 à midi : pisto manchego con huevo y parmentier (ratatouille, œuf et purée), 11 €, dessert ou café compris",
   "Lun. 21 à midi : pochas navarras con piparras (haricots blancs et petits piments), 14 €",
   "À la carte : 4 croquetas de jamón ibérico, 12 €"
  ],
  "horaires": {
   "lun": "13:00-17:00, 20:00-0:00",
   "mar": "13:00-17:00, 20:00-0:00",
   "mer": "13:00-17:00, 20:00-0:00",
   "jeu": "13:00-17:00, 20:00-0:00",
   "ven": "13:00-0:00",
   "sam": "13:00-0:00",
   "dim": "13:00-17:00, 20:00-0:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Pas de plat du jour le week-end.",
  "bonHoraire": null,
  "prix": "Plat du jour avec dessert ou café : 11 à 15 € en semaine (carte 2026)",
  "site": "https://latascasuprema.com/",
  "sources": [
   {
    "nom": "Madrid City Tourism : La Tasca Suprema",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/tasca-suprema",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Tasca Suprema : site officiel",
    "url": "https://latascasuprema.com/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Tasca Suprema : carte et platos del día",
    "url": "https://latascasuprema.com/carta/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : La Tasca Suprema",
    "url": "https://www.google.com/maps/place/La+Tasca+Suprema/@40.425138,-3.6951581,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Plat du jour servi aussi le soir ? Non précisé",
   "Pain et boisson non mentionnés dans le prix"
  ],
  "pertinence": 4,
  "petitPrix": true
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
  "id": "long-play",
  "nom": "Long Play",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chueca",
  "adresse": "Plaza de Pedro Zerolo 2, 28004 Madrid",
  "lat": 40.42115,
  "lon": -3.69982,
  "pourquoi": "Discothèque de la Plaza de Pedro Zerolo, au cœur de Chueca, ouverte la nuit du vendredi au lundi.",
  "aFaire": [],
  "horaires": {
   "lun": "23:00-6:00",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "23:00-6:00",
   "sam": "23:00-6:00",
   "dim": "23:00-6:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les clubs se remplissent après 1 h 30 (GayOut, cité par ton guide)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Long+Play+Madrid+-+Discoteca+en+chueca/@40.4211492,-3.6998159,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288650c6a7d7:0x7587197317eb3a91!8m2!3d40.4211492!4d-3.6998159!16s%2Fg%2F1tfkxm5p?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Classement LGBT d’après GayOut, cité par ton guide ; la page de GayOut refuse la lecture automatique"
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
  "id": "descalzas-reales",
  "nom": "Monasterio de las Descalzas Reales",
  "categories": [
   "visite"
  ],
  "quartier": "Sol / Centro",
  "adresse": "Plaza de las Descalzas s/n, 28013 Madrid",
  "lat": 40.41866,
  "lon": -3.70625,
  "pourquoi": "Couvent royal du XVIe siècle (ancien palais de Charles Quint) : escalier Renaissance, fresques du XVIIe, tapisseries d'après Rubens. Visite uniquement guidée (environ 1 h).",
  "aFaire": [
   "Réserver la visite guidée à l'avance",
   "Voir l'escalier et les tapisseries de Rubens",
   "Visite en anglais mar.-dim. à 12:00"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-14:00, 16:00-18:30",
   "mer": "10:00-14:00, 16:00-18:30",
   "jeu": "10:00-14:00, 16:00-18:30",
   "ven": "10:00-14:00, 16:00-18:30",
   "sam": "10:00-14:00, 16:00-18:30",
   "dim": "10:00-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "9 € tarif unique (Madrid City Tourism) ; gratuit mer. et jeu. 16:00-18:30 ; à reconfirmer sur la billetterie de Patrimonio Nacional",
  "site": "https://www.patrimonionacional.es/real-sitio/monasterio-de-las-descalzas-reales",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Monasterio+de+las+Descalzas+Reales/@40.4183427,-3.7064715,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287e7e0c3871:0x21ef5c52f075c17a!8m2!3d40.4183427!4d-3.7064715!16zL20vMDkxODFm?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Monasterio de las Descalzas Reales",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/monasterio-de-las-descalzas-reales",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Patrimonio Nacional : billetterie",
    "url": "https://tickets.patrimonionacional.es/en/tickets/monasterio-descalzas",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "incontournable": true
 },
 {
  "id": "morrison-fuencarral-55",
  "nom": "Morrison Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral (Malasaña)",
  "adresse": "Calle de Fuencarral 55, 28004 Madrid",
  "lat": 40.42407,
  "lon": -3.70075,
  "pourquoi": "La boutique de Morrison, marque espagnole de baskets à prix moyens, ouverte le dimanche.",
  "aFaire": [
   "Ligne Nineties (Cherokee, Maya, Shelby) à 89 €",
   "Ligne Zeta (Coconut, Cabana, Louisiana) à 115 €",
   "Juste à côté du Mercado de San Ildefonso (Fuencarral 57)"
  ],
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "89 à 119 € (site officiel, décembre 2026)",
  "site": "https://morrisonshoes.com/",
  "sources": [
   {
    "nom": "Morrison : site officiel (prix)",
    "url": "https://morrisonshoes.com/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Morrison : les boutiques",
    "url": "https://morrisonshoes.com/pages/morrison-shops",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Morrison Fuencarral",
    "url": "https://www.google.com/maps/place/Morrison+Fuencarral/@40.4240708,-3.7007468,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "chaussures": true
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
  "pertinence": 4,
  "petitPrix": true,
  "audioguide": {
   "texte": "Sur ton téléphone : écouteurs au comptoir des audioguides, puis un QR code à scanner ; en français. Il se prend avec le billet, en ligne ou sur place.",
   "lien": null,
   "statut": "verifie",
   "sources": [
    {
     "nom": "Museo Thyssen-Bornemisza : audioguide",
     "url": "https://www.museothyssen.org/en/node/21670",
     "consulte": "2026-12-12"
    }
   ]
  }
 },
 {
  "id": "nike-gran-via-30",
  "nom": "Nike Store Madrid Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 30, 28013 Madrid",
  "lat": 40.42137,
  "lon": -3.70231,
  "pourquoi": "Le grand magasin Nike et Jordan de Madrid (1 286 m² sur trois niveaux), sur la Gran Vía de ton shopping du vendredi 18.",
  "aFaire": [
   "Au sous-sol : tennis, basket et football, avec le coin « House of Football »",
   "Des modèles Jordan exclusifs, dans tout le magasin",
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Exemple : Zoom Vomero 5 à 159,99 € (nike.com/es, décembre 2026)",
  "site": "https://www.nike.com/es/retail/s/nike-store-madrid-gran-via",
  "sources": [
   {
    "nom": "Nike : Nike Store Madrid Gran Vía",
    "url": "https://www.nike.com/es/retail/s/nike-store-madrid-gran-via",
    "consulte": "2026-12-14"
   },
   {
    "nom": "FashionUnited : ouverture du Nike de la Gran Vía (18/10/2024)",
    "url": "https://fashionunited.es/noticias/retail/nike-abre-flagship-store-en-la-gran-via-de-madrid/2024101844219",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Nike Espagne : Zoom Vomero 5",
    "url": "https://www.nike.com/es/t/zoom-vomero-5-zapatillas-C4sLLb/BV1358-003",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Nike Store Madrid - Gran Vía",
    "url": "https://www.google.com/maps/place/Nike+Store+Madrid+-+Gran+V%C3%ADa/@40.4213745,-3.7023056,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "chaussures": true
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
   "Gratuit pour toi (passeport de l’UE) du lundi au jeudi de 16 h à 18 h : entre avant 17 h. Pendant ce créneau, ni la cuisine ni la pharmacie royales.",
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
   },
   {
    "nom": "Patrimonio Nacional : résolution sur les visites (16/12/2025)",
    "url": "https://www.patrimonionacional.es/sites/default/files/documents/20251216_resolucion_regimen_visita_firmada_0_26.pdf",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Patrimonio Nacional : gratuité du Palais royal",
    "url": "https://www.patrimonionacional.es/en/tarifa-gratuita-palacio-real-de-madrid",
    "consulte": "2026-12-12"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Vérifier la liste des fermetures pour actes officiels avant d'y aller ; billet en ligne conseillé (le week-end surtout)."
  ],
  "pertinence": 4,
  "petitPrix": true,
  "audioguide": {
   "texte": "Un appareil se loue à la caisse (à retirer au comptoir GVAM après le contrôle), ou l’app gratuite « Palacio Real de Madrid » s’utilise avec le numéro de ton billet. Langues non confirmées : prends écouteurs et batterie.",
   "lien": "https://apps.apple.com/app/id1106853838",
   "statut": "a-confirmer",
   "sources": [
    {
     "nom": "Patrimonio Nacional : billetterie du Palais royal",
     "url": "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid?city=MAD",
     "consulte": "2026-12-12"
    },
    {
     "nom": "App Store : Palacio Real de Madrid (GVAM)",
     "url": "https://apps.apple.com/app/id1106853838",
     "consulte": "2026-12-12"
    }
   ]
  }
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
  "id": "puerta-de-alcala",
  "nom": "Puerta de Alcalá",
  "categories": [
   "visite"
  ],
  "quartier": "Retiro",
  "adresse": "Plaza de la Independencia, 28001 Madrid",
  "lat": 40.41998,
  "lon": -3.68873,
  "pourquoi": "Arc de triomphe néoclassique de 1778 voulu par Charles III, à l'entrée du Retiro, à 10 minutes à pied de l'hôtel Regina. Restauré (2022-2025, prix Europa Nostra 2025).",
  "aFaire": [
   "Photographier l'arc, de préférence de nuit éclairé",
   "Marcher ensuite vers le Retiro",
   "Voir les deux façades, différemment décorées"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Puerta de Alcalá",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/puerta-de-alcala",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "incontournable": true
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
  "id": "the-style-outlets-sanse",
  "nom": "The Style Outlets San Sebastián de los Reyes",
  "categories": [
   "shopping"
  ],
  "quartier": "San Sebastián de los Reyes (outlet)",
  "adresse": "Calle de Salvador de Madariaga s/n (parc commercial Alegra), 28702 San Sebastián de los Reyes",
  "lat": 40.56778,
  "lon": -3.60922,
  "pourquoi": "Un centre de magasins d’usine à environ 10 minutes de l’aéroport, avec un Nike Factory Store : 30 à 70 % de remise toute l’année, plus 15 % pour les touristes.",
  "aFaire": [
   "Le Nike Factory Store, ouvert tous les jours de 10 h à 22 h",
   "Demande les 15 % de remise en plus réservés aux touristes, sur le prix outlet",
   "Y aller : métro ligne 10 jusqu’à Hospital Infanta Sofía, ou Cercanías C4 jusqu’à Alcobendas-San Sebastián de los Reyes"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Le Nike Factory Store a les mêmes. Fermé le 25 décembre ; fermeture à 17 h le 24.",
  "bonHoraire": null,
  "prix": "30 à 70 % de remise toute l’année, plus 15 % pour les touristes (Madrid City Tourism, décembre 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : The Style Outlets (mise à jour du 01/12/2026)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/s-s-de-los-reyes-the-style-outlets",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Turismo de la Comunidad de Madrid : The Style Outlets",
    "url": "https://www.visitmadrid.es/san-sebastian-reyes-the-style-outlets-moda-premium-descuentos",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Nike : Nike Factory Store Madrid SSRR",
    "url": "https://www.nike.com/es/retail/s/nike-factory-store-madrid-ssrr",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : San Sebastián de los Reyes The Style Outlets",
    "url": "https://www.google.com/maps/place/San+Sebasti%C3%A1n+de+los+Reyes+The+Style+Outlets/@40.567782,-3.6092157,17z",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Nike Store San Sebastián de los Reyes",
    "url": "https://www.google.com/maps/place/Nike+Store+San+Sebasti%C3%A1n+de+los+Reyes/@40.5667857,-3.6096533,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Durée du trajet depuis le centre non relevée (la fiche officielle compte environ 10 minutes depuis l’aéroport)",
   "Autres marques de chaussures (adidas, ASICS, PUMA, New Balance, Converse) citées seulement par des sources anciennes non relues"
  ],
  "pertinence": 4,
  "chaussures": true
 },
 {
  "id": "tour-bernabeu",
  "nom": "Tour du stade Santiago Bernabéu",
  "categories": [
   "visite"
  ],
  "quartier": "Chamartín",
  "adresse": "Avenida de Concha Espina 1, 28036 Madrid (entrée du tour : porte 84)",
  "lat": 40.45304,
  "lon": -3.6882,
  "pourquoi": "Visite du stade rénové du Real Madrid : tribunes, vestiaires, pelouse, musée des trophées. Métro ligne 10 (Santiago Bernabéu).",
  "aFaire": [
   "Faire le parcours autoguidé (tribunes, vestiaires, tunnel)",
   "Voir le musée et les trophées",
   "Réserver en ligne un créneau"
  ],
  "horaires": {
   "lun": "9:00-19:00",
   "mar": "9:00-19:00",
   "mer": "9:00-19:00",
   "jeu": "9:00-19:00",
   "ven": "9:00-19:00",
   "sam": "9:00-19:00",
   "dim": "10:00-18:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "Dès environ 35-39 € (tarif dynamique, sources tierces) ; non confirmé sur le site officiel",
  "site": "https://www.realmadrid.com/es-ES/tour-bernabeu",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/search/?api=1&hl=es&query=Tour%20del%20Bernab%C3%A9u%2C%20Avenida%20de%20Concha%20Espina%201%2C%2028036%20Madrid",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Real Madrid : Tour Bernabéu (page officielle, sans tarif lisible)",
    "url": "https://www.realmadrid.com/es-ES/tour-bernabeu",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid : Estadio Santiago Bernabéu",
    "url": "https://www.esmadrid.com/en/tourist-information/santiago-bernabeu-stadium",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4,
  "incontournable": true
 },
 {
  "id": "uniqlo-gran-via-37",
  "nom": "Uniqlo Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 37, 28013 Madrid",
  "lat": 40.4200839,
  "lon": -3.7050445,
  "pourquoi": "Uniqlo sur la Gran Vía, en face de Nike, Primark et Zara : sur ton arrêt Gran Vía du vendredi 18.",
  "aFaire": [
   "Ouvert tous les jours de 10 h à 22 h, dimanche compris"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.uniqlo.com/es/es/",
  "sources": [
   {
    "nom": "Google Maps : UNIQLO, Gran Vía 37",
    "url": "https://www.google.com/maps/search/?api=1&hl=es&query=Uniqlo%20Gran%20V%C3%ADa%2037%20Madrid",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Modaes : Uniqlo ouvre sur la Gran Vía",
    "url": "https://www.modaes.com/empresa/uniqlo-conquista-el-corazon-de-madrid-y-abre-en-gran-via",
    "consulte": "2026-12-15"
   },
   {
    "nom": "OpenStreetMap (Nominatim) : Uniqlo, Gran Vía 37",
    "url": "https://www.openstreetmap.org/search?query=Uniqlo%20Gran%20V%C3%ADa%2037%20Madrid",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 4
 },
 {
  "id": "vega-luna",
  "nom": "Vega (Govega Luna)",
  "categories": [
   "healthy",
   "restaurant"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de la Luna 9, 28004 Madrid",
  "lat": 40.42234,
  "lon": -3.70612,
  "pourquoi": "Restaurant végétal (vegano) dont le garde-manger est annoncé 100 % ecológico et en kilomètre zéro (Guía Repsol) ; cité par Time Out et madridcitytourism.com. Une seconde adresse existe au Calle del Álamo 3.",
  "aFaire": [
   "Tacos de jackfruit (fruit du jaquier)",
   "Burrata de noix de cajou",
   "Tiramisu maison"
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
  "site": "https://www.govega.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/VEGA/@40.4222989,-3.7061463,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287ccff4d813:0xc8c032711c9f8214!8m2!3d40.4222989!4d-3.7061463!16s%2Fg%2F11b6zshgsq?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Site officiel Govega",
    "url": "https://www.govega.es",
    "consulte": "2026-12-09"
   },
   {
    "nom": "madridcitytourism.com, restaurants végétariens et véganos",
    "url": "https://www.madridcitytourism.com/editorial/restaurantes-vegetarianos-y-veganos-en-madrid",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Guía Repsol",
    "url": "https://www.guiarepsol.com/es/fichas/vega-61143/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Aucune certification bio nommée sur le site : la mention « ecológico » vient de madridcitytourism.com et de la Guía Repsol."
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
  "id": "zara-fuencarral-126",
  "nom": "Zara Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Fuencarral 126-128, 28010 Madrid",
  "lat": 40.43034,
  "lon": -3.70276,
  "pourquoi": "Zara sur la grande rue commerçante de Malasaña, au nord de la Gran Vía, proche des autres enseignes d'Inditex de la rue.",
  "aFaire": [
   "Collections femme et homme",
   "Poursuivre vers Oysho, Pull&Bear et les boutiques de Fuencarral"
  ],
  "horaires": {
   "lun": "10:00-21:00",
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
  "site": "https://www.zara.com/es/en/stores-locator/zara-madrid-fuencarral-s55",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/ZARA/@40.4305193,-3.7027633,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288a7f069f8f:0x8fb2d906eb165969!8m2!3d40.4305193!4d-3.7027633!16s%2Fg%2F12qgfz87l?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Zara, localisateur de magasins : Madrid Fuencarral",
    "url": "https://www.zara.com/es/en/stores-locator/zara-madrid-fuencarral-s55",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Coordonnées placées à la hauteur du n° 124 (le n° 126-128 n'a pas de point exact dans OpenStreetMap)."
  ],
  "pertinence": 4
 },
 {
  "id": "zara-serrano-23",
  "nom": "Zara Serrano 23",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 23, 28001 Madrid",
  "lat": 40.42632,
  "lon": -3.6879,
  "pourquoi": "Zara de la Milla de Oro, sur la rue la plus chic de Madrid, à quelques pas de Loewe, Bimba y Lola et Adolfo Domínguez.",
  "aFaire": [
   "Collections femme, homme et enfant",
   "Combiner avec la balade sur Serrano"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "12:00-21:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "12:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.zara.com/es/en/stores-locator/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/ZARA/@40.4263432,-3.6879775,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228912ba26585:0xf0de38f88ae4adf1!8m2!3d40.4263432!4d-3.6879775!16s%2Fg%2F1jkz8t7bv?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid), Salamanca",
    "url": "https://www.madridcitytourism.com/en/editorial/barrio-de-salamanca-compras",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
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
  "id": "adidas-originals-serrano-21",
  "nom": "adidas Originals Store Madrid",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca (Serrano)",
  "adresse": "Calle de Serrano 21, 28001 Madrid",
  "lat": 40.42614,
  "lon": -3.68807,
  "pourquoi": "Ouverte fin novembre 2026 : 406 m² de ligne Originals, avec des éditions limitées, les collaborations Y-3 et Spezial et un coin de collection exclusive à cette boutique.",
  "aFaire": [
   "La ligne Spezial, dans la tendance des baskets fines (Handball Spezial)",
   "Le coin de collection exclusive à cette boutique",
   "La terrasse en mosaïque autour du trèfle adidas"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "10:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Handball Spezial 110 €, Tokyo 120 €, Samba OG léopard 130 € (prix d’adidas.es cités par la presse, 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Neo2 : la boutique adidas Originals de Serrano (25/11/2026)",
    "url": "https://www.neo2.com/?p=764556",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trendencias : adidas Handball Spezial grise en velours (01/09/2026)",
    "url": "https://www.trendencias.com/sneakers/adidas-se-cuela-oficina-sus-nuevas-zapatillas-retro-vestir-color-gris-terciopelo-elegantes-que-cualquier-samba",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trendencias : baskets couleur café (09/12/2026)",
    "url": "https://www.trendencias.com/shopping/zapatillas-color-cafe-elegantes-para-llevar-vaqueros-vestidos-pantalones-diciembre-2026",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Marie Claire España : baskets tendance AH 2026-27 (25/08/2026)",
    "url": "https://www.marie-claire.es/moda/zapatillas-tendencia-otono-invierno-2026-27.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : adidas Originals Store Madrid",
    "url": "https://www.google.com/maps/place/adidas+Originals+Store+Madrid/@40.4261416,-3.6880704,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix lus dans la presse (adidas.es refuse les robots)"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "adidas-gran-via-21",
  "nom": "adidas Store Madrid Gran Vía",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 21, 28013 Madrid",
  "lat": 40.41987,
  "lon": -3.70104,
  "pourquoi": "Le magasin adidas de la Gran Vía, sur la route de ton shopping du vendredi 18.",
  "aFaire": [
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)",
   "La ligne Spezial et les éditions limitées sont plutôt chez adidas Originals, Calle de Serrano 21"
  ],
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "11:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Salir.com : les magasins adidas de Madrid (29/02/2024)",
    "url": "https://www.salir.com/outlets-adidas-en-madrid-art-3609.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Neo2 : la boutique adidas Originals de Serrano (25/11/2026)",
    "url": "https://www.neo2.com/?p=764556",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Adidas Store Madrid - Gran Vía",
    "url": "https://www.google.com/maps/place/Adidas+Store+Madrid+-+Gran+V%C3%ADa/@40.419865,-3.701042,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix et modèles en rayon non relevés (adidas.es refuse les robots)"
  ],
  "pertinence": 3,
  "chaussures": true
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
  "id": "antigua-casa-talavera",
  "nom": "Antigua Casa Talavera",
  "categories": [
   "shopping"
  ],
  "quartier": "Austrias / Ópera",
  "adresse": "Calle de Isabel la Católica 2, 28013 Madrid",
  "lat": 40.42083,
  "lon": -3.70891,
  "pourquoi": "Boutique de céramiques peintes à la main de Talavera, Tolède, Séville et d'autres centres espagnols : azulejos, vaisselle, pièces décoratives. Ouverte depuis le début du XXe siècle.",
  "aFaire": [
   "Assiettes, bols et azulejos peints à la main",
   "Petites pièces faciles à rapporter en valise"
  ],
  "horaires": {
   "lun": "10:00-14:00, 17:00-19:45",
   "mar": "10:00-14:00, 17:00-19:45",
   "mer": "10:00-14:00, 17:00-19:45",
   "jeu": "10:00-14:00, 17:00-19:45",
   "ven": "10:00-14:00, 17:00-19:45",
   "sam": "fermé",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.antiguacasatalavera.com/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Antigua+casa+Talavera/@40.4208026,-3.7089123,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287b73cdb0f1:0x5cfb2a62b548ed85!8m2!3d40.4208026!4d-3.7089123!16s%2Fg%2F1hd_brj3g?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism : Antigua Casa Talavera",
    "url": "https://www.esmadrid.com/en/shopping/antigua-casa-talavera",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid : Antigua Casa Talavera",
    "url": "https://www.timeout.es/madrid/es/tiendas/antigua-casa-talavera",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "antigua-pasteleria-del-pozo",
  "nom": "Antigua Pastelería del Pozo",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol",
  "adresse": "Calle del Pozo 8, 28012 Madrid",
  "lat": 40.41626,
  "lon": -3.7012,
  "pourquoi": "Fondée en 1830, présentée comme la plus ancienne pâtisserie d’Espagne, avec son comptoir d’origine.",
  "aFaire": [
   "Hojaldres (feuilletés) et bartolillos (petits chaussons frits à la crème)",
   "Le roscón de reyes, ici sans fruits confits",
   "Fermé le lundi 21 : passe du vendredi 18 au dimanche 20 (le dimanche, le matin seulement)"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-14:00, 17:00-20:00",
   "mer": "9:30-14:00, 17:00-20:00",
   "jeu": "9:30-14:00, 17:00-20:00",
   "ven": "9:30-14:00, 17:00-20:00",
   "sam": "9:30-14:00, 17:00-20:00",
   "dim": "9:00-14:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Madrid City Tourism donne 9:30-14:00 le dimanche.",
  "bonHoraire": null,
  "prix": null,
  "site": "http://antiguapasteleriadelpozo.com/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Antigua Pastelería del Pozo",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/antigua-pasteleria-del-pozo",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Antigua Pastelería del Pozo : site officiel",
    "url": "http://antiguapasteleriadelpozo.com/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Antigua Pastelería del Pozo",
    "url": "https://www.google.com/maps/place/Antigua+Pasteler%C3%ADa+del+Pozo/@40.416257,-3.7012027,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés",
   "Horaires de décembre (saison du roscón) non annoncés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "asics-alcala-44",
  "nom": "ASICS Store Madrid",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Calle de Alcalá 44, 28014 Madrid",
  "lat": 40.41849,
  "lon": -3.69612,
  "pourquoi": "La boutique ASICS de la calle de Alcalá, à 300 m de l’hôtel, près du début de la Gran Vía.",
  "aFaire": [
   "À chercher : le GEL-KAYANO 14, runner des années 2000 cité parmi les tendances de l’hiver"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "11:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Ape to Gentleman : 6 tendances de baskets homme, automne-hiver 2026",
    "url": "https://www.apetogentleman.com/sneaker-trends-fall-winter/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : ASICS",
    "url": "https://www.google.com/maps/place/ASICS/@40.418488,-3.696123,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relevés (asics.com refuse les robots)"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "casa-manolo",
  "nom": "Bar Casa Manolo",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de Jovellanos 7, 28014 Madrid",
  "lat": 40.41697,
  "lon": -3.69656,
  "pourquoi": "Une taverne de 1896 à côté du Congreso, près de l’hôtel : churros le matin, croquetas à midi.",
  "aFaire": [
   "Le matin : churros avec chocolat ou café",
   "À midi : les croquetas de jamón, la spécialité",
   "Fermé le dimanche 20 ; le lundi 21, ouvert de 9 h à 16 h"
  ],
  "horaires": {
   "lun": "9:00-16:00",
   "mar": "9:00-16:00, 19:30-23:30",
   "mer": "9:00-16:00, 19:30-23:30",
   "jeu": "9:00-16:00, 19:30-23:30",
   "ven": "9:00-16:00, 19:30-23:30",
   "sam": "13:30-16:00, 20:00-23:30",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Madrid City Tourism donne une fermeture à minuit le soir.",
  "bonHoraire": null,
  "prix": "Plats de 10 à 30 € (Economist & Jurist, octobre 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Casa Manolo",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/casa-manolo",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Madrid City Tourism : restaurants du Barrio de las Letras",
    "url": "https://www.madridcitytourism.com/editorial/restaurantes-barrio-letras-madrid",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Economist & Jurist : Casa Manolo, un classique près du Congreso (14/10/2026)",
    "url": "https://www.economistjurist.es/zestilo-de-vida/bar-casa-manolo-un-clasico-junto-al-congreso-de-los-diputados-al-que-acuden-nuestros-politicos/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Bar Casa Manolo",
    "url": "https://www.google.com/maps/place/Bar+Casa+Manolo/@40.4169714,-3.6965617,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix des churros et des croquetas non trouvés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "barganzo-kosher",
  "nom": "Barganzo (laitier casher, végétarien)",
  "categories": [
   "casher",
   "restaurant"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Colmenares 13, 28004 Madrid",
  "lat": 40.42103,
  "lon": -3.69679,
  "pourquoi": "Restaurant végétarien laitier (jalaví) sur la liste de la Comunidad Judía de Madrid, au cœur de Chueca. Option casher sans viande à deux pas de l'hôtel.",
  "aFaire": [
   "Menu végétarien casher laitier",
   "Appeler le 910 443 233 pour confirmer"
  ],
  "horaires": {
   "lun": "13:00-16:00, 19:30-24:00",
   "mar": "13:00-16:00, 19:30-24:00",
   "mer": "13:00-16:00, 19:30-24:00",
   "jeu": "13:00-16:30, 19:30-24:00",
   "ven": "13:00-17:00",
   "sam": "fermé",
   "dim": "13:00-17:30, 19:30-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://barganzo.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Restaurante+Barganzo/@40.4210726,-3.6968127,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229f893b884c3:0xa44c538e276c75c3!8m2!3d40.4210726!4d-3.6968127!16s%2Fg%2F11j41sn6yt?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Comunidad Judía de Madrid, Madrid Kosher",
    "url": "https://www.cjmadrid.org/madrid-kosher?lang=en",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Site officiel Barganzo",
    "url": "https://barganzo.es",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Aucune supervision nommée (ni sur la liste CJM ni sur le site)."
  ],
  "pertinence": 3
 },
 {
  "id": "san-francisco-el-grande",
  "nom": "Basílica de San Francisco el Grande",
  "categories": [
   "visite"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de San Buenaventura 1, 28005 Madrid",
  "lat": 40.41156,
  "lon": -3.71497,
  "pourquoi": "Basilique néoclassique à l'une des plus grandes coupoles d'Europe, avec des œuvres de Goya et Zurbarán ; rouverte le 17 février 2026 après restauration.",
  "aFaire": [
   "Voir la coupole",
   "Admirer les chapelles et la peinture de Goya",
   "Combiner avec une balade à La Latina (jour ouvré, fermé le dimanche)"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "6 € plein, 3,50 € réduit ; gratuit le jeudi (site du ministère des Affaires étrangères)",
  "site": "https://www.exteriores.gob.es/es/Ministerio/Museo-Basilica-San-Francisco-el-Grande/Paginas/Entrada-y-horarios.aspx",
  "sources": [
   {
    "nom": "Ministerio de Asuntos Exteriores : entrada y horarios",
    "url": "https://www.exteriores.gob.es/es/Ministerio/Museo-Basilica-San-Francisco-el-Grande/Paginas/Entrada-y-horarios.aspx",
    "consulte": "2026-12-08"
   },
   {
    "nom": "esMadrid : San Francisco el Grande",
    "url": "https://www.esmadrid.com/informacion-turistica/san-francisco-el-grande",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Fermé lundi, dimanche et jours fériés : à caser un jeudi (17 déc., gratuit) ou un autre jour ouvré ; adresse donnée par le ministère « San Buenaventura 1 » mais esMadrid indique Gran Vía de San Francisco 19 ; coordonnées approximatives (rue)."
  ],
  "pertinence": 3,
  "incontournable": true
 },
 {
  "id": "bazaar",
  "nom": "Bazaar",
  "categories": [
   "restaurant"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Libertad 21, 28004 Madrid",
  "lat": 40.42136,
  "lon": -3.69745,
  "pourquoi": "Restaurant de cuisine européenne en plein Chueca, ouvert tous les jours midi et soir, à moins de 10 min à pied de l’hôtel.",
  "aFaire": [],
  "horaires": {
   "lun": "13:00-23:00",
   "mar": "13:00-23:00",
   "mer": "13:00-23:00",
   "jeu": "13:00-23:00",
   "ven": "13:00-23:30",
   "sam": "13:00-23:30",
   "dim": "13:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Restaurante+Bazaar/@40.4213581,-3.697452,17z/data=!3m1!4b1!4m6!3m5!1s0xd422885d0984387:0x4924ef90837ff745!8m2!3d40.4213581!4d-3.697452!16s%2Fg%2F1tdsl2h9?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relus : ton guide donne 16 à 30 € par personne d’après esMadrid"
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
  "id": "birkenstock-claudio-coello-44",
  "nom": "Birkenstock Claudio Coello",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca (Serrano)",
  "adresse": "Calle de Claudio Coello 44, 28001 Madrid",
  "lat": 40.42661,
  "lon": -3.68626,
  "pourquoi": "Une boutique Birkenstock ouverte en juillet 2026 : sandales, sabots et chaussures fermées, plus la ligne premium 1774.",
  "aFaire": [
   "Le sabot Boston (sa version fourrée, la Boston Shearling, fait partie des mules d’hiver citées par la presse)",
   "La ligne 1774, dont la collaboration avec Repetto",
   "Pour une remise : la boutique Birkenstock de Las Rozas Village affiche 40 % en plus sur le prix Village"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-19:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Le communiqué d’ouverture (juillet 2026) indiquait 10:00-20:00 le dimanche.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "PR Newswire : Birkenstock s’installe à Salamanca (30/07/2026)",
    "url": "https://www.prnewswire.com/es/comunicados-de-prensa/birkenstock-lleva-su-exclusiva-experiencia-de-confort-al-barrio-madrileno-de-salamanca-302837946.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "FashionUnited : une deuxième boutique Birkenstock à Madrid (31/07/2026)",
    "url": "https://fashionunited.es/noticias/retail/birkenstock-refuerza-su-apuesta-por-espana-con-una-segunda-tienda-en-madrid/2026073150203",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Ape to Gentleman : chaussures homme de l’automne 2026",
    "url": "https://www.apetogentleman.com/mens-fall-shoes/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Las Rozas Village : les offres",
    "url": "https://www.thebicestercollection.com/las-rozas-village/es/ofertas",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : BIRKENSTOCK STORE",
    "url": "https://www.google.com/maps/place/BIRKENSTOCK+STORE/@40.4266139,-3.6862594,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relevés",
   "Dimanche 20 : fermeture à 19 h selon Google Maps, à 20 h selon le communiqué"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "black-and-white",
  "nom": "Black & White",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Libertad 34, 28004 Madrid",
  "lat": 40.42262,
  "lon": -3.69675,
  "pourquoi": "Discothèque LGBT avec spectacles de drag queens, ouverte chaque nuit à partir de minuit. Annoncée fermée en 2017, elle fonctionne de nouveau : sa fiche Google a des avis d’il y a un mois.",
  "aFaire": [
   "Spectacle de drag queens"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026 : ouverture à minuit, donc la nuit d’avant (le « samedi 0 h-6 h » est la nuit du vendredi).",
  "bonHoraire": "Les clubs se remplissent après 1 h 30 (GayOut, cité par ton guide)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement (avis récents lus le 10 décembre)",
    "url": "https://www.google.com/maps/place/Black+%26+White/@40.4226249,-3.6967549,17z/data=!3m1!4b1!4m6!3m5!1s0xd422885f26f7d83:0xc1cf8ae4368fe736!8m2!3d40.4226249!4d-3.6967549!16s%2Fg%2F1tkc7_3m?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Togayther (30 mars 2017) : l’annonce de sa fermeture, depuis démentie par sa réouverture",
    "url": "https://www.togayther.es/noticias/visibilidad-lgtb/cierra-black-and-white-la-primera-discoteca-gay-chueca/",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Time Out le marque encore « fermé » (fermeture de 2017) ; la fiche Google montre des avis d’il y a un mois et GayOut le liste en novembre 2026"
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
  "id": "capas-sesena",
  "nom": "Capas Seseña",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol / Barrio de las Letras",
  "adresse": "Calle de la Cruz 23, 28012 Madrid",
  "lat": 40.41535,
  "lon": -3.70199,
  "pourquoi": "Atelier-boutique centenaire de capes espagnoles (capas) taillées à la main, installé calle de la Cruz depuis 1927, avec un tissu de laine de Béjar.",
  "aFaire": [
   "Voir les capes sur mesure (prix indicatifs : 600 à 1 100 € selon un guide, à vérifier)",
   "Chapeaux et accessoires de la maison"
  ],
  "horaires": {
   "lun": "10:00-20:00",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:30-14:30",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "capes à partir d'environ 600 € (guide tiers, non confirmé)",
  "site": "https://www.sesena.com/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Sese%C3%B1a/@40.415313,-3.702023,17z/data=!3m1!4b1!4m6!3m5!1s0xd422880622f84f5:0xcd139b6667e080d4!8m2!3d40.415313!4d-3.702023!16s%2Fg%2F1tznnngc?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism : Capas Seseña",
    "url": "https://www.esmadrid.com/it/shopping/capas-sesena",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Cabana Magazine : les capes de Madrid",
    "url": "https://cabanamagazine.com/blogs/atlas-of-craftsmanship/stories-of-craft-the-capes-of-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "carhartt-wip-fuencarral-90",
  "nom": "Carhartt WIP Tribunal",
  "categories": [
   "shopping"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de Fuencarral 90, 28004 Madrid",
  "lat": 40.4271028,
  "lon": -3.7013726,
  "pourquoi": "Le streetwear de travail de Carhartt WIP, en haut de la rue de Fuencarral, près du métro Tribunal.",
  "aFaire": [],
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : Carhartt WIP Tribunal",
    "url": "https://www.google.com/maps/place/@40.4271028,-3.7013726,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Carhartt WIP Newsroom, « Carhartt WIP Madrid Store Opening » (19/12/2024)",
    "url": "https://newsroom.carhartt-wip.com/carhartt-wip-madrid-store-opening",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Apparel Resources, « Chore coats lead workwear-inspired outerwear » (31/08/2026)",
    "url": "https://apparelresources.com/fashion-news/trends/chore-coats-lead-workwear-inspired-outerwear-fall-winter-2026/",
    "consulte": "2026-12-15"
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
  "id": "casa-mira",
  "nom": "Casa Mira",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol / Carrera de San Jerónimo",
  "adresse": "Carrera de San Jerónimo 30, 28014 Madrid",
  "lat": 40.41651,
  "lon": -3.69932,
  "pourquoi": "Une turronería de 1855, prix ACYRE de la meilleure pâtisserie en 2022, à 200 m de l’hôtel : c’est la saison du turrón.",
  "aFaire": [
   "Turrón (Jijona, duro ou yema), mazapán ou polvorones (boîte « Sol » de 4 pièces)",
   "Horaires de Noël : tous les jours de 9 h 30 à 21 h jusqu’au 23 décembre"
  ],
  "horaires": {
   "lun": "9:30-21:00",
   "mar": "9:30-21:00",
   "mer": "9:30-21:00",
   "jeu": "9:30-21:00",
   "ven": "9:30-21:00",
   "sam": "9:30-21:00",
   "dim": "9:30-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont les horaires de Noël (du 13 au 23 décembre) publiés par Madrid City Tourism.",
  "bonHoraire": null,
  "prix": null,
  "site": "http://casamira.es/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Casa Mira",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/casa-mira",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Mira : site officiel",
    "url": "http://casamira.es/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Casa Mira : boutique en ligne",
    "url": "https://casamira.es/tienda/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Turronería en Madrid - CASA MIRA",
    "url": "https://www.google.com/maps/place/Turroner%C3%ADa+en+Madrid+-+CASA+MIRA/@40.4165074,-3.6993191,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non affichés sur les pages lues"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "casa-museo-lope-de-vega",
  "nom": "Casa Museo Lope de Vega",
  "categories": [
   "visite"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de Cervantes 11, 28014 Madrid",
  "lat": 40.41438,
  "lon": -3.69746,
  "pourquoi": "La maison-musée de Lope de Vega, au cœur du Barrio de las Letras : gratuite, en visite guidée par groupes de 15 au plus.",
  "aFaire": [
   "Réserve ta visite au 914 29 92 16 ou par courriel (casamuseolopedevega@madrid.org) : c’est à toi de le faire",
   "Ven. 18, sam. 19 ou dim. 20, de 10 h à 18 h"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-18:00",
   "mer": "10:00-18:00",
   "jeu": "10:00-18:00",
   "ven": "10:00-18:00",
   "sam": "10:00-18:00",
   "dim": "10:00-18:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Gratuit, expositions et activités comprises (Comunidad de Madrid)",
  "site": "https://www.comunidad.madrid/centros/casa-museo-lope-vega",
  "sources": [
   {
    "nom": "Comunidad de Madrid : Casa Museo Lope de Vega",
    "url": "https://www.comunidad.madrid/centros/casa-museo-lope-vega",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Casa-Museo de Lope de Vega",
    "url": "https://www.google.com/maps/place/Casa-Museo+de+Lope+de+Vega/@40.4143821,-3.6974563,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Visite guidée seulement : réservation conseillée"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "casa-pachuco",
  "nom": "Casa Pachuco",
  "categories": [
   "restaurant"
  ],
  "quartier": "Lavapiés",
  "adresse": "Calle de los Tres Peces 15, 28012 Madrid",
  "lat": 40.41079,
  "lon": -3.69942,
  "pourquoi": "Un menú del día complet à petit prix pour le centre, classé parmi les meilleurs de Madrid par Neo2 (2025).",
  "aFaire": [
   "Ven. 18 à midi : le menú del día (entrée, plat, dessert, pain et boisson)",
   "Fermé le dimanche 20 et le lundi 21 selon sa fiche Google Maps"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "13:00-17:00",
   "mer": "13:00-17:00",
   "jeu": "13:00-17:00",
   "ven": "13:00-17:00, 20:00-23:00",
   "sam": "13:00-17:00, 20:00-23:00",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Selon Neo2 (2025), le menú est servi du lundi au vendredi de 13 h à 16 h.",
  "bonHoraire": null,
  "prix": "Menú del día 14,50 € (Neo2, avril 2025)",
  "site": null,
  "sources": [
   {
    "nom": "Neo2 : les meilleurs menús del día de Madrid (14/04/2025)",
    "url": "https://www.neo2.com/mejores-menus-del-dia-en-madrid-2025/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Casa Pachuco",
    "url": "https://www.google.com/maps/place/Casa+Pachuco/@40.4107935,-3.6994163,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix 2026 du menú introuvable",
   "Aucune source éditoriale de 2026 lue"
  ],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "chocolat-huertas",
  "nom": "Chocolat Madrid",
  "categories": [
   "cafe"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de las Huertas 59, 28014 Madrid",
  "lat": 40.41329,
  "lon": -3.69628,
  "pourquoi": "Une churrería de quartier ouverte depuis 2003, qui sert aussi un menú del día à midi, week-end compris.",
  "aFaire": [
   "Chocolate con churros ou con porras (chocolat fait chaque matin)",
   "À midi : le menú del día"
  ],
  "horaires": {
   "lun": "8:00-22:00",
   "mar": "8:00-16:00",
   "mer": "8:00-22:00",
   "jeu": "8:00-22:00",
   "ven": "8:00-23:00",
   "sam": "8:00-23:00",
   "dim": "8:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont aussi ceux du site officiel.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://chocolatmadrid.com/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Chocolat",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/chocolat",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Chocolat : site officiel",
    "url": "https://chocolatmadrid.com/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Maleta Inquieta : les churros de Madrid (mise à jour du 20/11/2026)",
    "url": "https://lamaletainquieta.com/churros-chocolate-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Chocolat Madrid",
    "url": "https://www.google.com/maps/place/Chocolat+Madrid/@40.4132855,-3.6962849,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés (churros et menú)"
  ],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "churreria-madrid-1883",
  "nom": "Churrería Madrid 1883",
  "categories": [
   "cafe"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle del Espíritu Santo 8, 28004 Madrid",
  "lat": 40.42519,
  "lon": -3.70266,
  "pourquoi": "Présentée comme la plus ancienne churrería de Madrid (cinq générations), une adresse de quartier à Malasaña.",
  "aFaire": [
   "Chocolate con churros faits devant toi",
   "Le matin seulement : de 6 h 30 à 13 h, tous les jours"
  ],
  "horaires": {
   "lun": "6:30-13:00",
   "mar": "6:30-13:00",
   "mer": "6:30-13:00",
   "jeu": "6:30-13:00",
   "ven": "6:30-13:00",
   "sam": "6:30-13:00",
   "dim": "6:30-13:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.churreriamadrid1883.es/index.html",
  "sources": [
   {
    "nom": "Madrid City Tourism : Madrid 1883",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/madrid-1883-churreria-chocolateria",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Guía del Ocio : Madrid 1883 (22/11/2026)",
    "url": "https://guiadelocio.es/madrid/?p=61340",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Churrería Madrid 1883 : site officiel",
    "url": "https://www.churreriamadrid1883.es/index.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Churrería Madrid 1883",
    "url": "https://www.google.com/maps/place/Churrer%C3%ADa+Madrid+1883/@40.425191,-3.702658,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "cine-dore",
  "nom": "Cine Doré (Filmoteca Española)",
  "categories": [
   "visite"
  ],
  "quartier": "Barrio de las Letras / Lavapiés",
  "adresse": "Calle de Santa Isabel 3, 28012 Madrid",
  "lat": 40.41166,
  "lon": -3.69899,
  "pourquoi": "Le cinéma de la Filmoteca Española : des séances à 3 €, à côté du marché d’Antón Martín.",
  "aFaire": [
   "Une séance du mardi au dimanche : ven. 18, sam. 19 ou dim. 20 (pas le lundi 21)",
   "Guichet en hiver de 17 h à 20 h ; billets aussi en ligne"
  ],
  "horaires": null,
  "horairesNote": "Selon les séances : programme de la Filmoteca.",
  "bonHoraire": null,
  "prix": "3 € la séance (2 € tarif réduit, gratuit pour les moins de 18 ans ; site officiel)",
  "site": "https://www.cultura.gob.es/cultura/areas/cine/mc/fe/cine-dore/tarifas.html",
  "sources": [
   {
    "nom": "Filmoteca Española : tarifs du Cine Doré",
    "url": "https://www.cultura.gob.es/cultura/areas/cine/mc/fe/cine-dore/tarifas.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Filmoteca Española : Cine Doré, installations et horaires",
    "url": "https://www.cultura.gob.es/cultura/areas/cine/mc/fe/cine-dore/instalaciones-horarios.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Cine Doré",
    "url": "https://www.google.com/maps/place/Cine+Dor%C3%A9/@40.4116579,-3.6989948,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Pas d’horaires fixes : les séances suivent le programme de la Filmoteca"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "cortezo-yatai-market",
  "nom": "Cortezo Yatai Market",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Sol / Tirso de Molina",
  "adresse": "Calle del Doctor Cortezo 10, 28012 Madrid",
  "lat": 40.41303,
  "lon": -3.70395,
  "pourquoi": "Douze stands asiatiques en plein centre, ouverts tard, avec un prix moyen publié par Madrid City Tourism.",
  "aFaire": [
   "Sushi, ramen, bánh mì, baos, dim sum ou poke, et deux stands de fusion asiatique et madrilène",
   "Jeu. 17 : ouvert au moins jusqu’à 0 h 30, pour un dîner tardif à l’arrivée"
  ],
  "horaires": {
   "lun": "13:00-0:30",
   "mar": "13:00-0:30",
   "mer": "13:00-0:30",
   "jeu": "13:00-1:30",
   "ven": "13:00-1:30",
   "sam": "13:00-0:30",
   "dim": "13:00-0:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Madrid City Tourism indique 13:00-0:30 du dimanche au jeudi et 13:00-1:30 le vendredi et le samedi.",
  "bonHoraire": null,
  "prix": "10 à 12 € en moyenne par plat ou boisson de base (Madrid City Tourism, 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Cortezo Yatai Market",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/cortezo-yatai-market",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Yatai Market Cortezo",
    "url": "https://www.google.com/maps/place/Yatai+Market+Cortezo/@40.4130309,-3.7039463,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Fermeture du jeudi 17 et du samedi 19 : Google Maps (1 h 30 et 0 h 30) et Madrid City Tourism (0 h 30 et 1 h 30) ne disent pas la même chose"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "cos-claudio-coello-53",
  "nom": "COS Claudio Coello",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Claudio Coello 53-55, 28001 Madrid",
  "lat": 40.4272713,
  "lon": -3.6863878,
  "pourquoi": "Le minimalisme de COS, à une rue de Serrano.",
  "aFaire": [],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : COS Claudio Coello",
    "url": "https://www.google.com/maps/place/@40.4272713,-3.6863878,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Grazia España, « COS reabre en Madrid con un concepto renovado » (16/10/2025)",
    "url": "https://graziamagazine.com/es/articles/cos-reabre-en-madrid-con-un-concepto-renovado/",
    "consulte": "2026-12-15"
   },
   {
    "nom": "FashionUnited España, « H&M refuerza COS en España, con una nueva tienda en Madrid » (18/08/2026, adresse non lue)",
    "url": "https://fashionunited.es/noticias/retail/h-m-refuerza-cos-en-espana-con-una-nueva-tienda-en-madrid/2026081850362",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "cuesta-de-moyano",
  "nom": "Cuesta de Moyano (bouquinistes)",
  "categories": [
   "photo"
  ],
  "quartier": "Retiro / Atocha",
  "adresse": "Cuesta de Claudio Moyano, 28014 Madrid",
  "lat": 40.40962,
  "lon": -3.692,
  "pourquoi": "Allée de cabanes de bouquinistes sur une pente le long du Jardín Botánico, classée Bien d'intérêt culturel immatériel en janvier 2026. Ouvert toute l'année.",
  "aFaire": [
   "Photographier la rangée de cabanes de livres",
   "Chiner un livre ancien ou une affiche"
  ],
  "horaires": {
   "lun": "9:30-13:30, 16:30-19:00",
   "mar": "9:30-13:30, 16:30-19:00",
   "mer": "9:30-13:30, 16:30-19:00",
   "jeu": "9:30-13:30, 16:30-19:00",
   "ven": "9:30-13:30, 16:30-19:00",
   "sam": "9:30-13:30, 16:30-19:00",
   "dim": "9:30-13:30, 16:30-19:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": "https://www.esmadrid.com/informacion-turistica/casetas-de-libros-cuesta-moyano",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Cuesta+de+Moyano/@40.4096964,-3.6903642,17z/data=!3m1!4b1!4m6!3m5!1s0xd4226263f7f3d39:0xfdbaea47f8e3ecdb!8m2!3d40.4096964!4d-3.6903642!16s%2Fg%2F12q4xwkz3?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "esMadrid : Cuesta de Moyano",
    "url": "https://www.esmadrid.com/node/69751",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid : Cuesta de Moyano",
    "url": "https://www.timeout.es/madrid/es/que-hacer/cuesta-de-moyano",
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
  "id": "diverzo",
  "nom": "Diverzo",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Gravina 4, 28004 Madrid",
  "lat": 40.42324,
  "lon": -3.69841,
  "pourquoi": "Bar à cocktails de la rue Gravina, recommandé par Nomadic Boys pour boire un verre avant de sortir à Chueca.",
  "aFaire": [
   "Cocktails"
  ],
  "horaires": {
   "lun": "21:00-3:00",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "16:00-3:30",
   "sam": "16:00-3:30",
   "dim": "20:00-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Diverzo+Cocktail+Bar/@40.4232448,-3.6984074,17z/data=!3m1!4b1!4m6!3m5!1s0xd422888a81edf5b:0xe4858d43f696e23!8m2!3d40.4232448!4d-3.6984074!16s%2Fg%2F1yhbl8z7l?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "Nomadic Boys, guide gay de Madrid (9 décembre 2026)",
    "url": "https://nomadicboys.com/gay-madrid/",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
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
  "id": "ecocentro-esquilache",
  "nom": "Ecocentro",
  "categories": [
   "healthy",
   "restaurant",
   "shopping"
  ],
  "quartier": "Chamberí (Ríos Rosas)",
  "adresse": "Calle de Esquilache 2-12, 28003 Madrid",
  "lat": 40.44297,
  "lon": -3.70495,
  "pourquoi": "Supermarché ecológico avec fruiterie bio, plats à emporter et deux restaurants (Bio-Bufé et GURMÉ). Ouvert tous les jours de l'année sauf les 25 décembre et 1er janvier (site officiel). Un peu au nord du centre (métro Ríos Rosas).",
  "aFaire": [
   "Bio-Bufé végétarien",
   "Platos del día à emporter",
   "Fruits et légumes bio, cosmétique certifiée"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.ecocentro.es",
  "sources": [
   {
    "nom": "Site officiel Ecocentro",
    "url": "https://www.ecocentro.es",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid",
    "url": "https://www.timeout.es/madrid/es/restaurantes/ecocentro",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Le site ne nomme pas d'organisme de certification bio."
  ],
  "pertinence": 3
 },
 {
  "id": "el-12-club",
  "nom": "El 12 Club",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de las Infantas 12, 28004 Madrid",
  "lat": 40.42078,
  "lon": -3.70017,
  "pourquoi": "Bar gay de la rue Infantas (classé « bar gay » sur sa fiche Google), ouvert tous les soirs ; GayOut le décrit comme un bar musical avec DJ.",
  "aFaire": [],
  "horaires": {
   "lun": "19:00-3:00",
   "mar": "19:00-3:00",
   "mer": "19:00-3:00",
   "jeu": "19:00-3:00",
   "ven": "18:00-3:00",
   "sam": "18:00-3:00",
   "dim": "18:00-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/El+12+CLUB/@40.420784,-3.7001705,17z/data=!3m1!4b1!4m6!3m5!1s0xd42299c0748285b:0x83d1b8b46b4fd53!8m2!3d40.420784!4d-3.7001705!16s%2Fg%2F11h7c_8ryj?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "el-horno-de-san-onofre",
  "nom": "El Horno de San Onofre",
  "categories": [
   "cafe"
  ],
  "quartier": "Gran Vía",
  "adresse": "Calle de San Onofre 3, 28004 Madrid",
  "lat": 40.42142,
  "lon": -3.70153,
  "pourquoi": "Une pâtisserie madrilène traditionnelle (1972), à deux pas de la Gran Vía, surtout connue pour ses roscones de reyes.",
  "aFaire": [
   "Rosquillas, pestiños et bartolillos madrileños",
   "Un roscón de reyes, la spécialité de la maison",
   "Deuxième boutique : Calle Mayor 73"
  ],
  "horaires": {
   "lun": "9:00-21:30",
   "mar": "9:00-21:30",
   "mer": "9:00-21:30",
   "jeu": "9:00-21:30",
   "ven": "9:00-21:30",
   "sam": "9:00-21:30",
   "dim": "9:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://pasteleriasanonofre.org/",
  "sources": [
   {
    "nom": "Madrid City Tourism : El Horno de San Onofre",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/el-horno-de-san-onofre-san-onofre",
    "consulte": "2026-12-14"
   },
   {
    "nom": "El Horno de San Onofre : site officiel",
    "url": "https://pasteleriasanonofre.org/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : El Horno de San Onofre",
    "url": "https://www.google.com/maps/place/El+Horno+de+San+Onofre/@40.4214166,-3.701527,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "el-riojano",
  "nom": "El Riojano",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol",
  "adresse": "Calle Mayor 10, 28013 Madrid",
  "lat": 40.41648,
  "lon": -3.70597,
  "pourquoi": "La pâtisserie de 1855 du pâtissier de la reine Marie-Christine, avec un salon de thé historique en plein centre.",
  "aFaire": [
   "Les pâtisseries madrilènes de saison, à emporter ou au salon de thé du fond (décor d’origine)"
  ],
  "horaires": {
   "lun": "9:00-21:00",
   "mar": "9:00-21:00",
   "mer": "9:00-21:00",
   "jeu": "9:00-21:00",
   "ven": "9:00-21:00",
   "sam": "9:00-21:00",
   "dim": "9:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://pasteleriaelriojano.com/",
  "sources": [
   {
    "nom": "Madrid City Tourism : El Riojano",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/el-riojano",
    "consulte": "2026-12-14"
   },
   {
    "nom": "El Riojano : site officiel",
    "url": "https://pasteleriaelriojano.com/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : El Riojano",
    "url": "https://www.google.com/maps/place/El+Riojano/@40.4164843,-3.7059749,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "eme-studios-fuencarral-47",
  "nom": "EME Studios Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Fuencarral 47, 28004 Madrid",
  "lat": 40.423608,
  "lon": -3.7008175,
  "pourquoi": "La boutique madrilène d'EME Studios, marque espagnole de streetwear née à Elche en 2017 : mailles, sweats oversize, denim et vestes.",
  "aFaire": [
   "Les pulls en maille (Master, Sailor) et les vestes zippées",
   "Pour le pull Master, la marque conseille une taille au-dessus pour un effet oversize"
  ],
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (4,2 sur 5, 954 avis).",
  "bonHoraire": null,
  "prix": "Pulls de 69 à 89 € (site officiel, 9 décembre 2026)",
  "site": "https://emestudios.com/es/es",
  "sources": [
   {
    "nom": "Google Maps, fiche EMESTUDIOS",
    "url": "https://www.google.com/maps/search/?api=1&query=EMESTUDIOS%20Calle%20de%20Fuencarral%2047%20Madrid",
    "consulte": "2026-12-09"
   },
   {
    "nom": "FashionUnited (16 octobre 2026)",
    "url": "https://fashionunited.es/noticias/retail/eme-studios-desembarca-en-amsterdam-con-una-pop-up/2026101650955",
    "consulte": "2026-12-09"
   },
   {
    "nom": "OpenStreetMap (Nominatim), position",
    "url": "https://www.openstreetmap.org/search?query=Calle%20de%20Fuencarral%2047%20Madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "ermita-de-san-antonio-de-la-florida",
  "nom": "Ermita de San Antonio de la Florida",
  "categories": [
   "visite"
  ],
  "quartier": "Príncipe Pío",
  "adresse": "Glorieta de San Antonio de la Florida 5, 28008 Madrid",
  "lat": 40.42539,
  "lon": -3.72559,
  "pourquoi": "Une chapelle aux fresques originales de Goya, gratuite.",
  "aFaire": [
   "Ven. 18, sam. 19 ou dim. 20 (fermée le lundi 21) ; métro Príncipe Pío",
   "Déjeune juste à côté chez Casa Mingo : poulet rôti à 9,80 € au comptoir"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-14:00, 15:00-19:00",
   "mer": "9:30-14:00, 15:00-19:00",
   "jeu": "9:30-14:00, 15:00-19:00",
   "ven": "9:30-14:00, 15:00-19:00",
   "sam": "9:30-14:00, 15:00-19:00",
   "dim": "9:30-14:00, 15:00-19:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Madrid City Tourism (6 novembre 2026) indique 9:30-20:00 sans coupure, dernier accès 20 min avant la fermeture.",
  "bonHoraire": null,
  "prix": "Gratuit (Madrid City Tourism, novembre 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Ermita de San Antonio de la Florida (mise à jour du 6/11/2026)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/ermita-de-san-antonio-de-la-florida",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Ermita de San Antonio de la Florida",
    "url": "https://www.google.com/maps/place/Ermita+de+San+Antonio+de+la+Florida/@40.4253914,-3.7255898,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Coupure de 14 h à 15 h selon Google Maps, pas selon Madrid City Tourism"
  ],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "espacio-fundacion-telefonica",
  "nom": "Espacio Fundación Telefónica",
  "categories": [
   "visite"
  ],
  "quartier": "Gran Vía",
  "adresse": "Calle de Fuencarral 3, 28004 Madrid",
  "lat": 40.42039,
  "lon": -3.70177,
  "pourquoi": "Un espace d’expositions gratuit au coin de la Gran Vía, sur la route de ton shopping du vendredi 18.",
  "aFaire": [
   "Ven. 18 de 10 h à 20 h, sam. 19 et dim. 20 de 11 h à 20 h",
   "Fermé le lundi 21"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "11:00-20:00",
   "dim": "11:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. La page officielle se contredit sur les horaires.",
  "bonHoraire": null,
  "prix": "Gratuit (site officiel)",
  "site": "https://espacio.fundaciontelefonica.com/en/?p=174",
  "sources": [
   {
    "nom": "Espacio Fundación Telefónica : infos pratiques",
    "url": "https://espacio.fundaciontelefonica.com/en/?p=174",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Espacio Fundación Telefónica",
    "url": "https://www.google.com/maps/place/Espacio+Fundaci%C3%B3n+Telef%C3%B3nica/@40.420392,-3.7017747,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Expositions de décembre non relevées"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "estela-hojaldre",
  "nom": "Estela Hojaldre",
  "categories": [
   "cafe"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Plaza de Jesús 5, 28014 Madrid",
  "lat": 40.41389,
  "lon": -3.69582,
  "pourquoi": "Un atelier de pâte feuilletée ouvert en 2021, prix ACYRE Madrid de la meilleure pâtisserie 2025.",
  "aFaire": [
   "Milhojas (millefeuille), cruasantadas et hojaldrados",
   "Fermé le lundi 21 ; le week-end, de 9 h à 15 h seulement"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:00-20:00",
   "mer": "9:00-20:00",
   "jeu": "9:00-20:00",
   "ven": "9:00-20:00",
   "sam": "9:00-15:00",
   "dim": "9:00-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Le site officiel indique 9:00-14:00 le samedi et le dimanche.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://estelahojaldre.es/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Estela Hojaldre",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/estela-hojaldre",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Estela Hojaldre : site officiel",
    "url": "https://estelahojaldre.es/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Estela Hojaldre",
    "url": "https://www.google.com/maps/place/Estela+Hojaldre/@40.4138883,-3.6958247,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "faro-de-moncloa",
  "nom": "Faro de Moncloa (mirador)",
  "categories": [
   "photo",
   "visite"
  ],
  "quartier": "Moncloa",
  "adresse": "Avenida de la Memoria 2, 28040 Madrid",
  "lat": 40.4373,
  "lon": -3.72168,
  "pourquoi": "Tour-phare de 92 m avec une plate-forme panoramique à 360° sur Madrid, la Sierra de Guadarrama et le Palais Royal.",
  "aFaire": [
   "Monter pour le panorama de fin d'après-midi sur la ville",
   "Photographier l'Arco de la Victoria et la Sierra enneigée par temps clair"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-20:00",
   "mer": "9:30-20:00",
   "jeu": "9:30-20:00",
   "ven": "9:30-20:00",
   "sam": "9:30-20:00",
   "dim": "9:30-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "4 € tarif général, 2 € réduit (Madrid City Tourism ; à reconfirmer sur la billetterie en ligne)",
  "site": "https://www.madridcitytourism.com/puntos-de-interes/faro-de-moncloa",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Faro+de+Moncloa/@40.4374263,-3.7216787,17z/data=!3m1!4b1!4m6!3m5!1s0xd42284128a22407:0xe61af9922012da00!8m2!3d40.4374263!4d-3.7216787!16s%2Fg%2F1tjt37g0?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Faro de Moncloa",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/faro-de-moncloa",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid : Faro de Moncloa (affiche « fermé »)",
    "url": "https://www.timeout.es/madrid/es/que-hacer/faro-de-moncloa",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Time Out le disait fermé ; Google Maps affiche des horaires le 9 décembre 2026",
   "Fermé par mauvais temps"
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
  "id": "fnac-callao",
  "nom": "Fnac Callao",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol / Callao",
  "adresse": "Calle de Preciados 28, 28013 Madrid",
  "lat": 40.41925,
  "lon": -3.70532,
  "pourquoi": "Grand magasin culturel entre la calle de Preciados et la plaza de Callao : livres, musique, jeux vidéo, high-tech et billetterie. Les étages supérieurs abritent un marché gourmand, un espace restauration et des terrasses avec vue sur Madrid.",
  "aFaire": [
   "Livres et BD (rayon en espagnol, quelques titres en français)",
   "Musique, vinyles et billets de spectacle",
   "Monter aux terrasses des étages supérieurs"
  ],
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "12:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.fnac.es/localiza-tiendas-fnac/w-4",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Fnac/@40.419134,-3.705197,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287dca53bd9b:0x3c02a2f38bf69e5f!8m2!3d40.419134!4d-3.705197!16s%2Fg%2F1thx5c5z?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism, fiche Fnac Callao",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/fnac-callao",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid Informa (réouverture 18 sept. 2025, surface réduite à environ 4 000 m²)",
    "url": "https://madridinforma.es/?p=39645",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "foot-locker-fuencarral-4",
  "nom": "Foot Locker Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral (Malasaña)",
  "adresse": "Calle de Fuencarral 4, 28004 Madrid",
  "lat": 40.42035,
  "lon": -3.70142,
  "pourquoi": "Le flagship de la chaîne, au début de Fuencarral : baskets, vêtements, sacs et casquettes des grandes marques.",
  "aFaire": [
   "Nike, adidas, PUMA, Vans, Jordan et ASICS sous le même toit",
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Foot Locker : localisateur des magasins de Madrid",
    "url": "https://stores.footlocker.es/en/es-md/madrid/preciados-6-537_31_07226.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Sneakerjagers : les boutiques de sneakers de Madrid (mise à jour du 22/01/2025)",
    "url": "https://www.sneakerjagers.com/en/n/sneaker-shopping-city-guide-the-12-best-sneaker-shops-in-madrid/57241",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Foot Locker",
    "url": "https://www.google.com/maps/place/Foot+Locker/@40.4203483,-3.7014176,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relevés"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "foot-locker-preciados-6",
  "nom": "Foot Locker Preciados",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol",
  "adresse": "Calle de Preciados 6, 28013 Madrid",
  "lat": 40.41767,
  "lon": -3.70424,
  "pourquoi": "Un magasin multimarque de sneakers à deux pas de Sol, ouvert le dimanche.",
  "aFaire": [
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)",
   "À chercher : les runners rétro des années 2000, une tendance de l’hiver"
  ],
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "12:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://stores.footlocker.es/en/es-md/madrid/preciados-6-54_31_17226.html",
  "sources": [
   {
    "nom": "Foot Locker : magasin Preciados 6",
    "url": "https://stores.footlocker.es/en/es-md/madrid/preciados-6-54_31_17226.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Ape to Gentleman : 6 tendances de baskets homme, automne-hiver 2026",
    "url": "https://www.apetogentleman.com/sneaker-trends-fall-winter/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Foot Locker",
    "url": "https://www.google.com/maps/place/Foot+Locker/@40.4176732,-3.7042433,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relevés ; la page du magasin ne liste pas les marques"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "galeria-de-las-colecciones-reales",
  "nom": "Galería de las Colecciones Reales",
  "categories": [
   "visite"
  ],
  "quartier": "Palacio (à côté du Palais royal)",
  "adresse": "Calle de Bailén s/n, 28013 Madrid",
  "lat": 40.41566,
  "lon": -3.71533,
  "pourquoi": "Le musée des collections royales de Patrimonio Nacional, juste à côté du Palais royal.",
  "aFaire": [
   "Gratuite pour toi (passeport de l’UE) du lundi au jeudi de 18 h à 20 h, hors jours fériés : entre avant 19 h 15",
   "À enchaîner avec le Palais royal, gratuit de 16 h à 17 h (entrée) les mêmes jours"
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
  "horairesNote": "Horaires de la résolution de Patrimonio Nacional (16/12/2025) et de la fiche Google Maps au 12 décembre 2026 ; accès fermé 45 minutes avant la fermeture.",
  "bonHoraire": null,
  "prix": "Gratuite lun-jeu 18:00-20:00 pour les citoyens de l’UE ; billet palais + Galería 24 € (prix du billet seul non trouvé)",
  "site": null,
  "sources": [
   {
    "nom": "Patrimonio Nacional : résolution sur les visites (16/12/2025)",
    "url": "https://www.patrimonionacional.es/sites/default/files/documents/20251216_resolucion_regimen_visita_firmada_0_26.pdf",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Madrid City Tourism : gratuités",
    "url": "https://www.madridcitytourism.com/editorial/gratis-temporal-madrid",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Patrimonio Nacional : billetterie du Palais royal",
    "url": "https://tickets.patrimonionacional.es/en/tickets/palacio-real-de-madrid?city=MAD",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Google Maps, fiche Galería de las Colecciones Reales",
    "url": "https://www.google.com/maps/search/?api=1&query=Galer%C3%ADa%20de%20las%20Colecciones%20Reales%20Madrid",
    "consulte": "2026-12-12"
   },
   {
    "nom": "OpenStreetMap (Nominatim), position",
    "url": "https://www.openstreetmap.org/search?query=Galer%C3%ADa%20de%20las%20Colecciones%20Reales",
    "consulte": "2026-12-12"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix du billet seul : non trouvé."
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "honest-greens-fuencarral",
  "nom": "Honest Greens Fuencarral",
  "categories": [
   "healthy",
   "restaurant",
   "cafe"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Fuencarral 95, 28004 Madrid",
  "lat": 40.42709,
  "lon": -3.7017,
  "pourquoi": "Chaîne de cuisine saine sans sucres ajoutés ni produits transformés (site officiel) ; café Honest Beans bio et commerce équitable. Option simple pour bowls et salades.",
  "aFaire": [
   "Bowl ou salade de saison",
   "Café bio Honest Beans"
  ],
  "horaires": {
   "lun": "8:30-23:00",
   "mar": "8:30-23:00",
   "mer": "8:30-23:00",
   "jeu": "8:30-23:00",
   "ven": "8:30-24:00",
   "sam": "9:00-24:00",
   "dim": "9:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.honestgreens.com/en/restaurants/fuencarral-en/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Honest+Greens/@40.4271062,-3.7017387,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229f4f7de47c3:0xf0952af0b4c0bda8!8m2!3d40.4271062!4d-3.7017387!16s%2Fg%2F11sf854_30?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Site officiel Honest Greens",
    "url": "https://www.honestgreens.com/en/restaurants/fuencarral-en/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Seul le café est annoncé bio ; pas de certification bio pour les plats."
  ],
  "pertinence": 3
 },
 {
  "id": "kosher-sefarad-viriato",
  "nom": "Kosher Sefarad (boucherie Elías)",
  "categories": [
   "casher",
   "shopping"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Viriato 35, 28010 Madrid",
  "lat": 40.43591,
  "lon": -3.70011,
  "pourquoi": "Épicerie et boucherie casher : viandes, vins, charcuterie, pain, produits laitiers, matzot. Utile pour des courses ou un repas à emporter.",
  "aFaire": [
   "Viandes et charcuterie casher",
   "Vin casher",
   "Commander par téléphone ou WhatsApp (914 467 847)"
  ],
  "horaires": {
   "lun": "9:30-21:30",
   "mar": "9:30-21:30",
   "mer": "9:30-21:30",
   "jeu": "9:30-21:30",
   "ven": "9:30-14:30",
   "sam": "fermé",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://koshersefarad.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Kosher+Sefarad+Shop+and+Catering+Madrid/@40.4359382,-3.7004132,17z/data=!3m1!4b1!4m6!3m5!1s0xd422916562b7483:0xe6747fa53c6b4b87!8m2!3d40.4359382!4d-3.7004132!16s%2Fg%2F11h0zbgblh?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Site officiel Kosher Sefarad",
    "url": "https://koshersefarad.es",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Comunidad Judía de Madrid, Madrid Kosher",
    "url": "https://www.cjmadrid.org/madrid-kosher?lang=en",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Supervision : le site indique la marque « Tehuda » sans nommer l'autorité ; la liste CJM n'indique aucune supervision.",
   "Coordonnées proches de Rimmon (n° 37), voisin immédiat."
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
  "id": "la-biotika",
  "nom": "La Biotika",
  "categories": [
   "healthy",
   "restaurant",
   "shopping"
  ],
  "quartier": "Barrio de las Letras",
  "adresse": "Calle de Amor de Dios 3, 28014 Madrid",
  "lat": 40.4132,
  "lon": -3.6982,
  "pourquoi": "Restaurant végétarien et boutique bio (ecotienda), annoncés « 100 % ecológico » sur le site officiel ; cuisine macrobiotique. Proche d'Antón Martín et de l'hôtel.",
  "aFaire": [
   "Assiette macrobiotique",
   "Desserts maison",
   "Courses à l'ecotienda"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.labiotika.es",
  "sources": [
   {
    "nom": "Site officiel La Biotika",
    "url": "https://www.labiotika.es/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "madridcitytourism.com",
    "url": "https://www.madridcitytourism.com/editorial/restaurantes-vegetarianos-y-veganos-en-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "la-catorce-sky-bar",
  "nom": "La Catorce Sky Bar",
  "categories": [
   "bar"
  ],
  "quartier": "Gran Vía",
  "adresse": "Gran Vía 14, 28013 Madrid",
  "lat": 40.41976,
  "lon": -3.69916,
  "pourquoi": "Le « sky bar » du 14 Gran Vía, à deux pas de l’hôtel, ouvert tous les jours de 13 h à minuit.",
  "aFaire": [
   "Un cocktail en fin de journée, avant le dîner"
  ],
  "horaires": {
   "lun": "13:00-0:00",
   "mar": "13:00-0:00",
   "mer": "13:00-0:00",
   "jeu": "13:00-0:00",
   "ven": "13:00-0:00",
   "sam": "13:00-0:00",
   "dim": "13:00-0:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : La Catorce Sky Bar",
    "url": "https://www.google.com/maps/place/La+Catorce+Sky+Bar/@40.4197586,-3.6991641,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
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
  "id": "la-kama-cafe",
  "nom": "La Kama Café",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Augusto Figueroa 17, 28004 Madrid",
  "lat": 40.42278,
  "lon": -3.69936,
  "pourquoi": "Bar à cocktails ouvert dès le matin, à deux pas du Mercado de San Antón ; GayOut en fait le pré-club classique de Chueca.",
  "aFaire": [],
  "horaires": {
   "lun": "9:00-2:00",
   "mar": "9:00-2:00",
   "mer": "9:00-2:00",
   "jeu": "9:00-2:30",
   "ven": "9:00-2:30",
   "sam": "9:00-2:30",
   "dim": "9:00-2:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Kama+Caf%C3%A9+(Tropical+Fresh+Cocktail+Bar)/@40.4227792,-3.6993621,17z/data=!3m1!4b1!4m6!3m5!1s0xd42288624181231:0xe49afa1671191a2e!8m2!3d40.4227792!4d-3.6993621!16s%2Fg%2F11gcj9vpgr?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Classement LGBT d’après GayOut, cité par ton guide ; la page de GayOut refuse la lecture automatique"
  ],
  "pertinence": 3
 },
 {
  "id": "la-mallorquina",
  "nom": "La Mallorquina",
  "categories": [
   "cafe"
  ],
  "quartier": "Sol",
  "adresse": "Puerta del Sol 8, 28013 Madrid",
  "lat": 40.41667,
  "lon": -3.70475,
  "pourquoi": "La pâtisserie de 1894 de la Puerta del Sol, près de l’hôtel, pour une napolitana au goûter.",
  "aFaire": [
   "Une napolitana ou une ensaimada",
   "Les trufas (truffes au chocolat)"
  ],
  "horaires": {
   "lun": "8:30-21:00",
   "mar": "8:30-21:00",
   "mer": "8:30-21:00",
   "jeu": "8:30-21:00",
   "ven": "8:30-21:00",
   "sam": "8:30-21:00",
   "dim": "8:30-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Horaires de Noël non annoncés.",
  "bonHoraire": null,
  "prix": "Milhojas 4,80 € (site officiel, décembre 2026) ; napolitanas et ensaimadas : prix non publiés",
  "site": "http://www.pastelerialamallorquina.es/",
  "sources": [
   {
    "nom": "Madrid City Tourism : La Mallorquina",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/la-mallorquina",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Mallorquina : site officiel",
    "url": "http://www.pastelerialamallorquina.es/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Pastelería La Mallorquina - Sol",
    "url": "https://www.google.com/maps/place/Pasteler%C3%ADa+La+Mallorquina+-+Sol/@40.416665,-3.7047477,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix des napolitanas et des ensaimadas non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "la-mari-queen",
  "nom": "La Mari Queen",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Barbieri 10, 28004 Madrid",
  "lat": 40.42095,
  "lon": -3.6981,
  "pourquoi": "Petite discothèque de Chueca, du mercredi au dimanche ; GayOut la décrit comme une disco drag, shows après minuit.",
  "aFaire": [],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "23:00-4:00",
   "jeu": "23:00-4:00",
   "ven": "23:00-5:00",
   "sam": "23:00-5:00",
   "dim": "23:00-4:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les clubs se remplissent après 1 h 30 (GayOut, cité par ton guide)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Mari+Queen/@40.4209521,-3.6981038,17z/data=!3m1!4b1!4m6!3m5!1s0xd42290011dc6927:0x6824131d61e6ef1!8m2!3d40.4209521!4d-3.6981038!16s%2Fg%2F11x77w59hd?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Classement LGBT d’après GayOut, cité par ton guide ; la page de GayOut refuse la lecture automatique"
  ],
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
  "id": "la-rayua-de-la-latina",
  "nom": "La Rayúa de la Latina",
  "categories": [
   "restaurant"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de los Tintoreros 4, 28005 Madrid",
  "lat": 40.4137,
  "lon": -3.70784,
  "pourquoi": "Un cocido madrileño en puchero de terre cuite à 23,90 €, quand d’autres adresses du centre le servent de 29,50 à 65 € (¡HOLA!, 2026).",
  "aFaire": [
   "Le cocido madrileño (pot-au-feu madrilène), préparé tous les jours",
   "Lun. 21 : le midi seulement, de 13 h 15 à 16 h"
  ],
  "horaires": {
   "lun": "13:15-16:00",
   "mar": "13:15-16:00",
   "mer": "13:15-16:00, 20:30-23:00",
   "jeu": "13:15-16:00, 20:30-23:00",
   "ven": "13:15-16:00, 20:30-23:00",
   "sam": "13:15-16:00, 20:30-23:00",
   "dim": "13:15-16:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Cocido madrileño 23,90 € (¡HOLA!, février 2026)",
  "site": null,
  "sources": [
   {
    "nom": "¡HOLA! : la route du cocido madrileño (27/02/2026)",
    "url": "https://www.hola.com/cocina/noticias/20260227884116/cocido-madrileno-mejores-restaurantes-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "El Español : le cocido des Verdasco (24/07/2024)",
    "url": "https://elespanol.com/madrid/ocio/20240724/cocido-verdasco-mejor-madrid-cumple-anos-pucheros-barro-toda-vida/872662888_0.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : La Rayúa de la Latina",
    "url": "https://www.google.com/maps/place/La+Ray%C3%BAa+de+la+Latina/@40.4137035,-3.7078357,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "L’autre adresse, Calle de la Luna 3 (près de Callao), n’est pas ressortie sur Google Maps : horaires non relevés",
   "Prix 2026 du menú ejecutivo inconnu (15,95 € en semaine en 2024, à la calle de la Luna)"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "la-sastreria",
  "nom": "La Sastrería",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Hortaleza 43, 28004 Madrid",
  "lat": 40.42265,
  "lon": -3.69947,
  "pourquoi": "Bar gay de la rue Hortaleza (classé « bar gay » sur sa fiche Google), ouvert tous les soirs ; GayOut le date de mars 2026, avec des shows drag.",
  "aFaire": [],
  "horaires": {
   "lun": "18:00-3:00",
   "mar": "18:00-3:00",
   "mer": "18:00-4:00",
   "jeu": "18:00-6:00",
   "ven": "17:30-6:00",
   "sam": "17:30-6:00",
   "dim": "15:00-4:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Sastrer%C3%ADa+%7C+Bar+gay+Madrid/@40.4226539,-3.6994697,17z/data=!3m1!4b1!4m6!3m5!1s0xd42292a6eb96ab9:0xf28707a93dc3ca04!8m2!3d40.4226539!4d-3.6994697!16s%2Fg%2F11n9cc3brl?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "las-rozas-village",
  "nom": "Las Rozas Village (outlet)",
  "categories": [
   "shopping"
  ],
  "quartier": "Las Rozas (banlieue ouest, environ 30 min)",
  "adresse": "Calle Juan Ramón Jiménez 3, 28232 Las Rozas de Madrid",
  "lat": 40.51831,
  "lon": -3.90055,
  "pourquoi": "Outlet à ciel ouvert de plus de 100 boutiques, marques de luxe et marques espagnoles avec remises permanentes. Demi-journée à prévoir : une option pour le lundi 21 ou le vendredi 18.",
  "aFaire": [
   "Bus 625, 628 ou 629 depuis l'échangeur de Moncloa : environ 30 min, arrêt devant le village",
   "Ou Cercanías C8A, C8B ou C10 depuis Atocha jusqu'à El Pinar de Las Rozas (25 min, toutes les 15 min), puis 3 km en taxi",
   "Taxi depuis le centre : 30 à 40 min, environ 35 €"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (le site officiel affiche 10 h-21 h). La navette Shopping Express n'est plus proposée sur le site officiel.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.thebicestercollection.com/las-rozas-village/en/visit/getting-here",
  "sources": [
   {
    "nom": "Las Rozas Village, comment venir (site officiel)",
    "url": "https://www.thebicestercollection.com/las-rozas-village/es/visita/como-llegar/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Las Rozas Village, en train (site officiel)",
    "url": "https://www.thebicestercollection.com/las-rozas-village/es/como-llegar/tren/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Las+Rozas+Village/@40.5182696,-3.9010452,17z/data=!3m1!4b1!4m6!3m5!1s0xd41832c2d7d541d:0xbd00a7c2e00200f7!8m2!3d40.5182696!4d-3.9010452!16s%2Fg%2F11b7ypyfj3?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Las Rozas Village, page officielle « Getting here »",
    "url": "https://www.thebicestercollection.com/las-rozas-village/en/visit/getting-here",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Visit Madrid : Las Rozas Village",
    "url": "https://www.visitmadrid.es/rozas-village-outlet-lujo-madrid-experiencia-compras-unica",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "lefties-montera-45",
  "nom": "Lefties Digital Store Montera",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol",
  "adresse": "Calle de la Montera 25, 28013 Madrid",
  "lat": 40.41944,
  "lon": -3.70198,
  "pourquoi": "Le plus grand Lefties au monde, la marque à petits prix d'Inditex : environ 4 000 m² sur 3 étages, concept « digital store » avec café et cabines connectées.",
  "aFaire": [
   "Mode et maison à petits prix",
   "Regarder les cabines connectées et le café intégré"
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
  "prix": "petits prix (marque discount d'Inditex)",
  "site": "https://www.lefties.com/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Lefties/@40.4187742,-3.7023859,17z/data=!3m1!4b1!4m6!3m5!1s0xd4229034ad64b35:0x41162708b65b7d1a!8m2!3d40.4187742!4d-3.7023859!16s%2Fg%2F11scr4sc1v?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Neo2 : nouvelle tienda Lefties Montera (calle Montera, 45)",
    "url": "https://www.neo2.com/nueva-tienda-lefties-madrid-montera/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism, fiche Lefties Digital Store Montera",
    "url": "https://www.esmadrid.com/compras/lefties-digital-store-montera-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "levis-preciados-28",
  "nom": "Levi's Callao Preciados",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol / Preciados",
  "adresse": "Calle de Preciados 28, 28013 Madrid",
  "lat": 40.4188287,
  "lon": -3.7053336,
  "pourquoi": "Le grand Levi's de Preciados, avec un atelier de retouches, à deux pas de Callao.",
  "aFaire": [],
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "11:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : Levi's Callao Preciados",
    "url": "https://www.google.com/maps/place/@40.4188287,-3.7053336,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Levi's, localisateur officiel (Fuencarral)",
    "url": "https://locations.levi.com/en-es/es-md/madrid/denim_madrid_es-md_4082.html",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Levi's, localisateur officiel (Callao Preciados)",
    "url": "https://locations.levi.com/en-es/es-md/madrid/denim_madrid_es-md_5213.html",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "levis-fuencarral-24",
  "nom": "Levi's Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral",
  "adresse": "Calle de Fuencarral 24, 28004 Madrid",
  "lat": 40.422014,
  "lon": -3.700787,
  "pourquoi": "Le jean droit, la tendance de l'hiver, en bas de la rue de Fuencarral, sur ta descente du vendredi.",
  "aFaire": [],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : Levi's Fuencarral",
    "url": "https://www.google.com/maps/place/@40.422014,-3.700787,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Levi's, localisateur officiel (Fuencarral)",
    "url": "https://locations.levi.com/en-es/es-md/madrid/denim_madrid_es-md_4082.html",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Levi's, localisateur officiel (Callao Preciados)",
    "url": "https://locations.levi.com/en-es/es-md/madrid/denim_madrid_es-md_5213.html",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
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
  "id": "lovo-cocktail-bar",
  "nom": "Lovo Cocktail Bar",
  "categories": [
   "bar"
  ],
  "quartier": "Barrio de las Letras (Huertas)",
  "adresse": "Calle de Echegaray 20, 28014 Madrid",
  "lat": 40.41501,
  "lon": -3.69961,
  "pourquoi": "Bar à cocktails de la Calle de Echegaray, à côté de Salmon Guru, ouvert jusqu’à 5 h (6 h les nuits de vendredi et de samedi).",
  "aFaire": [
   "Le dernier verre de la soirée, quand le reste ferme"
  ],
  "horaires": {
   "lun": "17:00-5:00",
   "mar": "17:00-5:00",
   "mer": "17:00-5:00",
   "jeu": "17:00-5:00",
   "ven": "17:00-6:00",
   "sam": "17:00-6:00",
   "dim": "17:00-5:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026 : de 17 h jusqu’à 5 h, 6 h les nuits de vendredi et de samedi.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : Lovo Cocktail Bar Madrid",
    "url": "https://www.google.com/maps/place/Lovo+Cocktail+Bar+Madrid/@40.4150097,-3.6996145,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non trouvés"
  ],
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
  "id": "mango-serrano-60",
  "nom": "Mango Serrano 60 (flagship)",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 60, 28001 Madrid",
  "lat": 40.42881,
  "lon": -3.68688,
  "pourquoi": "Flagship de la marque catalane Mango sur Serrano, environ 2 000 m² ; Mango a aussi ouvert en 2024 un flagship de plus de 1 500 m² plaza de España.",
  "aFaire": [
   "Prêt-à-porter femme, homme et accessoires",
   "Comparer avec l'offre de Zara au numéro 23"
  ],
  "horaires": {
   "lun": "10:00-20:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "12:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://shop.mango.com/es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/MANGO/@40.4288789,-3.686975,17z/data=!3m1!4b1!4m6!3m5!1s0xd422894973e0a4b:0x36c474e2b41fdd73!8m2!3d40.4288789!4d-3.686975!16s%2Fg%2F11btlzq7z0?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid), Salamanca",
    "url": "https://www.madridcitytourism.com/en/editorial/barrio-de-salamanca-compras",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Mango Pressroom : flagship de plaza de España",
    "url": "https://mangofashiongroup.com/en/w/mango-refuerza-su-presencia-en-madrid-con-una-flagship-en-plaza-de-espa%C3%B1a-de-m%C3%A1s-de-1.500-m%C2%B2-dise%C3%B1o-%C3%BAnico-y-certificaci%C3%B3n-sostenible",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "mercado-de-anton-martin",
  "nom": "Mercado de Antón Martín",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Barrio de las Letras / Lavapiés",
  "adresse": "Calle de Santa Isabel 5, 28012 Madrid",
  "lat": 40.41173,
  "lon": -3.69848,
  "pourquoi": "Plus de 60 stands sur deux niveaux, avec des cuisines du monde, dans un marché de quartier près de l’hôtel.",
  "aFaire": [
   "Tornasol : café de spécialité et pincho de tortilla",
   "La López, le bar du marché : ensaladilla (salade russe), callos",
   "Cutzamala (tacos al pastor) ou Yokaloka (nigiri, ramen)"
  ],
  "horaires": {
   "lun": "9:00-23:30",
   "mar": "9:00-23:30",
   "mer": "9:00-23:30",
   "jeu": "9:00-23:30",
   "ven": "9:00-23:30",
   "sam": "9:00-23:30",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Chaque stand peut avoir ses propres horaires. Le soir, entrée par la calle del Duque de Fernán Núñez (¡HOLA!).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Mercado de Antón Martín",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/mercado-anton-martin",
    "consulte": "2026-12-14"
   },
   {
    "nom": "¡HOLA! : le Mercado de Antón Martín (22/02/2026)",
    "url": "https://www.hola.com/cocina/noticias/20260222884337/mercado-anton-martin-madrid-que-ver-comer-historia/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Maleta Inquieta : manger pas cher à Madrid (mise à jour du 20/11/2026)",
    "url": "https://lamaletainquieta.com/comer-barato-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Madrid City Tourism : les restaurants des marchés",
    "url": "https://www.madridcitytourism.com/editorial/restaurantes-mercados-madrid",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Mercado de Antón Martín",
    "url": "https://www.google.com/maps/search/Mercado+de+Ant%C3%B3n+Mart%C3%ADn+Calle+de+Santa+Isabel+5+Madrid/@40.4115888,-3.6987318,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Dimanche 20 : ouvert de 12 h à 20 h selon Google Maps, fermé selon La Maleta Inquieta (2026)",
   "Prix non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "mercado-de-los-mostenses",
  "nom": "Mercado de los Mostenses",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Plaza de España",
  "adresse": "Plaza de los Mostenses 1, 28015 Madrid",
  "lat": 40.42335,
  "lon": -3.70918,
  "pourquoi": "Un marché des années 1940 rénové en 2024 : plus de cent stands, surtout latino-américains et asiatiques, à prix très compétitifs selon Madrid City Tourism.",
  "aFaire": [
   "Les comptoirs latino-américains et asiatiques",
   "Pury, taverne coréenne (côté calle de Ricardo León 2) : codillo sauté épicé, kimchi",
   "Fermé le dimanche 20"
  ],
  "horaires": {
   "lun": "9:00-14:00, 17:00-20:00",
   "mar": "9:00-14:00, 17:00-20:00",
   "mer": "9:00-14:00, 17:00-20:00",
   "jeu": "9:00-14:00, 17:00-20:00",
   "ven": "9:00-14:00, 17:00-20:00",
   "sam": "9:00-15:00",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont ceux des stands d’alimentation : selon Madrid City Tourism, la restauration ouvre de 9 h à 20 h en semaine et de 9 h à 19 h le samedi.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Mercado de los Mostenses",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/mercado-de-los-mostenses",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Madrid City Tourism : les restaurants des marchés (Pury)",
    "url": "https://www.madridcitytourism.com/editorial/restaurantes-mercados-madrid",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Mercado de los Mostenses",
    "url": "https://www.google.com/maps/place/Mercado+de+los+Mostenses/@40.423349,-3.7091842,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés (Pury compris)"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "mercado-de-san-fernando",
  "nom": "Mercado de San Fernando",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Lavapiés",
  "adresse": "Calle de Embajadores 41, 28012 Madrid",
  "lat": 40.40763,
  "lon": -3.70384,
  "pourquoi": "Un marché municipal de 1944 avec onze stands où l’on mange sur place, cité pour manger pas cher à Lavapiés (La Maleta Inquieta, 2026).",
  "aFaire": [
   "Bar El Mochuelo : callos (tripes), lapin, poulet à l’ail, tostas",
   "País de los Ceviches (péruvien) ou La Tentación Taquería (mexicain)",
   "Lun. 21 : coupure de 14 h 30 à 17 h 30"
  ],
  "horaires": {
   "lun": "9:00-14:30, 17:30-22:00",
   "mar": "9:00-22:00",
   "mer": "9:00-22:00",
   "jeu": "9:00-22:00",
   "ven": "9:00-23:00",
   "sam": "9:00-23:00",
   "dim": "11:00-18:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont aussi ceux de Madrid City Tourism. Chaque stand peut avoir ses propres horaires.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://mercadodesanfernando.es/degustacion/",
  "sources": [
   {
    "nom": "Madrid City Tourism : Mercado de San Fernando",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/mercado-de-san-fernando",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Mercado de San Fernando : les stands de dégustation",
    "url": "https://mercadodesanfernando.es/degustacion/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "La Maleta Inquieta : manger pas cher à Madrid (mise à jour du 20/11/2026)",
    "url": "https://lamaletainquieta.com/comer-barato-madrid/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Mercado de San Fernando",
    "url": "https://www.google.com/maps/place/Mercado+de+San+Fernando/@40.4076318,-3.7038442,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non publiés"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "mercado-de-san-ildefonso",
  "nom": "Mercado de San Ildefonso",
  "categories": [
   "restaurant",
   "tapas"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Fuencarral 57, 28004 Madrid",
  "lat": 40.4242,
  "lon": -3.70078,
  "pourquoi": "Un marché de street food sur trois étages, pour un dîner rapide et varié au cœur de Malasaña.",
  "aFaire": [
   "Un bar par étage et deux terrasses semi-couvertes ; on peut aussi emporter",
   "Juste à côté de Morrison (Fuencarral 55), après le shopping"
  ],
  "horaires": {
   "lun": "13:00-0:00",
   "mar": "13:00-0:00",
   "mer": "13:00-0:00",
   "jeu": "13:00-0:00",
   "ven": "13:00-1:00",
   "sam": "13:00-1:00",
   "dim": "13:00-0:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Mercado de San Ildefonso",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/mercado-de-san-ildefonso",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Mercado de San Ildefonso",
    "url": "https://www.google.com/maps/place/Mercado+de+San+Ildefonso/@40.4241999,-3.7007819,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Liste des stands et prix non relevés"
  ],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "museo-arqueologico-nacional",
  "nom": "Museo Arqueológico Nacional (MAN)",
  "categories": [
   "visite"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 13, 28001 Madrid",
  "lat": 40.42333,
  "lon": -3.68882,
  "pourquoi": "Le musée national d’archéologie, sur Serrano, gratuit pour tous le samedi après-midi et le dimanche matin.",
  "aFaire": [
   "Sam. 19 de 14 h à 20 h, ou dim. 20 de 9 h 30 à 15 h : entrée gratuite",
   "Billet en ligne de préférence (man.sacatuentrada.es) ou au guichet",
   "Les boutiques de sneakers de Serrano (n° 17 à 21) sont à 300 m"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-20:00",
   "mer": "9:30-20:00",
   "jeu": "9:30-20:00",
   "ven": "9:30-20:00",
   "sam": "9:30-20:00",
   "dim": "9:30-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "3 € (réduit 1,50 €) ; gratuit le samedi dès 14 h et le dimanche matin (site officiel)",
  "site": "https://www.man.es/man/visita/horarios.html",
  "sources": [
   {
    "nom": "Museo Arqueológico Nacional : horaires",
    "url": "https://www.man.es/man/visita/horarios.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Museo Arqueológico Nacional : tarifs",
    "url": "https://www.man.es/man/visita/tarifas.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo Arqueológico Nacional (MAN)",
    "url": "https://www.google.com/maps/place/Museo+Arqueol%C3%B3gico+Nacional+(MAN)/@40.4233265,-3.6888235,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "museo-cerralbo",
  "nom": "Museo Cerralbo",
  "categories": [
   "visite"
  ],
  "quartier": "Plaza de España",
  "adresse": "Calle de Ventura Rodríguez 17, 28008 Madrid",
  "lat": 40.42371,
  "lon": -3.71451,
  "pourquoi": "Un musée d’État gratuit tous les dimanches, à 300 m du Templo de Debod.",
  "aFaire": [
   "Dim. 20 de 10 h à 14 h (dernier accès) : entrée gratuite",
   "À combiner avec le Templo de Debod, gratuit lui aussi (fermé le lundi)"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-14:00",
   "mer": "9:30-14:00",
   "jeu": "9:30-14:00, 17:00-19:00",
   "ven": "9:30-14:00",
   "sam": "9:30-14:00",
   "dim": "10:00-14:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ils s’arrêtent à l’heure du dernier accès : le site officiel indique 9:30-15:00 (dimanche 10:00-15:00), le jeudi aussi 17:00-20:00, dernier accès 1 h avant la fermeture.",
  "bonHoraire": null,
  "prix": "3 € (réduit 1,50 €) ; gratuit tous les dimanches et le jeudi de 17 h à 19 h (site officiel)",
  "site": "https://www.cultura.gob.es/mcerralbo/visita/horariosytarifas.html",
  "sources": [
   {
    "nom": "Museo Cerralbo : horaires et tarifs",
    "url": "https://www.cultura.gob.es/mcerralbo/visita/horariosytarifas.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo Cerralbo",
    "url": "https://www.google.com/maps/search/?api=1&hl=es&query=Museo%20Cerralbo%2C%20Calle%20de%20Ventura%20Rodr%C3%ADguez%2017%2C%20Madrid",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "museo-de-historia-de-madrid",
  "nom": "Museo de Historia de Madrid",
  "categories": [
   "visite"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de Fuencarral 78, 28004 Madrid",
  "lat": 40.42574,
  "lon": -3.70067,
  "pourquoi": "Un musée municipal toujours gratuit, sur Fuencarral, avec la maquette de Madrid au XIXe siècle de Gil de Palacio.",
  "aFaire": [
   "La maquette de Madrid de Gil de Palacio, au niveau -1",
   "Ven. 18, sam. 19 ou dim. 20, de 10 h à 20 h"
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
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Gratuit (Madrid City Tourism, fiche du 4 novembre 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism : Museo de Historia (mise à jour du 4/11/2026)",
    "url": "https://www.madridcitytourism.com/en/points-of-interest/museo-de-historia",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo Municipal de Historia de Madrid",
    "url": "https://www.google.com/maps/place/Museo+Municipal+de+Historia+de+Madrid/@40.4257367,-3.7006699,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Visites guidées gratuites (du mardi au vendredi à 11 h 30 et 17 h 30) : vues seulement dans un résumé de moteur de recherche"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "museo-del-traje",
  "nom": "Museo del Traje",
  "categories": [
   "visite"
  ],
  "quartier": "Ciudad Universitaria",
  "adresse": "Avenida de Juan de Herrera 2, 28040 Madrid",
  "lat": 40.44008,
  "lon": -3.72887,
  "pourquoi": "Le musée national du costume, gratuit le samedi après-midi et le dimanche.",
  "aFaire": [
   "Sam. 19 de 14 h à 19 h, ou dim. 20 de 10 h à 15 h : entrée gratuite"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-19:00",
   "mer": "9:30-19:00",
   "jeu": "9:30-19:00",
   "ven": "9:30-19:00",
   "sam": "9:30-19:00",
   "dim": "10:00-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. La page officielle des tarifs ne donne pas les horaires.",
  "bonHoraire": null,
  "prix": "3 € (réduit 1,50 €) ; gratuit le samedi dès 14 h et le dimanche (site officiel)",
  "site": "https://www.cultura.gob.es/mtraje/visita/tarifas.html",
  "sources": [
   {
    "nom": "Museo del Traje : tarifs",
    "url": "https://www.cultura.gob.es/mtraje/visita/tarifas.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo del Traje. Centro de Investigación del Patrimonio Etnológico",
    "url": "https://www.google.com/maps/place/Museo+del+Traje.+Centro+de+Investigaci%C3%B3n+del+Patrimonio+Etnol%C3%B3gico/@40.4400802,-3.728866,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "museo-lazaro-galdiano",
  "nom": "Museo Lázaro Galdiano",
  "categories": [
   "visite"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Serrano 122, 28006 Madrid",
  "lat": 40.43696,
  "lon": -3.68576,
  "pourquoi": "Un musée de Serrano, gratuit une heure par jour en semaine.",
  "aFaire": [
   "Ven. 18 de 14 h à 15 h : entrée gratuite",
   "Même créneau que la Real Academia de San Fernando : choisis l’un des deux"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-15:00, 16:30-19:30",
   "mer": "9:30-15:00, 16:30-19:30",
   "jeu": "9:30-15:00, 16:30-19:30",
   "ven": "9:30-15:00, 16:30-19:30",
   "sam": "9:30-15:00",
   "dim": "9:30-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont aussi ceux de la charte des services du musée.",
  "bonHoraire": null,
  "prix": "8 € (réduit 5 €) ; gratuit pour tous du mardi au vendredi de 14 h à 15 h (charte des services du musée)",
  "site": "https://www.museolazarogaldiano.es/",
  "sources": [
   {
    "nom": "Museo Lázaro Galdiano : charte des services (PDF)",
    "url": "https://www.museolazarogaldiano.es/sites/default/files/documentos/carta-servicios-museo-lazaro-galdiano.pdf",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo Lázaro Galdiano",
    "url": "https://www.google.com/maps/search/?api=1&hl=es&query=Museo%20L%C3%A1zaro%20Galdiano%2C%20Calle%20de%20Serrano%20122%2C%20Madrid",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "museo-del-romanticismo",
  "nom": "Museo Nacional del Romanticismo",
  "categories": [
   "visite"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de San Mateo 13, 28004 Madrid",
  "lat": 40.42589,
  "lon": -3.69876,
  "pourquoi": "Un musée national entièrement gratuit jusqu’au 31 décembre 2026, entre Malasaña et Chueca.",
  "aFaire": [
   "Gratuit tout le séjour : ven. 18 et sam. 19 de 9 h 30 à 18 h 30, dim. 20 de 10 h à 15 h",
   "Fermé le lundi 21"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-18:30",
   "mer": "9:30-18:30",
   "jeu": "9:30-18:30",
   "ven": "9:30-18:30",
   "sam": "9:30-18:30",
   "dim": "10:00-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont les horaires d’hiver du site officiel.",
  "bonHoraire": null,
  "prix": "Gratuit pour tous jusqu’au 31 décembre 2026 (site officiel)",
  "site": "https://www.cultura.gob.es/mromanticismo/visita/horariosytarifas.html",
  "sources": [
   {
    "nom": "Museo del Romanticismo : horaires et tarifs",
    "url": "https://www.cultura.gob.es/mromanticismo/visita/horariosytarifas.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo Nacional del Romanticismo",
    "url": "https://www.google.com/maps/place/Museo+Nacional+del+Romanticismo/@40.4258946,-3.6987643,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Travaux : salles XV à XXI fermées, pas d’accès en fauteuil roulant"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "museo-sefardi-toledo",
  "nom": "Museo Sefardí (synagogue del Tránsito), Tolède",
  "categories": [
   "visite"
  ],
  "quartier": "Tolède, ancien quartier juif (train Avant depuis Atocha)",
  "adresse": "Calle Samuel Leví s/n, 45002 Toledo",
  "lat": 39.85586,
  "lon": -4.02945,
  "pourquoi": "Synagogue médiévale du XIVe siècle devenue le musée de la culture juive d'Espagne, au cœur de l'ancien quartier juif de Tolède.",
  "aFaire": [
   "Train Avant depuis Madrid-Atocha : 34 min, environ un départ par heure le samedi (renfe.com)",
   "Gratuit le samedi dès 14 h et le dimanche",
   "Santa María la Blanca est à 2 min à pied"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-20:00",
   "mer": "9:30-20:00",
   "jeu": "9:30-20:00",
   "ven": "9:30-20:00",
   "sam": "9:30-20:00",
   "dim": "10:00-15:00"
  },
  "horairesNote": "Site officiel du musée (ministère de la Culture), relu le 9 décembre 2026 : fermé tous les lundis et les 24, 25 et 31 décembre ; la caisse ferme 15 min avant.",
  "bonHoraire": "Samedi dès 14 h (gratuit)",
  "prix": "3 € (réduit 1,50 €) ; gratuit le samedi dès 14 h et le dimanche ; abono Toledo 5 € avec le Museo del Greco (5 jours). Train Avant : dès 13,90 € l'aller (Renfe, samedi 19 décembre).",
  "site": "https://www.cultura.gob.es/msefardi/",
  "sources": [
   {
    "nom": "Museo Sefardí, horaires et tarifs (site officiel)",
    "url": "https://www.cultura.gob.es/msefardi/visita/horario.html",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Renfe, trains Madrid-Toledo du 19 décembre 2026",
    "url": "https://venta.renfe.com/vol/buscarTren.do",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "museo-sorolla",
  "nom": "Museo Sorolla",
  "categories": [
   "visite"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Zurbano 68, 28010 Madrid",
  "lat": 40.43531,
  "lon": -3.6924,
  "pourquoi": "Le Museo Sorolla est gratuit, mais seul son bâtiment d’agrandissement (Calle de Zurbano 68) se visite : la maison-musée est fermée pour réhabilitation.",
  "aFaire": [
   "Ven. 18 ou sam. 19 de 9 h 30 à 20 h, dim. 20 de 10 h à 15 h",
   "Billet gratuit au guichet seulement ; dernière visite 45 min avant la fermeture"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-20:00",
   "mer": "9:30-20:00",
   "jeu": "9:30-20:00",
   "ven": "9:30-20:00",
   "sam": "9:30-20:00",
   "dim": "10:00-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Gratuit, billets au guichet uniquement (site officiel)",
  "site": "https://www.cultura.gob.es/msorolla/visita/tarifas.html",
  "sources": [
   {
    "nom": "Museo Sorolla : tarifs",
    "url": "https://www.cultura.gob.es/msorolla/visita/tarifas.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Museo Sorolla : horaires",
    "url": "https://www.cultura.gob.es/msorolla/visita/horarios.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Museo Sorolla",
    "url": "https://www.google.com/maps/place/Museo+Sorolla/@40.4354556,-3.6925171,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Visite limitée au bâtiment d’agrandissement ; réouverture de la maison sans date"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "new-balance-fuencarral-23",
  "nom": "New Balance Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral (Malasaña)",
  "adresse": "Calle de Fuencarral 23, 28004 Madrid",
  "lat": 40.42166,
  "lon": -3.70121,
  "pourquoi": "Une boutique New Balance de 253 m² avec un scanner de pied, pour trouver la bonne taille et la bonne forme.",
  "aFaire": [
   "Fais scanner ton pied (taille et forme)",
   "La 530 chocolat, dans la tendance du daim marron",
   "La collection Made in US et les lignes performance et lifestyle"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "10:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "530 chocolat et 204L : 130 € chacune (prix de newbalance.es cités par la presse, 2026)",
  "site": null,
  "sources": [
   {
    "nom": "Carreras de Montaña : la boutique New Balance de Fuencarral 23 (03/10/2023)",
    "url": "https://carrerasdemontana.com/2023/10/03/tienda-new-balance-madrid-fuencarral-23/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trendencias : baskets couleur café (09/12/2026)",
    "url": "https://www.trendencias.com/shopping/zapatillas-color-cafe-elegantes-para-llevar-vaqueros-vestidos-pantalones-diciembre-2026",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Marie Claire España : baskets tendance AH 2026-27 (25/08/2026)",
    "url": "https://www.marie-claire.es/moda/zapatillas-tendencia-otono-invierno-2026-27.html",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : New Balance",
    "url": "https://www.google.com/maps/place/New+Balance/@40.4216567,-3.7012136,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Scanner et collections décrits par un article de 2023",
   "Prix lus dans la presse (newbalance.es refuse les robots)"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "nike-serrano-19",
  "nom": "Nike Store Madrid Serrano",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca (Serrano)",
  "adresse": "Calle de Serrano 19, 28001 Madrid",
  "lat": 40.42589,
  "lon": -3.68794,
  "pourquoi": "Un Nike Store entre On (n° 17) et adidas Originals (n° 21) : trois marques de sneakers en 50 mètres.",
  "aFaire": [
   "La Zoom Vomero 5, runner rétro de la saison",
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "11:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. La page de Nike indique 10:00-21:00 tous les jours, dimanche compris.",
  "bonHoraire": null,
  "prix": "Exemple : Zoom Vomero 5 à 159,99 € (nike.com/es, décembre 2026)",
  "site": "https://www.nike.com/es/retail/s/nike-store-madrid-serrano-ii",
  "sources": [
   {
    "nom": "Nike : Nike Store Madrid Serrano II",
    "url": "https://www.nike.com/es/retail/s/nike-store-madrid-serrano-ii",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Nike Espagne : Zoom Vomero 5",
    "url": "https://www.nike.com/es/t/zoom-vomero-5-zapatillas-C4sLLb/BV1358-003",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Nike Store Madrid - Serrano",
    "url": "https://www.google.com/maps/place/Nike+Store+Madrid+-+Serrano/@40.4258915,-3.6879364,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Dimanche 20 : ouverture à 11 h selon Google Maps, à 10 h selon Nike"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "nude-project-fuencarral-18",
  "nom": "Nude Project Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral",
  "adresse": "Calle de Fuencarral 18, 28004 Madrid",
  "lat": 40.4216575,
  "lon": -3.7008551,
  "pourquoi": "Le streetwear espagnol de Nude Project, en bas de la rue de Fuencarral, sur ta descente du vendredi.",
  "aFaire": [],
  "horaires": {
   "lun": "11:00-20:30",
   "mar": "11:00-20:30",
   "mer": "11:00-20:30",
   "jeu": "11:00-20:30",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-19:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : Nude Project Fuencarral",
    "url": "https://www.google.com/maps/place/@40.4216575,-3.7008551,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Forbes España, « Nude Project se expande en España con la apertura de su primera flagship en Madrid » (07/04/2025)",
    "url": "https://forbes.es/economia/675785/nude-project-se-expande-en-espana-con-la-apertura-de-su-primera-flagship-en-madrid/",
    "consulte": "2026-12-15"
   },
   {
    "nom": "IFEMA MADRID, « Mejores tiendas de streetwear en Madrid » (mis à jour le 20/01/2026)",
    "url": "https://www.ifema.es/visita-madrid/turismo/mejores-tiendas-streetwear-madrid",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "on-serrano-17",
  "nom": "On Store Madrid Serrano",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca (Serrano)",
  "adresse": "Calle de Serrano 17, 28001 Madrid",
  "lat": 40.42575,
  "lon": -3.68802,
  "pourquoi": "La première boutique On d’Espagne (novembre 2025) : chaussures et vêtements de running, tennis, outdoor et de tous les jours, sur deux niveaux.",
  "aFaire": [
   "Enchaîne avec Nike (Serrano 19) et adidas Originals (Serrano 21) : trois marques de sneakers en 50 mètres"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "10:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.on.com/es-es/explore/stores/madrid-serrano",
  "sources": [
   {
    "nom": "On : boutique de Madrid Serrano",
    "url": "https://www.on.com/es-es/explore/stores/madrid-serrano",
    "consulte": "2026-12-14"
   },
   {
    "nom": "FashionUnited : On ouvre sa boutique de Serrano (21/11/2025)",
    "url": "https://fashionunited.es/noticias/retail/on-aterriza-en-espana-y-abre-tienda-en-serrano/2025112147715",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : On Store Madrid Serrano",
    "url": "https://www.google.com/maps/place/On+Store+Madrid+Serrano/@40.4257457,-3.6880171,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix non relevés"
  ],
  "pertinence": 3,
  "chaussures": true
 },
 {
  "id": "palacio-de-cristal",
  "nom": "Palacio de Cristal (vu de l'extérieur)",
  "categories": [
   "photo"
  ],
  "quartier": "Retiro",
  "adresse": "Paseo de Julio Romero de Torres, Parque del Retiro, 28009 Madrid",
  "lat": 40.4136,
  "lon": -3.68206,
  "pourquoi": "Pavillon de verre et de fer de 1887 au bord de l'étang du Retiro. Fermé pour travaux de restauration (réouverture annoncée vers 2027) : on ne le voit que de l'extérieur, parfois habillé d'une œuvre d'art du Reina Sofía.",
  "aFaire": [
   "Photographier la façade vitrée depuis l'étang, en lumière rasante",
   "Voir l'habillage artistique posé sur l'édifice pendant les travaux",
   "Ne pas compter entrer : intérieur fermé"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Extérieur libre (parc gratuit)",
  "site": "https://www.museoreinasofia.es/en/visit/retiro-park-galleries",
  "sources": [
   {
    "nom": "Time Out Madrid : Palacio de Cristal fermé jusqu'en 2027",
    "url": "https://www.timeout.es/madrid/es/noticias/el-palacio-de-cristal-del-retiro-estara-cerrado-por-obras-hasta-2027-082124",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Visit Madrid : Palacio de Cristal",
    "url": "https://www.visitmadrid.es/donde-ir-comunidad-madrid/ver-madrid-imprescindibles/parque-retiro/palacio-de-cristal",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Intérieur fermé pour travaux ; aucune date officielle de réouverture trouvée (2027 estimé). Habillage artistique en cours à vérifier sur place."
  ],
  "pertinence": 3
 },
 {
  "id": "plaza-de-oriente",
  "nom": "Plaza de Oriente",
  "categories": [
   "photo"
  ],
  "quartier": "Palacio / Oriente",
  "adresse": "Plaza de Oriente, 28013 Madrid",
  "lat": 40.41834,
  "lon": -3.7132,
  "pourquoi": "Place en demi-cercle entre le Palais Royal et le Teatro Real, bordée de statues de rois et centrée sur la statue équestre de Philippe IV.",
  "aFaire": [
   "Cadrer la statue équestre de Philippe IV avec le Palais Royal en fond",
   "Photographier les rangées de statues de rois dans les jardins",
   "Enchaîner avec les Jardines de Sabatini, à 5 minutes"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid : Plaza de Oriente",
    "url": "https://www.timeout.es/madrid/es/lugares-de-interes/plaza-de-oriente",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Spain.info : Plaza de Oriente",
    "url": "https://www.spain.info/es/lugares-interes/plaza-oriente-madrid/",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Aucun avis de travaux trouvé ; non vérifié sur une source datée de décembre 2026."
  ],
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
  "id": "real-academia-de-bellas-artes-de-san-fernando",
  "nom": "Real Academia de Bellas Artes de San Fernando",
  "categories": [
   "visite"
  ],
  "quartier": "Sol / Alcalá",
  "adresse": "Calle de Alcalá 13, 28014 Madrid",
  "lat": 40.4177,
  "lon": -3.70076,
  "pourquoi": "Le musée de l’Académie des beaux-arts, avec son Gabinete Goya, à 100 m de l’hôtel : gratuit à l’heure du déjeuner en semaine.",
  "aFaire": [
   "Ven. 18 de 13 h 30 à 15 h : entrée gratuite à la collection permanente (10 € d’économie)",
   "Même créneau que le Museo Lázaro Galdiano : choisis l’un des deux"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-15:00",
   "mer": "10:00-15:00",
   "jeu": "10:00-15:00",
   "ven": "10:00-15:00",
   "sam": "10:00-15:00",
   "dim": "10:00-15:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Gratuit du mardi au vendredi de 13 h 30 à 15 h (site officiel) ; le mardi 22, bâtiment fermé de 13 h à 16 h.",
  "bonHoraire": null,
  "prix": "10 € (5 € réduit) ; gratuit du mardi au vendredi non fériés de 13 h 30 à 15 h, collection permanente seulement (site officiel, décembre 2026)",
  "site": "https://www.realacademiabellasartessanfernando.com/visitas/tarifas-y-reservas/",
  "sources": [
   {
    "nom": "Real Academia de San Fernando : tarifs et réservations",
    "url": "https://www.realacademiabellasartessanfernando.com/visitas/tarifas-y-reservas/",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Real Academia de Bellas Artes de San Fernando",
    "url": "https://www.google.com/maps/place/Real+Academia+de+Bellas+Artes+de+San+Fernando/@40.4177044,-3.7007558,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "real-jardin-botanico",
  "nom": "Real Jardín Botánico",
  "categories": [
   "visite"
  ],
  "quartier": "Retiro / Paseo del Arte",
  "adresse": "Plaza de Murillo 2, 28014 Madrid",
  "lat": 40.41237,
  "lon": -3.69215,
  "pourquoi": "Jardin botanique du XVIIIe siècle de plus de 5 500 espèces, géré par le CSIC, à côté du Prado.",
  "aFaire": [
   "Parcourir les terrasses et les serres",
   "Voir les expositions du pavillon Villanueva (supplément 2-5 €)"
  ],
  "horaires": {
   "lun": "10:00-17:30",
   "mar": "10:00-17:30",
   "mer": "10:00-17:30",
   "jeu": "10:00-17:30",
   "ven": "10:00-17:30",
   "sam": "10:00-17:30",
   "dim": "10:00-17:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "4 € plein tarif (Madrid City Tourism) ; 1 € réduit ; gratuit le mardi 10:00-13:30 selon cette source (Time Out donne un autre créneau)",
  "site": "https://www.rjb.csic.es",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Real+Jard%C3%ADn+Bot%C3%A1nico/@40.4111064,-3.6911267,17z/data=!3m1!4b1!4m6!3m5!1s0xd422627ee52f38b:0x297981d8a45ec12b!8m2!3d40.4111064!4d-3.6911267!16zL20vMGQzbGho?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Real Jardín Botánico",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/real-jardin-botanico",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Time Out Madrid : Real Jardín Botánico",
    "url": "https://www.timeout.es/madrid/es/que-hacer/real-jardin-botanico",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "incontournable": true
 },
 {
  "id": "sala-alcala-31",
  "nom": "Sala Alcalá 31",
  "categories": [
   "visite"
  ],
  "quartier": "Sol / Alcalá",
  "adresse": "Calle de Alcalá 31, 28014 Madrid",
  "lat": 40.41847,
  "lon": -3.69823,
  "pourquoi": "La salle d’exposition gratuite de la Comunidad de Madrid, à 150 m de l’hôtel.",
  "aFaire": [
   "La rétrospective de Miki Leal, « La corriente del confort », jusqu’au 10/01/2027",
   "Ven. 18 ou sam. 19 de 11 h à 20 h 30, dim. 20 de 11 h à 14 h"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "11:00-20:30",
   "mer": "11:00-20:30",
   "jeu": "11:00-20:30",
   "ven": "11:00-20:30",
   "sam": "11:00-20:30",
   "dim": "11:00-14:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": "Gratuit (« Entrada libre y gratuita », Comunidad de Madrid)",
  "site": "https://www.comunidad.madrid/actividades/2026/exposicion-miki-leal",
  "sources": [
   {
    "nom": "Comunidad de Madrid : l’exposition Miki Leal, Sala Alcalá 31",
    "url": "https://www.comunidad.madrid/actividades/2026/exposicion-miki-leal",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Sala Alcalá 31",
    "url": "https://www.google.com/maps/place/Sala+Alcal%C3%A1+31/@40.4184723,-3.6982279,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3,
  "petitPrix": true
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
  "id": "scuffers-fuencarral-74",
  "nom": "Scuffers Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Malasaña / Chueca",
  "adresse": "Calle de Fuencarral 74, 28004 Madrid",
  "lat": 40.42511,
  "lon": -3.70074,
  "pourquoi": "La boutique madrilène de Scuffers, marque espagnole de streetwear fondée en 2018 par Jaime Cruz et Javier López, ouverte ici en octobre 2024.",
  "aFaire": [
   "Les sweats à capuche et les mailles de la marque",
   "Les accessoires : bonnets, casquettes, gants en cuir"
  ],
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires du site officiel et de la fiche Google Maps au 12 décembre 2026.",
  "bonHoraire": null,
  "prix": "Sweats et pulls de 79 à 89 € (site officiel, 12 décembre 2026)",
  "site": "https://scuffers.com/",
  "sources": [
   {
    "nom": "Scuffers, page des boutiques (adresse et horaires)",
    "url": "https://scuffers.com/pages/stores",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Google Maps, fiche Scuffers Madrid",
    "url": "https://www.google.com/maps/search/?api=1&query=Scuffers%20Calle%20de%20Fuencarral%2074%20Madrid",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Modaes (7 octobre 2024)",
    "url": "https://www.modaes.com/empresas/scuffer-abre-en-fuencarral-y-apunta-a-su-tercera-tienda-en-barcelona",
    "consulte": "2026-12-12"
   },
   {
    "nom": "OpenStreetMap (Nominatim), position",
    "url": "https://www.openstreetmap.org/search?query=Calle%20de%20Fuencarral%2074%20Madrid",
    "consulte": "2026-12-12"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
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
  "id": "synagogue-beth-yaacov-museo-judio",
  "nom": "Synagogue Beth Yaacov et Musée d'histoire de la communauté juive de Madrid",
  "categories": [
   "visite"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Balmes 3, 28010 Madrid",
  "lat": 40.4353,
  "lon": -3.69984,
  "pourquoi": "Centre de la Comunidad Judía de Madrid : synagogue orthodoxe Beth Yaacov et petit musée (photos, objets rituels) sur la vie juive à Madrid. Seules les visites guidées programmées sont admises.",
  "aFaire": [
   "Demander la visite par le formulaire de la communauté, au moins une semaine avant (pièces justificatives exigées)",
   "Pour assister à un office, un autre formulaire existe ; horaires des offices sur le site"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": "Non publié (à voir avec la communauté)",
  "site": "https://registro.cjmadrid.org/cjm-visitas",
  "sources": [
   {
    "nom": "Comunidad Judía de Madrid, questions fréquentes (Visitas y Servicios Religiosos)",
    "url": "https://www.cjmadrid.org/preguntas-frecuentes",
    "consulte": "2026-12-09"
   },
   {
    "nom": "madridcitytourism.com, Musée d'histoire de la communauté juive",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/museo-de-historia-de-la-comunidad-judia-de-madrid",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid (résumé de recherche, page non lue)",
    "url": "https://www.timeout.es/madrid/es/museos-e-instituciones/museo-de-historia-de-la-comunidad-judia-de-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix de la visite non publié"
  ],
  "pertinence": 3
 },
 {
  "id": "santa-maria-la-blanca-toledo",
  "nom": "Synagogue Santa María la Blanca, Tolède",
  "categories": [
   "visite"
  ],
  "quartier": "Tolède, ancien quartier juif",
  "adresse": "Calle de los Reyes Católicos 4, 45002 Toledo",
  "lat": 39.8569584,
  "lon": -4.0302862,
  "pourquoi": "Synagogue du XIIe-XIIIe siècle aux arcs blancs et aux 32 chapiteaux sculptés, l'une des plus anciennes d'Europe encore debout.",
  "aFaire": [
   "Les 32 chapiteaux en pierre calcaire",
   "Le Museo Sefardí est à 2 min à pied"
  ],
  "horaires": {
   "lun": "10:00-17:45",
   "mar": "10:00-17:45",
   "mer": "10:00-17:45",
   "jeu": "10:00-17:45",
   "ven": "10:00-17:45",
   "sam": "10:00-17:45",
   "dim": "10:00-17:45"
  },
  "horairesNote": "Horaire d'hiver (16 octobre-28 février) du site officiel Toledo Monumental, relu le 9 décembre 2026 ; les 24 et 31 décembre, jusqu'à 13 h.",
  "bonHoraire": null,
  "prix": "4 € (étudiants 3 €)",
  "site": "https://toledomonumental.com/sinagoga-de-santa-maria-la-blanca/",
  "sources": [
   {
    "nom": "Toledo Monumental, Santa María la Blanca (site officiel)",
    "url": "https://toledomonumental.com/sinagoga-de-santa-maria-la-blanca/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "OpenStreetMap (Nominatim), position",
    "url": "https://www.openstreetmap.org/way/150415814",
    "consulte": "2026-12-09"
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
  "id": "teatro-real-visite",
  "nom": "Teatro Real (visite guidée)",
  "categories": [
   "visite"
  ],
  "quartier": "Palacio / Oriente",
  "adresse": "Plaza de Isabel II s/n, 28013 Madrid",
  "lat": 40.41822,
  "lon": -3.71058,
  "pourquoi": "Opéra de Madrid (1850) : visite guidée de la salle, de la scène et des coulisses, face au Palais Royal.",
  "aFaire": [
   "Réserver la visite guidée (espagnol tous les jours ; français le mardi à 10:15 selon Madrid City Tourism)",
   "Combiner avec la Plaza de Oriente"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "13 € plein, 11 € réduit (Madrid City Tourism) ; un autre guide donne 10 € : à reconfirmer sur teatroreal.es",
  "site": "https://www.teatroreal.es/es",
  "sources": [
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Teatro Real",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/teatro-real",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Billetterie des visites du Teatro Real",
    "url": "https://visitas.teatroreal.es/list/otherProducts",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Tarif et créneaux de décembre 2026 non vus sur le site officiel ; le théâtre peut annuler selon les répétitions."
  ],
  "pertinence": 3,
  "incontournable": true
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
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "the-north-face-fuencarral-26",
  "nom": "The North Face Fuencarral",
  "categories": [
   "shopping"
  ],
  "quartier": "Fuencarral",
  "adresse": "Calle de Fuencarral 26, 28004 Madrid",
  "lat": 40.4221875,
  "lon": -3.7007443,
  "pourquoi": "Les vestes et doudounes outdoor, en bas de la rue de Fuencarral, sur ta descente du vendredi.",
  "aFaire": [],
  "horaires": {
   "lun": "10:30-21:00",
   "mar": "10:30-21:00",
   "mer": "10:30-21:00",
   "jeu": "10:30-21:00",
   "ven": "10:30-21:00",
   "sam": "10:30-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps : The North Face Fuencarral",
    "url": "https://www.google.com/maps/place/@40.4221875,-3.7007443,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "The North Face Espagne, page « Rebajas en tiendas »",
    "url": "https://www.thenorthface.com/es-es/store-sale",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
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
  "id": "tresde",
  "nom": "Trèsde",
  "categories": [
   "restaurant"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de la Cava Alta 17, 28005 Madrid",
  "lat": 40.41203,
  "lon": -3.70921,
  "pourquoi": "Dans la liste Michelin des 16 Bib Gourmand de Madrid au meilleur rapport qualité-prix, la seule des quartiers du centre qui sert le midi tous les jours.",
  "aFaire": [
   "La formule EPP : une entrée, un plat et un dessert au choix, cuisine de marché centrée sur les légumes",
   "Ouvert le lundi 21 aussi : le midi de 13 h 30 à 15 h"
  ],
  "horaires": {
   "lun": "13:30-15:00, 18:30-22:00",
   "mar": "13:30-15:00, 18:30-22:00",
   "mer": "13:30-15:00, 18:30-22:00",
   "jeu": "13:30-15:00, 18:30-22:00",
   "ven": "13:30-15:00, 18:30-22:00",
   "sam": "13:30-15:00, 18:30-22:00",
   "dim": "13:30-15:00, 18:30-22:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026. Ce sont aussi ceux de sa fiche Michelin.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.tresderestaurante.com",
  "sources": [
   {
    "nom": "Guide Michelin : Trèsde",
    "url": "https://guide.michelin.com/es/es/comunidad-de-madrid/madrid/restaurante/tresde",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Guide Michelin : les tables au meilleur rapport qualité-prix de Madrid (03/12/2026)",
    "url": "https://guide.michelin.com/es/es/best-of/las-mejores-mesas-a-menos-de-40-eu-en-madrid",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Trèsde : site officiel",
    "url": "https://www.tresderestaurante.com",
    "consulte": "2026-12-14"
   },
   {
    "nom": "Google Maps : Trèsde",
    "url": "https://www.google.com/maps/place/Tr%C3%A8sde/@40.4120285,-3.7092102,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Prix de la formule EPP non publié (catégorie €€ chez Michelin)"
  ],
  "pertinence": 3,
  "petitPrix": true
 },
 {
  "id": "uniqlo-goya-6",
  "nom": "Uniqlo Goya (Jardín de Serrano)",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Goya 6, 28001 Madrid",
  "lat": 40.4250873,
  "lon": -3.6870279,
  "pourquoi": "Le premier Uniqlo de Madrid, dans la galerie Jardín de Serrano, à deux pas de la rue Serrano.",
  "aFaire": [
   "Fermé plus tôt le dimanche : de 12 h à 20 h"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.uniqlo.com/es/es/",
  "sources": [
   {
    "nom": "Google Maps : Uniqlo, Calle de Goya 6",
    "url": "https://www.google.com/maps/place/Uniqlo/@40.4250873,-3.6870279,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "Time Out Madrid : Uniqlo Serrano",
    "url": "https://www.timeout.es/madrid/es/tiendas/uniqlo",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 3
 },
 {
  "id": "vans-montera-43",
  "nom": "Vans Store Madrid",
  "categories": [
   "shopping"
  ],
  "quartier": "Gran Vía",
  "adresse": "Calle de la Montera 43, 28013 Madrid",
  "lat": 40.41935,
  "lon": -3.70211,
  "pourquoi": "La boutique Vans du centre, en haut de la calle de la Montera, pour les chaussures de skate qui reviennent cet hiver.",
  "aFaire": [
   "À chercher : les Knu Skool, chaussures de skate épaisses citées parmi les tendances de l’hiver",
   "À chercher : les Vans en tweed de la saison (collection « Harris Tweed »)"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "12:00-20:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 14 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Ape to Gentleman : 6 tendances de baskets homme, automne-hiver 2026",
    "url": "https://www.apetogentleman.com/sneaker-trends-fall-winter/",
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
   },
   {
    "nom": "Google Maps : VANS Store Madrid",
    "url": "https://www.google.com/maps/place/VANS+Store+Madrid/@40.4193521,-3.7021096,17z",
    "consulte": "2026-12-14"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Page officielle de la boutique illisible (vans.com refuse les robots) : modèles en rayon et prix non relevés"
  ],
  "pertinence": 3,
  "chaussures": true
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
  "id": "baranoa",
  "nom": "Baranoa",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Pelayo 31, 28004 Madrid",
  "lat": 40.42304,
  "lon": -3.69834,
  "pourquoi": "Bar à cocktails de la rue Pelayo ; GayOut décrit un public jeune et mixte.",
  "aFaire": [],
  "horaires": {
   "lun": "21:00-3:00",
   "mar": "21:00-3:00",
   "mer": "21:00-3:00",
   "jeu": "19:00-3:30",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": "19:00-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Baranoa+Bar/@40.4230426,-3.6983431,17z/data=!3m1!4b1!4m6!3m5!1s0xd422886031d294d:0x8c081cccf2868485!8m2!3d40.4230426!4d-3.6983431!16s%2Fg%2F11c0pzxrg8?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Classement LGBT d’après GayOut, cité par ton guide ; la page de GayOut refuse la lecture automatique"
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
  "id": "calle-de-ortega-y-gasset",
  "nom": "Calle de José Ortega y Gasset",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de José Ortega y Gasset, 28006 Madrid",
  "lat": 40.43046,
  "lon": -3.68778,
  "pourquoi": "Rue du luxe parallèle à Serrano : maisons de haute couture et joaillerie. Une rue à regarder plus qu'à acheter, sauf budget luxe.",
  "aFaire": [
   "Dior, Fendi (n° 6), Hermès (n° 12), Chanel et Céline (n° 16), Bulgari (n° 17)",
   "Oriol Balaguer (n° 44), pâtissier catalan"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Madrid City Tourism (ex-esMadrid), Salamanca",
    "url": "https://www.madridcitytourism.com/en/editorial/barrio-de-salamanca-compras",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 },
 {
  "id": "el-invernadero",
  "nom": "El Invernadero",
  "categories": [
   "healthy",
   "restaurant"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Ponzano 85, 28003 Madrid",
  "lat": 40.4446,
  "lon": -3.69896,
  "pourquoi": "Table gastrobotánique à une étoile Michelin ; la carte Vegetalia est végétarienne ou végane (Guía Michelin). Catégorie de prix €€€€, la table la plus chère de la liste.",
  "aFaire": [
   "Menu Vegetalia (végane)",
   "Réserver bien à l'avance"
  ],
  "horaires": {
   "lun": "fermé",
   "mar": "18:30-23:30",
   "mer": "18:30-23:30",
   "jeu": "18:30-23:30",
   "ven": "18:30-23:30",
   "sam": "14:00-16:00, 18:30-23:30",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "€€€€ (Guía Michelin)",
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/El+Invernadero+Rodrigo+de+la+Calle/@40.4445498,-3.6989436,17z/data=!3m1!4b1!4m6!3m5!1s0xd42297a38b76717:0x6613201cc18f6033!8m2!3d40.4445498!4d-3.6989436!16s%2Fg%2F11ghnyt38d?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Guía Michelin",
    "url": "https://guide.michelin.com/es/es/comunidad-de-madrid/madrid/restaurante/el-invernadero",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Pas de mention bio : cuisine végétale, pas certifiée."
  ],
  "pertinence": 2
 },
 {
  "id": "fnac-goya",
  "nom": "Fnac Goya",
  "categories": [
   "shopping"
  ],
  "quartier": "Salamanca",
  "adresse": "Calle de Goya 42, 28001 Madrid",
  "lat": 40.42484,
  "lon": -3.67998,
  "pourquoi": "Autre Fnac du centre, dans le quartier de Salamanca, pratique si vous faites Serrano et Goya (Massimo Dutti Goya 67 est tout près).",
  "aFaire": [
   "Livres, musique et high-tech",
   "Cartes-cadeaux et petits cadeaux culturels"
  ],
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "12:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.fnac.es/localiza-tiendas-fnac/w-4",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Fnac/@40.424865,-3.679323,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228bcd9573205:0x605f3f108d448585!8m2!3d40.424865!4d-3.679323!16s%2Fg%2F11d_70gy4q?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Localisateur officiel Fnac Espagne (via recherche : Goya 42)",
    "url": "https://www.fnac.es/localiza-tiendas-fnac/w-4",
    "consulte": "2026-12-09"
   },
   {
    "nom": "OpenStreetMap / Nominatim (nom FNAC, 42 Calle de Goya)",
    "url": "https://nominatim.openstreetmap.org/",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 },
 {
  "id": "guitarras-ramirez",
  "nom": "Guitarras Ramírez",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol",
  "adresse": "Calle de la Paz 8, 28012 Madrid",
  "lat": 40.41568,
  "lon": -3.70393,
  "pourquoi": "Maison de lutherie madrilène de référence : boutique-musée de guitares classiques et flamencas, installée calle de la Paz depuis 1995.",
  "aFaire": [
   "Voir et essayer des guitares",
   "Pas d'envoi des commandes depuis la boutique (selon le blog de la maison) : y aller en personne"
  ],
  "horaires": {
   "lun": "10:00-14:00, 16:30-20:00",
   "mar": "10:00-14:00, 16:30-20:00",
   "mer": "10:00-14:00, 16:30-20:00",
   "jeu": "10:00-14:00, 16:30-20:00",
   "ven": "10:00-14:00, 16:30-20:00",
   "sam": "10:30-14:00",
   "dim": "fermé"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://guitarrasramirez.com/en/",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Guitarras+Ram%C3%ADrez/@40.4150929,-3.7043905,17z/data=!3m1!4b1!4m6!3m5!1s0xd42290430fa680f:0x67784eb354b7541a!8m2!3d40.4150929!4d-3.7043905!16s%2Fg%2F1td3hb65?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Guitarras Ramírez, site officiel",
    "url": "https://guitarrasramirez.com/en/?p=3275",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Time Out Madrid : Guitarras Ramírez",
    "url": "https://www.timeout.es/madrid/es/tiendas/guitarras-ramirez",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Coordonnées au niveau de la rue (Paz 8 absent d'OpenStreetMap)."
  ],
  "pertinence": 2
 },
 {
  "id": "la-sixta",
  "nom": "La Sixta",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "La Latina",
  "adresse": "Calle de Calatrava 15, 28005 Madrid",
  "lat": 40.40919,
  "lon": -3.71139,
  "pourquoi": "Bar de La Latina, mixte selon GayOut, connu pour ses dimanches ; ouvre à 17 h le dimanche.",
  "aFaire": [],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "21:00-3:00",
   "ven": "21:00-3:30",
   "sam": "20:00-3:30",
   "dim": "17:00-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/La+Sixta+Bar/@40.409191,-3.7113892,17z/data=!3m1!4b1!4m6!3m5!1s0xd4227d711404019:0x70b5c95df36cf31b!8m2!3d40.409191!4d-3.7113892!16s%2Fg%2F11b8twsks8?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Classement LGBT d’après GayOut, cité par ton guide ; la page de GayOut refuse la lecture automatique"
  ],
  "pertinence": 2
 },
 {
  "id": "las-primas",
  "nom": "Las Primas",
  "categories": [
   "lgbt",
   "bar"
  ],
  "quartier": "Malasaña",
  "adresse": "Calle de Manuela Malasaña 29, 28004 Madrid",
  "lat": 40.42874,
  "lon": -3.70459,
  "pourquoi": "Bar gay de Malasaña (classé « bar gay » sur sa fiche Google), du mercredi au dimanche soir.",
  "aFaire": [],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "22:30-3:00",
   "jeu": "22:30-3:00",
   "ven": "21:30-4:00",
   "sam": "21:30-4:00",
   "dim": "21:30-3:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les bars de Chueca se remplissent entre 22 h et minuit (madridtourism.org, guide général)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Las+Primas/@40.4287373,-3.7045947,17z/data=!3m1!4b1!4m6!3m5!1s0xd422943316e5193:0xdc963f41e10bc2e4!8m2!3d40.4287373!4d-3.7045947!16s%2Fg%2F11jrz4r062?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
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
  "id": "naturaleza-encendida",
  "nom": "Naturaleza Encendida (jardin illuminé « Alice »)",
  "categories": [
   "photo"
  ],
  "quartier": "Ciudad Universitaria",
  "adresse": "Real Jardín Botánico Alfonso XIII (Universidad Complutense), Avenida Complutense, 28040 Madrid",
  "lat": 40.44725,
  "lon": -3.72614,
  "pourquoi": "Parcours nocturne payant de lumières et d'installations dans un jardin botanique, thème Alice au pays des merveilles, jusqu'au 10 janvier 2027. Éloigné du centre (métro ligne 6, Ciudad Universitaria).",
  "aFaire": [
   "Suivre le parcours lumineux à la nuit tombée",
   "Photographier les installations de lumière dans les arbres"
  ],
  "horaires": null,
  "horairesNote": "Horaires non relevés (seront pris sur Google Maps).",
  "bonHoraire": null,
  "prix": "À partir de 18 € (général) + frais de gestion, Taquilla.com (billetterie tierce, pas le site officiel)",
  "site": null,
  "sources": [
   {
    "nom": "Time Out Madrid : Naturaleza Encendida",
    "url": "https://www.timeout.es/madrid/es/noticias/naturaleza-encendida-el-mayor-espectaculo-de-luces-al-aire-libre-en-madrid-esta-de-vuelta-las-entradas-salen-ya-y-vuelan-100226",
    "consulte": "2026-12-08"
   },
   {
    "nom": "Taquilla.com : Naturaleza Encendida",
    "url": "https://www.taquilla.com/entradas/naturaleza-encendida-en-madrid?t10id=1133",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Adresse postale exacte non trouvée (arrêt « Avenida Complutense – Jardín Botánico » selon Taquilla) ; début donné le 24 ou le 25 novembre selon la source ; achat de billet à faire sur le site officiel ; billets à réserver."
  ],
  "pertinence": 2
 },
 {
  "id": "parque-del-oeste",
  "nom": "Parque del Oeste et Rosaleda",
  "categories": [
   "visite"
  ],
  "quartier": "Moncloa / Argüelles",
  "adresse": "Paseo de Moret 2, 28008 Madrid",
  "lat": 40.42957,
  "lon": -3.726,
  "pourquoi": "Grand parc à l'ouest du centre, sur la pente descendant du Templo de Debod, avec la roseraie Ramón Ortiz ; entrée libre.",
  "aFaire": [
   "Marcher du Templo de Debod vers la Rosaleda",
   "Voir la roseraie (pas de floraison en hiver)"
  ],
  "horaires": {
   "lun": "0:00-24:00",
   "mar": "0:00-24:00",
   "mer": "0:00-24:00",
   "jeu": "0:00-24:00",
   "ven": "0:00-24:00",
   "sam": "0:00-24:00",
   "dim": "0:00-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": "Gratuit",
  "site": "https://www.madridcitytourism.com/puntos-de-interes/parque-del-oeste",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Parque+del+Oeste/@40.4307702,-3.7262232,17z/data=!3m1!4b1!4m6!3m5!1s0xd422814a947626d:0xef26c37465a04be4!8m2!3d40.4307702!4d-3.7262232!16s%2Fm%2F04gw0dj?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Madrid City Tourism (ex-esMadrid) : Parque del Oeste",
    "url": "https://www.madridcitytourism.com/puntos-de-interes/parque-del-oeste",
    "consulte": "2026-12-08"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2,
  "incontournable": true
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
  "id": "pizzeria-rimmon-kosher",
  "nom": "Pizzería Rimmon (laitier casher)",
  "categories": [
   "casher",
   "restaurant"
  ],
  "quartier": "Chamberí",
  "adresse": "Calle de Viriato 37, 28010 Madrid",
  "lat": 40.43591,
  "lon": -3.70011,
  "pourquoi": "Pizzeria laitière (jalaví) de la liste de la Comunidad Judía de Madrid ; le site cite une teuda (certificat) très stricte pour ses fromages.",
  "aFaire": [
   "Pizza casher laitière",
   "Appeler le 917 554 277 pour confirmer l'ouverture"
  ],
  "horaires": {
   "lun": "11:00-23:00",
   "mar": "11:00-23:00",
   "mer": "11:00-23:00",
   "jeu": "11:00-23:00",
   "ven": "fermé",
   "sam": "fermé",
   "dim": "11:00-23:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://pizzeriarimmon.com",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Rimmon+Pizzer%C3%ADa+Kosher/@40.4358699,-3.7000161,17z/data=!3m1!4b1!4m6!3m5!1s0xd42290e664a9acb:0xe8564511574ccbbe!8m2!3d40.4358699!4d-3.7000161!16s%2Fg%2F11h6msglt3?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Comunidad Judía de Madrid, Madrid Kosher",
    "url": "https://www.cjmadrid.org/madrid-kosher?lang=en",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Site officiel Pizzería Rimmon",
    "url": "https://pizzeriarimmon.com",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Organisme de supervision non nommé."
  ],
  "pertinence": 2
 },
 {
  "id": "scuffers-las-rozas-village",
  "nom": "Scuffers Las Rozas Village",
  "categories": [
   "shopping"
  ],
  "quartier": "Las Rozas (banlieue ouest, environ 30 min)",
  "adresse": "Calle Juan Ramón Jiménez 3, local 45A, 28232 Las Rozas de Madrid",
  "lat": 40.51831,
  "lon": -3.90055,
  "pourquoi": "Le magasin de Scuffers dans le village de boutiques outlet de Las Rozas.",
  "aFaire": [
   "Les sweats à capuche, les mailles et les accessoires de la marque",
   "À combiner avec les autres boutiques du village, le même jour"
  ],
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-22:00",
   "dim": "10:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 12 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://scuffers.com/pages/stores",
  "sources": [
   {
    "nom": "Scuffers, page des boutiques (Las Rozas Village)",
    "url": "https://scuffers.com/pages/stores",
    "consulte": "2026-12-12"
   },
   {
    "nom": "Google Maps, fiche Scuffers Las Rozas Village",
    "url": "https://www.google.com/maps/search/?api=1&query=Scuffers%20Las%20Rozas%20Village",
    "consulte": "2026-12-12"
   },
   {
    "nom": "OpenStreetMap (Nominatim), position du village",
    "url": "https://www.openstreetmap.org/search?query=Calle%20Juan%20Ram%C3%B3n%20Jim%C3%A9nez%203%20Las%20Rozas",
    "consulte": "2026-12-12"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
  "pertinence": 2
 },
 {
  "id": "sfera-preciados-4",
  "nom": "Sfera Preciados",
  "categories": [
   "shopping"
  ],
  "quartier": "Sol",
  "adresse": "Calle de Preciados 4, 28013 Madrid",
  "lat": 40.41749,
  "lon": -3.70421,
  "pourquoi": "Marque espagnole du groupe El Corte Inglés, flagship du centre sur Preciados ; la boutique de Gran Vía a fermé. Autre magasin sur Fuencarral 118.",
  "aFaire": [
   "Mode femme, homme et enfant à prix moyens",
   "Enchaîner avec Zara et Bershka sur la même rue"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "11:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.elcorteingles.es/centroscomerciales/es/sfera/centros/sfera-madrid-preciados",
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Sfera/@40.4174952,-3.7042031,17z/data=!3m1!4b1!4m6!3m5!1s0xd42287e72e16e19:0x9be195c98cf46d66!8m2!3d40.4174952!4d-3.7042031!16s%2Fg%2F1th88f7l?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "El Corte Inglés : Sfera Madrid Preciados",
    "url": "https://www.elcorteingles.es/centroscomerciales/es/sfera/centros/sfera-madrid-preciados",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Modaes : Sfera abandonne la Gran Vía",
    "url": "https://www.modaes.com/empresas/sfera-retoca-su-red-comercial-en-madrid-y-abandona-la-gran-via",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Un agrégateur indique Preciados 3 ; la fiche d'El Corte Inglés et OpenStreetMap donnent le 4."
  ],
  "pertinence": 2
 },
 {
  "id": "studio-54",
  "nom": "Studio 54",
  "categories": [
   "lgbt",
   "soiree"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de Barbieri 7, 28004 Madrid",
  "lat": 40.42101,
  "lon": -3.69827,
  "pourquoi": "Petit club de la rue Barbieri, du mercredi au dimanche ; GayOut le conseille en début de semaine.",
  "aFaire": [],
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "19:30-3:30",
   "jeu": "19:30-3:30",
   "ven": "19:30-3:30",
   "sam": "19:30-3:30",
   "dim": "19:30-3:30"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 10 décembre 2026.",
  "bonHoraire": "Les clubs se remplissent après 1 h 30 (GayOut, cité par ton guide)",
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Studio+54+Madrid/@40.4210146,-3.6982655,17z/data=!3m1!4b1!4m6!3m5!1s0xd4228867b8a1c03:0x572f48d302e46f0a!8m2!3d40.4210146!4d-3.6982655!16s%2Fg%2F11crzsbx_r?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-10"
   },
   {
    "nom": "GayOut, bars et clubs gays de Madrid (vérifié en novembre 2026), cité par ton guide du 9 décembre ; page fermée à la lecture automatique",
    "url": "https://www.gayout.com/europe/spain/madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Classement LGBT d’après GayOut, cité par ton guide ; la page de GayOut refuse la lecture automatique"
  ],
  "pertinence": 2
 },
 {
  "id": "superchulo-virgen-peligros",
  "nom": "Superchulo",
  "categories": [
   "healthy",
   "cafe"
  ],
  "quartier": "Chueca",
  "adresse": "Calle de la Virgen de los Peligros 10, 28013 Madrid",
  "lat": 40.41891,
  "lon": -3.69958,
  "pourquoi": "Cuisine végétarienne et végane sans gluten (bowls « superfood », baos) ; cité par madridcitytourism.com. Un café Treehouse existe aussi Gran Vía 55.",
  "aFaire": [
   "Bowl superfood",
   "Pad thai végétal",
   "Brunch (un guide le recommande pour une option plus saine)"
  ],
  "horaires": {
   "lun": "10:00-24:00",
   "mar": "10:00-24:00",
   "mer": "10:00-24:00",
   "jeu": "10:00-24:00",
   "ven": "10:00-0:30",
   "sam": "10:00-0:30",
   "dim": "10:00-24:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 9 décembre 2026 (ils remplacent ceux d’une source plus ancienne).",
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Google Maps, fiche de l’établissement",
    "url": "https://www.google.com/maps/place/Superchulo+Canalejas+%7C+Brunch+%26+Comida+Sana/@40.4188437,-3.6995481,17z/data=!3m1!4b1!4m6!3m5!1s0xd422909693e7385:0x26d2a2a06b48c14c!8m2!3d40.4188437!4d-3.6995481!16s%2Fg%2F11m6rjsfb2?hl=es&entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D",
    "consulte": "2026-12-09"
   },
   {
    "nom": "madridcitytourism.com",
    "url": "https://www.madridcitytourism.com/editorial/restaurantes-vegetarianos-y-veganos-en-madrid",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [
   "Site officiel introuvable (domaine superchulo.es injoignable).",
   "Pas de mention bio."
  ],
  "pertinence": 2
 },
 {
  "id": "uniqlo-castellana-85",
  "nom": "Uniqlo Castellana",
  "categories": [
   "shopping"
  ],
  "quartier": "Azca (Tetuán)",
  "adresse": "Paseo de la Castellana 83-85, 28046 Madrid",
  "lat": 40.448134,
  "lon": -3.6918465,
  "pourquoi": "Le Uniqlo du quartier d’affaires d’Azca, ouvert en mars 2025 : loin de ton parcours.",
  "aFaire": [
   "Le dimanche, de 11 h à 21 h"
  ],
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "11:00-21:00"
  },
  "horairesNote": "Horaires de sa fiche Google Maps au 15 décembre 2026.",
  "bonHoraire": null,
  "prix": null,
  "site": "https://www.uniqlo.com/es/es/",
  "sources": [
   {
    "nom": "Google Maps : UNIQLO, Paseo de la Castellana 83-85",
    "url": "https://www.google.com/maps/place/UNIQLO/@40.448134,-3.6918465,17z",
    "consulte": "2026-12-15"
   },
   {
    "nom": "FashionUnited : Uniqlo ouvre au 85 de la Castellana (27/03/2025)",
    "url": "https://fashionunited.es/noticias/retail/uniqlo-abre-sus-puertas-en-castellana-85/2025032745418",
    "consulte": "2026-12-15"
   }
  ],
  "statut": "verifie",
  "aConfirmer": [],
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
 },
 {
  "id": "juderia-medievale-madrid",
  "nom": "Ancienne judería de Madrid (secteur Almudena et Colecciones Reales)",
  "categories": [
   "visite"
  ],
  "quartier": "Palacio / Madrid de los Austrias",
  "adresse": "Plaza de la Armería, 28013 Madrid (zone de la cathédrale de l'Almudena)",
  "lat": 40.41566,
  "lon": -3.71533,
  "pourquoi": "La judería médiévale se situait près du mur arabe, vers l'actuelle Almudena. Aucune structure visible : des fouilles près des Colecciones Reales ont livré une céramique à ménorah et un montant de porte de mezouza. Le Lavapiés populaire n'est pas la judería.",
  "aFaire": [
   "Passer devant l'Almudena et la Plaza de la Armería, sans rien à voir au sol",
   "Se renseigner avant : site à lecture historique seulement"
  ],
  "horaires": null,
  "horairesNote": null,
  "bonHoraire": null,
  "prix": null,
  "site": null,
  "sources": [
   {
    "nom": "Jewish Segovia, « Was there a Jewish quarter in Madrid? »",
    "url": "https://jewishsegovia.com/2017/03/30/was-there-a-jewish-quarter-in-madrid/",
    "consulte": "2026-12-09"
   },
   {
    "nom": "Andreu et Paños, Historia Autónoma (UAM)",
    "url": "https://revistas.uam.es/historiaautonoma/article/download/421/410/1494",
    "consulte": "2026-12-09"
   }
  ],
  "statut": "a-confirmer",
  "aConfirmer": [
   "Emplacement exact disputé : l'esMadrid la place près du Teatro Real et de la Calle del Arenal, d'autres sources près de l'Almudena. Les coordonnées sont celles des Colecciones Reales (indicatif).",
   "Pas de vestige visible attesté : à ne pas faire un détour."
  ],
  "pertinence": 1
 }
];

export const lieuParId = (id: string) => LIEUX.find((l) => l.id === id);
