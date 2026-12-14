// Repères du programme : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :
// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.
import type { Horaires } from './types';

export interface Repere { lat: number; lon: number; nom: string; adresse: string; horaires?: Horaires | null; aFaire?: string[] }

export const REPERES: Record<string, Repere> = {
 "bodega-de-la-ardosa": {
  "lat": 40.42377,
  "lon": -3.70177,
  "nom": "Bodega de la Ardosa",
  "adresse": "Calle de Colón 13, 28004 Madrid",
  "horaires": {
   "lun": "9:00-2:00",
   "mar": "9:00-2:00",
   "mer": "9:00-2:00",
   "jeu": "9:00-2:00",
   "ven": "9:00-2:30",
   "sam": "9:00-2:30",
   "dim": "9:00-2:00"
  },
  "aFaire": [
   "Tortilla de patatas (avec oignon)",
   "Vermouth à la pression"
  ]
 },
 "chocolateria-san-gines": {
  "lat": 40.41677,
  "lon": -3.7068,
  "nom": "Chocolatería San Ginés",
  "adresse": "Pasadizo de San Ginés 5, 28013 Madrid",
  "horaires": {
   "lun": "8:00-23:59",
   "mar": "8:00-23:59",
   "mer": "8:00-23:59",
   "jeu": "0:00-23:59",
   "ven": "0:00-23:59",
   "sam": "0:00-23:59",
   "dim": "0:00-23:59"
  },
  "aFaire": [
   "Chocolate con churros",
   "Porras (churros épais)"
  ]
 },
 "el-rastro": {
  "lat": 40.41058,
  "lon": -3.70732,
  "nom": "El Rastro (marché aux puces)",
  "adresse": "Plaza de Cascorro y Calle de la Ribera de Curtidores, 28005 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "fermé",
   "sam": "fermé",
   "dim": "09:00-15:00"
  },
  "aFaire": [
   "Fouiller les stands de la Ribera de Curtidores",
   "Bières et tapas dans les bars de La Latina"
  ]
 },
 "ll-show-bar": {
  "lat": 40.42234,
  "lon": -3.69884,
  "nom": "LL Show Bar",
  "adresse": "Calle de Pelayo 11, 28004 Madrid",
  "horaires": {
   "lun": "22:00-3:00",
   "mar": "22:00-3:00",
   "mer": "22:00-3:00",
   "jeu": "22:00-3:00",
   "ven": "22:00-3:30",
   "sam": "19:00-3:30",
   "dim": "22:00-3:00"
  },
  "aFaire": [
   "Shows de drag (chaque soir dès 22 h 30)",
   "Séance « tardeo » du samedi après-midi"
  ]
 },
 "malacatin": {
  "lat": 40.41032,
  "lon": -3.70764,
  "nom": "Malacatín",
  "adresse": "Calle de la Ruda 5, 28005 Madrid",
  "horaires": {
   "lun": "11:00-18:00",
   "mar": "11:00-18:00",
   "mer": "11:00-0:00",
   "jeu": "11:00-0:00",
   "ven": "11:00-0:00",
   "sam": "11:00-0:00",
   "dim": "11:00-18:00"
  },
  "aFaire": [
   "Cocido madrileño",
   "Callos (tripes)"
  ]
 },
 "centrocentro-mirador": {
  "lat": 40.41885,
  "lon": -3.69181,
  "nom": "Mirador du Palacio de Cibeles (CentroCentro)",
  "adresse": "Plaza de Cibeles 1, 28014 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:00-20:00",
   "dim": "10:00-20:00"
  },
  "aFaire": [
   "Monter au mirador pour la vue sur Cibeles et la Gran Vía",
   "Visiter les expositions gratuites de CentroCentro"
  ]
 },
 "museo-reina-sofia": {
  "lat": 40.40805,
  "lon": -3.69442,
  "nom": "Museo Nacional Centro de Arte Reina Sofía",
  "adresse": "Calle de Santa Isabel 52, 28012 Madrid",
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "fermé",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "10:00-14:30"
  },
  "aFaire": [
   "Guernica de Picasso (salle 206)",
   "Salles Dalí et Miró"
  ]
 },
 "museo-del-prado": {
  "lat": 40.41379,
  "lon": -3.69204,
  "nom": "Museo Nacional del Prado",
  "adresse": "Paseo del Prado s/n, 28014 Madrid",
  "horaires": {
   "lun": "10:00-20:00",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:00-20:00",
   "dim": "10:00-19:00"
  },
  "aFaire": [
   "Las Meninas de Velázquez",
   "Les Majas et les Pintures negras de Goya"
  ]
 },
 "palacio-de-cibeles-cibeles": {
  "lat": 40.41885,
  "lon": -3.69181,
  "nom": "Plaza de Cibeles et Palacio de Cibeles (illuminations)",
  "adresse": "Plaza de Cibeles, 28014 Madrid",
  "horaires": null,
  "aFaire": [
   "Photographier la fontaine avec la façade illuminée du palais à la nuit tombée",
   "Cadrer le sapin de la place avec le palais"
  ]
 },
 "salmon-guru": {
  "lat": 40.4149,
  "lon": -3.69953,
  "nom": "Salmon Guru",
  "adresse": "Calle de Echegaray 21, 28014 Madrid",
  "horaires": {
   "lun": "16:00-2:00",
   "mar": "16:00-2:00",
   "mer": "16:00-2:00",
   "jeu": "16:00-2:00",
   "ven": "16:00-2:30",
   "sam": "16:00-2:30",
   "dim": "16:00-2:00"
  },
  "aFaire": [
   "Cocktail signature de la carte (fusion, présentation décalée)",
   "Version sans alcool (10 €)"
  ]
 },
 "taberna-la-carmencita": {
  "lat": 40.42116,
  "lon": -3.69728,
  "nom": "Taberna La Carmencita",
  "adresse": "Calle de la Libertad 16, 28004 Madrid",
  "horaires": {
   "lun": "12:30-17:00, 20:00-0:30",
   "mar": "12:30-17:00, 20:00-0:30",
   "mer": "12:30-0:30",
   "jeu": "12:30-0:30",
   "ven": "12:30-1:00",
   "sam": "12:30-1:00",
   "dim": "12:30-0:30"
  },
  "aFaire": [
   "Croquetas (croquettes)",
   "Cocina castiza (plats traditionnels)"
  ]
 },
 "yass-party-sala-but": {
  "lat": 40.42699,
  "lon": -3.69959,
  "nom": "Sala But",
  "adresse": "Calle de Barceló 11, 28004 Madrid"
 },
 "zara-gran-via-34": {
  "lat": 40.42036,
  "lon": -3.70414,
  "nom": "Zara Gran Vía",
  "adresse": "Calle Gran Vía 34, 28013 Madrid",
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "aFaire": [
   "Parcourir les collections femme, homme et enfant",
   "Le guide Airbnb (contenu d'utilisateurs, à prendre avec prudence) parle d'un immeuble sur six étages"
  ]
 },
 "zara-plaza-de-espana-19": {
  "lat": 40.42401,
  "lon": -3.71117,
  "nom": "Zara Plaza de España (Edificio España)",
  "adresse": "Plaza de España 19, 28013 Madrid",
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "aFaire": [
   "Libre-service de caisse et réservation de cabine d'essayage depuis l'application Zara (fiche esMadrid)",
   "Zara Home est dans le même immeuble, au deuxième étage (voir la fiche dédiée)"
  ]
 },
 "azotea-circulo-de-bellas-artes": {
  "lat": 40.41872,
  "lon": -3.69608,
  "nom": "Azotea del Círculo de Bellas Artes",
  "adresse": "Calle de Alcalá 42, 28014 Madrid",
  "horaires": {
   "lun": "10:00-01:30",
   "mar": "10:00-01:30",
   "mer": "10:00-01:30",
   "jeu": "10:00-01:30",
   "ven": "10:00-02:00",
   "sam": "10:00-02:00",
   "dim": "10:00-01:30"
  },
  "aFaire": [
   "Coucher du soleil (vers 17:45) ou vue nocturne",
   "Verre au café-restaurant (table non garantie avec le billet)"
  ]
 },
 "barbanarama": {
  "lat": 40.42173,
  "lon": -3.69849,
  "nom": "Barbanarama",
  "adresse": "Calle de San Bartolomé 8, 28004 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "21:00-3:00",
   "ven": "20:00-3:30",
   "sam": "20:00-3:30",
   "dim": "fermé"
  },
  "aFaire": [
   "Pop queer des années 80-2000",
   "Show de drag"
  ]
 },
 "casa-alberto": {
  "lat": 40.41382,
  "lon": -3.70009,
  "nom": "Casa Alberto",
  "adresse": "Calle de las Huertas 18, 28014 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "12:00-23:00",
   "mer": "12:00-23:00",
   "jeu": "12:00-23:00",
   "ven": "12:00-23:00",
   "sam": "12:00-23:00",
   "dim": "12:00-16:00"
  },
  "aFaire": [
   "Rabo de toro",
   "Albóndigas (boulettes)"
  ]
 },
 "casa-ciriaco": {
  "lat": 40.41529,
  "lon": -3.71232,
  "nom": "Casa Ciriaco",
  "adresse": "Calle Mayor 84, 28013 Madrid",
  "horaires": {
   "lun": "10:00-23:00",
   "mar": "10:00-23:00",
   "mer": "10:00-23:00",
   "jeu": "10:00-23:00",
   "ven": "10:00-23:00",
   "sam": "10:00-23:00",
   "dim": "10:00-16:00"
  },
  "aFaire": [
   "Au comptoir : croqueta de jamón ibérico à 2 € pièce et bocatín de calamares (petit sandwich aux calamars) à 6 €",
   "Le plat primé : gallina en pepitoria (poule en sauce aux amandes), 14,50 € au comptoir contre 21 € en salle"
  ]
 },
 "casa-labra": {
  "lat": 40.41716,
  "lon": -3.70461,
  "nom": "Casa Labra",
  "adresse": "Calle de Tetuán 12, 28013 Madrid",
  "horaires": {
   "lun": "18:30-22:30",
   "mar": "11:30-15:30, 18:30-22:30",
   "mer": "11:30-15:30, 18:30-22:30",
   "jeu": "11:30-15:30, 18:30-22:30",
   "ven": "11:30-15:30, 18:30-22:30",
   "sam": "11:30-15:30, 18:30-22:30",
   "dim": "11:30-15:30, 18:30-22:30"
  },
  "aFaire": [
   "Tajadas de bacalao (morue panée)",
   "Croquetas (croquettes)"
  ]
 },
 "casa-lucio": {
  "lat": 40.41209,
  "lon": -3.70967,
  "nom": "Casa Lucio",
  "adresse": "Calle de la Cava Baja 35, 28005 Madrid",
  "horaires": {
   "lun": "13:00-16:00, 20:00-23:45",
   "mar": "13:00-16:00, 20:00-23:45",
   "mer": "13:00-16:00, 20:00-23:45",
   "jeu": "13:00-16:00, 20:00-23:45",
   "ven": "13:00-16:00, 20:00-23:45",
   "sam": "13:00-16:00, 20:00-23:45",
   "dim": "13:00-16:00, 20:00-23:45"
  },
  "aFaire": [
   "Huevos rotos",
   "Cocina castiza (cuisine madrilène traditionnelle)"
  ]
 },
 "casa-macareno": {
  "lat": 40.4259,
  "lon": -3.70488,
  "nom": "Casa Macareno",
  "adresse": "Calle de San Vicente Ferrer 44, 28004 Madrid",
  "horaires": {
   "lun": "12:30-17:00",
   "mar": "12:30-1:30",
   "mer": "12:30-1:30",
   "jeu": "12:30-1:30",
   "ven": "12:30-1:30",
   "sam": "12:30-1:30",
   "dim": "12:30-1:30"
  },
  "aFaire": [
   "Tapas andalouses",
   "Vins au verre"
  ]
 },
 "la-campana-calamares": {
  "lat": 40.41485,
  "lon": -3.70683,
  "nom": "Cervecería La Campana",
  "adresse": "Calle de las Botoneras 6, 28012 Madrid",
  "horaires": {
   "lun": "10:00-23:00",
   "mar": "10:00-23:00",
   "mer": "10:00-23:00",
   "jeu": "fermé",
   "ven": "10:00-23:00",
   "sam": "10:00-23:00",
   "dim": "10:00-23:00"
  },
  "aFaire": [
   "Bocadillo de calamares",
   "Caña (bière pression)"
  ]
 },
 "edificio-metropolis-gran-via": {
  "lat": 40.41877,
  "lon": -3.69739,
  "nom": "Edificio Metrópolis (carrefour Alcalá - Gran Vía)",
  "adresse": "Calle de Alcalá 39, 28014 Madrid",
  "horaires": null,
  "aFaire": [
   "Photographier la coupole avec les guirlandes de la Gran Vía de nuit",
   "Marcher ensuite la Gran Vía jusqu'à Callao"
  ]
 },
 "el-corte-ingles-callao-gourmet-experience": {
  "lat": 40.4196,
  "lon": -3.70511,
  "nom": "El Corte Inglés Callao et Gourmet Experience",
  "adresse": "Plaza de Callao s/n, 28013 Madrid",
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "aFaire": [
   "Monter à la Gourmet Experience pour la vue sur la Gran Vía et le Palais royal",
   "Pintxos à Imanol, huîtres et cocktails au Juanillo Club, glace Amorino"
  ]
 },
 "fismuler": {
  "lat": 40.42816,
  "lon": -3.69736,
  "nom": "Fismuler",
  "adresse": "Calle de Sagasta 29, 28004 Madrid",
  "horaires": {
   "lun": "13:30-16:00, 20:00-23:00",
   "mar": "13:30-16:00, 20:00-23:00",
   "mer": "13:30-16:00, 20:00-23:00",
   "jeu": "13:30-16:00, 20:00-23:00",
   "ven": "13:30-16:00, 20:00-23:30",
   "sam": "13:00-16:00, 20:00-23:30",
   "dim": "fermé"
  },
  "aFaire": [
   "Escalope San Román",
   "Tarta de queso (au bleu et à l’Idiazábal)"
  ]
 },
 "footdistrict-valverde-35": {
  "lat": 40.42302,
  "lon": -3.70167,
  "nom": "Footdistrict Madrid",
  "adresse": "Calle de Valverde 35, 28004 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "11:30-20:00",
   "mer": "11:30-20:00",
   "jeu": "11:30-20:00",
   "ven": "11:30-20:00",
   "sam": "11:30-20:00",
   "dim": "fermé"
  },
  "aFaire": [
   "Vendredi 18 ou samedi 19 seulement : fermé le dimanche et le lundi",
   "Aussi Stone Island, Our Legacy, The North Face Black Series, Dr. Martens et Clarks"
  ]
 },
 "fuego-steakhouse-kosher": {
  "lat": 40.42514,
  "lon": -3.69901,
  "nom": "Fuego Steakhouse (viande casher)",
  "adresse": "Calle de San Lorenzo 9, 28004 Madrid",
  "horaires": {
   "lun": "12:00-23:00",
   "mar": "12:00-23:00",
   "mer": "12:00-23:00",
   "jeu": "12:00-23:00",
   "ven": "fermé",
   "sam": "20:00-22:30",
   "dim": "12:00-23:00"
  },
  "aFaire": [
   "Viandes grillées casher",
   "Réserver par téléphone, WhatsApp 658 63 02 95 ou sur le site"
  ]
 },
 "fulanita-de-tal": {
  "lat": 40.42465,
  "lon": -3.69647,
  "nom": "Fulanita de Tal",
  "adresse": "Calle de Regueros 9, 28004 Madrid",
  "horaires": {
   "lun": null,
   "mar": null,
   "mer": null,
   "jeu": "22:00-3:30",
   "ven": "22:00-3:30",
   "sam": "22:00-3:30",
   "dim": "22:00-3:30"
  },
  "aFaire": [
   "Verre au bar",
   "Concert ou séance DJ"
  ]
 },
 "hoff-velazquez-37": {
  "lat": 40.42582,
  "lon": -3.68447,
  "nom": "HOFF Flagship Velázquez",
  "adresse": "Calle de Velázquez 37, 28001 Madrid",
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "aFaire": [
   "« The Sneaker Lab » : nettoyage, réparation, personnalisation, lacets et écussons exclusifs",
   "Un café de spécialité ou un matcha au café « Sneaks », avec Yoyogi"
  ]
 },
 "luces-carretas-espoz-y-mina": {
  "lat": 40.41564,
  "lon": -3.70323,
  "nom": "Illuminations de Carretas et Espoz y Mina",
  "adresse": "Calle de Carretas / Calle de Espoz y Mina, 28012 Madrid",
  "horaires": null,
  "aFaire": [
   "Photographier la structure lumineuse de nuit",
   "Combiner avec Puerta del Sol et la Plaza Mayor en une boucle de Noël"
  ]
 },
 "jardines-de-sabatini": {
  "lat": 40.42056,
  "lon": -3.71398,
  "nom": "Jardines de Sabatini",
  "adresse": "Calle de Bailén 2, 28013 Madrid",
  "horaires": {
   "lun": "9:00-21:00",
   "mar": "9:00-21:00",
   "mer": "9:00-21:00",
   "jeu": "9:00-21:00",
   "ven": "9:00-21:00",
   "sam": "9:00-21:00",
   "dim": "9:00-21:00"
  },
  "aFaire": [
   "Photographier le palais au-dessus des haies taillées et du bassin",
   "Venir en fin de journée pour le coucher de soleil sur la Casa de Campo (mentionné par l'office de tourisme)"
  ]
 },
 "la-casa-del-abuelo": {
  "lat": 40.41574,
  "lon": -3.70176,
  "nom": "La Casa del Abuelo",
  "adresse": "Calle de la Victoria 12, 28012 Madrid",
  "horaires": {
   "lun": "12:00-23:00",
   "mar": "12:00-23:00",
   "mer": "12:00-23:00",
   "jeu": "12:00-23:00",
   "ven": "12:00-23:00",
   "sam": "12:00-23:00",
   "dim": "12:00-23:00"
  },
  "aFaire": [
   "Gambas al ajillo",
   "Gambas a la plancha"
  ]
 },
 "la-venencia": {
  "lat": 40.41579,
  "lon": -3.69957,
  "nom": "La Venencia",
  "adresse": "Calle de Echegaray 7, 28014 Madrid",
  "horaires": {
   "lun": "12:30-15:30, 19:30-24:00",
   "mar": "12:30-15:30, 19:30-24:00",
   "mer": "12:30-15:30, 19:30-24:00",
   "jeu": "12:30-15:30, 19:30-24:00",
   "ven": "12:30-15:30, 19:30-24:00",
   "sam": "12:30-15:30, 19:30-24:00",
   "dim": "12:30-15:30, 19:30-24:00"
  },
  "aFaire": [
   "Fino ou manzanilla au verre",
   "Amontillado"
  ]
 },
 "long-play": {
  "lat": 40.42115,
  "lon": -3.69982,
  "nom": "Long Play",
  "adresse": "Plaza de Pedro Zerolo 2, 28004 Madrid",
  "horaires": {
   "lun": "23:00-6:00",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "23:00-6:00",
   "sam": "23:00-6:00",
   "dim": "23:00-6:00"
  },
  "aFaire": []
 },
 "mercado-de-san-anton": {
  "lat": 40.42194,
  "lon": -3.69758,
  "nom": "Mercado de San Antón",
  "adresse": "Calle de Augusto Figueroa 24, 28004 Madrid",
  "horaires": {
   "lun": "12:00-0:00",
   "mar": "12:00-0:00",
   "mer": "12:00-0:00",
   "jeu": "12:00-0:00",
   "ven": "12:00-0:00",
   "sam": "12:00-0:00",
   "dim": "12:00-0:00"
  },
  "aFaire": [
   "Grignoter aux stands gastronomiques (étage 2)",
   "Dîner ou verre à la terrasse du 3e étage"
  ]
 },
 "museo-thyssen-bornemisza": {
  "lat": 40.41622,
  "lon": -3.69493,
  "nom": "Museo Thyssen-Bornemisza",
  "adresse": "Paseo del Prado 8, 28014 Madrid",
  "horaires": {
   "lun": "12:00-16:00",
   "mar": "10:00-19:00",
   "mer": "10:00-19:00",
   "jeu": "10:00-19:00",
   "ven": "10:00-19:00",
   "sam": "10:00-23:00",
   "dim": "10:00-19:00"
  },
  "aFaire": [
   "Parcours chronologique depuis le 2e étage",
   "Impressionnistes et post-impressionnistes"
  ]
 },
 "nike-gran-via-30": {
  "lat": 40.42137,
  "lon": -3.70231,
  "nom": "Nike Store Madrid Gran Vía",
  "adresse": "Gran Vía 30, 28013 Madrid",
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-22:00",
   "mer": "10:00-22:00",
   "jeu": "10:00-22:00",
   "ven": "10:00-22:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "aFaire": [
   "Au sous-sol : tennis, basket et football, avec le coin « House of Football »",
   "Des modèles Jordan exclusifs, dans tout le magasin"
  ]
 },
 "palacio-real-de-madrid": {
  "lat": 40.41674,
  "lon": -3.71362,
  "nom": "Palacio Real de Madrid",
  "adresse": "Calle de Bailén s/n, 28071 Madrid",
  "horaires": {
   "lun": "10:00-18:00",
   "mar": "10:00-18:00",
   "mer": "10:00-18:00",
   "jeu": "10:00-18:00",
   "ven": "10:00-18:00",
   "sam": "10:00-18:00",
   "dim": "10:00-16:00"
  },
  "aFaire": [
   "Gratuit pour toi (passeport de l’UE) du lundi au jeudi de 16 h à 18 h : entre avant 17 h. Pendant ce créneau, ni la cuisine ni la pharmacie royales.",
   "Salle du Trône et Salon de Gasparini"
  ]
 },
 "parque-del-retiro": {
  "lat": 40.41495,
  "lon": -3.68328,
  "nom": "Parque del Retiro",
  "adresse": "Plaza de la Independencia 7, 28001 Madrid",
  "horaires": {
   "lun": "06:00-22:00",
   "mar": "06:00-22:00",
   "mer": "06:00-22:00",
   "jeu": "06:00-22:00",
   "ven": "06:00-22:00",
   "sam": "06:00-22:00",
   "dim": "06:00-22:00"
  },
  "aFaire": [
   "Promenade autour de l'estanque et du monument à Alphonse XII",
   "Extérieur du Palacio de Cristal (recouvert de l'œuvre Fardo)"
  ]
 },
 "plaza-mayor": {
  "lat": 40.41539,
  "lon": -3.707,
  "nom": "Plaza Mayor",
  "adresse": "Plaza Mayor, 28012 Madrid",
  "horaires": {
   "lun": "00:00-24:00",
   "mar": "00:00-24:00",
   "mer": "00:00-24:00",
   "jeu": "00:00-24:00",
   "ven": "00:00-24:00",
   "sam": "00:00-24:00",
   "dim": "00:00-24:00"
  },
  "aFaire": [
   "Marché de Noël (voir agenda)",
   "Bocadillo de calamares aux alentours"
  ]
 },
 "primark-gran-via-32": {
  "lat": 40.42031,
  "lon": -3.70345,
  "nom": "Primark Gran Vía",
  "adresse": "Gran Vía 32, 28013 Madrid",
  "horaires": {
   "lun": "9:30-22:00",
   "mar": "9:30-22:00",
   "mer": "9:30-22:00",
   "jeu": "9:30-22:00",
   "ven": "9:30-22:00",
   "sam": "9:30-22:30",
   "dim": "9:30-22:00"
  },
  "aFaire": [
   "Mode à petits prix",
   "Bon contrepoint aux enseignes Inditex voisines"
  ]
 },
 "taberna-tempranillo": {
  "lat": 40.41198,
  "lon": -3.71015,
  "nom": "Taberna El Tempranillo",
  "adresse": "Calle de la Cava Baja 38, 28005 Madrid",
  "horaires": {
   "lun": "13:00-16:00, 20:00-0:00",
   "mar": "13:00-16:00, 20:00-0:00",
   "mer": "13:00-16:00, 20:00-0:00",
   "jeu": "13:00-16:00, 20:00-0:00",
   "ven": "13:00-16:00, 20:00-0:00",
   "sam": "13:00-16:00, 20:00-0:00",
   "dim": "13:00-16:00, 20:00-0:00"
  },
  "aFaire": [
   "Vins au verre",
   "Jamón (jambon)"
  ]
 },
 "taberna-la-bola": {
  "lat": 40.42,
  "lon": -3.71051,
  "nom": "Taberna La Bola",
  "adresse": "Calle de la Bola 5, 28013 Madrid",
  "horaires": {
   "lun": "13:00-16:00",
   "mar": "13:00-16:00",
   "mer": "13:00-16:00",
   "jeu": "12:00-20:30",
   "ven": "12:00-20:30",
   "sam": "12:00-20:30",
   "dim": "13:00-16:00"
  },
  "aFaire": [
   "Cocido madrileño",
   "Callos a la madrileña"
  ]
 },
 "vega-luna": {
  "lat": 40.42234,
  "lon": -3.70612,
  "nom": "Vega (Govega Luna)",
  "adresse": "Calle de la Luna 9, 28004 Madrid",
  "horaires": {
   "lun": "13:00-23:00",
   "mar": "13:00-23:00",
   "mer": "13:00-23:00",
   "jeu": "13:00-23:00",
   "ven": "13:00-23:30",
   "sam": "13:00-23:30",
   "dim": "13:00-23:00"
  },
  "aFaire": [
   "Tacos de jackfruit (fruit du jaquier)",
   "Burrata de noix de cajou"
  ]
 },
 "why-not": {
  "lat": 40.42171,
  "lon": -3.69862,
  "nom": "Why Not?",
  "adresse": "Calle de San Bartolomé 7, 28004 Madrid",
  "horaires": {
   "lun": "22:00-3:30",
   "mar": "22:00-3:30",
   "mer": "22:00-3:30",
   "jeu": "22:00-3:30",
   "ven": "22:00-3:30",
   "sam": "22:00-3:30",
   "dim": "22:00-3:30"
  },
  "aFaire": [
   "Danser sur du pop, disco et house",
   "Enchaîner avec You&Me, Barbanarama et Escape, dans le même quartier"
  ]
 },
 "zara-fuencarral-126": {
  "lat": 40.43034,
  "lon": -3.70276,
  "nom": "Zara Fuencarral",
  "adresse": "Calle de Fuencarral 126-128, 28010 Madrid",
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "12:00-20:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "12:00-20:00"
  },
  "aFaire": [
   "Collections femme et homme",
   "Poursuivre vers Oysho, Pull&Bear et les boutiques de Fuencarral"
  ]
 },
 "1862-dry-bar": {
  "lat": 40.42414,
  "lon": -3.70651,
  "nom": "1862 Dry Bar",
  "adresse": "Calle del Pez 27, 28004 Madrid",
  "horaires": {
   "lun": "16:00-2:00",
   "mar": "16:00-2:00",
   "mer": "16:00-2:00",
   "jeu": "16:00-2:00",
   "ven": "16:00-2:30",
   "sam": "15:00-2:30",
   "dim": "15:00-2:00"
  },
  "aFaire": [
   "Cocktail classique",
   "Voisin de la rue du Pez : enchaîner avec un bar de Malasaña"
  ]
 },
 "angelita": {
  "lat": 40.42035,
  "lon": -3.70037,
  "nom": "Angelita (bar à cocktails du sous-sol)",
  "adresse": "Calle de la Reina 4, 28004 Madrid",
  "horaires": {
   "lun": "17:30-2:00",
   "mar": "17:30-2:00",
   "mer": "17:30-2:00",
   "jeu": "17:30-2:00",
   "ven": "17:30-2:30",
   "sam": "fermé",
   "dim": "fermé"
  },
  "aFaire": [
   "Cocktail d'auteur",
   "Dîner au restaurant à l'étage avant"
  ]
 },
 "bazaar": {
  "lat": 40.42136,
  "lon": -3.69745,
  "nom": "Bazaar",
  "adresse": "Calle de la Libertad 21, 28004 Madrid",
  "horaires": {
   "lun": "13:00-23:00",
   "mar": "13:00-23:00",
   "mer": "13:00-23:00",
   "jeu": "13:00-23:00",
   "ven": "13:00-23:30",
   "sam": "13:00-23:30",
   "dim": "13:00-23:00"
  },
  "aFaire": []
 },
 "catedral-de-la-almudena": {
  "lat": 40.41571,
  "lon": -3.71459,
  "nom": "Catedral de la Almudena",
  "adresse": "Calle de Bailén 10, 28013 Madrid",
  "horaires": {
   "lun": "10:00-20:30",
   "mar": "10:00-20:30",
   "mer": "10:00-20:30",
   "jeu": "10:00-20:30",
   "ven": "10:00-20:30",
   "sam": "10:00-20:30",
   "dim": "10:00-20:30"
  },
  "aFaire": [
   "Nef néogothique et crypte",
   "Musée et coupole avec vue sur le Palais royal"
  ]
 },
 "cuesta-de-moyano": {
  "lat": 40.40962,
  "lon": -3.692,
  "nom": "Cuesta de Moyano (bouquinistes)",
  "adresse": "Cuesta de Claudio Moyano, 28014 Madrid",
  "horaires": {
   "lun": "9:30-13:30, 16:30-19:00",
   "mar": "9:30-13:30, 16:30-19:00",
   "mer": "9:30-13:30, 16:30-19:00",
   "jeu": "9:30-13:30, 16:30-19:00",
   "ven": "9:30-13:30, 16:30-19:00",
   "sam": "9:30-13:30, 16:30-19:00",
   "dim": "9:30-13:30, 16:30-19:00"
  },
  "aFaire": [
   "Photographier la rangée de cabanes de livres",
   "Chiner un livre ancien ou une affiche"
  ]
 },
 "diverzo": {
  "lat": 40.42324,
  "lon": -3.69841,
  "nom": "Diverzo",
  "adresse": "Calle de Gravina 4, 28004 Madrid",
  "horaires": {
   "lun": "21:00-3:00",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "16:00-3:30",
   "sam": "16:00-3:30",
   "dim": "20:00-3:00"
  },
  "aFaire": [
   "Cocktails"
  ]
 },
 "el-moderno-concept-store": {
  "lat": 40.4223,
  "lon": -3.7042,
  "nom": "El Moderno Concept Store",
  "adresse": "Calle Corredera Baja de San Pablo 19, 28004 Madrid",
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "11:00-21:00"
  },
  "aFaire": [
   "Objets de décoration et papeterie de créateurs",
   "Cadeaux à rapporter"
  ]
 },
 "sidreria-el-tigre": {
  "lat": 40.42036,
  "lon": -3.69785,
  "nom": "El Tigre",
  "adresse": "Calle de las Infantas 23, 28004 Madrid",
  "horaires": {
   "lun": "12:00-0:30",
   "mar": "12:00-0:30",
   "mer": "12:00-0:30",
   "jeu": "12:00-0:30",
   "ven": "12:00-1:00",
   "sam": "12:00-1:00",
   "dim": "12:00-0:30"
  },
  "aFaire": [
   "Sidra ou caña avec tapas incluses",
   "Racion de jamón ou de tortilla"
  ]
 },
 "eme-studios-fuencarral-47": {
  "lat": 40.423608,
  "lon": -3.7008175,
  "nom": "EME Studios Fuencarral",
  "adresse": "Calle de Fuencarral 47, 28004 Madrid",
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-20:00"
  },
  "aFaire": [
   "Les pulls en maille (Master, Sailor) et les vestes zippées",
   "Pour le pull Master, la marque conseille une taille au-dessus pour un effet oversize"
  ]
 },
 "escape-fluide": {
  "lat": 40.42296,
  "lon": -3.69725,
  "nom": "Escape (Fluide Escape)",
  "adresse": "Calle de Gravina 13, 28004 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "22:00-24:00",
   "sam": "0:00-6:00, 22:00-24:00",
   "dim": "0:00-6:00"
  },
  "aFaire": [
   "Danser jusqu'à 5 h 30 ou 6 h",
   "Jeudi 17 décembre, nuit d'arrivée : sortie possible tard"
  ]
 },
 "federal-cafe-comendadoras": {
  "lat": 40.42705,
  "lon": -3.70924,
  "nom": "Federal Café (Comendadoras)",
  "adresse": "Plaza de las Comendadoras 9, 28015 Madrid",
  "horaires": {
   "lun": "9:00-21:00",
   "mar": "9:00-21:00",
   "mer": "9:00-21:00",
   "jeu": "9:00-21:00",
   "ven": "9:00-21:00",
   "sam": "9:00-21:00",
   "dim": "9:00-19:00"
  },
  "aFaire": [
   "Brunch",
   "Café"
  ]
 },
 "fnac-callao": {
  "lat": 40.41925,
  "lon": -3.70532,
  "nom": "Fnac Callao",
  "adresse": "Calle de Preciados 28, 28013 Madrid",
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "12:00-21:00"
  },
  "aFaire": [
   "Livres et BD (rayon en espagnol, quelques titres en français)",
   "Musique, vinyles et billets de spectacle"
  ]
 },
 "foot-locker-preciados-6": {
  "lat": 40.41767,
  "lon": -3.70424,
  "nom": "Foot Locker Preciados",
  "adresse": "Calle de Preciados 6, 28013 Madrid",
  "horaires": {
   "lun": "10:00-21:30",
   "mar": "10:00-21:30",
   "mer": "10:00-21:30",
   "jeu": "10:00-21:30",
   "ven": "10:00-21:30",
   "sam": "10:00-21:30",
   "dim": "12:00-21:00"
  },
  "aFaire": [
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)",
   "À chercher : les runners rétro des années 2000, une tendance de l’hiver"
  ]
 },
 "galeria-de-las-colecciones-reales": {
  "lat": 40.41566,
  "lon": -3.71533,
  "nom": "Galería de las Colecciones Reales",
  "adresse": "Calle de Bailén s/n, 28013 Madrid",
  "horaires": {
   "lun": "10:00-20:00",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:00-20:00",
   "dim": "10:00-19:00"
  },
  "aFaire": [
   "Gratuite pour toi (passeport de l’UE) du lundi au jeudi de 18 h à 20 h, hors jours fériés : entre avant 19 h 15",
   "À enchaîner avec le Palais royal, gratuit de 16 h à 17 h (entrée) les mêmes jours"
  ]
 },
 "honest-greens-fuencarral": {
  "lat": 40.42709,
  "lon": -3.7017,
  "nom": "Honest Greens Fuencarral",
  "adresse": "Calle de Fuencarral 95, 28004 Madrid",
  "horaires": {
   "lun": "8:30-23:00",
   "mar": "8:30-23:00",
   "mer": "8:30-23:00",
   "jeu": "8:30-23:00",
   "ven": "8:30-24:00",
   "sam": "9:00-24:00",
   "dim": "9:00-23:00"
  },
  "aFaire": [
   "Bowl ou salade de saison",
   "Café bio Honest Beans"
  ]
 },
 "la-gloria-de-montera": {
  "lat": 40.41946,
  "lon": -3.70089,
  "nom": "La Gloria de Montera",
  "adresse": "Calle de Caballero de Gracia 10, 28013 Madrid",
  "horaires": {
   "lun": "13:00-23:00",
   "mar": "13:00-23:00",
   "mer": "13:00-23:00",
   "jeu": "13:00-23:00",
   "ven": "13:00-23:30",
   "sam": "13:00-23:30",
   "dim": "13:00-23:00"
  },
  "aFaire": [
   "Menu du jour (semaine)",
   "Menu du soir/week-end"
  ]
 },
 "la-sastreria": {
  "lat": 40.42265,
  "lon": -3.69947,
  "nom": "La Sastrería",
  "adresse": "Calle de Hortaleza 43, 28004 Madrid",
  "horaires": {
   "lun": "18:00-3:00",
   "mar": "18:00-3:00",
   "mer": "18:00-4:00",
   "jeu": "18:00-6:00",
   "ven": "17:30-6:00",
   "sam": "17:30-6:00",
   "dim": "15:00-4:00"
  },
  "aFaire": []
 },
 "las-rozas-village": {
  "lat": 40.51831,
  "lon": -3.90055,
  "nom": "Las Rozas Village (outlet)",
  "adresse": "Calle Juan Ramón Jiménez 3, 28232 Las Rozas de Madrid",
  "horaires": {
   "lun": "10:00-22:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-22:00",
   "dim": "10:00-22:00"
  },
  "aFaire": [
   "Bus 625, 628 ou 629 depuis l'échangeur de Moncloa : environ 30 min, arrêt devant le village",
   "Ou Cercanías C8A, C8B ou C10 depuis Atocha jusqu'à El Pinar de Las Rozas (25 min, toutes les 15 min), puis 3 km en taxi"
  ]
 },
 "mercado-de-san-ildefonso": {
  "lat": 40.4242,
  "lon": -3.70078,
  "nom": "Mercado de San Ildefonso",
  "adresse": "Calle de Fuencarral 57, 28004 Madrid",
  "horaires": {
   "lun": "13:00-0:00",
   "mar": "13:00-0:00",
   "mer": "13:00-0:00",
   "jeu": "13:00-0:00",
   "ven": "13:00-1:00",
   "sam": "13:00-1:00",
   "dim": "13:00-0:00"
  },
  "aFaire": [
   "Un bar par étage et deux terrasses semi-couvertes ; on peut aussi emporter",
   "Juste à côté de Morrison (Fuencarral 55), après le shopping"
  ]
 },
 "mercado-de-san-miguel": {
  "lat": 40.41537,
  "lon": -3.70902,
  "nom": "Mercado de San Miguel",
  "adresse": "Plaza de San Miguel s/n, 28005 Madrid",
  "horaires": {
   "lun": "10:00-24:00",
   "mar": "10:00-24:00",
   "mer": "10:00-24:00",
   "jeu": "10:00-24:00",
   "ven": "10:00-1:00",
   "sam": "10:00-1:00",
   "dim": "10:00-24:00"
  },
  "aFaire": [
   "Croquetas (croquettes)",
   "Ostras et fruits de mer"
  ]
 },
 "museo-sefardi-toledo": {
  "lat": 39.85586,
  "lon": -4.02945,
  "nom": "Museo Sefardí (synagogue del Tránsito), Tolède",
  "adresse": "Calle Samuel Leví s/n, 45002 Toledo",
  "horaires": {
   "lun": "fermé",
   "mar": "9:30-20:00",
   "mer": "9:30-20:00",
   "jeu": "9:30-20:00",
   "ven": "9:30-20:00",
   "sam": "9:30-20:00",
   "dim": "10:00-15:00"
  },
  "aFaire": [
   "Train Avant depuis Madrid-Atocha : 34 min, environ un départ par heure le samedi (renfe.com)",
   "Gratuit le samedi dès 14 h et le dimanche"
  ]
 },
 "nike-serrano-19": {
  "lat": 40.42589,
  "lon": -3.68794,
  "nom": "Nike Store Madrid Serrano",
  "adresse": "Calle de Serrano 19, 28001 Madrid",
  "horaires": {
   "lun": "10:00-21:00",
   "mar": "10:00-21:00",
   "mer": "10:00-21:00",
   "jeu": "10:00-21:00",
   "ven": "10:00-21:00",
   "sam": "10:00-21:00",
   "dim": "11:00-21:00"
  },
  "aFaire": [
   "La Zoom Vomero 5, runner rétro de la saison",
   "Paye avec un bon Cal.Travel : 10 % moins cher (déjà dans l’app, à confirmer)"
  ]
 },
 "plaza-de-oriente": {
  "lat": 40.41834,
  "lon": -3.7132,
  "nom": "Plaza de Oriente",
  "adresse": "Plaza de Oriente, 28013 Madrid",
  "horaires": null,
  "aFaire": [
   "Cadrer la statue équestre de Philippe IV avec le Palais Royal en fond",
   "Photographier les rangées de statues de rois dans les jardins"
  ]
 },
 "real-jardin-botanico": {
  "lat": 40.41237,
  "lon": -3.69215,
  "nom": "Real Jardín Botánico",
  "adresse": "Plaza de Murillo 2, 28014 Madrid",
  "horaires": {
   "lun": "10:00-17:30",
   "mar": "10:00-17:30",
   "mer": "10:00-17:30",
   "jeu": "10:00-17:30",
   "ven": "10:00-17:30",
   "sam": "10:00-17:30",
   "dim": "10:00-17:30"
  },
  "aFaire": [
   "Parcourir les terrasses et les serres",
   "Voir les expositions du pavillon Villanueva (supplément 2-5 €)"
  ]
 },
 "scuffers-fuencarral-74": {
  "lat": 40.42511,
  "lon": -3.70074,
  "nom": "Scuffers Fuencarral",
  "adresse": "Calle de Fuencarral 74, 28004 Madrid",
  "horaires": {
   "lun": "11:00-21:00",
   "mar": "11:00-21:00",
   "mer": "11:00-21:00",
   "jeu": "11:00-21:00",
   "ven": "11:00-21:00",
   "sam": "11:00-21:00",
   "dim": "12:00-20:00"
  },
  "aFaire": [
   "Les sweats à capuche et les mailles de la marque",
   "Les accessoires : bonnets, casquettes, gants en cuir"
  ]
 },
 "santa-maria-la-blanca-toledo": {
  "lat": 39.8569584,
  "lon": -4.0302862,
  "nom": "Synagogue Santa María la Blanca, Tolède",
  "adresse": "Calle de los Reyes Católicos 4, 45002 Toledo",
  "horaires": {
   "lun": "10:00-17:45",
   "mar": "10:00-17:45",
   "mer": "10:00-17:45",
   "jeu": "10:00-17:45",
   "ven": "10:00-17:45",
   "sam": "10:00-17:45",
   "dim": "10:00-17:45"
  },
  "aFaire": [
   "Les 32 chapiteaux en pierre calcaire",
   "Le Museo Sefardí est à 2 min à pied"
  ]
 },
 "templo-de-debod": {
  "lat": 40.42407,
  "lon": -3.71761,
  "nom": "Templo de Debod",
  "adresse": "Calle de Ferraz 1, 28008 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "10:00-20:00",
   "mer": "10:00-20:00",
   "jeu": "10:00-20:00",
   "ven": "10:00-20:00",
   "sam": "10:00-20:00",
   "dim": "10:00-20:00"
  },
  "aFaire": [
   "Coucher de soleil depuis les jardins (vers 17:45 mi-décembre)",
   "Visite de l'intérieur (réservation)"
  ]
 },
 "toma-cafe": {
  "lat": 40.42648,
  "lon": -3.70581,
  "nom": "Toma Café",
  "adresse": "Calle de la Palma 49, 28004 Madrid",
  "horaires": {
   "lun": "8:30-19:30",
   "mar": "8:30-19:30",
   "mer": "8:30-19:30",
   "jeu": "8:30-19:30",
   "ven": "8:30-19:30",
   "sam": "9:30-19:30",
   "dim": "10:00-18:00"
  },
  "aFaire": [
   "Café de spécialité",
   "Brunch"
  ]
 },
 "you-and-me": {
  "lat": 40.42158,
  "lon": -3.69858,
  "nom": "You&Me",
  "adresse": "Calle de San Bartolomé 6, 28004 Madrid",
  "horaires": {
   "lun": "20:00-3:00",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "20:00-3:30",
   "sam": "18:00-3:30",
   "dim": "17:00-3:00"
  },
  "aFaire": [
   "Cocktails XXL en début de soirée",
   "Pop avec DJ"
  ]
 },
 "bimba-y-lola-serrano-22": {
  "lat": 40.42351,
  "lon": -3.688,
  "nom": "Bimba y Lola Serrano",
  "adresse": "Calle de Serrano 22, 28001 Madrid",
  "horaires": {
   "lun": "10:00-20:30",
   "mar": "12:00-20:00",
   "mer": "10:00-20:30",
   "jeu": "10:00-20:30",
   "ven": "10:00-20:30",
   "sam": "10:00-20:30",
   "dim": "12:00-20:00"
  },
  "aFaire": [
   "Sacs et accessoires de la marque"
  ]
 },
 "la-sixta": {
  "lat": 40.40919,
  "lon": -3.71139,
  "nom": "La Sixta",
  "adresse": "Calle de Calatrava 15, 28005 Madrid",
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "21:00-3:00",
   "ven": "21:00-3:30",
   "sam": "20:00-3:30",
   "dim": "17:00-24:00"
  },
  "aFaire": []
 },
 "zahara-zaharavelite-sala-villanos": {
  "lat": 40.40394,
  "lon": -3.7,
  "nom": "Sala Villanos",
  "adresse": "Calle de Bernardino Obregón 18, 28012 Madrid"
 },
 "raphael-raphaelisimo-movistar-arena": {
  "lat": 40.42386,
  "lon": -3.67179,
  "nom": "Movistar Arena",
  "adresse": "Avenida de Felipe II s/n, 28009 Madrid"
 },
 "melendi-movistar-arena": {
  "lat": 40.42386,
  "lon": -3.67179,
  "nom": "Movistar Arena",
  "adresse": "Avenida de Felipe II s/n, 28009 Madrid"
 },
 "mercado-navidad-plaza-mayor": {
  "lat": 40.41539,
  "lon": -3.707,
  "nom": "Plaza Mayor",
  "adresse": "Plaza Mayor, 28012 Madrid"
 },
 "navibus-bus-luces-navidad": {
  "lat": 40.4121,
  "lon": -3.68901,
  "nom": "Départ Calle de Alfonso XII, entre les nos 52 et 54 (face au Retiro)",
  "adresse": "Calle de Alfonso XII 52, 28014 Madrid"
 },
 "nacion-funk-sabatini": {
  "lat": 40.42056,
  "lon": -3.71398,
  "nom": "Jardines de Sabatini",
  "adresse": "Calle de Bailén 2, 28013 Madrid"
 }
};

