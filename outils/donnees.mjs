// Transforme la recherche (.recherche/*.json, sources et dates comprises) en fichiers typés de l'app :
// src/data/lieux.ts, agenda.ts, pratique.ts, applis.ts et reperes.ts. À relancer après chaque passe de vérification.
// node outils/donnees.mjs
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '..');
const lire = async (f) => JSON.parse(await readFile(path.join(racine, '.recherche', f), 'utf8'));
const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const CATEGORIES = new Set(['restaurant', 'tapas', 'cafe', 'bar', 'lgbt', 'soiree', 'shopping', 'visite', 'photo', 'healthy', 'casher']);
const problemes = [];
const entete = (quoi) => `// ${quoi} : généré par outils/donnees.mjs à partir de la recherche (.recherche/). Ne pas modifier à la main :\n// corriger la recherche puis relancer « node outils/donnees.mjs ». Chaque entrée porte ses sources et sa date.\n`;

// Les lieux déjà dans l'app qui sont aussi des bons plans : un créneau gratuit vérifié (fiche « prix ») ou gratuits tout le temps.
const PETITS_PRIX_EXISTANTS = new Set(['museo-del-prado', 'museo-reina-sofia', 'museo-thyssen-bornemisza', 'palacio-real-de-madrid', 'galeria-de-las-colecciones-reales', 'templo-de-debod']);

