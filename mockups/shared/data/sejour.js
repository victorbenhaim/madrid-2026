// Données réelles du séjour pour les maquettes. Instant figé de la maquette :
// jeudi 17 décembre 2026, 9 h 41 à Tel Aviv, le matin du départ.
// Aucune référence de réservation ici : elles vivent dans le Coffre, sur le téléphone seulement.
window.SEJOUR = {
  maintenant: '2026-12-17T09:41:00+02:00',
  jour: { numero: 1, total: 6, nom: 'Jeudi 17 décembre', court: 'jeu. 17 déc.' },

  vol: {
    sens: 'Vol aller',
    numero: 'UX1302',
    compagnie: 'Air Europa',
    date: 'Jeudi 17 décembre 2026',
    depart: { code: 'TLV', ville: 'Tel Aviv', aeroport: 'Ben Gurion', heure: '16:05', iso: '2026-12-17T16:05:00+02:00', terminal: 'Terminal 3' },
    arrivee: { code: 'MAD', ville: 'Madrid', aeroport: 'Madrid-Barajas', heure: '20:30', iso: '2026-12-17T20:30:00+01:00', terminal: 'Terminal 1' },
    direct: true,
    tarif: 'Economy Standard',
    formule: 'FlyAll GO',
    bagages: { soute: '1 valise en soute', cabine: 'Bagage cabine 8 kg' },
    // 48 h avant le départ : mardi 15 décembre, 16 h 05, heure d'Israël.
    enregistrement: { ouverture: '2026-12-15T16:05:00+02:00', libelle: 'Ouvert depuis mardi 16 h 05' },
    coffre: [
      { cle: 'pnr', libelle: 'PNR Air Europa' },
      { cle: 'flyall', libelle: 'Référence FlyAll' },
      { cle: 'billet', libelle: 'Numéro de billet' },
    ],
  },

  // Open-Meteo, prévision pour Madrid du 17 décembre, relevée le 8 décembre 2026 (code météo 80 : averses légères).
  meteo: { ceSoir: 6, min: 2, max: 7, code: 80, libelle: 'Averses légères possibles', pluie: 12, source: 'Open-Meteo, prévision relevée le 8 déc. 2026' },

  // Sources (consultées le 8 déc. 2026) : Israel Airports Authority (Air Europa au terminal 3, arriver 3 h avant),
  // Aena (Air Europa hors Schengen au T1), EMT et BOCM du 31/12/2025 (bus Exprés 5 €, s'arrête à Cibeles),
  // Comunidad de Madrid (taxi 33 € fixe dans la M-30), esMadrid et Guía Repsol (La Ardosa), llshowbar.com.
  programme: [
    { heure: '13:05', titre: 'Ben Gurion, terminal 3', detail: "3 h avant le décollage, comme le conseille l'aéroport", vers: 'ligne', suivante: true,
      action: { libelle: 'Itinéraire', url: 'https://www.google.com/maps/search/?api=1&query=Ben+Gurion+Airport+Terminal+3' } },
    { heure: '16:05', titre: 'Décollage du vol UX1302', detail: '5 h 25 de vol, direct', vers: 'vol' },
    { fuseau: 'À Madrid, une heure de moins' },
    { heure: '20:30', titre: 'Madrid-Barajas, terminal 1', detail: 'Contrôle des passeports, puis bagages', vers: 'ligne' },
    { heure: '21:30', titre: "Bus Exprés jusqu'à Cibeles", detail: '5\u00a0€, environ 30\u00a0min, puis 8\u00a0min à pied. Taxi\u00a0: 33\u00a0€ fixe', vers: 'pied' },
    { heure: '22:30', titre: 'Dîner à la Bodega de la Ardosa', detail: "Malasaña, 12 min à pied de l'hôtel", vers: 'pied' },
    { heure: '0:30', titre: 'Premier verre au LL Showbar', detail: 'Chueca, spectacle drag chaque soir', vers: null },
  ],

  lieu: {
    cle: 'ardosa',
    nom: 'Bodega de la Ardosa',
    genre: 'Taverne de Malasaña, depuis 1892',
    quartier: 'Malasaña',
    rue: 'Calle de Colón',
    adresse: 'Calle de Colón 13',
    pourquoi: "La taverne centenaire de Malasaña, célèbre pour sa tortilla de patatas et son vermouth à la pression. Ouverte jusqu'à 2 h : parfaite pour dîner tard le soir de l'arrivée.",
    commander: [
      { plat: 'Tortilla de patatas', note: 'avec oignon' },
      { plat: 'Salmorejo' },
      { plat: 'Vermouth à la pression' },
      { plat: 'Guinness ou Pilsner Urquell' },
    ],
    horaires: { jour: 'Jeudi 17 décembre', heures: '9\u00a0h à 2\u00a0h', ferme: '2\u00a0h', fermeLibelle: 'fermeture' },
    prix: '<\u00a035\u00a0€',
    prixDetail: 'selon Guía Repsol',
    distance: { minutes: 12, km: '0,9' }, // itinéraire à pied OSRM : 902 m, 12 min
    maps: 'https://www.google.com/maps/search/?api=1&query=Bodega+de+la+Ardosa%2C+Calle+de+Col%C3%B3n+13%2C+Madrid',
    source: { nom: 'esMadrid et Guía Repsol', date: '8 déc. 2026', url: 'https://www.esmadrid.com/en/restaurants/bodega-ardosa' },
    verifie: true,
  },
};
