// Le programme jour par jour. Chaque jour prend la couleur de la ligne de métro qui le sert.
// Horaires des lieux et des événements : voir data/lieux.ts et data/agenda.ts (sources et dates).
// Une étape « aConfirmer » attend encore une source actuelle ; l'app l'affiche comme telle.
import type { Jour } from './types';

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const trajet = (de: string, a: string, mode: 'transit' | 'driving') =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(de)}&destination=${encodeURIComponent(a)}&travelmode=${mode}`;
const NBSP = ' ';

export const PROGRAMME: Jour[] = [
  {
    numero: 1, date: '2026-12-17', titre: 'Arrivée et premier soir à Chueca', ligne: 'Ligne 8, celle de l’aéroport',
    changementFuseau: { apres: 'j1-decollage', texte: 'À Madrid, une heure de moins' },
    etapes: [
      { id: 'j1-ben-gurion', heure: '13:05', fuseau: 'Asia/Jerusalem', titre: 'Ben Gurion, terminal 3', detail: '3 h avant le décollage, comme le conseille l’aéroport', vers: 'ligne', lien: maps('Ben Gurion Airport Terminal 3') },
      { id: 'j1-decollage', heure: '16:05', fuseau: 'Asia/Jerusalem', titre: 'Décollage du vol UX1302', detail: `5${NBSP}h${NBSP}25 de vol, direct`, vers: 'vol' },
      { id: 'j1-barajas', heure: '20:30', titre: 'Madrid-Barajas, terminal 1', detail: 'Contrôle des passeports, puis bagages', vers: 'ligne', lien: maps('Aeropuerto Adolfo Suárez Madrid-Barajas Terminal 1') },
      { id: 'j1-bus', heure: '21:30', titre: 'Bus Exprés jusqu’à Cibeles', detail: `5${NBSP}€, environ 30${NBSP}min, puis 8${NBSP}min à pied. Taxi${NBSP}: 33${NBSP}€ fixe`, vers: 'pied', lien: trajet('Aeropuerto Madrid-Barajas Terminal 1', 'Calle de Alcalá 19, Madrid', 'transit') },
      { id: 'j1-diner', heure: '22:30', titre: 'Dîner à la Bodega de la Ardosa', detail: 'Tortilla et vermouth, ouvert jusqu’à 2 h', lieuId: 'bodega-de-la-ardosa', vers: 'pied' },
      { id: 'j1-verre', heure: '00:30', titre: 'Premier verre au LL Show Bar', detail: 'Chueca, spectacle drag chaque soir', lieuId: 'll-show-bar', vers: null },
    ],
  },
  {
    numero: 2, date: '2026-12-18', titre: 'Gran Vía, Zahara, puis YASS!', ligne: 'Ligne 1, Gran Vía',
    etapes: [
      { id: 'j2-zara', heure: '10:30', titre: 'Zara, Gran Vía 34', detail: 'Le grand Zara de la Gran Vía, de 10 h à 22 h', lieuId: 'zara-gran-via-34', vers: 'pied' },
      { id: 'j2-inditex', heure: '11:30', titre: 'Primark et le groupe Inditex', detail: 'Primark au 32, Bershka au 25, Stradivarius au 30', lieuId: 'primark-gran-via-32', vers: 'pied', aConfirmer: true },
      { id: 'j2-zara-espana', heure: '13:00', titre: 'Zara, Plaza de España', detail: 'Le plus grand Zara de la ville', lieuId: 'zara-plaza-de-espana-19', vers: 'pied', aConfirmer: true },
      { id: 'j2-dejeuner', heure: '14:30', titre: 'Déjeuner au Mercado de San Antón', detail: 'Le marché de Chueca, comptoirs et terrasse', lieuId: 'mercado-de-san-anton', vers: 'pied' },
      { id: 'j2-pause', heure: '16:30', titre: 'Pause à l’hôtel', detail: 'Les magasins ne ferment pas, toi si', vers: 'pied' },
      { id: 'j2-lumieres', heure: '18:00', titre: 'Illuminations et marché de Noël', detail: 'Plaza Mayor, marché ouvert jusqu’à 22 h le vendredi', evenementId: 'mercado-navidad-plaza-mayor', vers: 'pied' },
      { id: 'j2-zahara', heure: '20:30', titre: 'Zahara, ZAHARAVE:lite', detail: 'Sala Villanos, portes à 20 h, dès 27,50 €', evenementId: 'zahara-zaharavelite-sala-villanos', vers: 'ligne' },
      { id: 'j2-diner', heure: '22:45', titre: 'Dîner à la Taberna La Carmencita', detail: 'Chueca', lieuId: 'taberna-la-carmencita', vers: 'pied', aConfirmer: true },
      { id: 'j2-yass', heure: '00:15', titre: 'YASS! Party', detail: 'Sala BUT, dès 0 h 15, 16 € en prévente', evenementId: 'yass-party-sala-but', vers: null, aConfirmer: true },
    ],
  },
  {
    numero: 3, date: '2026-12-19', titre: 'Les grandes visites', ligne: 'Ligne 2, Prado et Palacio Real',
    etapes: [
      { id: 'j3-palais', heure: '10:00', titre: 'Palacio Real', detail: '18 €, compter 1 h 30', lieuId: 'palacio-real-de-madrid', vers: 'pied' },
      { id: 'j3-almudena', heure: '11:45', titre: 'Catedral de la Almudena', detail: 'En face du palais, entrée libre', lieuId: 'catedral-de-la-almudena', vers: 'pied' },
      { id: 'j3-plaza-mayor', heure: '12:30', titre: 'Plaza Mayor et son marché de Noël', lieuId: 'plaza-mayor', vers: 'pied' },
      { id: 'j3-calamares', heure: '13:15', titre: 'Bocadillo de calamares à La Campana', detail: 'Le sandwich aux calmars, à deux pas', lieuId: 'la-campana-calamares', vers: 'pied', aConfirmer: true },
      { id: 'j3-prado', heure: '14:30', titre: 'Museo del Prado', detail: '15 €, ou gratuit de 18 h à 20 h (files longues)', lieuId: 'museo-del-prado', vers: 'pied' },
      { id: 'j3-azotea', heure: '17:15', titre: 'Coucher de soleil sur la terrasse du Círculo', detail: 'Soleil couché vers 17 h 50, 6 €', lieuId: 'azotea-circulo-de-bellas-artes', vers: 'pied' },
      { id: 'j3-pause', heure: '18:30', titre: 'Pause à l’hôtel', detail: 'À 5 min à pied', vers: 'ligne' },
      { id: 'j3-raphael', heure: '20:30', titre: 'Raphael, Raphaelísimo', detail: 'Movistar Arena, portes à 19 h, dès 38,50 €', evenementId: 'raphael-raphaelisimo-movistar-arena', vers: 'ligne', option: true },
      { id: 'j3-nuit', heure: '23:00', titre: 'Dîner tardif à la Casa Macareno', detail: 'Malasaña, cuisine tard', lieuId: 'casa-macareno', vers: null, aConfirmer: true },
    ],
  },
  {
    numero: 4, date: '2026-12-20', titre: 'Rastro, cocido, Retiro', ligne: 'Ligne 5, La Latina',
    etapes: [
      { id: 'j4-rastro', heure: '09:30', titre: 'El Rastro', detail: 'Le marché du dimanche, de 9 h à 15 h. Sac devant toi', lieuId: 'el-rastro', vers: 'pied' },
      { id: 'j4-cocido', heure: '13:00', titre: 'Cocido madrileño chez Malacatín', detail: 'La Latina, à deux rues du Rastro', lieuId: 'malacatin', vers: 'ligne' },
      { id: 'j4-retiro', heure: '15:30', titre: 'Parc du Retiro', detail: 'Le Palacio de Cristal est en travaux jusqu’en 2027 : on le voit de dehors', lieuId: 'parque-del-retiro', vers: 'pied' },
      { id: 'j4-navibus', heure: '18:00', titre: 'Navibus, les illuminations en bus', detail: 'Départ Calle de Alfonso XII, toutes les 15 min', evenementId: 'navibus-bus-luces-navidad', vers: 'pied', aConfirmer: true },
      { id: 'j4-diner', heure: '21:00', titre: 'Gambas à La Casa del Abuelo', detail: 'Près de Sol, ouvert jusqu’à 23 h', lieuId: 'la-casa-del-abuelo', vers: 'pied' },
      { id: 'j4-verre', heure: '22:30', titre: 'Un verre au Fulanita de Tal', detail: 'Chueca, ouvert le dimanche', lieuId: 'fulanita-de-tal', vers: null, aConfirmer: true },
    ],
  },
  {
    numero: 5, date: '2026-12-21', titre: 'Thyssen, Serrano, coucher tôt', ligne: 'Ligne 4, Serrano',
    note: 'Demain, réveil à 4 h 15 : dernière soirée raisonnable.',
    etapes: [
      { id: 'j5-thyssen', heure: '12:00', titre: 'Museo Thyssen-Bornemisza', detail: 'Gratuit le lundi de 12 h à 16 h', lieuId: 'museo-thyssen-bornemisza', vers: 'pied' },
      { id: 'j5-dejeuner', heure: '14:00', titre: 'Déjeuner à La Gloria de Montera', detail: 'Près de la Gran Vía', lieuId: 'la-gloria-de-montera', vers: 'ligne', aConfirmer: true },
      { id: 'j5-serrano', heure: '15:30', titre: 'Shopping rue Serrano', detail: 'Bimba y Lola au 22, Camper au 24, Loewe au 34', lieuId: 'bimba-y-lola-serrano-22', vers: 'ligne', aConfirmer: true },
      { id: 'j5-debod', heure: '17:15', titre: 'Coucher de soleil au Templo de Debod', detail: 'Ligne 4 de Serrano à Argüelles ; intérieur fermé le lundi', lieuId: 'templo-de-debod', vers: 'ligne' },
      { id: 'j5-melendi', heure: '20:30', titre: 'Melendi', detail: 'Movistar Arena, dès 44 €, peut-être complet', evenementId: 'melendi-movistar-arena', vers: null, option: true, aConfirmer: true },
    ],
  },
  {
    numero: 6, date: '2026-12-22', titre: 'Retour à Tel Aviv', ligne: 'Ligne 8, celle de l’aéroport',
    changementFuseau: { apres: 'j6-decollage', texte: 'En Israël, une heure de plus' },
    note: 'Demain 23 décembre à 8 h : excursion de travail à Jérusalem.',
    etapes: [
      { id: 'j6-reveil', heure: '04:15', titre: 'Réveil', detail: 'Dernière valise ; le métro n’ouvre qu’à 6 h', vers: 'ligne' },
      { id: 'j6-taxi', heure: '05:00', titre: 'Taxi pour le terminal 1', detail: '33 € fixe, jour et nuit ; environ 20 min sans trafic', vers: 'ligne', lien: trajet('Calle de Alcalá 19, Madrid', 'Aeropuerto Madrid-Barajas Terminal 1', 'driving') },
      { id: 'j6-terminal', heure: '05:20', titre: 'Terminal 1', detail: 'Bagages, détaxe aux bornes DIVA si achats, puis passeports', vers: 'ligne' },
      { id: 'j6-decollage', heure: '08:30', titre: 'Décollage du vol UX1301', detail: 'Direct, 4 h 50 de vol', vers: 'vol' },
      { id: 'j6-arrivee', heure: '14:20', fuseau: 'Asia/Jerusalem', titre: 'Atterrissage à Tel Aviv', detail: 'Ben Gurion, terminal 3', vers: null },
    ],
  },
];

export const jourNumero = (n: number) => PROGRAMME.find((j) => j.numero === n) ?? PROGRAMME[0]!;
