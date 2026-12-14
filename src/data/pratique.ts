// Infos pratiques : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :
// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.
import type { Source, Statut } from './types';

export interface Fait { fait: string; sources: Source[]; statut: Statut }

export const PRATIQUE: Record<string, Fait[]> = {
 "transports": [
  {
   "fait": "Ton métro : Sevilla (ligne 2), à la porte de l’hôtel. La ligne 2 passe par Sol, à une station.",
   "sources": [
    {
     "nom": "Hotel Regina, la situation (« the Sevilla subway at the door »)",
     "url": "https://www.hotelreginamadrid.com/en/location/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Metro de Madrid, ligne 2",
     "url": "https://www.metromadrid.es/es/linea/linea-2",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Le métro de Madrid est ouvert tous les jours de 6 h 00 à 1 h 30 (horaire habituel, sans différence semaine/week-end). Le site officiel de Metro de Madrid bloquait la consultation automatique : l'horaire vient d'une fiche officielle de la Comunidad de Madrid et d'une fiche récapitulative concordante. Les horaires de Noël (24 et 25 décembre) sont modifiés, mais hors du séjour.",
   "sources": [
    {
     "nom": "Comunidad de Madrid (fiche station Carpetana, ligne 6 : ouverture 6:00 à 1:30)",
     "url": "https://www.comunidad.madrid/node/72730",
     "consulte": "2026-12-08"
    },
    {
     "nom": "CRTM, horaires de Noël 2025 (exemple de modification en fin d'année)",
     "url": "https://www.crtm.es/comunicacion/sala-de-prensa/noticias/noticias/22122025-la-comunidad-de-madrid-modifica-los-horarios-de-metro-en-las-fiestas-de-nochebuena-navidad-y-ano-nuevo/?lang=en",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Billet simple de métro, zone A : la grille du Consorcio (CRTM) affiche 1,50 € jusqu'à 5 stations, de 1,60 à 1,90 € de 6 à 9 stations, 2,00 € à partir de 10 stations. Mais le 10/09/2026 la Comunidad a annoncé un tarif unique de 1,50 € pour tout billet simple de la zone A à partir d'octobre 2026 (jour exact non précisé). Le prix réellement appliqué en décembre est donc à confirmer au distributeur.",
   "sources": [
    {
     "nom": "CRTM, sencillos y 10 viajes",
     "url": "https://crtm.es/billetes-y-tarifas/buscador/sencillos-y-10-viajes/",
     "consulte": "2026-12-08"
    },
    {
     "nom": "CRTM, annonce du tarif unique de 1,50 € (10/09/2026)",
     "url": "https://www.crtm.es/comunicacion/sala-de-prensa/noticias/noticias/10092026-diaz-ayuso-anuncia-tarifa-unica-de-1-5-euros-para-el-billete-sencillo-de-la-zona-a-de-metro-desde-octubre/?lang=es",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Billet 10 voyages (Metrobús, à charger sur une carte Multi) : 7,30 € pour Metro, EMT et Metro ligero 1 (grille CRTM). La carte Multi elle-même coûte 2,50 € d'après des synthèses de tarifs 2026 (le montant n'apparaît pas sur la page CRTM consultée).",
   "sources": [
    {
     "nom": "CRTM, sencillos y 10 viajes (7,30 €)",
     "url": "https://crtm.es/billetes-y-tarifas/buscador/sencillos-y-10-viajes/",
     "consulte": "2026-12-08"
    },
    {
     "nom": "CRTM, carte Multi",
     "url": "https://www.crtm.es/billetes-y-tarifas/tarjeta-multi/",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Billet touristique (Billete Turístico) zone A, tarifs CRTM : 1 jour 10,30 € ; 2 jours 17,50 € ; 3 jours 23,10 € ; 4 jours 27,80 € ; 5 jours 33,40 € ; 7 jours 43,20 € (moitié prix pour les moins de 11 ans). Il se prend dans l'application Tarjeta Transporte, aux distributeurs du métro ou aux bureaux (T2 et T4 tous les jours 8 h-20 h ; Sol et Atocha avec horaires étendus). Il dispense du supplément aéroport dans le métro ; le bus Exprés Aéroport en est exclu.",
   "sources": [
    {
     "nom": "CRTM, Billete turístico zone A",
     "url": "https://www.crtm.es/billete-turistico?lang=es&zona=A",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Paiement par carte bancaire sans contact (ou téléphone, montre) directement aux tourniquets du métro : en service dans toutes les stations depuis le 1er juin 2026, sans carte de transport préalable, pour les billets simples uniquement. Prix de lancement unique de 1,50 € « les premières semaines » ; la Comunidad n'a pas communiqué de date de fin ni de prix définitif. Le tarif unique de 1,50 € annoncé pour octobre (voir autre fait) rend le montant de décembre à confirmer.",
   "sources": [
    {
     "nom": "CRTM, pago directo con tarjeta en los tornos (25/05/2026)",
     "url": "https://www.crtm.es/comunicacion/sala-de-prensa/noticias/noticias/25052026-la-comunidad-de-madrid-estrena-en-junio-el-pago-directo-con-tarjeta-bancaria-en-los-tornos-de-metro/?lang=es",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Metro de Madrid, normes d'usage des cartes contactless EMV",
     "url": "https://www.metromadrid.es/es/viaja-en-metro/reglamentos/normas-de-uso-de-tarjetas-bancarias-contactless-compatibles-emv",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Supplément aéroport dans le métro : 3,00 €, à ajouter au billet simple ou au 10 voyages pour entrer ou sortir aux stations de l'aéroport ; valable pour un usage, jusqu'à la fin du service le jour de l'achat. Les titulaires d'un billet touristique n'en paient pas.",
   "sources": [
    {
     "nom": "CRTM, sencillos y 10 viajes",
     "url": "https://crtm.es/billetes-y-tarifas/buscador/sencillos-y-10-viajes/",
     "consulte": "2026-12-08"
    },
    {
     "nom": "CRTM, Billete turístico zone A",
     "url": "https://www.crtm.es/billete-turistico?lang=es&zona=A",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Réseau de bus de nuit EMT (« búhos ») : une grande partie des lignes partent de la plaza de Cibeles ; la carte CRTM de mars 2026 indique une correspondance avec le réseau nocturne à Cibeles de 23 h 30 à 6 h 00. Depuis décembre 2023, la fréquence est de 15 à 20 minutes les nuits de week-end d'après la mairie ; en semaine les intervalles sont plus longs (35 minutes sur la circulaire et sur la N32). Grilles horaires par ligne non lues : à vérifier dans l'application EMT.",
   "sources": [
    {
     "nom": "CRTM, plan des lignes de nuit (mars 2026)",
     "url": "https://crtm.es/media/4c4m5iwu/noct7amarzo2026_web-1.pdf",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Ayuntamiento de Madrid, red de búhos (fréquence 15 min)",
     "url": "https://diario.madrid.es/blog/notas-de-prensa/el-ayuntamiento-potencia-la-red-de-buhos-de-la-emt-reduce-la-frecuencia-a-15-minutos-y-crea-una-linea-circular-nocturna/",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Ligne de nuit N32 (Avenida de América - aéroport) depuis le 23/02/2026 : dessert les terminaux T1, T2, T3 et T4 ; départ à 0 h 15 d'Avenida de América et à 0 h 10 de la T4, service jusqu'à 5 h 30 ou 5 h 50 selon le jour ; un bus toutes les 35 minutes du dimanche au jeudi, toutes les 18 à 20 minutes vendredi, samedi et veilles de fête ; tarif ordinaire (pas le tarif spécial de l'Exprés).",
   "sources": [
    {
     "nom": "CRTM, nueva línea nocturna N32 (23/02/2026)",
     "url": "https://www.crtm.es/comunicacion/sala-de-prensa/noticias/noticias/23022026-nueva-linea-nocturna-n32-avenida-de-america-aeropuerto/?lang=es",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Le billet touristique se vend aux distributeurs de toutes les stations de métro. Les bureaux de l’aéroport (terminaux 2 et 4) ferment à 20 h, et tu atterris à 20 h 30 : prends-le au distributeur.",
   "sources": [
    {
     "nom": "CRTM : Billete Turístico (points de vente)",
     "url": "https://www.crtm.es/billetes-y-tarifas/buscador/billete-turistico/",
     "consulte": "2026-12-12"
    }
   ],
   "statut": "verifie"
  }
 ],
 "depart22": [
  {
   "fait": "Avance conseillée par la compagnie : Air Europa recommande d'être à l'aéroport au moins 2 h 30 avant un vol européen hors Schengen et 3 h 30 avant un vol international. Les comptoirs d'enregistrement ferment 45 min avant les vols européens et 60 min avant les vols intercontinentaux. Pour un décollage à 8 h 30, cela donne 6 h 00 (européen hors Schengen) ou 5 h 00 (international). Le texte ne dit pas dans quelle catégorie entre Tel-Aviv : à vérifier sur le billet ; la marge la plus sûre est 5 h 00. Page officielle d'Air Europa (version Israël) : contenu lu via un moteur de recherche, la page renvoyait une erreur 403 à la lecture directe.",
   "sources": [
    {
     "nom": "Air Europa, mobilité à l'aéroport de Madrid",
     "url": "https://www.aireuropa.com/il/es/aea/comunicados/movilidad-aeropuerto-madrid.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Aena ne donne pas d'heure d'arrivée recommandée sur sa page des départs de Madrid-Barajas. Elle précise que, pour un vol hors Schengen, il faut passer le contrôle des documents (le passeport est le document de base), qu'à la T1 l'enregistrement se trouve à l'étage 1 et que des écrans affichent le temps d'attente au filtre de sécurité, mis à jour toutes les 3 minutes. Aena rappelle qu'il n'y a pas d'annonces sonores pour les portes d'embarquement : il faut suivre les écrans.",
   "sources": [
    {
     "nom": "Aena, zone de départs de Madrid-Barajas",
     "url": "https://www.aena.es/es/adolfo-suarez-madrid-barajas/servicios-del-aeropuerto/categorias-y-terminales/zona-de-salidas.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Comptoirs d’Air Europa pour les vols hors Schengen, dont Tel Aviv : terminal 1, étage 1 (départs), comptoirs 206 à 222 selon Aena. Air Europa indique que ses comptoirs du terminal 1 ouvrent à 5 h 30. Le comptoir exact s’affiche sur la carte d’embarquement et dans l’appli Air Europa le jour même.",
   "sources": [
    {
     "nom": "Aena, Air Europa à Madrid-Barajas (comptoirs 206 à 222)",
     "url": "https://www.aena.es/es/madrid-barajas-adolfo-suarez/aerolineas/air-europa.html",
     "consulte": "2026-12-10"
    },
    {
     "nom": "Air Europa, mobilité à l’aéroport de Madrid-Barajas (ouverture des comptoirs à 5 h 30)",
     "url": "https://www.aireuropa.com/es/en/aea/press-releases/mobility-madrid-airport.html",
     "consulte": "2026-12-10"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Détaxe : l'Agencia Tributaria recommande d'arriver au moins 3 heures avant un vol pour valider le document de remboursement aux bornes DIVA, qui doit être fait avant d'enregistrer les bagages et avec les articles en main. Une croix rouge à la borne impose un passage au bureau de scellement ou de douane, ce qui allonge le délai.",
   "sources": [
    {
     "nom": "Agencia Tributaria, validation des exigences DIVA",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/cumplimentacion-requisitos-obtencion-devolucion.html",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Aena, devolución del IVA",
     "url": "https://www.aena.es/es/pasajeros/equipajes-controles/aduanas-devolucion-iva/devolucion-iva.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Le métro ouvre à 6 h 00 : même avant le temps de trajet, il ne reste que 2 h 30 avant un décollage à 8 h 30, soit le minimum d'Air Europa pour un vol européen hors Schengen et moins que le minimum d'un vol international (3 h 30). Le métro n'est donc pas une option pour le vol du 22 (déduction des horaires cités, sans durée de trajet métro sourcée).",
   "sources": [
    {
     "nom": "Comunidad de Madrid (métro ouvert de 6:00 à 1:30)",
     "url": "https://www.comunidad.madrid/node/72730",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Air Europa, mobilité à l'aéroport de Madrid",
     "url": "https://www.aireuropa.com/il/es/aea/comunicados/movilidad-aeropuerto-madrid.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Exprés Aeropuerto (ligne 203), service de nuit : départ de la plaza de Cibeles de 0 h 00 à 5 h 40 (de 6 h 00 à 23 h 30 le départ est à Atocha), un bus toutes les 35 minutes la nuit. Arrêts : T4, T2, T1, O'Donnell, Cibeles, Atocha. Trajet : environ 30 minutes jusqu'à la T1 (5 de plus jusqu'à la T2, encore 5 jusqu'à la T4), la page parlant d'environ 40 minutes porte à porte. Paiement par carte sans contact ou espèces (change maximum 20 € à bord), bagages inclus. Les horaires précis de départ de Cibeles (grille 203-S1) n'ont pas pu être lus : à consulter dans l'application ou sur le site de l'EMT. Si Cibeles est coupée à la circulation, l'arrêt est remplacé par la Puerta de Alcalá.",
   "sources": [
    {
     "nom": "esMadrid / Madrid City Tourism, bus Exprés Aeropuerto",
     "url": "https://www.madridcitytourism.com/editorial/bus-expres-aeropuerto-madrid",
     "consulte": "2026-12-08"
    },
    {
     "nom": "EMT Madrid, page Aeropuerto (ligne 203)",
     "url": "https://www.emtmadrid.es/Aeropuerto",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Taxi : tarif fixe de 33 € entre l'aéroport et l'intérieur de la M-30, valable 24 h sur 24, tous les jours de l'année, sans supplément autorisé (donc aussi de nuit). Hors M-30, le compteur s'applique.",
   "sources": [
    {
     "nom": "Comunidad de Madrid, services de taxi : vos droits",
     "url": "https://www.comunidad.madrid/consumo/servicios-taxi-derechos-cuando-viaja",
     "consulte": "2026-12-08"
    },
    {
     "nom": "esMadrid, se déplacer en taxi",
     "url": "https://www.esmadrid.com/fr/madrid-en-taxi",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Contrôle de police aux frontières à la T1 : Aena indique que le contrôle des documents est obligatoire pour un vol hors Schengen ; son emplacement exact pour les départs directs (file séparée ou non) n'est pas décrit sur les pages consultées. Aena signale des dépendances de la Policía Nacional à la T1 et à la T4.",
   "sources": [
    {
     "nom": "Aena, zone de départs de Madrid-Barajas",
     "url": "https://www.aena.es/es/adolfo-suarez-madrid-barajas/servicios-del-aeropuerto/categorias-y-terminales/zona-de-salidas.html",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Aena, sécurité à Madrid-Barajas",
     "url": "https://www.aena.es/es/adolfo-suarez-madrid-barajas/servicios-del-aeropuerto/categorias-y-terminales/seguridad.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  }
 ],
 "rythme": [
  {
   "fait": "Repas : déjeuner (almuerzo) le plus souvent de 13 h 30 à 15 h 30, certaines cuisines restant ouvertes jusqu'à 16 h 00 ; dîner à partir de 20 h 30 environ, la plupart des gens mangeant entre 21 h 00 et 22 h 30, et les quartiers animés servant souvent après minuit le week-end. Spain.info donne 13 h-16 h pour le déjeuner et 20 h-22 h 30 pour le dîner. Les Espagnols ne mangent en général pas après 15 h 30 (déjeuner) ni après 23 h 00 (dîner) d'après esMadrid. Le petit-déjeuner se prend de 7 h à 12 h (spain.info), les tapas se prennent à toute heure.",
   "sources": [
    {
     "nom": "Hosteltur / Madrid Responde, horaires des repas",
     "url": "https://www.hosteltur.com/madrid-responde/es/horarios-comida-cena-madrid",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Spain.info, horaires",
     "url": "https://www.spain.info/es/consejos-viaje/horarios-dias-festivos-espana/",
     "consulte": "2026-12-08"
    },
    {
     "nom": "esMadrid, conseils pratiques",
     "url": "https://www.madridcitytourism.com/editorial/consejos-practicos",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Magasins du centre : ouverture entre 9 h et 10 h, fermeture vers 20 h ou 22 h ; certains petits commerces ferment vers 14 h et rouvrent entre 16 h et 17 h (esMadrid). Spain.info décrit un horaire continu de 10 h à 21 h, avec une pause de 14 h à 17 h « parfois, surtout en été ». Horaire à vérifier magasin par magasin.",
   "sources": [
    {
     "nom": "esMadrid, conseils pratiques (horaires des commerces)",
     "url": "https://www.madridcitytourism.com/editorial/consejos-practicos",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Spain.info, horaires",
     "url": "https://www.spain.info/es/consejos-viaje/horarios-dias-festivos-espana/",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Ouverture le dimanche : esMadrid indique que Madrid applique la liberté totale des horaires commerciaux et que les magasins de la Puerta del Sol et de Gran Vía ouvrent souvent tous les jours, dimanches et jours fériés compris. Cadre juridique : le quartier de Sol est déclaré zone de grande affluence touristique (ZGAT) depuis 2008 et, par un arrêté de 2011, les quartiers Castellana, Recoletos, Justicia, Cortes et Palacio le sont aussi, ce qui permet l'ouverture dominicale des commerces. Le dimanche 20 décembre n'a pas été vérifié pour une enseigne précise ; ailleurs en Espagne, Spain.info décrit le dimanche comme jour de fermeture habituel.",
   "sources": [
    {
     "nom": "esMadrid, conseils pratiques",
     "url": "https://www.madridcitytourism.com/editorial/consejos-practicos",
     "consulte": "2026-12-08"
    },
    {
     "nom": "BOCM, arrêté de 2011 déclarant des ZGAT (29/09/2011)",
     "url": "https://www.bocm.es/boletin/CM_Orden_BOCM/2011/09/29/BOCM-20110929-14.PDF",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  }
 ],
 "detaxe": [
  {
   "fait": "Qui y a droit : les résidents d'un pays hors Union européenne (et des Canaries, Ceuta et Melilla). L'identité et la résidence sont vérifiées à l'achat avec le passeport ; si le passeport n'indique pas la résidence, un justificatif supplémentaire peut être demandé (contrat de travail, titre de séjour, contrat de location). Les achats doivent être occasionnels, à usage personnel ou en cadeau, et la personne qui achète est celle qui emporte les biens hors de l'UE.",
   "sources": [
    {
     "nom": "Agencia Tributaria, informations générales sur la devolución del IVA a viajeros",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/informacion-general-sobre-devolucion-iva-viajeros.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Ton cas, français résidant en Israël : c’est la résidence habituelle hors de l’UE qui ouvre droit à la détaxe, pas la nationalité, et le vendeur la vérifie au moment de l’achat. Le règlement admet le passeport, un document d’identité ou toute autre preuve admise en droit. Ton passeport français ne montre pas que tu vis en Israël : présente ton passeport israélien et ta carte d’identité israélienne, qui porte ton adresse. Avec le seul passeport français, la détaxe peut être refusée.",
   "sources": [
    {
     "nom": "Agencia Tributaria, informations générales sur la détaxe des voyageurs",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/informacion-general-sobre-devolucion-iva-viajeros.html",
     "consulte": "2026-12-10"
    },
    {
     "nom": "Agencia Tributaria, note NI GA 14/2022 (preuves admises : passeport, document d’identité, tout autre moyen)",
     "url": "https://www3.agenciatributaria.gob.es/static_files/Sede/Tema/Aduanas/Notas_info/NI_2022/NIGA1422.pdf",
     "consulte": "2026-12-10"
    },
    {
     "nom": "Aena, devolución del IVA (passeport en cours de validité ou autre preuve admise)",
     "url": "https://www.aena.es/es/pasajeros/equipajes-controles/aduanas-devolucion-iva/devolucion-iva.html",
     "consulte": "2026-12-10"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Montant minimum : ni la page de l'Agencia Tributaria ni celle d'Aena ne mentionnent de montant minimum d'achat. Ce point reste à demander au magasin avant d'acheter.",
   "sources": [
    {
     "nom": "Agencia Tributaria, informations générales",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/informacion-general-sobre-devolucion-iva-viajeros.html",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Aena, devolución del IVA",
     "url": "https://www.aena.es/es/pasajeros/equipajes-controles/aduanas-devolucion-iva/devolucion-iva.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Procédure : le magasin émet à l'achat un document électronique de remboursement (DER, « tax free form ») après avoir vérifié l'identité et la résidence. À la sortie de l'UE par un aéroport espagnol, on valide le DER à une borne libre-service DIVA en scannant son code-barres ; une coche verte = validé, une croix rouge = passage obligatoire au bureau de scellement ou de douane. Il faut présenter les articles et une carte d'embarquement valable pour un vol quittant la zone TVA de l'UE, et valider avant d'enregistrer les bagages (« sans marchandise, pas de scellé »). Le document validé ne peut plus être modifié.",
   "sources": [
    {
     "nom": "Agencia Tributaria, validation des exigences DIVA",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/cumplimentacion-requisitos-obtencion-devolucion.html",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Aena, devolución del IVA",
     "url": "https://www.aena.es/es/pasajeros/equipajes-controles/aduanas-devolucion-iva/devolucion-iva.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Où valider à Madrid-Barajas T1 : Aena indique que les bornes DIVA se trouvent dans les zones d'enregistrement de l'aéroport (avant l'enregistrement) et renvoie au bureau de douane ou du « Resguardo Fiscal » pour les contrôles complémentaires. L'emplacement précis des bornes à la T1 n'est pas donné sur les pages consultées. Aena : +34 913 211 000 pour le service d'information aux passagers.",
   "sources": [
    {
     "nom": "Aena, devolución del IVA",
     "url": "https://www.aena.es/es/pasajeros/equipajes-controles/aduanas-devolucion-iva/devolucion-iva.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Délais : sortir de l'UE avec les biens dans les trois mois suivant l'achat. La demande de remboursement auprès du magasin peut se faire jusqu'à quatre ans après la vente. Remboursement : soit par une entité collaboratrice (qui retient une commission), soit directement par le magasin (TVA complète, en 15 jours). Nouveauté 2026 : depuis le 3 février 2026, seules les entités préalablement autorisées par l'AEAT peuvent rembourser ; la liste est publiée sur la sede électronique. Si la sortie de l'UE se fait dans un autre État membre, la borne en Espagne ne peut pas être utilisée.",
   "sources": [
    {
     "nom": "Agencia Tributaria, nouveautés DIVA 2026",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/novedades-diva/2026.html",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Agencia Tributaria, informations générales",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/informacion-general-sobre-devolucion-iva-viajeros.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "À demander en magasin : si le magasin émet un DER électronique (document « tax free »), comment est versé le remboursement (entité autorisée avec commission, ou magasin), et le montant minimum éventuel. Exclus : services, achats en ligne livrés à une adresse, biens destinés à une revente. Les services de contrôle peuvent refuser les achats d'un voyageur très fréquent.",
   "sources": [
    {
     "nom": "Agencia Tributaria, informations générales",
     "url": "https://sede.agenciatributaria.gob.es/Sede/viajeros-trabajadores-desplazados-fronterizos/devoluciones-iva-compras-viajeros/informacion-general-sobre-devolucion-iva-viajeros.html",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  }
 ],
 "pourboires": [
  {
   "fait": "En Espagne, le pourboire est facultatif et non attendu : pas de pourcentage fixe. Au restaurant, le montant habituel est d'environ 2 à 4 € si le service et le repas ont plu. Selon une enquête TheFork citée par The Local (août 2026), 63 % des clients laissent moins de 5 % de l'addition, 35 % entre 5 et 10 % et 2 % plus de 10 %. Dans les bars et cafés, on laisse rarement quelque chose (9 % des cas) ; arrondir ou laisser quelques pièces suffit. 61 % de ceux qui ne laissent rien estiment que le service est déjà inclus.",
   "sources": [
    {
     "nom": "The Local Spain, how to tip like a Spaniard (22/08/2026)",
     "url": "https://www.thelocal.es/20260822/inside-spain-how-to-tip-like-a-spaniard",
     "consulte": "2026-12-08"
    },
    {
     "nom": "esMadrid, conseils pratiques (pourboire facultatif)",
     "url": "https://www.madridcitytourism.com/editorial/consejos-practicos",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Attention à la mention « IVA no incluido » sur certaines cartes : c'est un supplément de TVA de 10 %, pas un pourboire. Les usages pour les taxis et les hôtels n'ont pas été trouvés dans une source fiable.",
   "sources": [
    {
     "nom": "esMadrid, conseils pratiques",
     "url": "https://www.madridcitytourism.com/editorial/consejos-practicos",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  }
 ],
 "securite": [
  {
   "fait": "Les vols à la tire (pickpockets) sont le principal risque cité par les guides pour Madrid, surtout à la Puerta del Sol, à la Plaza Mayor, sur Gran Vía, près du Palacio Real, au Retiro et au Rastro (marché du dimanche), ainsi que dans le métro (Sol, Callao, Atocha, correspondances des lignes 1, 2 et 3). Ces lieux viennent de guides touristiques, pas d'un communiqué officiel : la page France Diplomatie « Espagne » n'a pas pu être lue dans sa partie sécurité. À traiter comme informatif.",
   "sources": [
    {
     "nom": "Eurovista Trips, éviter les pickpockets à Madrid",
     "url": "https://eurovistatrips.com/es/evitar-carteristas-madrid/",
     "consulte": "2026-12-08"
    },
    {
     "nom": "France Diplomatie, Conseils aux voyageurs Espagne (rubrique sécurité à consulter)",
     "url": "https://www.diplomatie.gouv.fr/fr/conseils-aux-voyageurs/conseils-par-pays-destination/espagne/",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Conseils courants : sac fermé et devant soi, téléphone rangé près des portes du métro et aux heures de pointe, méfiance envers les bousculades et les diversions (faux touristes, personne qui vous heurte), rues bien éclairées la nuit.",
   "sources": [
    {
     "nom": "Eurovista Trips, éviter les pickpockets à Madrid",
     "url": "https://eurovistatrips.com/es/evitar-carteristas-madrid/",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "SATE (Servicio de Atención Turística de Emergencia, ex-Servicio de Atención al Turista Extranjero) : aide personnalisée aux touristes qui doivent se rendre dans un commissariat (plainte, démarches). esMadrid donne l'adresse Calle de Leganitos 19, 28013 (secteur Sol / Gran Vía), fiche mise à jour en avril 2025 ; mais la charte de services 2026 indique que le service a été fourni à Leganitos jusqu'en 2025 et, pendant des travaux, a été placé provisoirement au commissariat de Retiro. L'adresse actuelle n'est donc pas établie. Horaires 2025 : 10 h-20 h, 365 jours par an (une charte plus ancienne disait 8 h 30-22 h). Téléphone : 010 ou +34 914 800 010. Appeler avant de se déplacer.",
   "sources": [
    {
     "nom": "esMadrid, Foreign Tourist Assistance Service (SATE)",
     "url": "https://www.esmadrid.com/en/node/69397",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Ayuntamiento de Madrid, charte de services SATE 2026",
     "url": "https://transparencia.madrid.es/UnidadesDescentralizadas/Calidad/CARTAS%20SERVICIOS/SistemaCartasServicio/26%20CS_TuristaExtranjero/DEFINITIVA/CS_SATE-26.pdf",
     "consulte": "2026-12-08"
    },
    {
     "nom": "esMadrid, santé et urgences",
     "url": "https://www.madridcitytourism.com/editorial/salud-emergencias-madrid",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "La Policía Municipal dispose d'agents de « police touristique » plurilingues en gilet jaune fluo, de bureaux mobiles d'attention aux citoyens et d'une unité au terminal T4 de l'aéroport.",
   "sources": [
    {
     "nom": "esMadrid, santé et urgences",
     "url": "https://www.madridcitytourism.com/editorial/salud-emergencias-madrid",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  }
 ],
 "urgences": [
  {
   "fait": "112 : numéro unique d'urgence, gratuit, joignable 24 h sur 24 partout en Espagne et dans l'UE ; localise l'appelant et propose l'interprétation téléphonique jusqu'à 80 langues (esMadrid).",
   "sources": [
    {
     "nom": "esMadrid, santé et urgences (112)",
     "url": "https://www.madridcitytourism.com/editorial/salud-emergencias-madrid",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Comunidad de Madrid, 112",
     "url": "https://www.comunidad.madrid/servicios/112/telefono-cualquier-emergencia",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Policía Nacional : 091. Policía Municipal : 092 (le portail de la mairie le liste comme numéro d'urgence). SAMUR (urgences médicales de la ville) : en cas d'urgence, appeler le 112, qui déclenche les secours ; la page SAMUR Social de la mairie indique de passer par le 112.",
   "sources": [
    {
     "nom": "Time Out Madrid, numéros utiles (091)",
     "url": "https://www.timeout.com/madrid/travel/useful-telephone-numbers-in-madrid",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Ayuntamiento de Madrid, Policía Municipal (092)",
     "url": "https://www.madrid.es/portales/munimadrid/temas/PoliciaMunicipal.html",
     "consulte": "2026-12-08"
    },
    {
     "nom": "Ayuntamiento de Madrid, SAMUR Social",
     "url": "https://www.madrid.es/samursocial",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Ambassade de France : Calle de Salustiano Olózaga 9, 28001 Madrid ; standard +34 91 423 89 00, du lundi au vendredi 9 h-19 h (l'ambassade ne traite pas les affaires consulaires). Consulat général de France : calle del Marqués de la Ensenada 10, dans un bâtiment partagé avec des services de l'ambassade ; service consulaire +34 91 215 91 00 en semaine 9 h-17 h. Urgence consulaire hors horaires : +34 655 954 440 (pour de vraies urgences ; plages indiquées sur le site : lundi à mercredi 17 h 55-22 h, jeudi 17 h 30-22 h, vendredi 15 h-22 h, week-end et jours fériés 9 h-22 h).",
   "sources": [
    {
     "nom": "La France en Espagne, ambassade de France à Madrid",
     "url": "https://es.diplomatie.gouv.fr/fr/ambassade-de-france-madrid",
     "consulte": "2026-12-08"
    },
    {
     "nom": "La France en Espagne, en cas d'urgence",
     "url": "https://es.diplomatie.gouv.fr/fr/urgence",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Israël à Madrid : le site officiel du ministère israélien des Affaires étrangères indique « Consulat d'Israël à Madrid », C. de Velázquez 150, 28002 Madrid (Chamartín), ouvert au public du lundi au vendredi de 10 h à 14 h, fermé le week-end. Pour les urgences, la page mentionne une ligne WhatsApp réservée aux urgences ; le numéro n'a pas pu être lu (page inaccessible par le robot). Un annuaire d'entreprises donne le 91 782 95 00, non vérifié : à confirmer sur la page officielle avant de s'y fier.",
   "sources": [
    {
     "nom": "Ministère israélien des Affaires étrangères, contacts Espagne",
     "url": "https://embassies.gov.il/spain/en/contacts",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "a-confirmer"
  }
 ],
 "meteo": [
  {
   "fait": "Normales de décembre à Madrid-Retiro (AEMET, période 1981-2010) : température moyenne 6,9 °C, moyenne des maximales 10,0 °C, moyenne des minimales 3,6 °C ; précipitations 51 mm en moyenne, 6,8 jours de pluie (au moins 1 mm) ; 124 heures de soleil dans le mois.",
   "sources": [
    {
     "nom": "AEMET, valeurs climatologiques normales, Madrid Retiro",
     "url": "https://www.aemet.es/es/serviciosclimaticos/datosclimatologicos/valoresclimatologicos?l=3195",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Coucher du soleil à Madrid : 17 h 50 le 20 décembre 2026 (lever 8 h 33) et 17 h 51 le 22 décembre (lever 8 h 34). La nuit tombe donc avant 18 h ; à noter pour le départ de 8 h 30 le 22 : il fait nuit jusqu'à près de 8 h 30.",
   "sources": [
    {
     "nom": "timeanddate.com, lever et coucher du soleil à Madrid, décembre 2026",
     "url": "https://www.timeanddate.com/sun/spain/madrid?month=12&year=2026",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Repères récents (observations AEMET à Retiro, pas des normales) : décembre 2024, maximale de 16,6 °C le 7 et minimale de 0,1 °C les 15 et 21 ; décembre 2023, maximale de 13,1 °C et minimale de -0,2 °C. Un manteau chaud et des couches sont à prévoir, avec des matins proches de zéro possible.",
   "sources": [
    {
     "nom": "AEMET, bilan climatique décembre 2024, Comunidad de Madrid",
     "url": "https://www.aemet.es/documentos/es/serviciosclimaticos/vigilancia_clima/resumenes_climat/ccaa/comunidad-de-madrid/avance_climat_mad_dic_2024.pdf",
     "consulte": "2026-12-08"
    },
    {
     "nom": "AEMET, bilan climatique décembre 2023, Comunidad de Madrid",
     "url": "https://repositorio.aemet.es/bitstream/20.500.11765/15418/1/ACM_MAD_202312.pdf",
     "consulte": "2026-12-08"
    }
   ],
   "statut": "verifie"
  }
 ],
 "economies": [
  {
   "fait": "Le moins cher : le métro à l’arrivée et le bus Exprés de nuit au départ, soit 17,80 € de transports pour tout le séjour (carte et 10 voyages compris), contre 47,80 € avec le plan actuel (bus à l’arrivée, taxi au départ) ; le taxi de 5 h reste le plan, et le bus de nuit est ton choix.",
   "sources": [
    {
     "nom": "CRTM : billets simples et 10 voyages",
     "url": "https://crtm.es/billetes-y-tarifas/buscador/sencillos-y-10-viajes/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "CRTM : la carte Multi",
     "url": "https://www.crtm.es/billetes-y-tarifas/tarjeta-multi/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "CRTM : les transports vers l’aéroport",
     "url": "https://crtm.es/billetes-transporte-publico-aeropuerto-madrid",
     "consulte": "2026-12-14"
    },
    {
     "nom": "EMT Madrid : le bus Exprés Aeropuerto",
     "url": "https://www.emtmadrid.es/Aeropuerto",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Le billet 10 voyages coûte 7,30 €, soit 0,73 € le trajet, dans le métro (zone A), le Metro ligero 1 et les bus EMT. Il se charge sur la carte Multi : 2,50 € selon le CRTM (prix donné pour remplacer une carte perdue ; celui du premier achat n’est pas affiché). Pour l’aéroport en métro, ajoute le supplément de 3 € par passage.",
   "sources": [
    {
     "nom": "CRTM : billets simples et 10 voyages",
     "url": "https://crtm.es/billetes-y-tarifas/buscador/sencillos-y-10-viajes/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "CRTM : la carte Multi",
     "url": "https://www.crtm.es/billetes-y-tarifas/tarjeta-multi/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "CRTM : les transports vers l’aéroport",
     "url": "https://crtm.es/billetes-transporte-publico-aeropuerto-madrid",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Le bus Exprés Aeropuerto (ligne 203) coûte 5 €, tarif unique selon l’EMT et le CRTM : en espèces à bord (monnaie rendue jusqu’à 20 €) ou sans contact. Le billet touristique n’y est pas valable. De jour, il part d’Atocha de 6 h à 23 h 30, toutes les 15 à 20 min. De nuit, il part de la plaza de Cibeles de 0 h à 5 h 40, toutes les 35 min : horaires exacts à vérifier dans l’appli EMT.",
   "sources": [
    {
     "nom": "EMT Madrid : le bus Exprés Aeropuerto",
     "url": "https://www.emtmadrid.es/Aeropuerto",
     "consulte": "2026-12-14"
    },
    {
     "nom": "CRTM : les transports vers l’aéroport",
     "url": "https://crtm.es/billetes-transporte-publico-aeropuerto-madrid",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : le bus Exprés (départ de nuit à Cibeles)",
     "url": "https://www.madridcitytourism.com/editorial/bus-expres-aeropuerto-madrid",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Jeudi 17, le soir : la crèche de la Puerta del Sol, entrée libre jusqu’à 22 h, et les illuminations de Noël, allumées jusqu’à minuit.",
   "sources": [
    {
     "nom": "Madrid City Tourism : la crèche de la Comunidad (mise à jour du 9/12/2026)",
     "url": "https://www.madridcitytourism.com/agenda/belen-de-la-comunidad-de-madrid-real-casa-de-correos-puerta-del-sol",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Comunidad de Madrid : Navidad en Sol",
     "url": "https://www.comunidad.madrid/navidad-sol",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Ayuntamiento de Madrid : les illuminations de Noël",
     "url": "https://www.navidadmadrid.com/categoria/alumbrado-navideno",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Vendredi 18 : la Real Academia de San Fernando de 13 h 30 à 15 h, ou le Museo Lázaro Galdiano de 14 h à 15 h (même créneau : choisis l’un des deux). Toute la journée : Museo del Romanticismo, Museo Sorolla, Museo de Historia, Sala Alcalá 31, Espacio Fundación Telefónica et la crèche de CentroCentro. À 20 h, un concert à l’église du Perpetuo Socorro (gratuit selon la Guía del Ocio) ; le Cine Doré à 3 €. Déjà dans l’app : le Prado de 18 h à 20 h et le Reina Sofía de 19 h à 21 h.",
   "sources": [
    {
     "nom": "Real Academia de San Fernando : tarifs et réservations",
     "url": "https://www.realacademiabellasartessanfernando.com/visitas/tarifas-y-reservas/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo Lázaro Galdiano : charte des services (PDF)",
     "url": "https://www.museolazarogaldiano.es/sites/default/files/documentos/carta-servicios-museo-lazaro-galdiano.pdf",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo del Romanticismo : horaires et tarifs",
     "url": "https://www.cultura.gob.es/mromanticismo/visita/horariosytarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo Sorolla : tarifs",
     "url": "https://www.cultura.gob.es/msorolla/visita/tarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : Museo de Historia (mise à jour du 4/11/2026)",
     "url": "https://www.madridcitytourism.com/en/points-of-interest/museo-de-historia",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Comunidad de Madrid : l’exposition Miki Leal, Sala Alcalá 31",
     "url": "https://www.comunidad.madrid/actividades/2026/exposicion-miki-leal",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Espacio Fundación Telefónica : infos pratiques",
     "url": "https://espacio.fundaciontelefonica.com/en/?p=174",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Ayuntamiento de Madrid : la crèche de CentroCentro",
     "url": "https://www.navidadmadrid.com/evento/belen-del-ayuntamiento-de-madrid",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Guía del Ocio : les concerts gratuits de Noël 2026-2027",
     "url": "https://guiadelocio.es/madrid/plan/musica-en-la-calle-esta-navidad-en-madrid-conciertos-gratuitos-para-todos/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Filmoteca Española : tarifs du Cine Doré",
     "url": "https://www.cultura.gob.es/cultura/areas/cine/mc/fe/cine-dore/tarifas.html",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Samedi 19 : dès 14 h, le Museo Arqueológico Nacional (jusqu’à 20 h) et le Museo del Traje. Toute la journée : Museo del Romanticismo et Museo Sorolla. À 17 h, un concert en plein air au balcon du Teatro Español. Déjà dans l’app : le Prado de 18 h à 20 h, le Reina Sofía de 19 h à 21 h et le Thyssen de 21 h à 23 h.",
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
     "nom": "Museo del Traje : tarifs",
     "url": "https://www.cultura.gob.es/mtraje/visita/tarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo del Romanticismo : horaires et tarifs",
     "url": "https://www.cultura.gob.es/mromanticismo/visita/horariosytarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo Sorolla : tarifs",
     "url": "https://www.cultura.gob.es/msorolla/visita/tarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Ayuntamiento de Madrid : Sheila Blanco Quartet",
     "url": "https://www.navidadmadrid.com/evento/sheila-blanco-quartet",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Dimanche 20 : le Museo Arqueológico Nacional de 9 h 30 à 15 h ; jusqu’à 15 h aussi, le Museo Cerralbo (dernier accès à 14 h), le Museo del Romanticismo, le Museo Sorolla et le Museo del Traje ; la Casa Museo Lope de Vega (sur réservation) et l’Ermita de San Antonio de la Florida (fresques de Goya). À 17 h, du gospel en plein air au balcon du Teatro Español (gratuit selon la Guía del Ocio). Déjà dans l’app : le Rastro, le Reina Sofía de 12 h 30 à 14 h 30 et le Prado de 17 h à 19 h.",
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
     "nom": "Museo Cerralbo : horaires et tarifs",
     "url": "https://www.cultura.gob.es/mcerralbo/visita/horariosytarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo del Romanticismo : horaires et tarifs",
     "url": "https://www.cultura.gob.es/mromanticismo/visita/horariosytarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo Sorolla : tarifs",
     "url": "https://www.cultura.gob.es/msorolla/visita/tarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo del Traje : tarifs",
     "url": "https://www.cultura.gob.es/mtraje/visita/tarifas.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Comunidad de Madrid : Casa Museo Lope de Vega",
     "url": "https://www.comunidad.madrid/centros/casa-museo-lope-vega",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : Ermita de San Antonio de la Florida (mise à jour du 6/11/2026)",
     "url": "https://www.madridcitytourism.com/en/points-of-interest/ermita-de-san-antonio-de-la-florida",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Guía del Ocio : les concerts gratuits de Noël 2026-2027",
     "url": "https://guiadelocio.es/madrid/plan/musica-en-la-calle-esta-navidad-en-madrid-conciertos-gratuitos-para-todos/",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Lundi 21, presque tous les musées ferment. Gratuits : la Fundación MAPFRE (Sala Recoletos) de 14 h à 20 h, les jardins du Campo del Moro de 10 h à 18 h, la crèche de la Puerta del Sol de 10 h à 22 h et, à 19 h, le concert des jardins de Sabatini (gratuit selon la Guía del Ocio). Déjà dans l’app : le Thyssen de 12 h à 16 h, le Palais royal de 16 h à 18 h et la Galería de las Colecciones Reales de 18 h à 20 h (pour les citoyens de l’UE), le Prado de 18 h à 20 h et le Reina Sofía de 19 h à 21 h.",
   "sources": [
    {
     "nom": "Fundación MAPFRE : l’exposition « Prerrafaelismo »",
     "url": "https://www.fundacionmapfre.org/en/art-and-culture/exhibitions/recoletos-hall/women-artists-pathways-through-pre-raphaelitism/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : Campo del Moro (mise à jour du 10/12/2026)",
     "url": "https://www.madridcitytourism.com/puntos-de-interes/campo-del-moro",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : la crèche de la Comunidad (mise à jour du 9/12/2026)",
     "url": "https://www.madridcitytourism.com/agenda/belen-de-la-comunidad-de-madrid-real-casa-de-correos-puerta-del-sol",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Ayuntamiento de Madrid : le concert des jardins de Sabatini",
     "url": "https://www.navidadmadrid.com/evento/nacion-funk-all-stars-feat-koko-jean-davis",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Guía del Ocio : les concerts gratuits de Noël 2026-2027",
     "url": "https://guiadelocio.es/madrid/plan/musica-en-la-calle-esta-navidad-en-madrid-conciertos-gratuitos-para-todos/",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "Les cartes ne valent pas le coup pour toi. La Madrid City Card (33,40 € pour 5 jours) coûte le prix du billet touristique et n’offre aucune entrée gratuite. L’Abono Paseo del Arte (32,80 €) fait doublon avec les heures gratuites du Prado, du Reina Sofía et du Thyssen. La Tarjeta Anual des musées d’État (36,06 €) et le Go City Pass (129 € pour 2 jours) sont trop chers face aux gratuités.",
   "sources": [
    {
     "nom": "Madrid City Tourism : la Madrid City Card",
     "url": "https://www.madridcitytourism.com/madrid-city-card",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Museo Thyssen : l’Abono Paseo del Arte",
     "url": "https://museothyssen.org/en/node/22626",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : le Prado (Tarjeta Anual, mise à jour du 19/11/2026)",
     "url": "https://www.madridcitytourism.com/puntos-de-interes/museo-del-prado",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Go City : le pass ou les billets à l’unité (mise à jour du 23/11/2026)",
     "url": "https://gocity.com/en/madrid/things-to-do/should-i-buy-the-go-city-madrid-pass-or-individual-tickets",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Au restaurant, l’eau du robinet est gratuite : la loi 7/2022 oblige les bars et les restaurants à en offrir. Demande « agua del grifo » ; elle est bonne à boire à Madrid. Le pain ou la petite tapa servis d’office peuvent coûter 2 ou 3 € : tu peux les refuser.",
   "sources": [
    {
     "nom": "Ministerio de Consumo : l’eau du robinet gratuite (31/05/2022)",
     "url": "https://portal-cec.consumo.gob.es/es/comunicacion/noticias/2022/nueva-norma-que-garantiza-agua-de-grifo-gratis-en-hosteleria-y-reduce-el",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : informations pratiques",
     "url": "https://www.madridcitytourism.com/en/editorial/practical-information",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Pour les courses : Mercadona ouvre en général du lundi au samedi de 9 h à 21 h 30 et ferme le dimanche, donc pas de Mercadona le 20. Un Carrefour City a ouvert en octobre 2024 au n° 4 de la Puerta del Sol (horaires à confirmer). Dans les zones touristiques, la plupart des commerces ouvrent tous les jours, dimanche compris.",
   "sources": [
    {
     "nom": "El Independiente : les horaires de Mercadona (11/05/2026)",
     "url": "https://www.elindependiente.com/sociedad/2026/05/11/abre-mercadona-15-mayo-madrid-san-isidro/",
     "consulte": "2026-12-14"
    },
    {
     "nom": "El Español : un Carrefour City à la Puerta del Sol (9/10/2024)",
     "url": "https://elespanol.com/madrid/sociedad/20241009/cibeles-plaza-espana-emblematico-lugar-madrid-contara-supermercado-primera-vez-trt/891661202_0.html",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Madrid City Tourism : informations pratiques",
     "url": "https://www.madridcitytourism.com/en/editorial/practical-information",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  },
  {
   "fait": "100 Montaditos (chaîne espagnole de petits sandwichs) : le dimanche 20 est le seul jour « Euromanía » de ton séjour, avec tous les montaditos à 1 € toute la journée. Les boissons ne sont pas comprises, la vente à emporter coûte 0,50 € de plus, et seuls les restaurants qui participent font l’offre. L’adresse la plus proche de l’hôtel n’a pas été vérifiée.",
   "sources": [
    {
     "nom": "100 Montaditos : les promotions",
     "url": "https://spain.100montaditos.com/es/promociones",
     "consulte": "2026-12-14"
    },
    {
     "nom": "100 Montaditos : les conditions de l’Euromanía",
     "url": "https://spain.100montaditos.com/es/condiciones-euromania",
     "consulte": "2026-12-14"
    },
    {
     "nom": "Cronista : manger pour 1 € au centre de Madrid (10/06/2026)",
     "url": "https://www.cronista.com/espana/actualidad-es/la-joya-oculta-en-el-centro-de-madrid-este-restaurante-ofrece-comida-por-1-euro-cuenta-con-mas-de-100-opciones-para-degustar/",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Au Cine Doré, le cinéma de la Filmoteca Española (Calle de Santa Isabel 3, métro Antón Martín), une séance coûte 3 € (2 € en tarif réduit). Séances du mardi au dimanche : vendredi 18, samedi 19 ou dimanche 20, pas le lundi 21. En hiver, le guichet ouvre de 17 h à 20 h ; billets aussi en ligne.",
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
    }
   ],
   "statut": "verifie"
  },
  {
   "fait": "Les soldes d’hiver commencent après ton départ : Zara le 6 janvier en ligne et le 7 en magasin, Mango vers le 6 ou le 7, El Corte Inglés vers le 7, Primark début janvier. Au 10 décembre, aucune date n’était officielle. Pendant ton séjour, les vraies remises sont dans les outlets.",
   "sources": [
    {
     "nom": "El Demócrata : les dates des soldes de janvier 2027 (10/12/2026)",
     "url": "https://www.democrata.es/sociedad/rebajas-enero-2027-fechas-zara-mango-corte-ingles/",
     "consulte": "2026-12-14"
    }
   ],
   "statut": "a-confirmer"
  }
 ]
};
