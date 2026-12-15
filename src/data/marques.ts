// Les marques de l'onglet Shopping (15/12, choix de Victor : la « Vitrine »). Écrit à la main : les boutiques
// viennent des lieux relevés (data/lieux.ts), les logos de src/assets/marques/, gardés dans l'app pour marcher
// sans réseau. Chaque logo a sa source et sa licence ; sans logo, la tuile écrit le nom de la marque.
//   - Simple Icons (CC0) : Zara, Nike, adidas, New Balance, Fnac, Uniqlo, The North Face ;
//   - le site officiel de la marque (lu le 15/12) : Scuffers, EME Studios, Morrison, Foot Locker, Footdistrict,
//     HOFF, Camper, Ecoalf, Scalpers, El Ganso, Pedro del Hierro, Adolfo Domínguez, Bimba y Lola, Birkenstock,
//     Las Rozas Village ;
//   - Wikimedia Commons (domaine public), pour les sites qui refusent les robots : Mango, Massimo Dutti,
//     Pull&Bear, Bershka, Stradivarius, ASICS, Vans, Primark, Loewe, Levi’s.
// Sans logo trouvé : El Corte Inglés, Lefties, Sfera, On, Springfield, The Style Outlets, COS, Nude Project, et Carhartt WIP
// (Commons n'a que le logo de Carhartt, la marque mère : on écrit le nom plutôt que de montrer un autre logo).

export type Famille = 'sneakers' | 'createurs' | 'espagnole' | 'internationale' | 'grands';
export const FAMILLES: { id: Famille; nom: string }[] = [
  { id: 'sneakers', nom: 'Sneakers' },
  { id: 'createurs', nom: 'Créateurs espagnols' },
  { id: 'espagnole', nom: 'Mode espagnole' },
  { id: 'internationale', nom: 'Mode internationale' },
  { id: 'grands', nom: 'Grands magasins et outlets' },
];

export interface Logo { url: string; source: string; licence: string }
/** `foncer` : un logo clair (prévu pour un fond sombre), passé en noir sur la tuile blanche. */
export interface MarqueVitrine { id: string; nom: string; famille: Famille; lieux: string[]; logo: Logo | null; foncer?: boolean }