function lieu(x, fichier) {
  const cats = (x.categories ?? []).filter((c) => CATEGORIES.has(c));
  if (!cats.length) problemes.push(`${fichier}:${x.id} sans catégorie valide`);
  if (typeof x.lat !== 'number' || typeof x.lon !== 'number') problemes.push(`${fichier}:${x.id} sans coordonnées`);
  if (!x.sources?.length) problemes.push(`${fichier}:${x.id} sans source`);
  const horaires = x.horaires ? Object.fromEntries(JOURS.map((j) => [j, x.horaires[j] ?? null])) : null;
  return {
    id: x.id, nom: x.nom, categories: cats, quartier: x.quartier ?? '', adresse: x.adresse ?? '',
    lat: x.lat, lon: x.lon, pourquoi: x.pourquoi ?? '', aFaire: x.aFaire ?? [], horaires,
    horairesNote: x.horairesNote ?? null, bonHoraire: x.bonHoraire ?? null, prix: x.prix ?? null, site: x.site ?? null,
    sources: (x.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-08' })),
    statut: x.statut === 'verifie' ? 'verifie' : 'a-confirmer', aConfirmer: x.aConfirmer ?? [], pertinence: x.pertinence ?? 3,
    ...(x.incontournable ? { incontournable: true } : {}),
    // Une boutique de chaussures (Shopping › Boutiques › Chaussures et sneakers) ; un bon plan (filtre « Petits prix » d'Explorer).
    ...(x.chaussures ? { chaussures: true } : {}),
    ...(x.petitPrix || PETITS_PRIX_EXISTANTS.has(x.id) ? { petitPrix: true } : {}),
    // L'audioguide d'un musée ou d'un monument : comment, combien, en quelle langue, sources à l'appui.
    ...(x.audioguide?.texte ? { audioguide: {
      texte: x.audioguide.texte, lien: x.audioguide.lien ?? null, statut: x.audioguide.statut === 'verifie' ? 'verifie' : 'a-confirmer',
      sources: (x.audioguide.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-12' })),
    } } : {}),
  };
}

// Le même lieu trouvé par deux recherches : on garde une fiche et on réunit les catégories.
const ALIAS = { 'azotea-circulo-bellas-artes': 'azotea-circulo-de-bellas-artes' };
const lieux = [];
const vus = new Set();
const enAttente = [];
for (const f of ['tables.json', 'nuit.json', 'shopping.json', 'visites.json', 'photo-incontournables.json', 'healthy-casher.json', 'shopping-2.json', 'chaussures-boutiques.json', 'petits-prix.json', 'marques-casual.json']) {
  if (!(await readFile(path.join(racine, '.recherche', f), 'utf8').then(() => true).catch(() => false))) continue;
  for (const x of await lire(f)) {
    if (ALIAS[x.id]) { enAttente.push(x); continue; }
    if (vus.has(x.id)) { problemes.push(`${f}:${x.id} en double`); continue; }
    vus.add(x.id);
    lieux.push(lieu(x, f));
  }
}
for (const x of enAttente) {
  const garde = lieux.find((l) => l.id === ALIAS[x.id]);
  if (garde) garde.categories = [...new Set([...garde.categories, ...(x.categories ?? []).filter((c) => CATEGORIES.has(c))])];
}
lieux.sort((a, b) => b.pertinence - a.pertinence || a.nom.localeCompare(b.nom, 'fr'));

// Les événements gratuits du séjour (crèches, concerts) s'ajoutent à l'agenda s'ils ont été cherchés.
const agendaGratuit = await readFile(path.join(racine, '.recherche', 'agenda-gratuit.json'), 'utf8').then(JSON.parse).catch(() => []);
const agenda = [...(await lire('agenda.json')), ...agendaGratuit].map((x) => ({
  id: x.id, titre: x.titre, date: x.date ?? null, du: x.du ?? null, au: x.au ?? null, heure: x.heure ?? null,
  lieu: x.lieu, adresse: x.adresse ?? null, lat: x.lat ?? null, lon: x.lon ?? null, prixAPartirDe: x.prixAPartirDe ?? null,
  billetterie: x.billetterie ?? null, description: x.description ?? '',
  sources: (x.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-08' })),
  statut: x.statut === 'verifie' ? 'verifie' : 'a-confirmer', aConfirmer: x.aConfirmer ?? [], pertinence: x.pertinence ?? 3,
}));

const pratique = await lire('pratique.json');
// Conseils › Économiser : les bons plans pour dépenser moins (recherche du 14/12/2026), s'ils ont été cherchés.
const economies = await readFile(path.join(racine, '.recherche', 'economies.json'), 'utf8').then(JSON.parse).catch(() => null);
if (economies?.economies?.length) pratique.economies = economies.economies.map((f) => ({ fait: f.fait, sources: (f.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-14' })), statut: f.statut === 'verifie' ? 'verifie' : 'a-confirmer' }));

// Les applis de transport (Conseils › Transports) : textes raccourcis ici, faits et sources tels que la recherche les a notés.
const AFFICHAGE_APPLIS = {
  'Official Metro de Madrid': ['transports', 'Official Metro de Madrid', 'L’appli officielle du métro : plan, itinéraires, trafic en direct.'],
  'EMT Madrid': ['transports', 'EMT Madrid', 'Les bus de la ville : arrêts proches et temps d’attente en direct.'],
  'Madrid Mobility 360': ['transports', 'Madrid Mobility 360', 'L’appli de l’EMT qui combine bus, métro, train, vélo et taxi ; elle vend aussi le billet de bus.'],
  'Renfe Cercanias': ['transports', 'Renfe Cercanías', 'Les trains de banlieue : horaires et trains en direct.'],
  'bicimad': ['transports', 'BiciMAD', 'Les vélos électriques en libre-service : compte, déverrouillage, stations.'],
  'Tarjeta Transporte': ['transports', 'Tarjeta Transporte', 'Lit le solde et recharge une carte de transport en plastique ; elle n’est plus mise à jour.'],
  'Citymapper': ['itineraires', 'Citymapper', 'Itinéraires en transports en commun : métro, bus EMT et Cercanías.'],
  'Moovit: Transporte Público': ['itineraires', 'Moovit', 'Itinéraires en transports en commun : métro, bus EMT et BiciMAD.'],
  'Google Maps': ['itineraires', 'Google Maps', 'Itinéraires en transports avec horaires en direct.'],
  'Plans (Apple Maps)': ['itineraires', 'Plans', 'Déjà sur ton iPhone, avec des itinéraires en transports en commun.'],
  'TxMad': ['taxi', 'TxMad', 'L’appli officielle des taxis de la mairie : prix du trajet, suppléments, stations proches.'],
  'Freenow by Lyft - taxi & more': ['taxi', 'FreeNow', 'Commander un taxi ou une course.'],
  'Cabify, viaja como te mereces': ['taxi', 'Cabify', 'Taxi ou VTC, avec le prix estimé avant de partir.'],
  'Uber - Viajes en taxi y más': ['taxi', 'Uber', 'VTC et Uber Taxi, prix affiché avant de confirmer.'],
};
const applis = [];
for (const x of await lire('apps-transport.json')) {
  const a = AFFICHAGE_APPLIS[x.nom];
  if (!a) continue; // le paiement sans contact est déjà dans les faits ; « Mi Tarjeta Transporte » n'existe que sur Android
  const id = x.appStore?.match(/id(\d+)/)?.[1];
  applis.push({
    nom: a[1], groupe: a[0], usage: a[2], editeur: x.editeur ?? '',
    // Lien sans pays : l'App Store ouvre la fiche dans le pays du compte de Victor.
    lien: id ? `https://apps.apple.com/app/id${id}` : null,
    sources: (x.sources ?? []).map((s) => ({ nom: s.nom, url: s.url, consulte: s.consulte ?? '2026-12-09' })),
    statut: x.statut === 'verifie' ? 'verifie' : 'a-confirmer',
  });
}
const manquantes = Object.keys(AFFICHAGE_APPLIS).filter((n) => !applis.some((a) => a.nom === AFFICHAGE_APPLIS[n][1]));
if (manquantes.length) problemes.push(`applis introuvables dans la recherche : ${manquantes.join(', ')}`);
await writeFile(path.join(racine, 'src/data/applis.ts'), `${entete('Applis de transport')}import type { Source, Statut } from './types';\n\nexport interface Appli { nom: string; groupe: 'transports' | 'itineraires' | 'taxi'; usage: string; editeur: string; lien: string | null; sources: Source[]; statut: Statut }\n\nexport const APPLIS: Appli[] = ${JSON.stringify(applis, null, 1)};\n`);

await writeFile(path.join(racine, 'src/data/lieux.ts'), `${entete('Lieux')}import type { Lieu } from './types';\n\nexport const LIEUX: Lieu[] = ${JSON.stringify(lieux, null, 1)};\n\nexport const lieuParId = (id: string) => LIEUX.find((l) => l.id === id);\n`);
await writeFile(path.join(racine, 'src/data/agenda.ts'), `${entete('Agenda')}import type { Evenement } from './types';\n\nexport const AGENDA: Evenement[] = ${JSON.stringify(agenda, null, 1)};\n\nexport const evenementParId = (id: string) => AGENDA.find((e) => e.id === id);\n`);
await writeFile(path.join(racine, 'src/data/pratique.ts'), `${entete('Infos pratiques')}import type { Source, Statut } from './types';\n\nexport interface Fait { fait: string; sources: Source[]; statut: Statut }\n\nexport const PRATIQUE: Record<string, Fait[]> = ${JSON.stringify(pratique, null, 1)};\n`);

// Le shopping (Conseils › Shopping) : tendances de la saison et guide pratique, s'ils ont été cherchés.
const lireSi = async (f, defaut) => readFile(path.join(racine, '.recherche', f), 'utf8').then(JSON.parse).catch(() => defaut);
const apostrophesAudit = (t) => String(t ?? '').replace(/'/g, '’');
const srcs = (l) => (l ?? []).map((s) => ({ nom: s.nom.replace(/\s*\(lue? dans le navigateur de Victor\)/i, ''), url: s.url, consulte: s.consulte ?? '2026-12-09' }));
const st = (s) => (s === 'verifie' ? 'verifie' : 'a-confirmer');
const tend = await lireSi('tendances.json', { tendances: [], couleurs: [], couleurDeLAnnee: null });
// Les chaussures (14/12) : leurs tendances et leurs pièces rejoignent celles de la saison.
const chaussures = await lireSi('chaussures-tendances.json', { tendances: [], pieces: [] });
// L'audit casual (15/12, sa demande : « les tendances essentielles pour homme 2026-2027, casual style Zara/EME ») :
// ses tendances passent en tête (marquées casual), ses pièces rejoignent les autres, ses marques ont leur fiche.
const casual = await lireSi('audit-casual.json', { audit: [], tendances: [], pieces: [], marques: [], consulte: '2026-12-15' });
tend.tendances = [...(casual.tendances ?? []).map((t) => ({ ...t, casual: true })), ...(tend.tendances ?? []), ...(chaussures.tendances ?? [])];
const guide = await lireSi('shopping-guide.json', { marques: [], pratique: [], comparaisonPrix: null });
// « ouChercher » n'est pas repris : les sites des enseignes refusent la lecture, rien ne prouve que la pièce est en rayon à Madrid.
const TENDANCES = (tend.tendances ?? []).map((t) => ({ id: t.id, titre: t.titre, quoi: t.quoi ?? '', commentLePorter: t.commentLePorter ?? '', pieces: t.pieces ?? [], ouChercher: [], sources: srcs(t.sources), statut: st(t.statut), ...(t.casual ? { casual: true } : {}) }));
const COULEURS = (tend.couleurs ?? []).filter((c) => /^#[0-9a-f]{6}$/i.test(c.hex ?? '')).map((c) => ({ nom: c.nom, hex: c.hex, sources: srcs(c.sources) }));
const COULEUR_ANNEE = tend.couleurDeLAnnee?.nom ? { nom: tend.couleurDeLAnnee.nom, annee: tend.couleurDeLAnnee.annee ?? 2027, sources: srcs(tend.couleurDeLAnnee.sources) } : null;
const MARQUES = (guide.marques ?? []).map((m) => ({
  id: m.id, nom: m.nom, groupe: m.groupe ?? '', style: m.style ?? '', gamme: m.gamme ?? '', exemplePrix: m.exemplePrix ?? null, pourToi: m.pourToi ?? '',
  lieuIds: (m.lieuIds ?? []).filter((id) => lieux.some((l) => l.id === id)), adresse: m.adresse ?? null, sources: srcs(m.sources), statut: st(m.statut),
}));
// L'essentiel en une phrase (résumé des faits sourcés, écrit ici), le fait complet s'ouvre d'un toucher.
const EN_BREF = {
  'ouverture-dimanche-feries': 'Le dimanche 20, chaque magasin choisit d’ouvrir ou non : regarde son horaire dans Boutiques.',
  'soldes-hiver-2027': 'Pas encore de date ; l’an dernier, les soldes Inditex ont commencé le 7 janvier, après ton séjour.',
  'promos-avant-noel': 'Déjà des réductions chez Springfield, Pedro del Hierro, Scalpers et Adolfo Domínguez.',
  'el-corte-ingles-touristes': 'Détaxe Global Blue sur place (Preciados 3, 1er étage) et une carte qui rend 10 % aux non-résidents.',
  'retours-zara-israel': 'Un achat Zara fait en Espagne ne se rend ni ne s’échange en Israël : essaie tout sur place.',
  'tailles-espagne-israel': 'Les tailles Zara sont les mêmes qu’en Israël.',
  'detaxe-zara': 'Demande le document tax free en caisse, passeport et carte d’identité israéliens en main ; pas de minimum.',
  'cal-travel-bons': 'Achète ton bon juste avant d’entrer : 10 % chez Primark, H&M, Sephora, Adidas, Nike… mais pas chez Zara.',
  'foule-sol-preciados': 'Jusqu’au 7 janvier, Preciados et Carmen peuvent passer en sens unique pour les piétons.',
};
const PRATIQUE_SHOPPING = (guide.pratique ?? []).map((f) => ({ id: f.id, titre: f.titre, enBref: EN_BREF[f.id] ?? null, fait: f.fait, sources: srcs(f.sources), statut: st(f.statut), aConfirmer: f.aConfirmer ?? null }));
const sansBref = PRATIQUE_SHOPPING.filter((f) => !f.enBref).map((f) => f.id);
if (sansBref.length) problemes.push(`faits shopping sans résumé : ${sansBref.join(', ')}`);
const cp = guide.comparaisonPrix;
const COMPARAISON = cp?.articles?.length ? { articles: cp.articles, ecartMoyenPourcent: cp.ecartMoyenPourcent ?? null, taux: cp.taux ?? 3.5457, consulte: cp.consulte ?? '2026-12-09', statut: st(cp.statut), note: cp.note ?? '' } : null;
const ind = await lireSi('indispensables.json', { indispensables: [], note: '' });
ind.indispensables = [...(ind.indispensables ?? []), ...(chaussures.pieces ?? []), ...(casual.pieces ?? [])];
const AUDIT_CASUAL = { lignes: (casual.audit ?? []).map(apostrophesAudit), consulte: casual.consulte ?? '2026-12-15' };
const MARQUES_AUDIT = (casual.marques ?? []).map((m) => ({ id: m.id, nom: m.nom, pourquoi: apostrophesAudit(m.pourquoi ?? ''), sources: srcs(m.sources), statut: st(m.statut) }));
const INDISPENSABLES = (ind.indispensables ?? []).map((x) => ({ id: x.id, marque: x.marque, nom: x.nom, nomBoutique: x.nomBoutique ?? '', prix: Number(x.prix), url: x.url, tendance: TENDANCES.some((t) => t.id === x.tendance) ? x.tendance : null, pourquoi: x.pourquoi ?? '', consulte: x.consulte ?? '2026-12-09' }));
const sansTendance = (ind.indispensables ?? []).filter((x) => x.tendance && !TENDANCES.some((t) => t.id === x.tendance));
if (sansTendance.length) problemes.push(`indispensables sans tendance connue : ${sansTendance.map((x) => x.id).join(', ')}`);
// Les pièces du comparatif Zara (même fiche, même prix) servent aussi au styliste (tenues, ce qu'il te manque).
// id = « zara- » + le numéro du modèle ; le manteau, déjà parmi les pièces de l'hiver, n'est pas repris.
const PIECES_COMPAREES = (COMPARAISON?.articles ?? []).map((a) => ({
  id: `zara-${String(a.reference).split('/')[0]}`, marque: 'Zara', nom: a.nom.replace(/\s*\([^)]*\)\s*$/, ''), nomBoutique: a.nom.match(/\(([^)]*)\)\s*$/)?.[1] ?? '',
  prix: Number(a.prixEspagne), url: a.urlEs, tendance: null, pourquoi: '', consulte: COMPARAISON.consulte,
})).filter((x) => !INDISPENSABLES.some((y) => y.url === x.url));
// Le styliste (15/12) : la cabine d'essayage (règles écrites ici, sources trouvées par la recherche) et la taille
// selon la marque (guides officiels). Une règle sans source reste « à confirmer ».
const sty = await lireSi('styliste.json', { tailles: [], comparaison: null, israel: [], cabine: [] });
// Textes alignés le 15/12 sur ce que disent les sources trouvées (Gentleman's Gazette, Woolmark, AAOS) ;
// la recherche donne les sources et le statut. Le cuir n'a pas de source : il reste « à confirmer ».
const REGLES_CABINE = {
  epaules: 'Veste et manteau : la couture de l’épaule dépasse à peine l’os de l’épaule ; pour un manteau, un peu plus, mais pas trop, sinon il fait des plis.',
  manches: 'Veste : la manche laisse voir environ 1,25 cm de chemise, un peu plus si tu aimes.',
  manteau: 'Manteau : essaie-le avec ce que tu mettras dessous, gros pull ou veste ; boutonné, s’il fait des plis en X, il est trop serré.',
  pantalon: 'Pantalon : le bas casse à peine sur la chaussure, ou pas du tout.',
  maille: 'Maille : regarde l’étiquette et cherche la laine ; elle s’étire puis reprend sa forme, et l’air qu’elle retient garde la chaleur.',
  cuir: 'Cuir : il se détend un peu en se portant ; prends-le ajusté plutôt qu’ample.',
  chaussures: 'Chaussures : essaie-les en fin de journée, avec des chaussettes aussi épaisses que celles que tu porteras ; il faut environ 1,3 cm devant le plus long orteil, et le talon ne doit pas glisser.',
};
// Dans l'app, la règle est déjà rangée sous sa pièce : « Veste et manteau : » tombe, la phrase reprend une majuscule.
const sansPrefixe = (t) => { const u = t.replace(/^[^:]{2,30} : /, ''); return u.charAt(0).toUpperCase() + u.slice(1); };
const apostrophes = (t) => String(t ?? '').replace(/'/g, '’');
const CABINE = Object.entries(REGLES_CABINE).map(([id, texte]) => {
  const r = (sty.cabine ?? []).find((x) => x.id === id);
  const sources = srcs(r?.sources).map((x) => ({ ...x, nom: apostrophes(x.nom) }));
  return { id, regle: sansPrefixe(texte), sources, statut: r?.statut === 'verifie' && sources.length ? 'verifie' : 'a-confirmer' };
});
// La taille selon la marque, en une phrase (résumé des faits sourcés, écrit ici) ; le détail s'ouvre d'un toucher.
// Zara n'est pas repris : la recherche n'a lu qu'une coupe de fiche, et « Mes tailles » dit déjà que ses tailles sont celles d'Israël.
const TAILLE_BREF = {
  'Scuffers': 'Coupe large : en M, le sweat fait 65 cm de large ; le mannequin de 1,87 m porte un M.',
  'EME Studios': 'Pour un effet ample, prends une taille au-dessus, conseille la marque.',
  'Nike': 'Entre deux tailles, prends la plus grande ; l’Air Force 1 taille grand : une demi-taille de moins.',
  'adidas': 'La Samba taille normalement : prends ta taille habituelle. Les pointures vont par tiers.',
  'New Balance': 'La 530 taille un peu petit : une demi-taille de plus, selon le site israélien.',
  'Mango': 'Coupe droite ; le mannequin de 1,85 m porte un M.',
  'Bershka': 'Coupe large (boxy) ; le mannequin de 1,87 m porte un L.',
  'Massimo Dutti': 'Le mannequin de 1,87 m porte un M, ou un L selon la couleur.',
  'Pull&Bear': 'Le mannequin de 1,78 m porte un S.',
};
const TAILLES_SANS_BREF = new Set(['Zara']);
// Pourquoi une marque n'a pas pu être comparée, en quelques mots (résumé de la raison notée par la recherche).
const NON_COMPARE_BREF = { 'Mango': 'en Israël, son site ne vend que la femme', 'Levi’s': 'pas de site officiel en Israël', "Levi's": 'pas de site officiel en Israël' };
const cm = sty.comparaison;
const articlesCm = (cm?.articles ?? []).filter((a) => a.marque && Number(a.prixEspagne) > 0 && Number(a.prixIsrael) > 0 && /^https:/.test(a.urlEs ?? '') && /^https:/.test(a.urlIl ?? ''));
const COMPARAISON_MARQUES = articlesCm.length && Number(cm.taux) > 0 ? {
  taux: Number(cm.taux), tauxDate: cm.tauxDate ?? sty.consulte ?? '2026-12-15',
  tauxSource: cm.tauxSource?.url ? { nom: cm.tauxSource.nom, url: cm.tauxSource.url, consulte: cm.tauxDate ?? '2026-12-15' } : null,
  articles: articlesCm.map((a) => ({ marque: a.marque, nom: a.nom, reference: a.reference ?? '', couleur: a.couleur ?? '', prixEspagne: Number(a.prixEspagne), prixIsrael: Number(a.prixIsrael), urlEs: a.urlEs, urlIl: a.urlIl, consulte: a.consulte ?? sty.consulte ?? '2026-12-15', note: a.note ?? '', statut: st(a.statut ?? 'verifie') })),
  nonCompares: (cm.nonCompares ?? []).filter((n) => n.marque).map((n) => ({ marque: n.marque, raison: NON_COMPARE_BREF[n.marque] ?? n.raison ?? '' })),
} : null;
const MARQUES_ISRAEL = (sty.israel ?? []).filter((m) => m.marque).map((m) => ({ marque: m.marque, boutique: typeof m.boutiqueEnIsrael === 'boolean' ? m.boutiqueEnIsrael : null, livraison: typeof m.livraisonEnIsrael === 'boolean' ? m.livraisonEnIsrael : null,
  // « Scuffers, accueil : message … » devient « Scuffers, accueil » : la preuve est derrière le lien.
  sources: srcs(m.sources).map((x) => ({ ...x, nom: apostrophes(x.nom.split(' : ')[0]) })), statut: st(m.statut) }));
const TAILLES_MARQUES = (sty.tailles ?? []).filter((t) => t.marque && t.resume && !TAILLES_SANS_BREF.has(t.marque))
  .map((t) => ({ marque: t.marque, resume: TAILLE_BREF[t.marque] ?? apostrophes(t.resume), detail: (t.detail ?? []).filter(Boolean).map(apostrophes), sources: srcs(t.sources).map((x) => ({ ...x, nom: apostrophes(x.nom) })), statut: st(t.statut) }))
  .sort((a, b) => (a.statut === b.statut ? 0 : a.statut === 'verifie' ? -1 : 1));
const sansBrefTaille = (sty.tailles ?? []).filter((t) => t.marque && !TAILLE_BREF[t.marque] && !TAILLES_SANS_BREF.has(t.marque)).map((t) => t.marque);
if (sansBrefTaille.length) problemes.push(`tailles sans résumé : ${sansBrefTaille.join(', ')}`);
const bz = await lireSi('buzz.json', { buzz: [], emeStudios: null });
const BUZZ = (bz.buzz ?? []).map((x) => ({ id: x.id, marque: x.marque, piece: x.piece, ceQuOnEnDit: x.ceQuOnEnDit, ton: ['positif', 'mitige', 'negatif'].includes(x.ton) ? x.ton : 'mitige', sources: srcs(x.sources), statut: st(x.statut) }));
// En une phrase pour l'écran (résumé de la fiche sourcée) ; la fiche complète reste dans la recherche.
const EME_BREF = 'Streetwear espagnol né à Elche en 2017 : mailles, sweats oversize, denim et vestes, avec une boutique à Madrid.';
const EME = bz.emeStudios?.quoi ? { bref: EME_BREF, lieuId: lieux.some((l) => l.id === 'eme-studios-fuencarral-47') ? 'eme-studios-fuencarral-47' : null, quoi: bz.emeStudios.quoi, style: bz.emeStudios.style ?? '', exemplePrix: bz.emeStudios.exemplePrix ?? null, site: bz.emeStudios.site ?? null, magasinMadrid: bz.emeStudios.magasinMadrid ?? null, sources: srcs(bz.emeStudios.sources), statut: st(bz.emeStudios.statut) } : null;
await writeFile(path.join(racine, 'src/data/shopping.ts'), `${entete('Shopping')}import type { Tendance, CouleurSaison, Marque, FaitShopping, ComparaisonPrix, Source, Indispensable, Buzz, FicheMarque, RegleCabine, TailleMarque, ComparaisonMarques, MarqueIsrael, Statut } from './types';\n\nexport const TENDANCES: Tendance[] = ${JSON.stringify(TENDANCES, null, 1)};\n\nexport const COULEURS: CouleurSaison[] = ${JSON.stringify(COULEURS, null, 1)};\n\nexport const COULEUR_ANNEE: { nom: string; annee: number; sources: Source[] } | null = ${JSON.stringify(COULEUR_ANNEE, null, 1)};\n\nexport const MARQUES: Marque[] = ${JSON.stringify(MARQUES, null, 1)};\n\nexport const PRATIQUE_SHOPPING: FaitShopping[] = ${JSON.stringify(PRATIQUE_SHOPPING, null, 1)};\n\nexport const COMPARAISON: ComparaisonPrix | null = ${JSON.stringify(COMPARAISON, null, 1)};\n\n/** ${ind.note ?? ''} */\nexport const INDISPENSABLES: Indispensable[] = ${JSON.stringify(INDISPENSABLES, null, 1)};\n\n/** Les pièces du comparatif Zara, reprises par le styliste. */\nexport const PIECES_COMPAREES: Indispensable[] = ${JSON.stringify(PIECES_COMPAREES, null, 1)};\n\n/** La cabine d'essayage : les règles et leurs sources. */\nexport const CABINE: RegleCabine[] = ${JSON.stringify(CABINE, null, 1)};\n\n/** La taille selon la marque, d'après les guides officiels. */\nexport const TAILLES_MARQUES: TailleMarque[] = ${JSON.stringify(TAILLES_MARQUES, null, 1)};\n\n/** Espagne ou Israël hors Zara (sites officiels, taux du jour du relevé). */\nexport const COMPARAISON_MARQUES: ComparaisonMarques | null = ${JSON.stringify(COMPARAISON_MARQUES, null, 1)};\n\n/** Les marques espagnoles vendues ou non en Israël. */\nexport const MARQUES_ISRAEL: MarqueIsrael[] = ${JSON.stringify(MARQUES_ISRAEL, null, 1)};\n\n/** L'audit casual du 15/12 : ce qui manquait à l'app pour son style. */\nexport const AUDIT_CASUAL: { lignes: string[]; consulte: string } = ${JSON.stringify(AUDIT_CASUAL, null, 1)};\n\n/** Les marques ajoutées par l'audit : pourquoi elles collent à son style, avec leurs sources. */\nexport const MARQUES_AUDIT: { id: string; nom: string; pourquoi: string; sources: Source[]; statut: Statut }[] = ${JSON.stringify(MARQUES_AUDIT, null, 1)};\n\nexport const BUZZ: Buzz[] = ${JSON.stringify(BUZZ, null, 1)};\n\nexport const EME_STUDIOS: FicheMarque | null = ${JSON.stringify(EME, null, 1)};\n`);
console.log(`Styliste : ${CABINE.filter((r) => r.statut === 'verifie').length}/${CABINE.length} règles sourcées, ${TAILLES_MARQUES.length} marques (tailles), ${COMPARAISON_MARQUES?.articles.length ?? 0} articles comparés hors Zara, ${MARQUES_ISRAEL.length} marques (Israël)`);
console.log(`Shopping : ${TENDANCES.length} tendances, ${COULEURS.length} couleurs, ${INDISPENSABLES.length} pièces, ${BUZZ.length} avis, ${MARQUES.length} marques, ${PRATIQUE_SHOPPING.length} faits, comparaison ${COMPARAISON ? 'oui' : 'non'}`);

// Repères légers pour l'écran « Aujourd'hui » : seulement les lieux et événements cités dans le programme.
const programme = await readFile(path.join(racine, 'src/data/programme.ts'), 'utf8');
const cites = new Set([...programme.matchAll(/(?:lieuId|evenementId): '([^']+)'/g)].map((m) => m[1]));
const reperes = {};
// Le copilote « Maintenant » a besoin, pour chaque étape, de ses horaires (ouvert à l'arrivée ?) et de deux idées sur place.
for (const l of lieux) if (cites.has(l.id)) reperes[l.id] = { lat: l.lat, lon: l.lon, nom: l.nom, adresse: l.adresse, horaires: l.horaires, aFaire: l.aFaire.slice(0, 2) };
for (const e of agenda) if (cites.has(e.id) && e.lat != null) reperes[e.id] = { lat: e.lat, lon: e.lon, nom: e.lieu, adresse: e.adresse ?? 'Madrid' };
const manquants = [...cites].filter((id) => !reperes[id]);
if (manquants.length) problemes.push(`programme : repères introuvables ${manquants.join(', ')}`);
// Et, le soir, les bars et clubs ouverts autour de Victor : seulement les lieux vérifiés, avec leurs horaires.
const nuit = lieux.filter((l) => l.statut === 'verifie' && l.horaires && l.categories.some((c) => ['bar', 'lgbt', 'soiree'].includes(c)))
  .map((l) => ({ id: l.id, nom: l.nom, lat: l.lat, lon: l.lon, horaires: l.horaires, lgbt: l.categories.includes('lgbt') }));
await writeFile(path.join(racine, 'src/data/reperes.ts'), `${entete('Repères du programme')}import type { Horaires } from './types';\n\nexport interface Repere { lat: number; lon: number; nom: string; adresse: string; horaires?: Horaires | null; aFaire?: string[] }\n\nexport const REPERES: Record<string, Repere> = ${JSON.stringify(reperes, null, 1)};\n\n/** Bars et clubs vérifiés, pour « ce soir autour de toi ». */\nexport const NUIT: { id: string; nom: string; lat: number; lon: number; horaires: Horaires; lgbt: boolean }[] = ${JSON.stringify(nuit, null, 1)};\n`);

const compte = (cat) => lieux.filter((l) => l.categories.includes(cat)).length;
console.log(`${lieux.length} lieux (${lieux.filter((l) => l.statut === 'verifie').length} vérifiés) :`,
  ['restaurant', 'tapas', 'cafe', 'bar', 'lgbt', 'soiree', 'shopping', 'visite', 'photo', 'healthy', 'casher'].map((c) => `${c} ${compte(c)}`).join(', '));
console.log(`${agenda.length} événements (${agenda.filter((e) => e.statut === 'verifie').length} vérifiés)`);
if (problemes.length) console.log('À regarder :', problemes.join(' | '));
