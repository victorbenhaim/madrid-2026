// Photographie l'app au format iPhone 15 Pro (393 × 852), en sombre et en clair, dans le moteur de Safari,
// et relève ce qui déborde, les zones tactiles trop petites et les erreurs de la console.
// node outils/capturer.mjs [--vues aujourdhui,reservations] [--plein] [--moteur chromium]
import { webkit, chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const arg = (nom, defaut) => { const i = process.argv.indexOf(`--${nom}`); return i > -1 ? process.argv[i + 1] : defaut; };
const BASE = arg('base', 'http://localhost:5321/madrid-2026/');
const MOTEUR = arg('moteur', 'webkit');
const PLEIN = process.argv.includes('--plein');
const LISTE = { 'shopping-vue': 'liste', 'taux-eur-ils': 'TAUX', 'shopping-budget': 600,
  'shopping-liste': [{ id: 'a', nom: 'Manteau en laine', magasin: 'Massimo Dutti', prix: 229, achete: true }, { id: 'b', nom: 'Pull col roulé', magasin: 'Zara', prix: 39.95, achete: true }, { id: 'c', nom: 'Mocassins', magasin: 'Camper', prix: 145, achete: false }],
  detaxe: [{ id: 'liste-a', magasin: 'Massimo Dutti', montant: 229, der: true }] };
// Instants simulés : avant le départ (aujourd'hui), le matin du départ, et un jour à Madrid.
const VUES = {
  'aujourdhui-avant': { route: '/', maintenant: '2026-12-08T19:30:00+02:00' },
  aujourdhui: { route: '/', maintenant: '2026-12-17T09:41:00+02:00' },
  'aujourdhui-j2': { route: '/', maintenant: '2026-12-18T11:20:00+01:00' },
  programme: { route: '/programme/2', maintenant: '2026-12-18T11:20:00+01:00' },
  explorer: { route: '/explorer', maintenant: '2026-12-18T11:20:00+01:00' },
  lieu: { route: '/explorer/bodega-de-la-ardosa', maintenant: '2026-12-17T21:40:00+01:00' },
  reservations: { route: '/reservations', maintenant: '2026-12-17T09:41:00+02:00' },
  conseils: { route: '/conseils', maintenant: '2026-12-08T19:30:00+02:00' },
  'conseils-22': { route: '/conseils/depart22', maintenant: '2026-12-08T19:30:00+02:00' },
  'conseils-phrases': { route: '/conseils/phrases', maintenant: '2026-12-08T19:30:00+02:00' },
  'conseils-detaxe': { route: '/conseils/detaxe', maintenant: '2026-12-08T19:30:00+02:00',
    stockage: { detaxe: [{ id: 'a', magasin: 'Zara Gran Vía', montant: 89.95, der: true }, { id: 'b', magasin: 'Loewe Serrano', montant: 450, der: false }] } },
  'conseils-transports': { route: '/conseils/transports', maintenant: '2026-12-08T19:30:00+02:00' },
  'conseils-argent': { route: '/conseils/argent', maintenant: '2026-12-08T19:30:00+02:00', stockage: { 'taux-eur-ils': 'TAUX' } },
  'programme-variante': { route: '/programme/2', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'choix-programme': { '2026-12-18': 'photos' } } },
  'programme-guide': { route: '/programme/3', maintenant: '2026-12-19T08:30:00+01:00', stockage: { 'choix-programme': { '2026-12-19': 'guide' } } },
  'lieu-juana': { route: '/explorer/juana-la-loca', maintenant: '2026-12-18T11:20:00+01:00' },
  'programme-tolede': { route: '/programme/3', maintenant: '2026-12-19T08:30:00+01:00', stockage: { 'choix-programme': { '2026-12-19': 'tolede' } } },
  'aujourdhui-taxi': { route: '/', maintenant: '2026-12-19T23:40:00+01:00', clic: 'Pour le taxi' },
  'aujourdhui-veille': { route: '/', maintenant: '2026-12-21T20:00:00+01:00', stockage: { detaxe: [{ id: 'a', magasin: 'Zara Gran Vía', montant: 89.95, der: true }] } },
  'lieu-casher': { route: '/explorer/fuego-steakhouse-kosher', maintenant: '2026-12-20T19:00:00+01:00' },
  // Le suivi de la détaxe fait foi : le manteau est détaxé parce que son achat (liste-a) y figure.
  'shopping-liste': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-budget': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE, clic: 'Modifier le budget' },
  // Une nouvelle adresse pas encore trouvée sur le plan : la carte de l'hôtel le dit.
  'reservations-hotel-introuvable': { route: '/reservations/hotel', maintenant: '2026-12-17T09:41:00+02:00',
    stockage: { hotel: { statut: 'a-reserver', nom: 'Hotel Regina', adresse: 'Calle Imaginaria 999, Madrid', adressePlacee: 'Calle de Alcalá 19, 28014 Madrid', lat: 40.41795, lon: -3.69983, nuits: 5, petitDejeuner: true, arrivee: 'à partir de 14 h', depart: 'avant 12 h', bagagerie: 'Bagagerie 24 h/24', site: null } } },
  'shopping-boutiques': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'boutiques' } },
  'shopping-tendances': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tendances', 'taux-eur-ils': 'TAUX' } },
  // Le plan vivant d'Aujourd'hui (à photographier avec --moteur chromium : WebKit sans écran ne dessine pas le plan).
  'aujourdhui-madrid': { route: '/', maintenant: '2026-12-19T12:05:00+01:00', extra: '&position=hotel', stockage: { coches: ['j3-palais', 'j3-almudena'] }, attente: 3500 },
  'aujourdhui-sur-place': { route: '/', maintenant: '2026-12-19T12:35:00+01:00', extra: '&position=40.41548,-3.70740', stockage: { coches: ['j3-palais', 'j3-almudena'] }, attente: 3500 },
  'aujourdhui-soiree': { route: '/', maintenant: '2026-12-20T02:00:00+01:00', extra: '&position=hotel', attente: 3500 },
  // Le vendredi 18 vu par l'écran Aujourd'hui (question de Victor du 15/12 : « comment l'app réagira le jour-même ? »).
  'aujourdhui-vendredi-15h': { route: '/', maintenant: '2026-12-18T15:05:00+01:00', extra: '&position=hotel' },
  // L'onglet Shopping (15/12) : la Vitrine, le mode Modifier, les pages de marques.
  'shopping-vitrine': { route: '/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-marque-zara': { route: '/shopping/marque/zara', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-marque-scuffers': { route: '/shopping/marque/scuffers', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-marque-massimo-dutti': { route: '/shopping/marque/massimo-dutti', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-marque-new-balance': { route: '/shopping/marque/new-balance', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-marque-scalpers': { route: '/shopping/marque/scalpers', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE },
  'shopping-vitrine-modifier': { route: '/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: LISTE, clic: 'Modifier' },
  // L'affiche du jour (15/12) : vendredi 18 à 15 h 05, samedi matin (réveil), le 17 au soir ; les crédits des photos.
  'affiche-vendredi': { route: '/', maintenant: '2026-12-18T15:05:00+01:00', extra: '&position=hotel', attente: 3000 },
  'affiche-samedi-matin': { route: '/', maintenant: '2026-12-19T08:40:00+01:00', extra: '&position=hotel', attente: 3000 },
  'affiche-17-soir': { route: '/', maintenant: '2026-12-17T22:30:00+01:00', extra: '&position=hotel', attente: 3000 },
  'credits-photos': { route: '/conseils/photos', maintenant: '2026-12-18T15:05:00+01:00', attente: 1500 },
  'maquette-a': { route: '/', maintenant: '2026-12-19T12:05:00+01:00', extra: '&maquette=a&position=hotel', stockage: { coches: ['j3-palais', 'j3-almudena'] } },
  'maquette-b': { route: '/', maintenant: '2026-12-19T12:05:00+01:00', extra: '&maquette=b&position=hotel', stockage: { coches: ['j3-palais', 'j3-almudena'] } },
  'maquette-c': { route: '/', maintenant: '2026-12-19T12:05:00+01:00', extra: '&maquette=c&position=hotel', stockage: { coches: ['j3-palais', 'j3-almudena'] } },
  'shopping-eme': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tendances', 'shopping-marque': 'EME Studios', 'taux-eur-ils': 'TAUX' } },
  'shopping-scuffers': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tendances', 'shopping-marque': 'Scuffers', 'taux-eur-ils': 'TAUX' } },
  'lieu-scuffers': { route: '/explorer/scuffers-fuencarral-74', maintenant: '2026-12-18T11:20:00+01:00' },
  // Le styliste (15/12) : les tenues, puis ce qu'il te manque une fois la garde-robe cochée.
  'shopping-tenues': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tenues' } },
  'shopping-cabine': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'toi', 'mes-tailles': { haut: 'M', bas: '32', chaussures: '43', manteau: 'L' } } },
  'shopping-espagne': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'toi', 'shopping-budget': 600, 'cabine-piece': 'chaussures' } },
  'shopping-manque': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tenues', 'garde-robe': { a: ['jean', 'bottines', 'baskets', 'chemise'], fait: true } }, clic: 'Ce que j’ai déjà' },
  'shopping-garde-robe': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tenues', 'garde-robe': { a: ['jean', 'baskets'], fait: false } }, clic: 'Ce que j’ai déjà' },
  'shopping-tenues-manque': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'tenues', 'garde-robe': { a: ['jean', 'bottines', 'baskets', 'chemise'], fait: true } } },
  // Réveil, programmes plus amples et bons plans (14/12).
  'aujourdhui-reveil': { route: '/', maintenant: '2026-12-18T09:20:00+01:00', extra: '&position=hotel' },
  'programme-j2-shopping': { route: '/programme/2', maintenant: '2026-12-18T09:20:00+01:00', stockage: { reveil: { '2026-12-18': '09:20' } } },
  'programme-j5-gratuit': { route: '/programme/5', maintenant: '2026-12-21T11:00:00+01:00' },
  'explorer-petits-prix': { route: '/explorer', maintenant: '2026-12-18T11:20:00+01:00', clic: 'Petits prix' },
  'shopping-chaussures': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'boutiques' } },
  'conseils-economies': { route: '/conseils/economies', maintenant: '2026-12-14T10:00:00+02:00' },
  // Hôtel réservé pour de bon (14/12) : la fiche, le budget, les deux bars ajoutés, la journée « Tout près » du 17.
  'aujourdhui-14': { route: '/', maintenant: '2026-12-14T10:00:00+02:00' },
  'reservations-hotel': { route: '/reservations/hotel', maintenant: '2026-12-14T10:00:00+02:00' },
  'lieu-catorce': { route: '/explorer/la-catorce-sky-bar', maintenant: '2026-12-18T19:00:00+01:00' },
  'lieu-lovo': { route: '/explorer/lovo-cocktail-bar', maintenant: '2026-12-18T23:00:00+01:00' },
  'programme-j1-tout-pres': { route: '/programme/1', maintenant: '2026-12-14T10:00:00+02:00', stockage: { 'choix-programme': { '2026-12-17': 'tout-pres' } } },
  'shopping-toi': { route: '/conseils/shopping', maintenant: '2026-12-18T11:20:00+01:00', stockage: { 'shopping-vue': 'toi', 'mes-tailles': { haut: 'M', bas: '40', chaussures: '43', manteau: '' } } },
};
const vues = arg('vues', Object.keys(VUES).join(',')).split(',');
const themes = arg('themes', 'sombre,clair').split(',');
const DOSSIER = path.resolve(import.meta.dirname, '../captures', PLEIN ? 'plein' : '', MOTEUR === 'webkit' ? '' : MOTEUR);
await mkdir(DOSSIER, { recursive: true });

