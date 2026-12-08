// Contenu propre à l'écran « Conseils » : les phrases d'espagnol, la valise, le matin du 22, l'installation.
// Les faits sourcés (transports, rythme, détaxe, pourboires, sécurité, urgences) viennent de data/pratique.ts.
import type { ElementChecklist } from './checklists';

export interface Phrase { es: string; prononciation: string; fr: string }

/** Prononciation pour une oreille française : « th » comme en anglais, « kh » pour la jota (r raclé), « é » toujours fermé. */
export const PHRASES: { theme: string; phrases: Phrase[] }[] = [
  {
    theme: 'Politesse',
    phrases: [
      { es: 'Hola', prononciation: 'o-la', fr: 'Bonjour, salut' },
      { es: 'Buenos días', prononciation: 'bwé-noss di-ass', fr: 'Bonjour (le matin)' },
      { es: 'Buenas noches', prononciation: 'bwé-nass no-tchéss', fr: 'Bonsoir, bonne nuit' },
      { es: 'Por favor', prononciation: 'por fa-bor', fr: 'S’il vous plaît' },
      { es: 'Gracias', prononciation: 'gra-thi-ass', fr: 'Merci' },
      { es: '¿Habla inglés?', prononciation: 'a-bla inn-gléss', fr: 'Vous parlez anglais ?' },
    ],
  },
  {
    theme: 'Au bar et à table',
    phrases: [
      { es: 'Una mesa para uno, por favor', prononciation: 'ou-na mé-ssa pa-ra ou-no', fr: 'Une table pour une personne' },
      { es: '¿Me pone una caña?', prononciation: 'mé po-né ou-na ka-gna', fr: 'Une petite bière pression, s’il vous plaît' },
      { es: 'Un vermut, por favor', prononciation: 'oun bèr-mout', fr: 'Un vermouth, s’il vous plaît' },
      { es: '¿Qué me recomienda?', prononciation: 'ké mé ré-ko-myén-da', fr: 'Que me conseillez-vous ?' },
      { es: 'Está buenísimo', prononciation: 'ess-ta bwé-ni-ssi-mo', fr: 'C’est délicieux' },
      { es: 'La cuenta, por favor', prononciation: 'la kwén-ta', fr: 'L’addition, s’il vous plaît' },
      { es: '¿Puedo pagar con tarjeta?', prononciation: 'pwé-do pa-gar konn tar-khé-ta', fr: 'Je peux payer par carte ?' },
    ],
  },
  {
    theme: 'En boutique',
    phrases: [
      { es: '¿Cuánto cuesta?', prononciation: 'kwann-to kwéss-ta', fr: 'Combien ça coûte ?' },
      { es: '¿Lo tienen en otra talla?', prononciation: 'lo tyé-nén én o-tra ta-ya', fr: 'Vous l’avez dans une autre taille ?' },
      { es: '¿Dónde están los probadores?', prononciation: 'donn-dé ess-tann loss pro-ba-do-réss', fr: 'Où sont les cabines d’essayage ?' },
      { es: 'Solo estoy mirando', prononciation: 'so-lo ess-toï mi-rann-do', fr: 'Je regarde seulement' },
      { es: '¿Hacen tax free?', prononciation: 'a-thén tax free', fr: 'Vous faites la détaxe ?' },
    ],
  },
  {
    theme: 'Se déplacer',
    phrases: [
      { es: '¿Dónde está el metro?', prononciation: 'donn-dé ess-ta él mé-tro', fr: 'Où est le métro ?' },
      { es: '¿Cómo llego a la Gran Vía?', prononciation: 'ko-mo yé-go a la grann bi-a', fr: 'Comment je vais à la Gran Vía ?' },
      { es: 'A la izquierda, a la derecha', prononciation: 'a la ith-kyèr-da, a la dé-ré-tcha', fr: 'À gauche, à droite' },
      { es: 'Todo recto', prononciation: 'to-do rèk-to', fr: 'Tout droit' },
      { es: 'Al aeropuerto, terminal uno', prononciation: 'al a-é-ro-pwèr-to, tèr-mi-nal ou-no', fr: 'À l’aéroport, terminal 1 (au taxi)' },
    ],
  },
  {
    theme: 'Le soir',
    phrases: [
      { es: '¿A qué hora abre?', prononciation: 'a ké o-ra a-bré', fr: 'Ça ouvre à quelle heure ?' },
      { es: '¿Hay que pagar entrada?', prononciation: 'aï ké pa-gar én-tra-da', fr: 'L’entrée est payante ?' },
      { es: '¿Bailamos?', prononciation: 'baï-la-moss', fr: 'On danse ?' },
      { es: 'Soy de Tel Aviv', prononciation: 'soï dé tel a-biv', fr: 'Je viens de Tel Aviv' },
    ],
  },
  {
    theme: 'En cas de problème',
    phrases: [
      { es: '¡Ayuda!', prononciation: 'a-you-da', fr: 'À l’aide !' },
      { es: 'Necesito un médico', prononciation: 'né-thé-ssi-to oun mé-di-ko', fr: 'J’ai besoin d’un médecin' },
      { es: 'Me han robado', prononciation: 'mé ann ro-ba-do', fr: 'On m’a volé' },
    ],
  },
];

export const CHECKLIST_VALISE: ElementChecklist[] = [
  { id: 'valise-passeport', titre: 'Passeport', detail: 'Contrôle des passeports à l’arrivée et au départ (vols hors Schengen)' },
  { id: 'valise-cartes', titre: 'Carte bancaire, et une seconde carte de secours' },
  { id: 'valise-telephone', titre: 'Téléphone, chargeur et batterie externe' },
  { id: 'valise-adaptateur', titre: 'Adaptateur de prise européenne', detail: 'Prises de types C et F en Espagne' },
  { id: 'valise-manteau', titre: 'Manteau chaud, écharpe et gants', detail: 'De 3,6 à 10 °C en moyenne en décembre (AEMET)' },
  { id: 'valise-parapluie', titre: 'Parapluie compact', detail: '6,8 jours de pluie en moyenne en décembre (AEMET)' },
  { id: 'valise-chaussures', titre: 'Chaussures confortables pour marcher' },
  { id: 'valise-soiree', titre: 'Une tenue pour sortir', detail: 'Zahara, YASS!, Chueca' },
  { id: 'valise-sac', titre: 'Petit sac fermé, à porter devant soi', detail: 'Contre les pickpockets de Sol et du métro' },
  { id: 'valise-medicaments', titre: 'Médicaments personnels' },
  { id: 'valise-ecouteurs', titre: 'Écouteurs pour le vol' },
];
