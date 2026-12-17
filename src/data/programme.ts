// Le programme jour par jour. Chaque jour prend la couleur de la ligne de métro qui le sert.
// Horaires des lieux et des événements : voir data/lieux.ts et data/agenda.ts (sources et dates).
// Une étape « aConfirmer » attend encore une source actuelle ; l'app l'affiche comme telle.
import type { Etape, Jour, Variante } from './types';

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const trajet = (de: string, a: string, mode: 'transit' | 'driving') =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(de)}&destination=${encodeURIComponent(a)}&travelmode=${mode}`;
const NBSP = ' ';

// Les quatre étapes du voyage aller, communes aux deux soirées du 17.
const ARRIVEE: Etape[] = [
  { id: 'j1-ben-gurion', heure: '13:05', fuseau: 'Asia/Jerusalem', titre: 'Ben Gurion, terminal 3', detail: '3 h avant le décollage, comme le conseille l’aéroport', vers: 'ligne', lien: maps('Ben Gurion Airport Terminal 3') },
  { id: 'j1-decollage', heure: '16:05', fuseau: 'Asia/Jerusalem', titre: 'Décollage du vol UX1302', detail: `5${NBSP}h${NBSP}25 de vol, direct`, vers: 'vol' },
  { id: 'j1-barajas', heure: '20:30', titre: 'Madrid-Barajas, terminal 1', detail: 'Contrôle des passeports, puis bagages', vers: 'ligne', lien: maps('Aeropuerto Adolfo Suárez Madrid-Barajas Terminal 1') },
  { id: 'j1-bus', heure: '21:30', titre: 'Bus Exprés jusqu’à Cibeles', detail: `5${NBSP}€, environ 30${NBSP}min, puis 8${NBSP}min à pied. Taxi${NBSP}: 33${NBSP}€ fixe`, vers: 'pied', lien: trajet('Aeropuerto Madrid-Barajas Terminal 1', 'Calle de Alcalá 19, Madrid', 'transit') },
];

// La YASS du vendredi, commune aux trois journées du 18 (cochée dans l'une, cochée dans les autres).
const YASS: Etape = { id: 'j2-yass', heure: '00:15', titre: 'YASS! Party', detail: 'Sala But, de 0 h 15 à 6 h, dès 14 € en prévente', evenementId: 'yass-party-sala-but', vers: null };

// Les autres journées possibles. Chaque lieu est ouvert à l'heure dite (contrôle : node outils/controle-programme.mjs).
const J1_TOUT_PRES: Variante = {
  id: 'tout-pres', nom: 'Tout près', idee: 'Un premier soir doux : tapas, Plaza Mayor la nuit et churros, à pied de l’hôtel',
  etapes: [
    ...ARRIVEE,
    { id: 'j1t-san-miguel', heure: '22:30', titre: 'Tapas au Mercado de San Miguel', detail: 'Ouvert jusqu’à minuit le jeudi, à 12 min à pied de l’hôtel', lieuId: 'mercado-de-san-miguel', vers: 'pied' },
    { id: 'j1t-plaza-mayor', heure: '23:30', titre: 'La Plaza Mayor la nuit', detail: 'Juste à côté du marché', lieuId: 'plaza-mayor', vers: 'pied' },
    { id: 'j1t-churros', heure: '23:45', titre: 'Churros à la Chocolatería San Ginés', detail: 'Ouverte toute la nuit du jeudi au dimanche, à 9 min de l’hôtel', lieuId: 'chocolateria-san-gines', vers: null },
  ],
};

// L'ancien vendredi (Gran Vía, marché de Noël, Zahara) : gardé en variante, la grosse journée shopping est devenue le prévu.
const J2_GRANVIA: Variante = {
  id: 'gran-via', nom: 'Gran Vía', idee: 'Gran Vía et Plaza de España, le marché de Noël, puis YASS!',
  etapes: [
      { id: 'j2g-zara', heure: '10:30', titre: 'Zara, Gran Vía 34', detail: 'Le grand Zara de la Gran Vía, de 10 h à 22 h', lieuId: 'zara-gran-via-34', vers: 'pied' },
      { id: 'j2g-inditex', heure: '11:30', titre: 'Primark et le groupe Inditex', detail: 'Primark au 32, Bershka au 25, Stradivarius au 30', lieuId: 'primark-gran-via-32', passePar: ['bershka-gran-via-25', 'stradivarius-gran-via-30'], vers: 'pied' },
      { id: 'j2g-zara-espana', heure: '13:00', titre: 'Zara, Plaza de España', detail: 'Le plus grand Zara de la ville', lieuId: 'zara-plaza-de-espana-19', vers: 'pied' },
      { id: 'j2g-dejeuner', heure: '14:30', titre: 'Déjeuner au Mercado de San Antón', detail: 'Le marché de Chueca, comptoirs et terrasse', lieuId: 'mercado-de-san-anton', vers: 'pied' },
      { id: 'j2g-pause', heure: '16:30', titre: 'Pause à l’hôtel', detail: 'Les magasins ne ferment pas, toi si', vers: 'pied' },
      { id: 'j2g-lumieres', heure: '18:00', titre: 'Illuminations et marché de Noël', detail: 'Plaza Mayor, marché ouvert jusqu’à 22 h le vendredi', evenementId: 'mercado-navidad-plaza-mayor', vers: 'pied' },
      { id: 'j2g-zahara', heure: '20:30', titre: 'Zahara, ZAHARAVE:lite', detail: 'Sala Villanos, portes à 20 h, dès 27,50 €', evenementId: 'zahara-zaharavelite-sala-villanos', vers: 'ligne', option: true },
      { id: 'j2g-diner', heure: '22:45', titre: 'Dîner à la Taberna La Carmencita', detail: 'Chueca, cuisine jusqu’à 1 h le vendredi', lieuId: 'taberna-la-carmencita', vers: 'pied' },
    YASS,
  ],
};

const J2_MALASANA: Variante = {
  id: 'malasana', nom: 'Malasaña', idee: 'Cafés, créateurs et cuisine saine, puis la YASS',
  etapes: [
    { id: 'j2m-toma', heure: '10:00', titre: 'Café chez Toma Café', detail: 'Café de spécialité et brunch', lieuId: 'toma-cafe', vers: 'pied' },
    { id: 'j2m-fuencarral', heure: '11:00', titre: 'Rue de Fuencarral', detail: 'Du Zara au 126, en descendant vers la Gran Vía', lieuId: 'zara-fuencarral-126', vers: 'pied' },
    { id: 'j2m-moderno', heure: '12:30', titre: 'El Moderno, concept store', detail: 'Déco, papeterie et cadeaux de créateurs locaux', lieuId: 'el-moderno-concept-store', vers: 'pied' },
    { id: 'j2m-dejeuner', heure: '13:30', titre: 'Déjeuner végétal chez Vega', detail: 'Produits annoncés 100 % ecológico, à 3 min d’El Moderno', lieuId: 'vega-luna', vers: 'pied' },
    { id: 'j2m-fnac', heure: '15:30', titre: 'Fnac Callao', detail: 'Livres, musique, high-tech, et des terrasses en haut', lieuId: 'fnac-callao', vers: 'pied' },
    { id: 'j2m-pause', heure: '16:30', titre: 'Pause à l’hôtel', detail: 'À 7 min à pied', vers: 'pied' },
    { id: 'j2m-lumieres', heure: '18:00', titre: 'Les illuminations de Carretas', detail: 'La nouveauté de 2026, à deux pas de Sol ; allumage à 18 h', lieuId: 'luces-carretas-espoz-y-mina', vers: 'pied' },
    { id: 'j2m-diner', heure: '21:00', titre: 'Dîner à la Casa Macareno', detail: 'Malasaña, cuisine tard', lieuId: 'casa-macareno', vers: 'pied' },
    { id: 'j2m-verre', heure: '23:00', titre: 'Cocktail au 1862 Dry Bar', detail: 'Les grands classiques, à 10 min de la YASS', lieuId: '1862-dry-bar', vers: 'pied' },
    YASS,
  ],
};

const J2_PHOTOS: Variante = {
  id: 'photos', nom: 'Photos', idee: 'Les plus belles images de Madrid, du palais aux illuminations, puis la YASS',
  etapes: [
    { id: 'j2p-debod', heure: '10:00', titre: 'Templo de Debod', detail: 'Le temple égyptien, calme le matin', lieuId: 'templo-de-debod', vers: 'pied' },
    { id: 'j2p-sabatini', heure: '11:00', titre: 'Jardins de Sabatini', detail: 'La façade nord du Palais royal', lieuId: 'jardines-de-sabatini', vers: 'pied' },
    { id: 'j2p-oriente', heure: '11:30', titre: 'Plaza de Oriente', detail: 'Le palais et les statues des rois', lieuId: 'plaza-de-oriente', vers: 'pied' },
    { id: 'j2p-dejeuner', heure: '12:30', titre: 'Déjeuner au Mercado de San Miguel', detail: 'Tapas au comptoir', lieuId: 'mercado-de-san-miguel', vers: 'pied' },
    { id: 'j2p-metropolis', heure: '14:30', titre: 'L’Edificio Metrópolis', detail: 'La coupole dorée, à l’angle de la Gran Vía et d’Alcalá', lieuId: 'edificio-metropolis-gran-via', vers: 'pied' },
    { id: 'j2p-centrocentro', heure: '15:15', titre: 'Mirador de CentroCentro', detail: 'La vue à 360° sur Cibeles ; 88 marches depuis le 6e étage', lieuId: 'centrocentro-mirador', vers: 'pied' },
    { id: 'j2p-callao', heure: '17:15', titre: 'Coucher de soleil depuis El Corte Inglés de Callao', detail: 'La Gourmet Experience, vue sur la Gran Vía et le Palais royal', lieuId: 'el-corte-ingles-callao-gourmet-experience', vers: 'pied' },
    { id: 'j2p-cibeles', heure: '18:15', titre: 'Cibeles illuminée', detail: 'Le grand sapin et la façade du palais en lumières', lieuId: 'palacio-de-cibeles-cibeles', vers: 'pied' },
    { id: 'j2p-pause', heure: '18:45', titre: 'Pause à l’hôtel', detail: 'À 10 min à pied de Cibeles', vers: 'pied' },
    { id: 'j2p-diner', heure: '21:00', titre: 'Dîner à la Sidrería El Tigre', detail: 'Chaque boisson arrive avec des tapas', lieuId: 'sidreria-el-tigre', vers: 'pied' },
    YASS,
  ],
};

const J3_TOLEDE: Variante = {
  id: 'tolede', nom: 'Tolède', idee: 'L’ancien quartier juif de Tolède en train, puis la nuit à Chueca',
  etapes: [
    { id: 'j3t-atocha', heure: '09:15', titre: 'Train Avant pour Tolède', detail: 'Gare d’Atocha à 9 h 15, à Tolède à 9 h 49 ; dès 13,90 € l’aller sur renfe.com', vers: 'ligne', lien: maps('Estación de Madrid Puerta de Atocha') },
    { id: 'j3t-blanca', heure: '10:15', titre: 'Synagogue Santa María la Blanca', detail: 'Les arcs blancs et les 32 chapiteaux sculptés ; 4 €', lieuId: 'santa-maria-la-blanca-toledo', vers: 'pied' },
    { id: 'j3t-sefardi', heure: '14:00', titre: 'Museo Sefardí, synagogue del Tránsito', detail: 'Gratuit le samedi dès 14 h ; déjeune avant dans la vieille ville', lieuId: 'museo-sefardi-toledo', vers: 'ligne' },
    { id: 'j3t-retour', heure: '16:25', titre: 'Train du retour', detail: 'Départ de Tolède à 16 h 25, à Atocha à 16 h 59', vers: 'ligne', lien: maps('Estación de Toledo') },
    { id: 'j3t-pause', heure: '17:30', titre: 'Pause à l’hôtel', detail: 'Atocha est à 20 min à pied, ou ligne 1', vers: 'pied' },
    { id: 'j3t-diner', heure: '21:00', titre: 'Dîner à la Bodega de la Ardosa', detail: 'Tortilla et vermouth', lieuId: 'bodega-de-la-ardosa', vers: 'pied' },
    { id: 'j3t-barbanarama', heure: '23:30', titre: 'Barbanarama', detail: 'Bar gay pop, avec des shows de drag', lieuId: 'barbanarama', vers: 'pied' },
    { id: 'j3t-escape', heure: '01:00', titre: 'Escape', detail: 'Club queer de Chueca, ouvert jusqu’à 6 h', lieuId: 'escape-fluide', vers: null, option: true },
  ],
};

const J3_MUSEES: Variante = {
  id: 'musees', nom: 'Musées', idee: 'Reina Sofía, le Botánico, puis le Thyssen gratuit du samedi soir',
  etapes: [
    { id: 'j3m-reina', heure: '10:00', titre: 'Museo Reina Sofía', detail: 'Guernica en salle 206 ; 12 €', lieuId: 'museo-reina-sofia', vers: 'pied' },
    { id: 'j3m-dejeuner', heure: '13:00', titre: 'Déjeuner chez Casa Alberto', detail: 'Taverne de 1827, connue pour son rabo de toro', lieuId: 'casa-alberto', vers: 'pied' },
    { id: 'j3m-botanico', heure: '15:00', titre: 'Real Jardín Botánico', detail: 'Le jardin du XVIIIe siècle, à côté du Prado', lieuId: 'real-jardin-botanico', vers: 'pied' },
    { id: 'j3m-moyano', heure: '16:30', titre: 'Les bouquinistes de la Cuesta de Moyano', detail: 'Le long du Botánico, rouverts à 16 h 30', lieuId: 'cuesta-de-moyano', vers: 'pied' },
    { id: 'j3m-centrocentro', heure: '17:15', titre: 'Coucher de soleil au mirador de CentroCentro', detail: 'Vue à 360° sur Cibeles, soleil couché vers 17 h 50', lieuId: 'centrocentro-mirador', vers: 'pied' },
    { id: 'j3m-pause', heure: '18:30', titre: 'Pause à l’hôtel', detail: 'À 10 min à pied', vers: 'pied' },
    { id: 'j3m-thyssen', heure: '21:00', titre: 'Le Thyssen la nuit', detail: 'Gratuit de 21 h à 23 h le samedi', lieuId: 'museo-thyssen-bornemisza', vers: 'pied' },
    { id: 'j3m-salmon', heure: '23:15', titre: 'Cocktail au Salmon Guru', detail: 'Dans la liste des 50 meilleurs bars du monde', lieuId: 'salmon-guru', vers: 'pied' },
    { id: 'j3m-escape', heure: '00:45', titre: 'Escape', detail: 'Club queer de Chueca', lieuId: 'escape-fluide', vers: null, option: true },
  ],
};

const J4_ART: Variante = {
  id: 'art-gratuit', nom: 'Art gratuit', idee: 'Le Reina Sofía et le Prado gratuits du dimanche, puis les illuminations',
  etapes: [
    { id: 'j4a-rastro', heure: '09:30', titre: 'El Rastro', detail: 'Un tour avant les musées ; sac devant toi', lieuId: 'el-rastro', vers: 'pied' },
    { id: 'j4a-reina', heure: '12:30', titre: 'Museo Reina Sofía, gratuit', detail: 'De 12 h 30 à 14 h 30 ; billet gratuit à réserver en ligne', lieuId: 'museo-reina-sofia', vers: 'pied' },
    { id: 'j4a-dejeuner', heure: '14:45', titre: 'Déjeuner à la Taberna Tempranillo', detail: 'Vins et tapas sur la Cava Baja', lieuId: 'taberna-tempranillo', vers: 'pied' },
    { id: 'j4a-prado', heure: '16:45', titre: 'Museo del Prado, gratuit', detail: 'De 17 h à 19 h : arrive avant, la file est longue', lieuId: 'museo-del-prado', vers: 'pied' },
    { id: 'j4a-navibus', heure: '19:15', titre: 'Navibus, les illuminations en bus', detail: 'Départ face au Retiro, toutes les 15 min', evenementId: 'navibus-bus-luces-navidad', vers: 'pied' },
    { id: 'j4a-diner', heure: '21:00', titre: 'Dîner à la Taberna La Carmencita', detail: 'Chueca, ouverte le dimanche soir', lieuId: 'taberna-la-carmencita', vers: 'pied' },
    { id: 'j4a-verre', heure: '23:00', titre: 'Un verre au You & Me', detail: 'Bar pop de Chueca avec DJ', lieuId: 'you-and-me', vers: null },
  ],
};

const J4_PARCS: Variante = {
  id: 'parcs', nom: 'Parcs', idee: 'Brunch, Templo de Debod, jardins du palais, et un dîner casher',
  etapes: [
    { id: 'j4p-brunch', heure: '10:30', titre: 'Brunch au Federal Café', detail: 'Malasaña, brunch le week-end', lieuId: 'federal-cafe-comendadoras', vers: 'pied' },
    { id: 'j4p-debod', heure: '12:00', titre: 'Templo de Debod', detail: 'Le temple égyptien et la vue sur la Casa de Campo', lieuId: 'templo-de-debod', vers: 'pied' },
    { id: 'j4p-sabatini', heure: '13:00', titre: 'Jardins de Sabatini', detail: 'La façade nord du Palais royal', lieuId: 'jardines-de-sabatini', vers: 'pied' },
    { id: 'j4p-dejeuner', heure: '14:00', titre: 'Huevos rotos chez Casa Lucio', detail: 'Cava Baja ; réservation conseillée le week-end', lieuId: 'casa-lucio', vers: 'ligne' },
    { id: 'j4p-retiro', heure: '16:30', titre: 'Parc du Retiro', detail: 'Le Palacio de Cristal se voit de dehors (travaux jusqu’en 2027)', lieuId: 'parque-del-retiro', vers: 'pied' },
    { id: 'j4p-cibeles', heure: '18:00', titre: 'Cibeles illuminée', detail: 'Le grand sapin et la façade du palais en lumières', lieuId: 'palacio-de-cibeles-cibeles', vers: 'pied' },
    { id: 'j4p-diner', heure: '21:00', titre: 'Dîner casher au Fuego', detail: 'Grill de viande casher, en plein Chueca', lieuId: 'fuego-steakhouse-kosher', vers: 'pied' },
    { id: 'j4p-verre', heure: '23:00', titre: 'Un verre au Why Not', detail: 'Lieu historique de Chueca, pop et disco', lieuId: 'why-not', vers: null },
  ],
};

// L'ancien lundi (Thyssen, Serrano, Debod) : gardé en variante, le lundi gratuit est devenu le prévu.
const J5_SERRANO: Variante = {
  id: 'serrano', nom: 'Serrano', idee: 'Le Thyssen gratuit, la rue Serrano, le coucher de soleil au Templo de Debod',
  etapes: [
      { id: 'j5s-thyssen', heure: '12:00', titre: 'Museo Thyssen-Bornemisza', detail: 'Gratuit le lundi de 12 h à 16 h', lieuId: 'museo-thyssen-bornemisza', vers: 'pied' },
      { id: 'j5s-dejeuner', heure: '14:00', titre: 'Déjeuner à La Gloria de Montera', detail: 'Près de la Gran Vía', lieuId: 'la-gloria-de-montera', vers: 'ligne' },
      { id: 'j5s-serrano', heure: '15:30', titre: 'Shopping rue Serrano', detail: 'Bimba y Lola au 22, Camper au 24, Loewe au 34', lieuId: 'bimba-y-lola-serrano-22', passePar: ['camper-serrano-24', 'casa-loewe-serrano-34'], vers: 'ligne' },
      { id: 'j5s-debod', heure: '17:15', titre: 'Coucher de soleil au Templo de Debod', detail: 'Ligne 4 de Serrano à Argüelles ; intérieur fermé le lundi, jardins libres', lieuId: 'templo-de-debod', vers: 'ligne', exterieur: true },
      { id: 'j5s-melendi', heure: '20:30', titre: 'Melendi', detail: 'Movistar Arena, dès 44 €, peut-être complet', evenementId: 'melendi-movistar-arena', vers: null, option: true },
  ],
};

const J5_ROZAS: Variante = {
  id: 'las-rozas', nom: 'Las Rozas', idee: 'L’outlet Las Rozas Village le matin, Callao l’après-midi',
  etapes: [
    { id: 'j5r-bus', heure: '09:45', titre: 'Bus pour Las Rozas Village', detail: 'Lignes 625, 628 ou 629 depuis l’échangeur de Moncloa (ligne 3 depuis Sol), environ 30 min', vers: 'ligne', lien: maps('Intercambiador de Moncloa, Madrid') },
    { id: 'j5r-village', heure: '10:30', titre: 'Las Rozas Village', detail: 'Plus de 100 boutiques à prix d’outlet', lieuId: 'las-rozas-village', vers: 'ligne' },
    { id: 'j5r-retour', heure: '14:30', titre: 'Retour vers Madrid', detail: 'Bus 625, 628 ou 629 jusqu’à Moncloa, puis ligne 3 ; ou taxi, environ 35 €', vers: 'ligne' },
    { id: 'j5r-fnac', heure: '16:00', titre: 'Fnac Callao', detail: 'Livres, musique, high-tech', lieuId: 'fnac-callao', vers: 'pied' },
    { id: 'j5r-callao', heure: '17:15', titre: 'Coucher de soleil depuis El Corte Inglés de Callao', detail: 'La Gourmet Experience, vue sur la Gran Vía', lieuId: 'el-corte-ingles-callao-gourmet-experience', vers: 'pied' },
    { id: 'j5r-diner', heure: '20:30', titre: 'Dîner à la Casa Labra', detail: 'Morue panée et croquetas, au comptoir', lieuId: 'casa-labra', vers: null },
  ],
};

const J5_CLASSIQUES: Variante = {
  id: 'classiques', nom: 'Classiques', idee: 'Si tu n’as pas encore vu le palais et le Prado',
  etapes: [
    { id: 'j5c-palais', heure: '10:00', titre: 'Palacio Real', detail: '18 €, compter 1 h 30', lieuId: 'palacio-real-de-madrid', vers: 'pied' },
    { id: 'j5c-almudena', heure: '11:45', titre: 'Catedral de la Almudena', detail: 'En face du palais, entrée libre', lieuId: 'catedral-de-la-almudena', vers: 'pied' },
    { id: 'j5c-sabatini', heure: '12:30', titre: 'Jardins de Sabatini', detail: 'La façade nord du palais', lieuId: 'jardines-de-sabatini', vers: 'pied' },
    { id: 'j5c-calamares', heure: '13:15', titre: 'Bocadillo de calamares à La Campana', detail: 'Le sandwich aux calmars, près de la Plaza Mayor', lieuId: 'la-campana-calamares', vers: 'pied' },
    { id: 'j5c-prado', heure: '14:30', titre: 'Museo del Prado', detail: '15 €, ou gratuit de 18 h à 20 h', lieuId: 'museo-del-prado', vers: 'pied' },
    { id: 'j5c-azotea', heure: '17:15', titre: 'Coucher de soleil sur la terrasse du Círculo', detail: 'Soleil couché vers 17 h 50, 6 €', lieuId: 'azotea-circulo-de-bellas-artes', vers: 'pied' },
    { id: 'j5c-diner', heure: '20:30', titre: 'Huevos rotos chez Casa Lucio', detail: 'Cava Baja', lieuId: 'casa-lucio', vers: null },
  ],
};

// Les journées du guide Word du 9 décembre (vérifiées le 10 : lieux ouverts, horaires, adresses), au choix comme les autres.
const J2_GUIDE: Variante = {
  id: 'guide', nom: 'Guide', idee: 'Le programme de ton guide : shopping à l’ouverture, le Prado, puis drag et YASS',
  etapes: [
    { id: 'j2g-gran-via', heure: '10:00', titre: 'Shopping Gran Vía, Callao, Preciados', detail: 'À l’ouverture, le créneau le plus calme du séjour', lieuId: 'primark-gran-via-32', vers: 'pied' },
    { id: 'j2g-eme', heure: '12:30', titre: 'EME Studios, Fuencarral 47', detail: 'Puis tu remontes la rue de Fuencarral', lieuId: 'eme-studios-fuencarral-47', vers: 'pied' },
    { id: 'j2g-dejeuner', heure: '13:30', titre: 'Déjeuner chez Honest Greens', detail: 'Fuencarral 95, bols à composer', lieuId: 'honest-greens-fuencarral', vers: 'pied' },
    { id: 'j2g-pause', heure: '15:00', titre: 'Pause à l’hôtel', detail: 'Le temps de déposer les sacs', vers: 'pied' },
    { id: 'j2g-prado', heure: '16:00', titre: 'Museo del Prado', detail: '15 €, ou gratuit de 18 h à 20 h (files longues)', lieuId: 'museo-del-prado', vers: 'pied' },
    { id: 'j2g-diner', heure: '21:00', titre: 'Dîner chez Angelita', detail: 'Calle de la Reina 4, réserver', lieuId: 'angelita', vers: 'pied' },
    { id: 'j2g-ll', heure: '23:30', titre: 'Shows drag au LL Show Bar', detail: 'Rue Pelayo 11, les shows commencent vers 23 h 30', lieuId: 'll-show-bar', vers: 'pied' },
    YASS,
  ],
};

const J3_GUIDE: Variante = {
  id: 'guide', nom: 'Guide', idee: 'Le programme de ton guide : Madrid royal, cocido, sieste, puis la grosse nuit du samedi',
  etapes: [
    { id: 'j3g-palais', heure: '10:00', titre: 'Palacio Real', detail: '18 €, billet en ligne sur Patrimonio Nacional', lieuId: 'palacio-real-de-madrid', vers: 'pied' },
    { id: 'j3g-plaza-mayor', heure: '12:15', titre: 'Plaza Mayor et son marché de Noël', detail: 'Marché ouvert jusqu’à 22 h le samedi', lieuId: 'plaza-mayor', vers: 'pied' },
    { id: 'j3g-bola', heure: '13:30', titre: 'Cocido à la Taberna La Bola', detail: 'Calle de la Bola 5, réserver', lieuId: 'taberna-la-bola', vers: 'pied' },
    { id: 'j3g-sieste', heure: '15:30', titre: 'Sieste à l’hôtel', detail: 'Vu la nuit qui suit, ce n’est pas du luxe', vers: 'pied' },
    { id: 'j3g-azotea', heure: '17:30', titre: 'Coucher de soleil à l’Azotea del Círculo', detail: '6 €, à 5 min de l’hôtel ; les illuminations s’allument à 18 h', lieuId: 'azotea-circulo-de-bellas-artes', vers: 'pied' },
    { id: 'j3g-labra', heure: '20:30', titre: 'Tapas à la Casa Labra', detail: 'Bacalao et croquetas au comptoir, ferme à 22 h 30', lieuId: 'casa-labra', vers: 'pied' },
    { id: 'j3g-venencia', heure: '21:45', titre: 'Un jerez à La Venencia', detail: 'Pas de photos, pas de réservation', lieuId: 'la-venencia', vers: 'pied' },
    { id: 'j3g-chueca', heure: '23:00', titre: 'Les bars de Chueca', detail: 'La nuit la plus chargée de la semaine ; on commence au Diverzo', lieuId: 'diverzo', vers: 'pied' },
    { id: 'j3g-club', heure: '01:30', titre: 'Long Play', detail: 'Le club de la Plaza de Pedro Zerolo, jusqu’à 6 h', lieuId: 'long-play', vers: null },
  ],
};

const J4_GUIDE: Variante = {
  id: 'guide', nom: 'Guide', idee: 'Le programme de ton guide : le Rastro, Casa Lucio, puis un dimanche tranquille à Chueca',
  etapes: [
    { id: 'j4g-rastro', heure: '09:30', titre: 'El Rastro', detail: 'Arrive avant 10 h, avant la foule ; sac devant toi', lieuId: 'el-rastro', vers: 'pied' },
    { id: 'j4g-lucio', heure: '13:30', titre: 'Huevos estrellados chez Casa Lucio', detail: 'Cava Baja 35, réserver', lieuId: 'casa-lucio', vers: 'pied' },
    { id: 'j4g-sixta', heure: '17:00', titre: 'Un verre à La Sixta', detail: 'Le bar du dimanche de La Latina, ouvert à 17 h', lieuId: 'la-sixta', vers: 'pied' },
    { id: 'j4g-pause', heure: '18:30', titre: 'Pause à l’hôtel', detail: 'Ou du shopping : à Madrid, chaque magasin choisit d’ouvrir le dimanche (voir Boutiques)', vers: 'pied' },
    { id: 'j4g-bazaar', heure: '21:00', titre: 'Dîner chez Bazaar', detail: 'Chueca, ouvert jusqu’à 23 h le dimanche', lieuId: 'bazaar', vers: 'pied' },
    { id: 'j4g-sastreria', heure: '23:00', titre: 'Un verre à La Sastrería', detail: 'Bar gay de la rue Hortaleza, ouvert jusqu’à 4 h. Autre idée : Kabaret 3.0, la soirée du dimanche à la Sala Republik, si elle est annoncée pour le 20', lieuId: 'la-sastreria', vers: null },
  ],
};

const J5_GUIDE: Variante = {
  id: 'guide', nom: 'Guide', idee: 'Le programme de ton guide : Salamanca au calme, Fismuler, le Guernica, puis une soirée courte',
  etapes: [
    { id: 'j5g-serrano', heure: '10:00', titre: 'Shopping à Salamanca', detail: 'Rue Serrano et alentours, en semaine avant la ruée de Noël', lieuId: 'bimba-y-lola-serrano-22', vers: 'pied' },
    { id: 'j5g-fismuler', heure: '13:30', titre: 'Déjeuner chez Fismuler', detail: 'Escalope San Román et tarta de queso ; réserver au plus tôt', lieuId: 'fismuler', vers: 'ligne' },
    { id: 'j5g-reina', heure: '16:00', titre: 'Museo Reina Sofía', detail: 'Le Guernica ; 12 €, ouvert le lundi jusqu’à 21 h', lieuId: 'museo-reina-sofia', vers: 'pied' },
    { id: 'j5g-marche', heure: '18:30', titre: 'Derniers achats au marché de Noël', detail: 'Plaza Mayor, ouvert jusqu’à 21 h le lundi', evenementId: 'mercado-navidad-plaza-mayor', vers: 'pied' },
    { id: 'j5g-diner', heure: '20:30', titre: 'Dîner chez Angelita', detail: 'Ou chez Bazaar, Libertad 21 : les deux ouvrent le lundi', lieuId: 'angelita', vers: 'pied' },
    { id: 'j5g-hotel', heure: '22:30', titre: 'Retour à l’hôtel', detail: 'Valise et documents de détaxe prêts ; réveil à 4 h 15', vers: null },
  ],
};

export const PROGRAMME: Jour[] = [
  {
    numero: 1, date: '2026-12-17', titre: 'Arrivée et premier soir à Chueca', ligne: 'Ligne 8, celle de l’aéroport',
    nomPrevu: 'Chueca', variantes: [J1_TOUT_PRES],
    changementFuseau: { apres: 'j1-decollage', texte: 'À Madrid, une heure de moins' },
    etapes: [
      ...ARRIVEE,
      { id: 'j1-diner', heure: '22:30', titre: 'Dîner à la Bodega de la Ardosa', detail: 'Tortilla et vermouth, ouvert jusqu’à 2 h', lieuId: 'bodega-de-la-ardosa', vers: 'pied' },
      { id: 'j1-verre', heure: '00:30', titre: 'Premier verre au LL Show Bar', detail: 'Chueca, spectacle drag chaque soir', lieuId: 'll-show-bar', vers: null },
    ],
  },
  {
    numero: 2, date: '2026-12-18', titre: 'Grosse journée shopping, puis YASS!', ligne: 'Ligne 1, Gran Vía',
    nomPrevu: 'Shopping', variantes: [J2_GRANVIA, J2_MALASANA, J2_PHOTOS, J2_GUIDE],
    // Sa demande du 14/12 : l'outlet le matin, puis Fuencarral, Serrano, Gran Vía et Preciados jusqu'à la fermeture.
    // Horaires des boutiques : fiches Google Maps du 14/12 (recherche « Bons plans chaussures et petits prix »).
    etapes: [
      { id: 'j2-bus', heure: '09:15', titre: 'Bus pour Las Rozas Village', detail: 'Lignes 625, 628 ou 629 depuis l’échangeur de Moncloa (ligne 3 depuis Sol), environ 30 min', vers: 'ligne' },
      { id: 'j2-village', heure: '10:00', titre: 'Las Rozas Village', detail: 'Plus de 100 boutiques à prix d’outlet ; chez New Balance, 30 % de plus jusqu’au 26 décembre', lieuId: 'las-rozas-village', passePar: ['scuffers-las-rozas-village'], vers: 'ligne' },
      { id: 'j2-retour', heure: '13:00', titre: 'Retour vers Madrid', detail: 'Bus 625, 628 ou 629 jusqu’à Moncloa, puis ligne 3 jusqu’à Callao ; ou taxi, environ 35 €', vers: 'ligne' },
      { id: 'j2-dejeuner', heure: '14:00', titre: 'Déjeuner au Mercado de San Ildefonso', detail: 'Le marché à manger de Fuencarral, au 57', lieuId: 'mercado-de-san-ildefonso', vers: 'pied' },
      { id: 'j2-fuencarral', heure: '15:00', titre: 'Fuencarral : Scuffers, Morrison, EME Studios', detail: 'En descendant la rue : Scuffers au 74, Morrison au 55, EME Studios au 47, The North Face au 26, Levi’s au 24, New Balance au 23, Nude Project au 18 ; Carhartt WIP est plus haut, au 90', lieuId: 'scuffers-fuencarral-74', passePar: ['morrison-fuencarral-55', 'eme-studios-fuencarral-47', 'the-north-face-fuencarral-26', 'levis-fuencarral-24', 'new-balance-fuencarral-23', 'nude-project-fuencarral-18', 'carhartt-wip-fuencarral-90'], vers: 'pied' },
      { id: 'j2-sneakers', heure: '16:15', titre: 'Footdistrict, puis Foot Locker', detail: 'Les sneakers pointues de la calle de Valverde 35 (jusqu’à 20 h), puis Foot Locker au 4 de Fuencarral', lieuId: 'footdistrict-valverde-35', passePar: ['foot-locker-fuencarral-4'], vers: 'ligne' },
      { id: 'j2-serrano', heure: '17:15', titre: 'Serrano : On, Nike, adidas Originals, Zara', detail: 'Côte à côte aux numéros 17, 19, 21 et 23', lieuId: 'nike-serrano-19', passePar: ['on-serrano-17', 'adidas-originals-serrano-21', 'zara-serrano-23'], vers: 'pied' },
      { id: 'j2-hoff', heure: '18:15', titre: 'HOFF, Velázquez 37', detail: 'La marque de sneakers espagnole, à quelques rues de Serrano', lieuId: 'hoff-velazquez-37', vers: 'ligne' },
      { id: 'j2-gran-via', heure: '19:15', titre: 'Gran Vía : Nike, Primark, Zara, Uniqlo', detail: 'Nike au 30, Primark au 32, le grand Zara au 34, Uniqlo en face au 37, jusqu’à 22 h', lieuId: 'nike-gran-via-30', passePar: ['primark-gran-via-32', 'zara-gran-via-34', 'uniqlo-gran-via-37'], vers: 'pied' },
      { id: 'j2-preciados', heure: '20:30', titre: 'Preciados : Foot Locker, puis El Corte Inglés', detail: 'Foot Locker au 6 jusqu’à 21 h 30 ; la détaxe au 1er étage d’El Corte Inglés (Preciados 3)', lieuId: 'foot-locker-preciados-6', vers: 'pied' },
      { id: 'j2-zahara', heure: '20:30', titre: 'Zahara, ZAHARAVE:lite', detail: 'Sala Villanos, portes à 20 h, dès 27,50 €', evenementId: 'zahara-zaharavelite-sala-villanos', vers: 'ligne', option: true },
      { id: 'j2-sacs', heure: '21:30', titre: 'Déposer les sacs à l’hôtel', detail: 'À 5 min de Preciados', vers: 'pied' },
      { id: 'j2-diner', heure: '22:45', titre: 'Dîner à la Taberna La Carmencita', detail: 'Chueca, cuisine jusqu’à 1 h le vendredi', lieuId: 'taberna-la-carmencita', vers: 'pied' },
      YASS,
    ],
  },
  {
    numero: 3, date: '2026-12-19', titre: 'Plaza Mayor, Círculo, Guernica', ligne: 'Ligne 2, Sol et Banco de España',
    nomPrevu: 'Classiques', variantes: [J3_TOLEDE, J3_MUSEES, J3_GUIDE],
    // Audit du 17/12 (8 guides « Madrid en 5-6 jours ») : plus de doublons. Le palais se voit gratuitement lundi, le Prado
    // dimanche et le Thyssen lundi ; le Reina Sofía, présent dans les 8 guides, prend le créneau gratuit du samedi soir.
    // Puis sa demande du 17/12 : le Mercado de San Miguel (apéritif) et les churros de San Ginés (goûter) s'ajoutent au samedi.
    etapes: [
      { id: 'j3-almudena', heure: '11:45', titre: 'Catedral de la Almudena', detail: 'En face du palais, entrée libre', lieuId: 'catedral-de-la-almudena', vers: 'pied' },
      { id: 'j3-plaza-mayor', heure: '12:30', titre: 'Plaza Mayor et son marché de Noël', lieuId: 'plaza-mayor', vers: 'pied' },
      { id: 'j3-san-miguel', heure: '13:00', titre: 'Apéritif au Mercado de San Miguel', detail: 'Croquetas et vermouth au comptoir, à côté de la Plaza Mayor', lieuId: 'mercado-de-san-miguel', vers: 'pied' },
      { id: 'j3-calamares', heure: '13:30', titre: 'Bocadillo de calamares à La Campana', detail: 'Le sandwich aux calmars, à deux pas', lieuId: 'la-campana-calamares', vers: 'pied' },
      { id: 'j3-pause', heure: '14:30', titre: 'Sieste à l’hôtel', detail: 'La YASS a fini à 6 h ; l’hôtel est à 10 min à pied', vers: 'pied' },
      { id: 'j3-churros', heure: '16:30', titre: 'Churros à la Chocolatería San Ginés', detail: 'Chocolat chaud et churros, environ 5 €, à 9 min de l’hôtel', lieuId: 'chocolateria-san-gines', vers: 'pied' },
      { id: 'j3-azotea', heure: '17:15', titre: 'Coucher de soleil sur la terrasse du Círculo', detail: 'Soleil couché vers 17 h 50, 6 €', lieuId: 'azotea-circulo-de-bellas-artes', vers: 'pied' },
      { id: 'j3-reina', heure: '19:00', titre: 'Museo Reina Sofía, gratuit', detail: 'De 19 h à 21 h, Guernica en salle 206 ; billet gratuit à réserver en ligne', lieuId: 'museo-reina-sofia', vers: 'ligne', fixe: true },
      { id: 'j3-raphael', heure: '20:30', titre: 'Raphael, Raphaelísimo', detail: 'Movistar Arena, portes à 19 h, dès 38,50 €', evenementId: 'raphael-raphaelisimo-movistar-arena', vers: 'ligne', option: true },
      { id: 'j3-nuit', heure: '21:30', titre: 'Dîner à la Casa Macareno', detail: 'Malasaña, ouvert jusqu’à 1 h 30', lieuId: 'casa-macareno', vers: null },
    ],
  },
  {
    numero: 4, date: '2026-12-20', titre: 'Rastro, cocido, Retiro', ligne: 'Ligne 5, La Latina',
    nomPrevu: 'Rastro', variantes: [J4_ART, J4_PARCS, J4_GUIDE],
    etapes: [
      { id: 'j4-rastro', heure: '09:30', titre: 'El Rastro', detail: 'Le marché du dimanche, de 9 h à 15 h. Sac devant toi', lieuId: 'el-rastro', vers: 'pied' },
      { id: 'j4-cocido', heure: '13:00', titre: 'Cocido madrileño chez Malacatín', detail: 'La Latina, à deux rues du Rastro', lieuId: 'malacatin', vers: 'ligne' },
      { id: 'j4-retiro', heure: '15:30', titre: 'Parc du Retiro', detail: 'Le Palacio de Cristal est en travaux jusqu’en 2027 : on le voit de dehors', lieuId: 'parque-del-retiro', vers: 'pied' },
      { id: 'j4-prado', heure: '17:00', titre: 'Museo del Prado, gratuit', detail: 'Le dimanche de 17 h à 19 h : billet gratuit en billetterie ou en ligne (files longues)', lieuId: 'museo-del-prado', vers: 'pied', fixe: true },
      { id: 'j4-navibus', heure: '19:15', titre: 'Navibus, les illuminations en bus', detail: 'Départ Calle de Alfonso XII, toutes les 15 min jusqu’à 22 h 15', evenementId: 'navibus-bus-luces-navidad', vers: 'pied' },
      { id: 'j4-diner', heure: '21:00', titre: 'Gambas à La Casa del Abuelo', detail: 'Près de Sol, ouvert jusqu’à 23 h', lieuId: 'la-casa-del-abuelo', vers: 'pied' },
      { id: 'j4-verre', heure: '22:30', titre: 'Un verre au Fulanita de Tal', detail: 'Chueca, ouvert le dimanche', lieuId: 'fulanita-de-tal', vers: null },
    ],
  },
  {
    numero: 5, date: '2026-12-21', titre: 'Lundi gratuit : Thyssen, palais, Galería, concert', ligne: 'Ligne 2, Ópera',
    nomPrevu: 'Gratuit', variantes: [J5_SERRANO, J5_ROZAS, J5_CLASSIQUES, J5_GUIDE],
    note: 'Demain, réveil à 4 h 15 : dernière soirée raisonnable. Réserve le taxi de 5 h et demande un petit-déjeuner à emporter à la réception.',
    // Les gratuités du lundi, toutes vérifiées dans leurs fiches : Thyssen 12-16 h, Palais royal 16-18 h (UE, entrée avant 17 h),
    // Galería 18-20 h (UE, entrée jusqu'à 19 h 15), concert de Nación Funk à 19 h aux Jardines de Sabatini.
    etapes: [
      { id: 'j5-thyssen', heure: '12:00', titre: 'Museo Thyssen-Bornemisza', detail: 'Gratuit le lundi de 12 h à 16 h', lieuId: 'museo-thyssen-bornemisza', vers: 'pied' },
      { id: 'j5-dejeuner', heure: '14:00', titre: 'Déjeuner à La Gloria de Montera', detail: 'Près de la Gran Vía', lieuId: 'la-gloria-de-montera', vers: 'ligne' },
      { id: 'j5-palais', heure: '15:45', titre: 'Palacio Real, gratuit pour toi', detail: 'De 16 h à 18 h avec ton passeport de l’UE : entre avant 17 h, sans la cuisine ni la pharmacie', lieuId: 'palacio-real-de-madrid', vers: 'pied', fixe: true },
      { id: 'j5-debod', heure: '17:15', titre: 'Coucher de soleil au Templo de Debod', detail: 'À un quart d’heure à pied du palais ; intérieur fermé le lundi, jardins libres', lieuId: 'templo-de-debod', vers: 'pied', exterieur: true },
      { id: 'j5-galeria', heure: '18:00', titre: 'Galería de las Colecciones Reales, gratuite', detail: 'De 18 h à 20 h avec ton passeport de l’UE, entrée jusqu’à 19 h 15', lieuId: 'galeria-de-las-colecciones-reales', vers: 'pied', fixe: true },
      { id: 'j5-nacion-funk', heure: '19:00', titre: 'Nación Funk All-Stars, gratuit', detail: 'Concert de Noël aux Jardines de Sabatini, à côté du palais', evenementId: 'nacion-funk-sabatini', vers: 'pied' },
      { id: 'j5-melendi', heure: '20:30', titre: 'Melendi', detail: 'Movistar Arena, dès 44 €, peut-être complet', evenementId: 'melendi-movistar-arena', vers: null, option: true },
      { id: 'j5-diner', heure: '20:45', titre: 'Dîner au comptoir de Casa Ciriaco', detail: 'Cuisine madrilène à petit prix, Calle Mayor 84', lieuId: 'casa-ciriaco', vers: 'pied' },
    ],
  },
  {
    numero: 6, date: '2026-12-22', titre: 'Retour à Tel Aviv', ligne: 'Ligne 8, celle de l’aéroport',
    changementFuseau: { apres: 'j6-decollage', texte: 'En Israël, une heure de plus' },
    debutTot: true,
    note: 'Demain 23 décembre à 8 h : excursion de travail à Jérusalem.',
    etapes: [
      { id: 'j6-reveil', heure: '04:15', titre: 'Réveil', detail: 'Dernière valise ; le métro n’ouvre qu’à 6 h', vers: 'ligne' },
      { id: 'j6-taxi', heure: '05:00', titre: 'Taxi pour le terminal 1', detail: '33 € fixe, jour et nuit ; environ 20 min sans trafic', vers: 'ligne', lien: trajet('Calle de Alcalá 19, Madrid', 'Aeropuerto Madrid-Barajas Terminal 1', 'driving') },
      { id: 'j6-terminal', heure: '05:20', titre: 'Terminal 1', detail: 'Détaxe aux bornes DIVA si achats, puis Air Europa, comptoirs 206 à 222 à l’étage 1 (ouverts dès 5 h 30), puis passeports', vers: 'ligne' },
      { id: 'j6-decollage', heure: '08:30', titre: 'Décollage du vol UX1301', detail: 'Direct, 4 h 50 de vol', vers: 'vol' },
      { id: 'j6-arrivee', heure: '14:20', fuseau: 'Asia/Jerusalem', titre: 'Atterrissage à Tel Aviv', detail: 'Ben Gurion, terminal 3', vers: null },
    ],
  },
];

export const jourNumero = (n: number) => PROGRAMME.find((j) => j.numero === n) ?? PROGRAMME[0]!;
