// Éprouve les fonctions de l'app comme Victor s'en servirait, dans le moteur de Safari (WebKit) :
// programmes au choix, ajout depuis Explorer, billets hors ligne, détaxe et son rappel, convertisseur,
// carte taxi, phrases à écouter. Chaque contrôle affiche OK ou ÉCHEC ; code de sortie 1 s'il y a un échec.
// node outils/eprouver-app.mjs [--base http://localhost:5321/madrid-2026/]
import { webkit, chromium } from 'playwright';

const arg = (nom, defaut) => { const i = process.argv.indexOf(`--${nom}`); return i > -1 ? process.argv[i + 1] : defaut; };
const BASE = arg('base', 'http://localhost:5321/madrid-2026/');
const echecs = [];
const verifier = (ok, quoi) => { console.log(`${ok ? 'OK    ' : 'ÉCHEC '} ${quoi}`); if (!ok) echecs.push(quoi); };
const url = (route, maintenant, extra = '') => `${BASE}?fige=1${extra}&maintenant=${encodeURIComponent(maintenant)}#${route}`;
const VEN = '2026-12-18T11:20:00+01:00';

// Un vrai PDF d'une page (pour vérifier que Safari l'affiche dans une image), fabriqué par Chromium.
const chrome = await chromium.launch();
const pagePdf = await chrome.newPage();
await pagePdf.setContent('<h1 style="font:48px sans-serif;margin:80px">Billet de test</h1>');
const octetsPdf = await pagePdf.pdf({ width: '400px', height: '300px' });
await chrome.close();