const URLS = import.meta.glob('../assets/marques/*', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const fichier = (f: string, source: string, licence: string): Logo | null => {
  const url = URLS[`../assets/marques/${f}`];
  return url ? { url, source, licence } : null;
};
const si = (f: string) => fichier(f, 'Simple Icons (simpleicons.org)', 'CC0 ; le logo reste une marque déposée');
const officiel = (f: string, site: string) => fichier(f, `Site officiel (${site}), lu le 15/12/2026`, 'Logo de la marque, pour un usage personnel');
const commons = (f: string, titre: string) => fichier(f, `Wikimedia Commons (${titre})`, 'Domaine public');

export const MARQUES_VITRINE: MarqueVitrine[] = [
  // Sneakers
  { id: 'nike', nom: 'Nike', famille: 'sneakers', logo: si('nike.svg'), lieux: ['nike-gran-via-30', 'nike-serrano-19'] },
  { id: 'adidas', nom: 'adidas', famille: 'sneakers', logo: si('adidas.svg'), lieux: ['adidas-gran-via-21', 'adidas-originals-serrano-21'] },
  { id: 'new-balance', nom: 'New Balance', famille: 'sneakers', logo: si('new-balance.svg'), lieux: ['new-balance-fuencarral-23'] },
  { id: 'footdistrict', nom: 'Footdistrict', famille: 'sneakers', logo: officiel('footdistrict.png', 'footdistrict.com'), lieux: ['footdistrict-valverde-35'] },
  { id: 'hoff', nom: 'HOFF', famille: 'sneakers', logo: officiel('hoff.svg', 'thehoffbrand.com'), lieux: ['hoff-velazquez-37'] },
  { id: 'morrison', nom: 'Morrison', famille: 'sneakers', logo: officiel('morrison.svg', 'morrisonshoes.com'), lieux: ['morrison-fuencarral-55'] },
  { id: 'foot-locker', nom: 'Foot Locker', famille: 'sneakers', logo: officiel('foot-locker.svg', 'footlocker.es'), lieux: ['foot-locker-preciados-6', 'foot-locker-fuencarral-4'] },
  { id: 'asics', nom: 'ASICS', famille: 'sneakers', logo: commons('asics.svg', 'File:Asics Logo.svg'), lieux: ['asics-alcala-44'] },
  { id: 'vans', nom: 'Vans', famille: 'sneakers', logo: commons('vans.svg', 'File:Vans-logo.svg'), lieux: ['vans-montera-43'] },
  { id: 'on', nom: 'On', famille: 'sneakers', logo: null, lieux: ['on-serrano-17'] },
  { id: 'birkenstock', nom: 'Birkenstock', famille: 'sneakers', logo: officiel('birkenstock.png', 'birkenstock.com'), lieux: ['birkenstock-claudio-coello-44'] },
  // Créateurs espagnols
  { id: 'scuffers', nom: 'Scuffers', famille: 'createurs', logo: officiel('scuffers.svg', 'scuffers.com'), lieux: ['scuffers-fuencarral-74', 'scuffers-las-rozas-village'] },
  { id: 'eme-studios', nom: 'EME Studios', famille: 'createurs', logo: officiel('eme-studios.svg', 'emestudios.com'), lieux: ['eme-studios-fuencarral-47'] },
  { id: 'ecoalf', nom: 'Ecoalf', famille: 'createurs', logo: officiel('ecoalf.svg', 'ecoalf.com'), lieux: ['ecoalf-flagship-santa-barbara'] },
  { id: 'camper', nom: 'Camper', famille: 'createurs', logo: officiel('camper.svg', 'camper.com'), lieux: ['camper-serrano-24'] },
  { id: 'bimba-y-lola', nom: 'Bimba y Lola', famille: 'createurs', logo: officiel('bimba-y-lola.svg', 'bimbaylola.com'), lieux: ['bimba-y-lola-serrano-22'] },
  { id: 'adolfo-dominguez', nom: 'Adolfo Domínguez', famille: 'createurs', logo: officiel('adolfo-dominguez.svg', 'adolfodominguez.com'), lieux: ['adolfo-dominguez-serrano-40'] },
  { id: 'loewe', nom: 'Loewe', famille: 'createurs', logo: commons('loewe.svg', 'File:LOEWE-Logo.svg'), lieux: ['casa-loewe-serrano-34'] },
  { id: 'nude-project', nom: 'Nude Project', famille: 'createurs', logo: null, lieux: ['nude-project-fuencarral-18'] },
  // Mode espagnole
  { id: 'zara', nom: 'Zara', famille: 'espagnole', logo: si('zara.svg'), lieux: ['zara-gran-via-34', 'zara-preciados-18', 'zara-serrano-23', 'zara-fuencarral-126', 'zara-plaza-de-espana-19'] },
  { id: 'mango', nom: 'Mango', famille: 'espagnole', logo: commons('mango.svg', 'File:Mango logo.svg'), lieux: ['mango-serrano-60'] },
  { id: 'massimo-dutti', nom: 'Massimo Dutti', famille: 'espagnole', logo: commons('massimo-dutti.svg', 'File:Massimo Dutti logo.svg'), lieux: ['massimo-dutti-goya-67'] },
  { id: 'pull-bear', nom: 'Pull&Bear', famille: 'espagnole', logo: commons('pull-bear.svg', 'File:Pull&Bear logo 2023.svg'), lieux: ['pull-and-bear-gran-via-32'] },
  { id: 'bershka', nom: 'Bershka', famille: 'espagnole', logo: commons('bershka.svg', 'File:Bershka logo 2023.svg'), lieux: ['bershka-preciados-13', 'bershka-gran-via-25'] },
  { id: 'stradivarius', nom: 'Stradivarius', famille: 'espagnole', logo: commons('stradivarius.svg', 'File:Stradivarius logo 2012.svg'), lieux: ['stradivarius-gran-via-30'] },
  { id: 'lefties', nom: 'Lefties', famille: 'espagnole', logo: null, lieux: ['lefties-montera-45'] },
  { id: 'sfera', nom: 'Sfera', famille: 'espagnole', logo: null, lieux: ['sfera-preciados-4'] },
  { id: 'scalpers', nom: 'Scalpers', famille: 'espagnole', logo: officiel('scalpers.svg', 'scalperscompany.com'), lieux: [] },
  { id: 'el-ganso', nom: 'El Ganso', famille: 'espagnole', logo: officiel('el-ganso.svg', 'elganso.com'), lieux: [] },
  { id: 'pedro-del-hierro', nom: 'Pedro del Hierro', famille: 'espagnole', logo: officiel('pedro-del-hierro.svg', 'pedrodelhierro.com'), lieux: [] },
  { id: 'springfield', nom: 'Springfield', famille: 'espagnole', logo: null, lieux: [] },
  // Mode internationale (15/12 : Uniqlo, sa demande ; les marques de l'audit casual viendront ici)
  { id: 'uniqlo', nom: 'Uniqlo', famille: 'internationale', logo: si('uniqlo.svg'), lieux: ['uniqlo-gran-via-37', 'uniqlo-goya-6', 'uniqlo-castellana-85'] },
  // L'audit casual du 15/12 : les marques qui manquaient pour son style (boutiques vérifiées sur Google Maps).
  { id: 'levis', nom: 'Levi’s', famille: 'internationale', logo: commons('levis.svg', 'File:Levi\'s logo.svg'), lieux: ['levis-fuencarral-24', 'levis-preciados-28'] },
  { id: 'carhartt-wip', nom: 'Carhartt WIP', famille: 'internationale', logo: null, lieux: ['carhartt-wip-fuencarral-90'] },
  { id: 'the-north-face', nom: 'The North Face', famille: 'internationale', logo: si('the-north-face.svg'), lieux: ['the-north-face-fuencarral-26'] },
  { id: 'cos', nom: 'COS', famille: 'internationale', logo: null, lieux: ['cos-claudio-coello-53'] },
  // Grands magasins et outlets
  { id: 'las-rozas-village', nom: 'Las Rozas Village', famille: 'grands', logo: officiel('las-rozas-village.svg', 'thebicestercollection.com'), foncer: true, lieux: ['las-rozas-village'] },
  { id: 'el-corte-ingles', nom: 'El Corte Inglés', famille: 'grands', logo: null, lieux: ['el-corte-ingles-callao-gourmet-experience'] },
  { id: 'primark', nom: 'Primark', famille: 'grands', logo: commons('primark.svg', 'File:Primark Logo 2024.svg'), lieux: ['primark-gran-via-32'] },
  { id: 'fnac', nom: 'Fnac', famille: 'grands', logo: si('fnac.svg'), lieux: ['fnac-callao', 'fnac-goya'] },
  { id: 'the-style-outlets', nom: 'The Style Outlets', famille: 'grands', logo: null, lieux: ['the-style-outlets-sanse'] },
];

export const marqueParId = (id: string) => MARQUES_VITRINE.find((m) => m.id === id);

/** « Tes marques » par défaut : son vendredi (Las Rozas, Fuencarral, Serrano) et ses tenues (Zara, Mango, EME Studios). */
export const EPINGLEES_PAR_DEFAUT = ['las-rozas-village', 'scuffers', 'eme-studios', 'zara', 'mango', 'nike', 'footdistrict', 'hoff'];
export const CLE_EPINGLEES = 'marques-epinglees';