/** Bars et clubs vérifiés, pour « ce soir autour de toi ». */
export const NUIT: { id: string; nom: string; lat: number; lon: number; horaires: Horaires; lgbt: boolean }[] = [
 {
  "id": "ll-show-bar",
  "nom": "LL Show Bar",
  "lat": 40.42234,
  "lon": -3.69884,
  "horaires": {
   "lun": "22:00-3:00",
   "mar": "22:00-3:00",
   "mer": "22:00-3:00",
   "jeu": "22:00-3:00",
   "ven": "22:00-3:30",
   "sam": "19:00-3:30",
   "dim": "22:00-3:00"
  },
  "lgbt": true
 },
 {
  "id": "salmon-guru",
  "nom": "Salmon Guru",
  "lat": 40.4149,
  "lon": -3.69953,
  "horaires": {
   "lun": "16:00-2:00",
   "mar": "16:00-2:00",
   "mer": "16:00-2:00",
   "jeu": "16:00-2:00",
   "ven": "16:00-2:30",
   "sam": "16:00-2:30",
   "dim": "16:00-2:00"
  },
  "lgbt": false
 },
 {
  "id": "yass-party-sala-but",
  "nom": "YASS! Party à la Sala BUT",
  "lat": 40.42702,
  "lon": -3.69971,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "23:59-6:00",
   "sam": "fermé",
   "dim": "fermé"
  },
  "lgbt": true
 },
 {
  "id": "azotea-circulo-de-bellas-artes",
  "nom": "Azotea del Círculo de Bellas Artes",
  "lat": 40.41872,
  "lon": -3.69608,
  "horaires": {
   "lun": "10:00-01:30",
   "mar": "10:00-01:30",
   "mer": "10:00-01:30",
   "jeu": "10:00-01:30",
   "ven": "10:00-02:00",
   "sam": "10:00-02:00",
   "dim": "10:00-01:30"
  },
  "lgbt": false
 },
 {
  "id": "bar-cock",
  "nom": "Bar Cock",
  "lat": 40.41989,
  "lon": -3.6988,
  "horaires": {
   "lun": null,
   "mar": "19:00-3:00",
   "mer": "19:00-3:00",
   "jeu": "19:00-3:00",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": null
  },
  "lgbt": false
 },
 {
  "id": "barbanarama",
  "nom": "Barbanarama",
  "lat": 40.42173,
  "lon": -3.69849,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "21:00-3:00",
   "ven": "20:00-3:30",
   "sam": "20:00-3:30",
   "dim": "fermé"
  },
  "lgbt": true
 },
 {
  "id": "dlro-live-ex-delirio",
  "nom": "DLRO Live (ex-Delirio)",
  "lat": 40.42489,
  "lon": -3.69689,
  "horaires": {
   "lun": "0:00-5:30",
   "mar": "0:00-5:30",
   "mer": "0:00-5:30",
   "jeu": "0:00-5:30",
   "ven": "0:00-6:00",
   "sam": "0:00-6:00",
   "dim": "0:00-5:30"
  },
  "lgbt": true
 },
 {
  "id": "fulanita-de-tal",
  "nom": "Fulanita de Tal",
  "lat": 40.42465,
  "lon": -3.69647,
  "horaires": {
   "lun": null,
   "mar": null,
   "mer": null,
   "jeu": "22:00-3:30",
   "ven": "22:00-3:30",
   "sam": "22:00-3:30",
   "dim": "22:00-3:30"
  },
  "lgbt": true
 },
 {
  "id": "la-lulu-showbar",
  "nom": "La Lulú Showbar",
  "lat": 40.42195,
  "lon": -3.69902,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "21:30-3:00",
   "jeu": "21:30-3:00",
   "ven": "21:30-3:30",
   "sam": "21:30-3:30",
   "dim": "21:30-3:00"
  },
  "lgbt": true
 },
 {
  "id": "la-venencia",
  "nom": "La Venencia",
  "lat": 40.41579,
  "lon": -3.69957,
  "horaires": {
   "lun": "12:30-15:30, 19:30-24:00",
   "mar": "12:30-15:30, 19:30-24:00",
   "mer": "12:30-15:30, 19:30-24:00",
   "jeu": "12:30-15:30, 19:30-24:00",
   "ven": "12:30-15:30, 19:30-24:00",
   "sam": "12:30-15:30, 19:30-24:00",
   "dim": "12:30-15:30, 19:30-24:00"
  },
  "lgbt": false
 },
 {
  "id": "long-play",
  "nom": "Long Play",
  "lat": 40.42115,
  "lon": -3.69982,
  "horaires": {
   "lun": "23:00-6:00",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "23:00-6:00",
   "sam": "23:00-6:00",
   "dim": "23:00-6:00"
  },
  "lgbt": true
 },
 {
  "id": "why-not",
  "nom": "Why Not?",
  "lat": 40.42171,
  "lon": -3.69862,
  "horaires": {
   "lun": "22:00-3:30",
   "mar": "22:00-3:30",
   "mer": "22:00-3:30",
   "jeu": "22:00-3:30",
   "ven": "22:00-3:30",
   "sam": "22:00-3:30",
   "dim": "22:00-3:30"
  },
  "lgbt": true
 },
 {
  "id": "1862-dry-bar",
  "nom": "1862 Dry Bar",
  "lat": 40.42414,
  "lon": -3.70651,
  "horaires": {
   "lun": "16:00-2:00",
   "mar": "16:00-2:00",
   "mer": "16:00-2:00",
   "jeu": "16:00-2:00",
   "ven": "16:00-2:30",
   "sam": "15:00-2:30",
   "dim": "15:00-2:00"
  },
  "lgbt": false
 },
 {
  "id": "angelita",
  "nom": "Angelita (bar à cocktails du sous-sol)",
  "lat": 40.42035,
  "lon": -3.70037,
  "horaires": {
   "lun": "17:30-2:00",
   "mar": "17:30-2:00",
   "mer": "17:30-2:00",
   "jeu": "17:30-2:00",
   "ven": "17:30-2:30",
   "sam": "fermé",
   "dim": "fermé"
  },
  "lgbt": false
 },
 {
  "id": "bears-bar",
  "nom": "Bears Bar",
  "lat": 40.4219,
  "lon": -3.69905,
  "horaires": {
   "lun": "19:00-1:00",
   "mar": "19:00-2:00",
   "mer": "19:00-2:00",
   "jeu": "19:00-2:00",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": "19:00-2:00"
  },
  "lgbt": true
 },
 {
  "id": "black-and-white",
  "nom": "Black & White",
  "lat": 40.42262,
  "lon": -3.69675,
  "horaires": {
   "lun": "0:00-5:30",
   "mar": "0:00-5:30",
   "mer": "0:00-5:30",
   "jeu": "0:00-5:30",
   "ven": "0:00-6:00",
   "sam": "0:00-6:00",
   "dim": "0:00-5:30"
  },
  "lgbt": true
 },
 {
  "id": "casa-camacho",
  "nom": "Casa Camacho",
  "lat": 40.42563,
  "lon": -3.70383,
  "horaires": {
   "lun": "12:30-2:00",
   "mar": "fermé",
   "mer": "12:30-2:00",
   "jeu": "12:30-2:00",
   "ven": "12:30-2:00",
   "sam": "12:30-2:00",
   "dim": "9:00-17:00"
  },
  "lgbt": false
 },
 {
  "id": "del-diego",
  "nom": "Del Diego Cocktail Bar",
  "lat": 40.42002,
  "lon": -3.69922,
  "horaires": {
   "lun": "19:00-3:00",
   "mar": "19:00-3:00",
   "mer": "19:00-3:00",
   "jeu": "19:00-3:00",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": "fermé"
  },
  "lgbt": false
 },
 {
  "id": "diverzo",
  "nom": "Diverzo",
  "lat": 40.42324,
  "lon": -3.69841,
  "horaires": {
   "lun": "21:00-3:00",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "16:00-3:30",
   "sam": "16:00-3:30",
   "dim": "20:00-3:00"
  },
  "lgbt": true
 },
 {
  "id": "el-12-club",
  "nom": "El 12 Club",
  "lat": 40.42078,
  "lon": -3.70017,
  "horaires": {
   "lun": "19:00-3:00",
   "mar": "19:00-3:00",
   "mer": "19:00-3:00",
   "jeu": "19:00-3:00",
   "ven": "18:00-3:00",
   "sam": "18:00-3:00",
   "dim": "18:00-3:00"
  },
  "lgbt": true
 },
 {
  "id": "escape-fluide",
  "nom": "Escape (Fluide Escape)",
  "lat": 40.42296,
  "lon": -3.69725,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "fermé",
   "ven": "22:00-24:00",
   "sam": "0:00-6:00, 22:00-24:00",
   "dim": "0:00-6:00"
  },
  "lgbt": true
 },
 {
  "id": "la-catorce-sky-bar",
  "nom": "La Catorce Sky Bar",
  "lat": 40.41976,
  "lon": -3.69916,
  "horaires": {
   "lun": "13:00-0:00",
   "mar": "13:00-0:00",
   "mer": "13:00-0:00",
   "jeu": "13:00-0:00",
   "ven": "13:00-0:00",
   "sam": "13:00-0:00",
   "dim": "13:00-0:00"
  },
  "lgbt": false
 },
 {
  "id": "la-kama-cafe",
  "nom": "La Kama Café",
  "lat": 40.42278,
  "lon": -3.69936,
  "horaires": {
   "lun": "9:00-2:00",
   "mar": "9:00-2:00",
   "mer": "9:00-2:00",
   "jeu": "9:00-2:30",
   "ven": "9:00-2:30",
   "sam": "9:00-2:30",
   "dim": "9:00-2:00"
  },
  "lgbt": true
 },
 {
  "id": "la-mari-queen",
  "nom": "La Mari Queen",
  "lat": 40.42095,
  "lon": -3.6981,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "23:00-4:00",
   "jeu": "23:00-4:00",
   "ven": "23:00-5:00",
   "sam": "23:00-5:00",
   "dim": "23:00-4:00"
  },
  "lgbt": true
 },
 {
  "id": "la-sastreria",
  "nom": "La Sastrería",
  "lat": 40.42265,
  "lon": -3.69947,
  "horaires": {
   "lun": "18:00-3:00",
   "mar": "18:00-3:00",
   "mer": "18:00-4:00",
   "jeu": "18:00-6:00",
   "ven": "17:30-6:00",
   "sam": "17:30-6:00",
   "dim": "15:00-4:00"
  },
  "lgbt": true
 },
 {
  "id": "lovo-cocktail-bar",
  "nom": "Lovo Cocktail Bar",
  "lat": 40.41501,
  "lon": -3.69961,
  "horaires": {
   "lun": "17:00-5:00",
   "mar": "17:00-5:00",
   "mer": "17:00-5:00",
   "jeu": "17:00-5:00",
   "ven": "17:00-6:00",
   "sam": "17:00-6:00",
   "dim": "17:00-5:00"
  },
  "lgbt": false
 },
 {
  "id": "macera-taller-bar",
  "nom": "Macera Taller Bar",
  "lat": 40.42617,
  "lon": -3.69808,
  "horaires": {
   "lun": "19:00-1:00",
   "mar": "19:00-2:00",
   "mer": "19:00-2:00",
   "jeu": "19:00-2:30",
   "ven": "17:00-3:30",
   "sam": "17:00-3:30",
   "dim": "19:00-1:00"
  },
  "lgbt": false
 },
 {
  "id": "taberna-angel-sierra",
  "nom": "Taberna de Ángel Sierra",
  "lat": 40.42302,
  "lon": -3.69746,
  "horaires": {
   "lun": "12:00-2:30",
   "mar": "12:00-2:30",
   "mer": "12:00-2:30",
   "jeu": "12:00-2:30",
   "ven": "12:00-2:30",
   "sam": "12:00-2:30",
   "dim": "12:00-1:00"
  },
  "lgbt": false
 },
 {
  "id": "thick-madrid",
  "nom": "THICK Madrid",
  "lat": 40.42152,
  "lon": -3.69891,
  "horaires": {
   "lun": "fermé",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "20:00-3:30",
   "sam": "20:00-3:30",
   "dim": "fermé"
  },
  "lgbt": true
 },
 {
  "id": "viva-madrid",
  "nom": "Viva Madrid",
  "lat": 40.41526,
  "lon": -3.69982,
  "horaires": {
   "lun": "12:00-2:00",
   "mar": "12:00-2:00",
   "mer": "12:00-2:00",
   "jeu": "12:00-2:00",
   "ven": "12:00-2:30",
   "sam": "12:00-2:30",
   "dim": "12:00-2:00"
  },
  "lgbt": false
 },
 {
  "id": "you-and-me",
  "nom": "You&Me",
  "lat": 40.42158,
  "lon": -3.69858,
  "horaires": {
   "lun": "20:00-3:00",
   "mar": "20:00-3:00",
   "mer": "20:00-3:00",
   "jeu": "20:00-3:00",
   "ven": "20:00-3:30",
   "sam": "18:00-3:30",
   "dim": "17:00-3:00"
  },
  "lgbt": true
 },
 {
  "id": "baranoa",
  "nom": "Baranoa",
  "lat": 40.42304,
  "lon": -3.69834,
  "horaires": {
   "lun": "21:00-3:00",
   "mar": "21:00-3:00",
   "mer": "21:00-3:00",
   "jeu": "19:00-3:30",
   "ven": "19:00-3:30",
   "sam": "19:00-3:30",
   "dim": "19:00-3:00"
  },
  "lgbt": true
 },
 {
  "id": "la-sixta",
  "nom": "La Sixta",
  "lat": 40.40919,
  "lon": -3.71139,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "fermé",
   "jeu": "21:00-3:00",
   "ven": "21:00-3:30",
   "sam": "20:00-3:30",
   "dim": "17:00-24:00"
  },
  "lgbt": true
 },
 {
  "id": "las-primas",
  "nom": "Las Primas",
  "lat": 40.42874,
  "lon": -3.70459,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "22:30-3:00",
   "jeu": "22:30-3:00",
   "ven": "21:30-4:00",
   "sam": "21:30-4:00",
   "dim": "21:30-3:00"
  },
  "lgbt": true
 },
 {
  "id": "picalagartos-sky-bar",
  "nom": "Picalagartos Sky Bar (NH Collection Gran Vía)",
  "lat": 40.41975,
  "lon": -3.70135,
  "horaires": {
   "lun": "10:00-0:30",
   "mar": "10:00-0:30",
   "mer": "10:00-0:30",
   "jeu": "10:00-0:30",
   "ven": "10:00-1:30",
   "sam": "10:00-1:30",
   "dim": "10:00-0:30"
  },
  "lgbt": false
 },
 {
  "id": "studio-54",
  "nom": "Studio 54",
  "lat": 40.42101,
  "lon": -3.69827,
  "horaires": {
   "lun": "fermé",
   "mar": "fermé",
   "mer": "19:30-3:30",
   "jeu": "19:30-3:30",
   "ven": "19:30-3:30",
   "sam": "19:30-3:30",
   "dim": "19:30-3:30"
  },
  "lgbt": true
 }
];