const nav = await webkit.launch();
const ctx = await nav.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR', timezoneId: 'Asia/Jerusalem' });
// La voix de l'iPhone : on note ce qui serait dit, sans le dire. WebKit peut jeter l'enveloppe JavaScript
// de speechSynthesis (et notre remplacement avec) si rien ne la retient : on la garde dans window.__voix.
const espionnerVoix = (p) => p.evaluate(() => {
  window.__dits = [];
  window.__voix = window.speechSynthesis;
  window.__voix.speak = (u) => window.__dits.push({ texte: u.text, langue: u.lang });
});
// Les erreurs que MapLibre écrit sous forme d'objet (« zn ») sont réécrites en clair, pour savoir ce qu'elles disent.
await ctx.addInitScript(() => {
  const ecrire = console.error.bind(console);
  const texte = (x) => (x instanceof Error ? `${x.name}: ${x.message}` : x && typeof x === 'object' && x.error instanceof Error ? `${x.error.name}: ${x.error.message}` : x);
  console.error = (...a) => ecrire(...a.map(texte));
});
const page = await ctx.newPage();
const erreurs = [];
page.on('pageerror', (e) => erreurs.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') erreurs.push(m.text()); });
const ecran = () => page.locator('section[aria-hidden="false"]');

// 1. Programme : choisir une autre journée, la retrouver après rechargement et sur Aujourd'hui.
await page.goto(url('/programme/2', VEN));
await page.getByRole('tab', { name: 'Photos' }).click();
await page.waitForTimeout(400);
verifier(await ecran().getByText('Jardins de Sabatini').first().isVisible(), 'Programme : la journée « Photos » affiche ses étapes');
await page.reload();
await page.waitForTimeout(600);
verifier((await page.getByRole('tab', { name: 'Photos' }).getAttribute('aria-selected')) === 'true', 'Programme : le choix « Photos » reste après rechargement');
await page.goto(url('/', VEN));
await page.waitForTimeout(600);
// Le vendredi a 5 programmes depuis le 14/12 (Shopping, Gran Vía, Malasaña, Photos, Guide).
verifier(await ecran().getByText('Programme « Photos », ou 4 autres au choix').isVisible(), 'Aujourd’hui : le programme choisi est nommé');
verifier(await ecran().getByText('Templo de Debod').first().isVisible(), 'Aujourd’hui : la ligne du jour suit le programme choisi');

// 2. Explorer : ajouter un lieu au vendredi, le voir dans la journée choisie, puis le retirer.
await page.goto(url('/explorer/vega-luna', VEN));
await page.waitForTimeout(1500);
await page.getByRole('button', { name: 'Ajouter à mon programme' }).click();
const feuille = page.getByRole('dialog', { name: 'Ajouter à mon programme' });
await feuille.getByRole('button', { name: /^J2/ }).click();
await feuille.locator('input[type=time]').fill('19:30');
await feuille.getByRole('button', { name: 'Ajouter', exact: true }).click();
const confirmation = (await feuille.innerText()).replace(/\s+/g, ' ');
verifier(/ajouté au vendredi 18 décembre à 19 h 30/.test(confirmation), `Explorer : confirmation de l’ajout au vendredi (« ${confirmation.slice(0, 90)} »)`);
await feuille.getByRole('button', { name: 'Voir le jour' }).click();
await page.waitForTimeout(700);
verifier(await ecran().getByText('Ajouté par toi').isVisible(), 'Programme : le lieu ajouté apparaît dans la journée « Photos »');
await ecran().getByText('Ajouté par toi').click(); // ouvre le détail de l'étape, où se trouve « Retirer »
await ecran().getByRole('button', { name: 'Retirer', exact: true }).click();
await page.waitForTimeout(400);
verifier(!(await ecran().getByText('Ajouté par toi').isVisible().catch(() => false)), 'Programme : le lieu ajouté se retire');

// 3. Billets : une capture (PNG) puis un PDF, gardés hors ligne, renommés, retirés.
const capture = await page.screenshot();
await page.goto(url('/reservations', VEN));
await page.waitForTimeout(700);
const champ = ecran().locator('input[type=file]');
await champ.setInputFiles({ name: 'IMG_2041.png', mimeType: 'image/png', buffer: capture });
await page.waitForTimeout(600);
verifier(await ecran().getByText('À nommer').isVisible(), 'Billets : une capture d’écran s’ajoute (à nommer)');
await ecran().getByText('À nommer').click();
const vue = page.getByRole('dialog');
await page.waitForTimeout(500);
const largeurImage = await vue.locator('img').evaluate((i) => i.naturalWidth);
verifier(largeurImage > 0, `Billets : l’image s’affiche en grand (${largeurImage} px)`);
await vue.getByRole('textbox').fill('YASS');
await vue.getByRole('textbox').press('Enter');
await page.waitForTimeout(300);
await vue.getByRole('button', { name: 'Fermer' }).last().click();
await page.waitForTimeout(500);
await page.reload();
await page.waitForTimeout(900);
verifier(await ecran().getByText('YASS', { exact: true }).isVisible(), 'Billets : le nom reste après rechargement (gardé dans IndexedDB)');
await ecran().locator('input[type=file]').setInputFiles({ name: 'billet-prado.pdf', mimeType: 'application/pdf', buffer: octetsPdf });
await page.waitForTimeout(700);
verifier(await ecran().getByText('billet-prado').isVisible(), 'Billets : un PDF s’ajoute avec son nom de fichier');
await ecran().getByText('billet-prado').click();
await page.waitForTimeout(800);
const largeurPdf = await page.getByRole('dialog').locator('img').evaluate((i) => i.naturalWidth);
verifier(largeurPdf > 0, `Billets : Safari dessine le PDF dans l’image (${largeurPdf} px)`);
await page.getByRole('dialog').getByRole('button', { name: 'Retirer ce billet' }).click();
await page.getByRole('dialog').getByRole('button', { name: 'Oui, retirer' }).click();
await page.waitForTimeout(500);
verifier(!(await ecran().getByText('billet-prado').isVisible().catch(() => false)), 'Billets : un billet se retire après confirmation');

// 4. Détaxe : noter un achat, puis le rappel du 21 au soir sur Aujourd'hui.
await page.goto(url('/conseils/detaxe', VEN));
await page.waitForTimeout(600);
await ecran().getByLabel('Magasin').fill('Zara Gran Vía');
await ecran().getByLabel('Montant en euros').fill('49,90');
await ecran().getByRole('button', { name: 'Ajouter' }).click();
verifier(await ecran().getByText('49,90 €').first().isVisible(), 'Détaxe : l’achat s’ajoute avec son montant');
verifier(await ecran().getByText(/1 document à valider le 22/).isVisible(), 'Détaxe : le résumé compte le document à valider');
await page.goto(url('/', '2026-12-21T20:00:00+01:00'));
await page.waitForTimeout(700);
verifier(await ecran().getByText('Détaxe : 1 document à valider').isVisible(), 'Aujourd’hui : rappel de la détaxe la veille du départ');
await page.goto(url('/', VEN));
await page.waitForTimeout(600);
verifier(!(await ecran().getByText(/Détaxe : /).isVisible().catch(() => false)), 'Aujourd’hui : pas de rappel de détaxe le 18');

// 5. Convertisseur : du shekel à l'euro, avec un taux connu.
await page.evaluate(() => localStorage.setItem('madrid26.v1.taux-eur-ils', JSON.stringify({ taux: 3.5457, date: '2026-12-08', releve: new Date().toISOString() })));
await page.goto(url('/conseils/argent', VEN));
await page.waitForTimeout(600);
await ecran().getByLabel(/Shekels/).fill('100');
verifier((await ecran().getByLabel(/Euros/).inputValue()) === '28,20', 'Convertisseur : 100 ₪ donnent 28,20 €');

// 6. Taxi : la carte à montrer au chauffeur, et la phrase à faire écouter.
await page.goto(url('/', '2026-12-19T23:40:00+01:00'));
await page.waitForTimeout(600);
await espionnerVoix(page);
await ecran().getByRole('button', { name: 'Pour le taxi' }).click();
const taxi = page.getByRole('dialog', { name: 'À montrer au taxi' });
verifier(await taxi.getByText('Calle de Alcalá 19').isVisible(), 'Taxi : l’adresse de l’hôtel en grand');
await taxi.getByRole('button', { name: 'Faire écouter la phrase au chauffeur' }).click();
const ditTaxi = await page.evaluate(() => window.__dits.at(-1));
verifier(ditTaxi?.langue === 'es-ES' && /Alcalá 19/.test(ditTaxi.texte), `Taxi : phrase dite en espagnol d’Espagne (« ${ditTaxi?.texte} »)`);

// 7. Phrases : le haut-parleur dit la phrase en es-ES.
await page.goto(url('/conseils/phrases', VEN));
await page.waitForTimeout(600);
await espionnerVoix(page);
await ecran().getByRole('button', { name: 'Écouter « Gracias »' }).click();
const dit = await page.evaluate(() => window.__dits.at(-1));
verifier(dit?.texte === 'Gracias' && dit.langue === 'es-ES', 'Phrases : « Gracias » est dit en espagnol d’Espagne');

// 8. Shopping : budget, liste, détaxe d'un geste, comparateur, boutiques du dimanche, tailles gardées.
await page.evaluate(() => localStorage.setItem('madrid26.v1.taux-eur-ils', JSON.stringify({ taux: 3.5457, date: '2026-12-08', releve: new Date().toISOString() })));
await page.goto(url('/conseils/shopping', VEN));
await page.waitForTimeout(700);
await ecran().getByRole('tab', { name: 'Ma liste' }).click();
await ecran().getByLabel('Budget en euros').fill('500');
await ecran().getByRole('button', { name: 'Fixer' }).click();
verifier(await ecran().getByText('sur 500 €').isVisible(), 'Shopping : le budget se fixe');
await ecran().getByLabel('Article').fill('Pull col roulé');
await ecran().getByLabel('Magasin').fill('Zara');
await ecran().getByLabel('Prix en euros').fill('39,95');
await ecran().getByRole('button', { name: 'Ajouter', exact: true }).click();
await ecran().getByRole('checkbox', { name: /Pull col roulé/ }).click();
verifier(await ecran().getByText('39,95 € sur 500 €').isVisible().catch(() => false) || /39,95\s€\s*sur\s500/.test((await ecran().innerText()).replace(/\s+/g, ' ')), 'Shopping : un article coché compte dans le budget');
await ecran().getByRole('button', { name: 'Détaxe' }).click();
await page.goto(url('/conseils/detaxe', VEN));
await page.waitForTimeout(600);
verifier(await ecran().getByText('Zara', { exact: true }).isVisible(), 'Shopping : « Détaxe » ajoute l’achat au suivi de la détaxe');
await page.goto(url('/conseils/shopping', VEN));
await page.waitForTimeout(600);
await ecran().getByLabel('Prix en Espagne, en euros').fill('39,95');
await ecran().getByLabel('Prix en Israël, en shekels').fill('199');
const verdict = (await ecran().innerText()).replace(/\s+/g, ' ');
verifier(/Moins cher en Espagne : 142 ₪ au lieu de 199 ₪, 29 % de moins/.test(verdict), 'Shopping : le comparateur donne l’écart Espagne-Israël');
verifier(/jusqu’à 6,93 €/.test(verdict), 'Shopping : la TVA récupérable est calculée (21/121 du prix)');
await ecran().getByRole('tab', { name: 'Boutiques' }).click();
await ecran().getByRole('radio', { name: /20/ }).click();
const dimanche = (await ecran().innerText()).replace(/\s+/g, ' ');
verifier(/Seseña Fermé/.test(dimanche) && /Zara Gran Vía 10 h à 22 h/.test(dimanche), 'Shopping : horaires du dimanche (Seseña fermé, Zara Gran Vía ouvert)');
await ecran().getByRole('tab', { name: 'À acheter' }).click();
await ecran().getByRole('radio', { name: 'Zara' }).click();
const premiere = ecran().getByRole('button', { name: /^Ajouter .* à ta liste$/ }).first();
const nomPiece = ((await premiere.getAttribute('aria-label')) ?? '').replace(/^Ajouter /, '').replace(/ à ta liste$/, '');
await premiere.click();
verifier(await ecran().getByRole('button', { name: `${nomPiece} est dans ta liste` }).isVisible(), `À acheter : « ${nomPiece} » s’ajoute à la liste`);
const marquesVues = await ecran().locator('ul[aria-label^="Pièces"] li > div.min-w-0 > p:first-child').allInnerTexts();
verifier(marquesVues.length > 0 && marquesVues.every((m) => m === 'Zara'), `À acheter : le filtre Zara ne montre que Zara (${marquesVues.length} pièces)`);
await ecran().getByRole('tab', { name: 'Ma liste' }).click();
verifier(await ecran().getByText(nomPiece).isVisible(), 'Ma liste : la pièce ajoutée y est, avec son lien');
await ecran().getByRole('tab', { name: 'Pour toi' }).click();
await ecran().getByRole('textbox').first().fill('M');
await page.reload();
await page.waitForTimeout(700);
verifier((await ecran().getByRole('textbox').first().inputValue()) === 'M', 'Shopping : les tailles restent après rechargement');

// 9. Aujourd'hui à Madrid : le plan vivant et le copilote ; le jour des vols, le compte à rebours.
const PLAN = 'La ligne du jour sur le plan de Madrid';
const consigne = () => ecran().getByRole('region', { name: 'Maintenant' });
await page.evaluate(() => { localStorage.setItem('madrid26.v1.coches', JSON.stringify(['j3-palais', 'j3-almudena'])); localStorage.removeItem('madrid26.v1.position-accord'); });
await page.goto(url('/', '2026-12-19T12:05:00+01:00', '&position=hotel'));
await page.waitForTimeout(800);
verifier(await ecran().getByRole('img', { name: PLAN }).isVisible(), 'Aujourd’hui à Madrid : le plan de la journée est là');
// 671 m à vol d'oiseau, 10 min de marche (détour de 20 %, réglé le 14/12 sur ses mesures Google Maps) : à 12 h 05, partir à 12 h 20.
verifier(await consigne().getByRole('heading', { name: 'Pars dans 15 min' }).isVisible(), 'Copilote : « Pars dans 15 min » pour la Plaza Mayor de 12 h 30 (10 min à pied depuis l’hôtel)');
verifier(await consigne().getByText('Ouvert à ton arrivée').isVisible(), 'Copilote : le lieu sera ouvert à l’arrivée');
const iti = (await consigne().getByRole('link', { name: 'Itinéraire' }).getAttribute('href')) ?? '';
verifier(/destination=Plaza%20Mayor/.test(iti) && !/origin=/.test(iti), 'Copilote : l’itinéraire vise la Plaza Mayor et n’envoie pas ta position');
await consigne().getByRole('button', { name: 'J’y suis' }).click();
await page.waitForTimeout(500);
verifier(await consigne().getByText('Cervecería La Campana, 13 h 15').isVisible(), 'Copilote : « J’y suis » coche l’étape et passe à la suivante');
const cochees = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.coches') ?? '[]'));
verifier(cochees.includes('j3-plaza-mayor'), 'Copilote : l’étape cochée est gardée (la ligne du jour et Programme la voient)');

// La position : rien avant le geste ; après « Me situer », la marche part de Victor, et seul le « oui » est gardé.
await ctx.grantPermissions(['geolocation']);
await ctx.setGeolocation({ latitude: 40.41694, longitude: -3.70361 });
await page.evaluate(() => localStorage.setItem('madrid26.v1.coches', JSON.stringify(['j3-palais', 'j3-almudena'])));
await page.goto(url('/', '2026-12-19T12:05:00+01:00'));
await page.waitForTimeout(800);
verifier(await consigne().getByText(/à pied depuis Catedral de la Almudena/).isVisible(), 'Sans position : la marche part de l’étape d’avant (l’Almudena)');
await consigne().getByRole('button', { name: /Me situer/ }).click();
await page.waitForTimeout(1500);
const apresPosition = (await consigne().innerText()).replace(/\s+/g, ' ');
verifier(/à pied/.test(apresPosition) && !/à pied depuis/.test(apresPosition) && !/Me situer/.test(apresPosition), `Position accordée : la marche part de toi (« ${apresPosition.slice(0, 70)} »)`);
const gardes = await page.evaluate(() => Object.entries(localStorage).filter(([, v]) => /40\.41|-3\.70/.test(v)).map(([k]) => k));
verifier(!gardes.length, `Position jamais enregistrée sur l’iPhone${gardes.length ? ` (${gardes.join(', ')})` : ''}`);

// Jours des vols, et la nuit qui appartient encore à la veille.
await page.goto(url('/', '2026-12-17T09:41:00+02:00'));
await page.waitForTimeout(600);
verifier(await ecran().getByText('Décollage dans').isVisible() && !(await ecran().getByRole('img', { name: PLAN }).count()), 'Le 17 avant le vol : le compte à rebours, pas de plan');
await page.goto(url('/', '2026-12-22T05:10:00+01:00'));
await page.waitForTimeout(600);
verifier(await ecran().getByText('Décollage dans').isVisible() && !(await ecran().getByRole('img', { name: PLAN }).count()), 'Le 22 : le compte à rebours du vol du retour');
await page.goto(url('/', '2026-12-19T01:00:00+01:00'));
await page.waitForTimeout(600);
verifier(await ecran().getByText('Vendredi 18 décembre').first().isVisible(), 'À 1 h du matin : toujours la journée du vendredi (la YASS)');

// 10. Le guide Word du 9 décembre : ses journées au choix, et ses corrections vérifiées.
await page.goto(url('/programme/2', VEN));
await page.waitForTimeout(500);
await ecran().getByRole('tab', { name: 'Guide' }).click();
await page.waitForTimeout(400);
verifier(await ecran().getByText('Shows drag au LL Show Bar').isVisible(), 'Programme : la journée « Guide » du vendredi (Prado, drag, YASS)');
await page.goto(url('/explorer/juana-la-loca', VEN));
await page.waitForTimeout(1200);
const juana = (await page.locator('body').innerText()).replace(/\s+/g, ' ');
verifier(/Calle de Recoletos 10/.test(juana) && !/Puerta de Moros/.test(juana), 'Explorer : Juana la Loca à sa nouvelle adresse (Recoletos 10)');
await page.goto(url('/', '2026-12-21T10:00:00+01:00'));
await page.waitForTimeout(700);
verifier(await ecran().getByText('Départ demain à 5 h').isVisible(), 'Aujourd’hui, le 21 : rappel du taxi de 5 h et du petit-déjeuner');
await page.goto(url('/conseils/detaxe', VEN));
await page.waitForTimeout(700);
verifier(/passeport israélien et ta carte d’identité israélienne/.test(await ecran().innerText()), 'Détaxe : montrer les documents israéliens (résidence hors UE)');
await page.goto(url('/conseils/shopping', VEN));
await page.waitForTimeout(600);
await ecran().getByRole('tab', { name: 'Pour toi' }).click();
await page.waitForTimeout(400);
verifier(await ecran().getByText('Tes bons Cal.Travel').isVisible(), 'Shopping : les bons Cal.Travel (pas Zara)');

await page.goto(url('/explorer', VEN));
await page.waitForTimeout(900);
await ecran().getByRole('tab', { name: 'Agenda' }).click();
await page.waitForTimeout(500);
verifier(await ecran().getByText(/Miguel Poveda/).first().isVisible(), 'Agenda : Miguel Poveda le vendredi 18 au Movistar Arena');

// Une tuile ou une police du plan interrompue parce que l'essai change de page n'est pas une erreur de l'app :
// MapLibre l'écrit « Load failed (0) », le moteur de Safari « …/tiles.openfreemap.org/… due to access control checks »
// (le serveur autorise pourtant l'accès : en-tête access-control-allow-origin: *, vérifié le 12/12).
// Le module de dessin du plan écrit aussi « Error: Load failed » tout court (sans adresse) quand l'essai quitte une
// fiche d'Explorer pendant un téléchargement (vu sur #/explorer/juana-la-loca le 12/12). Une erreur de l'app, elle,
// arrive comme erreur de page (« Load failed » sans « Error: ») et reste comptée.
const TUILE_COUPEE = /Load failed \(0\): https:\/\/tiles\.openfreemap\.org\/|(^|https:\/)\/tiles\.openfreemap\.org\/\S+ due to access control checks\.$|^Error: Load failed$/;
const vraies = erreurs.filter((e) => !TUILE_COUPEE.test(e));
verifier(!vraies.length, `Console sans erreur${vraies.length ? ` (${vraies.slice(0, 5).map((e) => e.slice(0, 200)).join(' | ')})` : ''}`);
await nav.close();
console.log(echecs.length ? `\n${echecs.length} échec(s).` : '\nTout fonctionne.');
process.exit(echecs.length ? 1 : 0);