// Chromium dessine le plan (WebGL) avec la vraie puce du Mac ; WebKit sans écran ne le dessine pas.
const nav = await (MOTEUR === 'chromium' ? chromium : webkit).launch(MOTEUR === 'chromium' ? { args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] } : {});
const ctx = await nav.newContext({ viewport: { width: 393, height: PLEIN ? 1700 : 852 }, deviceScaleFactor: 2, isMobile: MOTEUR === 'webkit', hasTouch: true, locale: 'fr-FR', timezoneId: 'Asia/Jerusalem' });
for (const v of vues) {
  const { route, maintenant, stockage, clic, extra = '', attente } = VUES[v];
  for (const t of themes) {
    const page = await ctx.newPage();
    const erreurs = [];
    page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
    page.on('pageerror', (e) => erreurs.push(e.message));
    // Données gardées sur l'iPhone, posées avant le chargement (« TAUX » : un taux relevé à l'instant).
    if (stockage) {
      await page.addInitScript((s) => {
        for (const [cle, val] of Object.entries(s)) {
          const v = val === 'TAUX' ? { taux: 3.5457, date: '2026-12-08', releve: new Date().toISOString() } : val;
          localStorage.setItem(`madrid26.v1.${cle}`, JSON.stringify(v));
        }
      }, stockage);
    }
    await page.goto(`${BASE}?theme=${t}&cadre=1&fige=1&maintenant=${encodeURIComponent(maintenant)}${extra}#${route}`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(attente ?? (route.startsWith('/explorer') || extra.includes('maquette=b') ? 3500 : 700));
    if (clic) { await page.getByRole('button', { name: clic }).first().click(); await page.waitForTimeout(600); }
    const mesure = await page.evaluate(() => {
      const ecran = document.querySelector('section[aria-hidden="false"]');
      const L = innerWidth;
      const dehors = [...(ecran?.querySelectorAll('*') ?? [])].filter((el) => {
        if (el.closest('svg') && el.tagName !== 'svg') return false;
        if (el.closest('.maplibregl-map') || el.closest('[data-defile-h]')) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.right > L + 0.5 || r.left < -0.5) && getComputedStyle(el).visibility !== 'hidden';
      }).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].slice(0, 3).join('.')}`);
      const petits = [...document.querySelectorAll('section[aria-hidden="false"] a, section[aria-hidden="false"] button, nav button')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && (r.width < 44 || r.height < 44);
      }).map((el) => `${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 24)} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`);
      return { defile: document.scrollingElement.scrollWidth > L || (ecran ? ecran.scrollWidth > ecran.clientWidth : false), dehors: dehors.slice(0, 6), petits: petits.slice(0, 6), hauteur: ecran?.scrollHeight ?? 0 };
    });
    await page.screenshot({ path: path.join(DOSSIER, `${v}-${t}.png`) });
    const soucis = [mesure.defile && 'DÉFILEMENT HORIZONTAL', mesure.dehors.length && `dehors: ${mesure.dehors.join(' | ')}`, mesure.petits.length && `petits: ${mesure.petits.join(' | ')}`, erreurs.length && `console: ${erreurs.slice(0, 3).join(' | ')}`].filter(Boolean);
    console.log(`${`${v}-${t}`.padEnd(26)} h=${mesure.hauteur} ${soucis.length ? soucis.join(' ; ') : 'ok'}`);
    await page.close();
  }
}
await nav.close();
