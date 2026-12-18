// Éprouve les 13 bugs d'états trouvés le 12/12 (docs/automates-implicites.md), puis les billets (14 et 15)
// et les points fragiles corrigés ensuite (16 à 21).
// Chaque contrôle a d'abord échoué sur l'ancien code (ou sur un sabotage), puis passé après la correction. L'app tourne dans le moteur de Safari (WebKit) ;
// le plan d'Explorer et le service worker, dans Chromium. Code de sortie 1 s'il y a un échec.
// Il faut le serveur de dev (5321) et l'aperçu de production à jour (pnpm verifier, puis 5322).
// node outils/eprouver-automates.mjs [--base http://localhost:5321/madrid-2026/] [--apercu http://localhost:5322/madrid-2026/]
import { webkit, chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const arg = (nom, defaut) => { const i = process.argv.indexOf(`--${nom}`); return i > -1 ? process.argv[i + 1] : defaut; };
const BASE = arg('base', 'http://localhost:5321/madrid-2026/');
const APERCU = arg('apercu', 'http://localhost:5322/madrid-2026/');
const RACINE = new URL(BASE).pathname;
const SEUL = arg('seul', '').split(',').filter(Boolean).map(Number);
const doit = (n) => !SEUL.length || SEUL.includes(n);
const echecs = [];
const verifier = (ok, quoi) => { console.log(`${ok ? 'OK    ' : 'ÉCHEC '} ${quoi}`); if (!ok) echecs.push(quoi); };
const url = (route, maintenant, extra = '') => `${BASE}?fige=1${extra}${maintenant ? `&maintenant=${encodeURIComponent(maintenant)}` : ''}#${route}`;
const VEN = '2026-12-18T11:20:00+01:00';
const texte = async (loc) => (await loc.innerText()).replace(/\s+/g, ' ');
const visible = (loc) => loc.isVisible().catch(() => false);

const nav = await webkit.launch();
const iphone = { viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'fr-FR', timezoneId: 'Asia/Jerusalem' };
/** Un iPhone neuf (stockage vide) pour chaque scénario : aucun ne dépend d'un autre. */
const iphoneNeuf = async (init) => {
  const ctx = await nav.newContext(iphone);
  if (init) await ctx.addInitScript(init);
  const page = await ctx.newPage();
  return { ctx, page, ecran: page.locator('section[aria-hidden="false"]') };
};
const onglet = async (page, nom) => { await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: nom }).click(); await page.waitForTimeout(500); };
const barreVisible = (page) => page.evaluate(() => ({
  clavier: document.documentElement.dataset.clavier ?? null,
  barre: getComputedStyle(document.querySelector('nav.barre-onglets')).visibility,
}));
// L'horloge de l'app avance toutes les 30 s (et au retour dans l'app) : on la fait avancer tout de suite.
const faireAvancerHorloge = (page) => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
// Les fonctions pures sont chargées telles quelles par le serveur de dev (le vrai code, sans copie).

// ---------- 1. Une feuille ne reprend pas le focus quand l'écran se rafraîchit ----------
if (doit(1)) {
  const { ctx, page } = await iphoneNeuf();
  await page.goto(`${BASE}?fige=1#/reservations/hotel/modifier`); // horloge réelle : elle doit pouvoir avancer
  await page.waitForTimeout(1200);
  const nom = page.getByRole('dialog', { name: 'Ton hôtel' }).getByLabel('Nom', { exact: true });
  await nom.click();
  await nom.press('End');
  await nom.pressSequentially(' Madrid');
  await faireAvancerHorloge(page);
  await page.waitForTimeout(500);
  const focus = await page.evaluate(() => document.activeElement?.tagName);
  verifier(focus === 'INPUT', `1. Feuille : le clavier reste sur le champ quand l’horloge de l’app avance (focus sur ${focus})`);
  await ctx.close();
}

// ---------- 2. La barre d'onglets revient quand le champ disparaît après « OK » ----------
if (doit(2)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  const budget = ecran.getByLabel('Budget en euros');
  await budget.fill('300');
  await budget.press('Enter');
  await page.waitForTimeout(400);
  let e = await barreVisible(page);
  verifier(e.clavier === null && e.barre === 'visible', `2. Barre d’onglets : revenue après « OK » sur le budget (clavier ${e.clavier}, barre ${e.barre})`);
  // Ouverte par « Modifier » (sans changer d'adresse dans la barre : rien d'autre ne retire le focus).
  await page.goto(url('/reservations/hotel', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('button', { name: 'Modifier' }).click();
  await page.waitForTimeout(500);
  const nom = page.getByRole('dialog', { name: 'Ton hôtel' }).getByLabel('Nom', { exact: true });
  await nom.click();
  await nom.press('Enter');
  await page.waitForTimeout(600);
  e = await barreVisible(page);
  verifier(e.clavier === null && e.barre === 'visible', `2. Barre d’onglets : revenue après « OK » sur la fiche de l’hôtel (clavier ${e.clavier}, barre ${e.barre})`);
  await ctx.close();
}

// ---------- 3. Copilote : « Tu y es » a une fin, et un double toucher ne coche qu'une étape ----------
if (doit(3)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/', VEN));
  const r = await page.evaluate(async (racine) => {
    const { copilote } = await import(`${racine}src/lib/copilote.ts`);
    const { REPERES, NUIT } = await import(`${racine}src/data/reperes.ts`);
    const { PROGRAMME } = await import(`${racine}src/data/programme.ts`);
    const { HOTEL_PAR_DEFAUT } = await import(`${racine}src/data/sejour.ts`);
    const j3 = PROGRAMME.find((j) => j.numero === 3);
    const pres = (id) => ({ lat: REPERES[id].lat + 0.0005, lon: REPERES[id].lon }); // à 55 m
    const base = { reperes: REPERES, nuit: NUIT, hotel: { lat: HOTEL_PAR_DEFAUT.lat, lon: HOTEL_PAR_DEFAUT.lon }, meteo: null, jour: j3, etapes: j3.etapes };
    const dire = (iso, coches, position) => { const m = copilote({ ...base, maintenant: new Date(iso), coches, position }).moment; return `${m.type} ${m.etape?.id ?? ''}`.trim(); };
    const tout = j3.etapes.map((e) => e.id);
    return {
      // La cathédrale (11 h 45) sautée le matin ; il repasse devant à 19 h.
      soir: dire('2026-12-19T19:00:00+01:00', [], pres('catedral-de-la-almudena')),
      // À 12 h 20, la Plaza Mayor (12 h 30) n'a pas commencé : il est encore à la cathédrale.
      midi: dire('2026-12-19T12:20:00+01:00', [], pres('catedral-de-la-almudena')),
      // La dernière étape (Casa Macareno, 21 h 30) dure jusqu'au bout de la nuit.
      nuit: dire('2026-12-20T01:30:00+01:00', tout.filter((id) => id !== 'j3-nuit'), pres('casa-macareno')),
    };
  }, RACINE);
  verifier(r.soir !== 'sur-place j3-almudena', `3. Copilote : pas de « Tu y es » à 19 h devant la cathédrale sautée le matin (${r.soir})`);
  verifier(r.midi === 'sur-place j3-almudena', `3. Copilote : « Tu y es » à la cathédrale à 12 h 20, avant la Plaza Mayor (${r.midi})`);
  verifier(r.nuit === 'sur-place j3-nuit', `3. Copilote : « Tu y es » à 1 h 30 à la dernière étape de la nuit (${r.nuit})`);

  await page.evaluate(() => localStorage.setItem('madrid26.v1.coches', JSON.stringify(['j3-almudena'])));
  await page.goto(url('/', '2026-12-19T12:05:00+01:00', '&position=hotel'));
  await page.waitForTimeout(900);
  await ecran.getByRole('region', { name: 'Maintenant' }).getByRole('button', { name: 'J’y suis' }).dblclick();
  await page.waitForTimeout(500);
  const cochees = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.coches') ?? '[]'));
  verifier(cochees.join() === 'j3-almudena,j3-plaza-mayor', `3. Copilote : un double toucher sur « J’y suis » ne coche qu’une étape (${cochees.join(', ')})`);

  await page.evaluate(() => { localStorage.removeItem('madrid26.v1.coches'); localStorage.removeItem('madrid26.v1.hotel'); });
  await page.goto(url('/', '2026-12-12T10:00:00+02:00'));
  await page.waitForTimeout(900);
  // (« Réserver l’hôtel » n'est plus une case : l'hôtel est réservé depuis le 14/12.)
  await ecran.getByRole('button', { name: /Souscrire l’assurance Harel/ }).dblclick();
  await page.waitForTimeout(500);
  const avant = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.coches') ?? '[]'));
  verifier(avant.join() === 'avant-assurance', `3. Avant de partir : un double toucher ne coche qu’une ligne (${avant.join(', ') || 'aucune'})`);
  await ctx.close();
}

// ---------- 4. Un lieu ajouté après un réordonnancement se range à son heure ----------
if (doit(4)) {
  const { ctx, page } = await iphoneNeuf();
  await page.goto(url('/', VEN));
  const r = await page.evaluate(async (racine) => {
    const { ordonner, etapesDuJour } = await import(`${racine}src/lib/programme.ts`);
    const { copilote } = await import(`${racine}src/lib/copilote.ts`);
    const { REPERES, NUIT } = await import(`${racine}src/data/reperes.ts`);
    const { PROGRAMME } = await import(`${racine}src/data/programme.ts`);
    const j3 = PROGRAMME.find((j) => j.numero === 3);
    const ids = j3.etapes.map((e) => e.id);
    // Victor a mis la Plaza Mayor avant la cathédrale, puis ajoute La Venencia à 14 h depuis Explorer.
    const ordre = [ids[1], ids[0], ...ids.slice(2)];
    const { etapes } = etapesDuJour(j3, 'prevu', [{ id: 'ajout-venencia', lieuId: 'la-venencia', titre: 'La Venencia', heure: '14:00' }]);
    const range = ordonner(etapes, ordre);
    const m = copilote({ maintenant: new Date('2026-12-19T13:50:00+01:00'), jour: j3, etapes: range, coches: ['j3-almudena', 'j3-plaza-mayor', 'j3-calamares'], position: null, reperes: REPERES, hotel: null, nuit: NUIT, meteo: null }).moment;
    return { ordre: range.map((e) => e.id), prochaine: m.etape?.id ?? m.type };
  }, RACINE);
  const i = r.ordre.indexOf('ajout-venencia');
  verifier(r.ordre[i - 1] === 'j3-calamares' && r.ordre[i + 1] === 'j3-pause', `4. Programme : l’ajout de 14 h se range entre 13 h 30 et 14 h 30, ordre perso gardé (${r.ordre.slice(1, 6).join(', ')}…)`);
  verifier(r.prochaine === 'ajout-venencia', `4. Copilote : à 13 h 50, la prochaine étape est l’ajout de 14 h (${r.prochaine})`);
  await ctx.close();
}

// ---------- 5. Détaxe : la liste d'achats et le suivi disent la même chose ----------
if (doit(5)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  const ajouter = async (article, magasin, prix) => {
    await ecran.getByLabel('Article').fill(article);
    await ecran.getByLabel('Magasin').fill(magasin);
    await ecran.getByLabel('Prix en euros').fill(prix);
    await ecran.getByRole('button', { name: 'Ajouter', exact: true }).click();
  };
  const ligneDe = (article) => ecran.locator('div').filter({ has: page.getByRole('checkbox', { name: new RegExp(article) }) }).last();
  await ajouter('Manteau', 'Zara', '89,95');
  await ligneDe('Manteau').getByRole('checkbox').click(); // acheté
  await ligneDe('Manteau').getByRole('button', { name: 'Détaxe' }).click(); // détaxé : il rejoint le suivi
  await ligneDe('Manteau').getByRole('checkbox').click(); // finalement rendu : plus acheté
  await page.goto(url('/conseils/detaxe', VEN));
  await page.waitForTimeout(700);
  const suivi = await texte(ecran);
  verifier(!/document[s]? à valider le 22/.test(suivi) && !/Zara/.test(suivi), `5. Détaxe : un achat décoché dans la liste ne compte plus dans le suivi (« ${suivi.slice(suivi.indexOf('Mes achats'), suivi.indexOf('Mes achats') + 90)} »)`);
  await page.goto(url('/', '2026-12-21T20:00:00+01:00'));
  await page.waitForTimeout(800);
  verifier(!(await visible(ecran.getByText(/Détaxe : \d+ document/))), '5. Détaxe : pas de rappel le 21 pour un achat décoché');

  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(800);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  await ajouter('Pull', 'Mango', '29,99');
  await ligneDe('Pull').getByRole('checkbox').click();
  await ligneDe('Pull').getByRole('button', { name: 'Détaxe' }).click();
  await page.goto(url('/conseils/detaxe', VEN));
  await page.waitForTimeout(700);
  await ecran.getByRole('button', { name: 'Retirer Mango' }).click(); // retiré du suivi
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(800);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  const presse = await ligneDe('Pull').getByRole('button', { name: 'Détaxe' }).getAttribute('aria-pressed');
  verifier(presse === 'false', `5. Détaxe : retiré du suivi, l’article n’est plus marqué « Détaxe » dans la liste (aria-pressed ${presse})`);
  await ctx.close();
}

// ---------- 6. Un écran qui ne charge pas (après une mise à jour) ne fait pas tomber l'app ----------
if (doit(6)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  let chargements = 0;
  page.on('load', () => { chargements += 1; });
  // Comme après une mise à jour : le morceau de l'ancienne version n'existe plus sur le serveur.
  await ctx.route('**/src/ecrans/Explorer.tsx*', (r) => r.fulfill({ status: 404, contentType: 'text/plain', body: 'introuvable' }));
  await page.goto(url('/', VEN));
  await page.waitForTimeout(900);
  const avant = chargements;
  await onglet(page, 'Explorer');
  await page.waitForTimeout(3000);
  const barre = await visible(page.getByRole('navigation', { name: 'Sections' }));
  const bouton = await visible(page.getByRole('button', { name: /Recharger/ }));
  verifier(barre && bouton, `6. Écran manquant : l’app tient debout, barre d’onglets et bouton « Recharger » (barre ${barre}, bouton ${bouton})`);
  verifier(chargements - avant === 1, `6. Écran manquant : l’app s’est rechargée d’elle-même, une seule fois (${chargements - avant})`);
  await ctx.unroute('**/src/ecrans/Explorer.tsx*');
  if (bouton) await page.getByRole('button', { name: /Recharger/ }).click();
  await page.waitForTimeout(2500);
  verifier(await visible(ecran.getByRole('tab', { name: 'Agenda' })), '6. Écran manquant : « Recharger » ouvre Explorer une fois le morceau revenu');
  await ctx.close();
  // Quitter la page pendant qu'un morceau arrive coupe son téléchargement : ce n'est pas un morceau manquant,
  // et recharger l'ancienne page détournerait la navigation demandée (3 fois sur 3 avant la correction).
  let detournees = 0;
  for (let essai = 0; essai < 3; essai += 1) {
    const { ctx: c2, page: p2 } = await iphoneNeuf();
    await c2.route('**/src/aujourdhui/PlanVivant.tsx*', async (r) => { await new Promise((ok) => setTimeout(ok, 2000)); await r.continue().catch(() => {}); });
    await p2.goto(url('/', VEN));
    await p2.waitForTimeout(500);
    await p2.goto(url('/programme', VEN, '&position=hotel')).catch(() => { detournees += 1; });
    await c2.close();
  }
  verifier(detournees === 0, `6. Quitter la page pendant un téléchargement ne la recharge pas (${detournees} navigation détournée sur 3)`);
}

// ---------- 8. Hôtel : une adresse introuvable le dit, et se replace au prochain enregistrement ----------
if (doit(8)) {
  const { ctx, page } = await iphoneNeuf();
  let recherches = 0;
  let reponse = '[]';
  await ctx.route('https://nominatim.openstreetmap.org/**', (r) => { recherches += 1; r.fulfill({ status: 200, contentType: 'application/json', body: reponse }); });
  await page.goto(url('/reservations/hotel/modifier', VEN));
  await page.waitForTimeout(900);
  const feuille = page.getByRole('dialog', { name: 'Ton hôtel' });
  await feuille.getByLabel('Adresse', { exact: true }).fill('Calle Imaginaria 999, Madrid');
  await feuille.getByRole('button', { name: 'Enregistrer' }).click();
  await page.waitForTimeout(800);
  verifier(await visible(feuille.getByText(/adresse introuvable/)), `8. Hôtel : l’avertissement « adresse introuvable » reste affiché (${recherches} recherche)`);
  reponse = JSON.stringify([{ lat: '40.4200', lon: '-3.7000' }]);
  const avant = recherches;
  if (await visible(feuille)) await feuille.getByRole('button', { name: 'Enregistrer' }).click();
  await page.waitForTimeout(800);
  const h = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.hotel') ?? 'null'));
  verifier(recherches > avant && h?.lat === 40.42 && h?.lon === -3.7, `8. Hôtel : enregistrer à nouveau replace l’adresse sur le plan (${recherches - avant} recherche, ${h?.lat}, ${h?.lon})`);
  await ctx.close();
}

// ---------- 9. « Me situer » ne reste jamais bloqué ----------
// Une position de l'iPhone qu'on maîtrise : rien n'arrive tant que le test ne l'envoie pas.
const fausseGeoloc = () => {
  const suivis = new Map();
  let n = 0;
  const geo = {
    watchPosition(ok, ko) { n += 1; suivis.set(n, { ok, ko }); return n; },
    clearWatch(id) { suivis.delete(id); },
    getCurrentPosition() {},
  };
  Object.defineProperty(Navigator.prototype, 'geolocation', { get: () => geo, configurable: true });
  window.__geo = {
    suivis: () => suivis.size,
    envoyer: (lat, lon) => suivis.forEach((s) => s.ok({ coords: { latitude: lat, longitude: lon, accuracy: 12 }, timestamp: Date.now() })),
    echouer: (code) => suivis.forEach((s) => s.ko({ code, PERMISSION_DENIED: 1, POSITION_UNAVAILABLE: 2, TIMEOUT: 3, message: '' })),
  };
};
for (const cas of doit(9) ? ['onglet', 'indisponible'] : []) {
  const { ctx, page, ecran } = await iphoneNeuf(fausseGeoloc);
  await page.goto(url('/', '2026-12-19T12:05:00+01:00'));
  await page.evaluate(() => localStorage.setItem('madrid26.v1.coches', JSON.stringify(['j3-almudena'])));
  await page.reload();
  await page.waitForTimeout(900);
  const consigne = ecran.getByRole('region', { name: 'Maintenant' });
  await consigne.getByRole('button', { name: /Me situer/ }).click();
  await page.waitForTimeout(300);
  if (cas === 'onglet') {
    // Il change d'onglet avant d'avoir reçu sa position, puis revient.
    await onglet(page, 'Programme');
    await onglet(page, 'Aujourd\'hui');
    const suivis = await page.evaluate(() => window.__geo.suivis());
    verifier(suivis === 1, `9. Position : la recherche reprend au retour sur Aujourd’hui (${suivis} suivi en cours)`);
  } else {
    await page.evaluate(() => window.__geo.echouer(3)); // délai dépassé, pas de refus
    await page.waitForTimeout(300);
    const reessayer = consigne.getByRole('button', { name: /Réessayer/ });
    const ok = await visible(reessayer);
    verifier(ok, `9. Position indisponible : un bouton « Réessayer » (« ${(await texte(consigne)).slice(-70)} »)`);
    if (ok) await reessayer.click();
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => window.__geo.envoyer(40.41694, -3.70361));
  await page.waitForTimeout(500);
  const t = await texte(consigne);
  verifier(/à pied/.test(t) && !/à pied depuis/.test(t) && !/Recherche de ta position|indisponible/.test(t), `9. Position (${cas}) : la marche part ensuite de toi (« ${t.slice(0, 80)} »)`);
  await ctx.close();
}

// ---------- 10. Plan hors ligne : rien n'est noté « prêt » si les téléchargements ont échoué ----------
if (doit(10)) {
  const { ctx, page } = await iphoneNeuf();
  await page.goto(url('/', VEN));
  const r = await page.evaluate(async (racine) => {
    const { preparerHorsLigne } = await import(`${racine}src/lib/horsLigne.ts`);
    const planete = () => new Response(JSON.stringify({ tiles: ['https://tiles.openfreemap.org/planet/20261210_001001_pt/{z}/{x}/{y}.pbf'] }), { headers: { 'content-type': 'application/json' } });
    const essai = async (chercher) => {
      localStorage.removeItem('madrid26.v1.horsligne');
      const fin = await Promise.race([
        preparerHorsLigne({ pret: async () => true, chercher }).then(() => 'fini'),
        new Promise((ok) => setTimeout(() => ok('bloqué'), 8000)),
      ]);
      return { fin, note: localStorage.getItem('madrid26.v1.horsligne') };
    };
    return {
      rate: await essai(async (u) => (String(u).endsWith('/planet') ? planete() : Promise.reject(new TypeError('Load failed')))),
      reussi: await essai(async (u) => (String(u).endsWith('/planet') ? planete() : new Response('', { status: 200 }))),
    };
  }, RACINE);
  verifier(r.rate.fin === 'fini' && r.rate.note === null, `10. Plan hors ligne : pas noté « prêt » quand tout a échoué (${r.rate.fin}, ${r.rate.note ? 'noté' : 'rien de noté'})`);
  verifier(r.reussi.fin === 'fini' && r.reussi.note !== null, `10. Plan hors ligne : noté « prêt » quand tout est gardé (${r.reussi.fin}, ${r.reussi.note ? 'noté' : 'rien de noté'})`);
  await ctx.close();
}

// ---------- 12. Rappels : un rappel fait s'en va, la nuit du 22 n'est plus « demain », aucun ne se cache ----------
if (doit(12)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/', VEN));
  const r = await page.evaluate(async (racine) => {
    const { rappelsDu } = await import(`${racine}src/data/rappels.ts`);
    const { HOTEL_PAR_DEFAUT } = await import(`${racine}src/data/sejour.ts`);
    const titres = (iso, coches = []) => rappelsDu({ maintenant: new Date(iso), hotel: HOTEL_PAR_DEFAUT, coches }).map((x) => x.titre);
    return { enregistre: titres('2026-12-16T10:00:00+02:00', ['avant-enregistrement', 'avant-assurance']), nuit: titres('2026-12-22T01:00:00+01:00') };
  }, RACINE);
  verifier(!r.enregistre.includes('Enregistrement ouvert'), `12. Rappels : « Enregistrement ouvert » s’en va une fois « S’enregistrer en ligne » coché (${r.enregistre.join(' | ') || 'aucun'})`);
  verifier(r.nuit.length > 0 && !r.nuit.some((x) => /demain/.test(x)), `12. Rappels : à 1 h le 22, le départ de 5 h n’est plus « demain » (${r.nuit.join(' | ')})`);
  await page.evaluate(() => localStorage.setItem('madrid26.v1.detaxe', JSON.stringify([{ id: 'a', magasin: 'Zara', montant: 49.9, der: true }])));
  await page.goto(url('/', '2026-12-21T20:00:00+01:00'));
  await page.waitForTimeout(900);
  const vus = await Promise.all(['Enregistrement du retour ouvert', 'Détaxe : 1 document à valider', 'Départ demain à 5 h'].map((t) => visible(ecran.getByText(t))));
  verifier(vus.every(Boolean), `12. Rappels : le 21 au soir, les trois rappels sont là (retour ${vus[0]}, détaxe ${vus[1]}, taxi ${vus[2]})`);
  await ctx.close();
}

// ---------- 13. Budget : jamais 0 €, et on peut revenir à « pas de budget » ----------
if (doit(13)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  await ecran.getByLabel('Budget en euros').fill('0,4');
  verifier(await ecran.getByRole('button', { name: 'Fixer' }).isDisabled(), '13. Budget : « 0,4 » (0 € une fois arrondi) ne se fixe pas');
  await ecran.getByLabel('Budget en euros').fill('500');
  await ecran.getByRole('button', { name: 'Fixer' }).click();
  await ecran.getByRole('button', { name: 'Modifier le budget' }).click();
  const retirer = ecran.getByRole('button', { name: 'Retirer le budget' });
  if (await visible(retirer)) await retirer.click();
  const garde = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.shopping-budget') ?? 'null'));
  verifier(garde === null && (await visible(ecran.getByText('Ton budget shopping'))), `13. Budget : « Retirer le budget » ramène à « pas de budget » (gardé : ${garde})`);
  await page.evaluate(() => localStorage.setItem('madrid26.v1.shopping-budget', '0')); // un 0 gardé par l'ancienne version
  await page.reload();
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  verifier(!(await visible(ecran.getByText('sur 0 €'))) && (await visible(ecran.getByText('Ton budget shopping'))), '13. Budget : un 0 gardé vaut « pas de budget »');
  await ctx.close();
}
// L'app qui passe en arrière-plan puis revient, comme sur l'iPhone (visibilitychange, document caché).
const fausseVisibilite = () => {
  let visibleNow = true;
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (visibleNow ? 'visible' : 'hidden') });
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => !visibleNow });
  window.__visibilite = (v) => { visibleNow = v; document.dispatchEvent(new Event('visibilitychange')); };
  window.__visible = () => visibleNow;
};

// ---------- 14. Billets : le nom tapé reste, même si la feuille se ferme sans « OK » ----------
// Le nom n'était gardé qu'à la sortie du champ. Sur l'iPhone, toucher un bouton ne fait pas toujours sortir du
// champ : ces touchers sont simulés sans déplacer le focus (dispatchEvent), comme le ferait l'iPhone.
const ajouterUnBillet = async (page, ecran) => {
  await page.goto(url('/reservations', VEN));
  await page.waitForTimeout(800);
  await ecran.locator('input[type=file]').setInputFiles({ name: 'IMG_0001.png', mimeType: 'image/png', buffer: await page.screenshot() });
  await page.waitForTimeout(700);
  await ecran.getByText('À nommer').click();
  await page.waitForTimeout(600);
  return page.getByRole('dialog');
};
if (doit(14)) {
  const { ctx, page, ecran } = await iphoneNeuf(fausseVisibilite);
  // Le billet de la liste (une seule ligne), quel que soit son nom.
  const ligne = () => ecran.getByRole('button').filter({ hasText: /(Image|PDF)$/ });
  const nomGarde = async () => { await page.reload(); await page.waitForTimeout(900); return (await ligne().first().innerText().catch(() => '')).split('\n')[0]; };
  const ouvrir = async () => { await ligne().first().click(); await page.waitForTimeout(600); return page.getByRole('dialog'); };
  let vue = await ajouterUnBillet(page, ecran);
  await vue.getByRole('textbox').fill('Prado');
  await vue.getByRole('button', { name: 'Fermer' }).last().dispatchEvent('click'); // la croix, sans « OK »
  await page.waitForTimeout(900);
  let nom = await nomGarde();
  verifier(nom === 'Prado', `14. Billets : le nom tapé reste quand on ferme par la croix, sans « OK » (${nom})`);
  // Fermée sans que le champ perde le focus (touche Échap d'un clavier) : le nom reste aussi.
  vue = await ouvrir();
  await vue.getByRole('textbox').fill('Prado Échap');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(900);
  nom = await nomGarde();
  verifier(nom === 'Prado Échap', `14. Billets : le nom tapé reste quand la feuille se ferme sans quitter le champ (${nom})`);
  // L'app passe en arrière-plan pendant la saisie, puis l'iPhone la ferme pour faire de la place.
  vue = await ouvrir();
  await vue.getByRole('textbox').fill('Prado Musée');
  await page.evaluate(() => window.__visibilite(false));
  await page.waitForTimeout(600);
  nom = await nomGarde();
  verifier(nom === 'Prado Musée', `14. Billets : le nom tapé reste si l’app passe en arrière-plan puis se ferme (${nom})`);
  // Un billet retiré juste après avoir tapé son nom ne revient pas.
  vue = await ouvrir();
  await vue.getByRole('textbox').fill('Prado 2');
  await vue.getByRole('button', { name: 'Retirer ce billet' }).dispatchEvent('click');
  await vue.getByRole('button', { name: 'Oui, retirer' }).dispatchEvent('click');
  await page.waitForTimeout(900);
  await page.reload();
  await page.waitForTimeout(900);
  const restes = await ligne().count();
  verifier(restes === 0, `14. Billets : un billet retiré ne revient pas (${restes} trouvé)`);
  await ctx.close();
}

// ---------- 15. Billets : l'écran reste allumé au retour dans l'app ----------
// Un verrou d'écran qu'on maîtrise, qui fait comme l'iPhone : quand l'app passe en arrière-plan, il est relâché.
const fauxVerrou = () => {
  const actifs = new Set();
  let demandes = 0;
  const wakeLock = {
    async request(type) {
      if (!window.__visible()) throw new DOMException('La page est cachée', 'NotAllowedError');
      demandes += 1;
      const s = new EventTarget();
      s.type = type;
      s.released = false;
      s.release = async () => { if (s.released) return; s.released = true; actifs.delete(s); s.dispatchEvent(new Event('release')); };
      actifs.add(s);
      return s;
    },
  };
  Object.defineProperty(Navigator.prototype, 'wakeLock', { get: () => wakeLock, configurable: true });
  window.__verrou = {
    actifs: () => actifs.size,
    demandes: () => demandes,
    arrierePlan: async () => {
      window.__visibilite(false);
      for (const s of [...actifs]) await s.release(); // l'iPhone relâche le verrou d'une app cachée
    },
    retour: () => window.__visibilite(true),
  };
};
if (doit(15)) {
  const ctx = await nav.newContext(iphone);
  await ctx.addInitScript(fausseVisibilite);
  await ctx.addInitScript(fauxVerrou);
  const page = await ctx.newPage();
  const ecran = page.locator('section[aria-hidden="false"]');
  const vue = await ajouterUnBillet(page, ecran);
  const ouvert = await page.evaluate(() => window.__verrou.actifs());
  verifier(ouvert === 1, `15. Billets : l’écran reste allumé quand le billet est montré (${ouvert} verrou)`);
  await page.evaluate(() => window.__verrou.arrierePlan());
  await page.waitForTimeout(200);
  await page.evaluate(() => window.__verrou.retour());
  await page.waitForTimeout(500);
  const retour = await page.evaluate(() => window.__verrou.actifs());
  verifier(retour === 1, `15. Billets : de retour dans l’app, l’écran reste allumé (${retour} verrou)`);
  await vue.getByRole('button', { name: 'Fermer' }).last().click();
  await page.waitForTimeout(900);
  const ferme = await page.evaluate(() => window.__verrou.actifs());
  verifier(ferme === 0, `15. Billets : la feuille fermée, l’écran peut s’éteindre (${ferme} verrou)`);
  await ctx.close();
}
// ---------- 16. Coffre : rien ne s'efface par mégarde, et une copie ratée le dit ----------
// Une copie refusée par l'iPhone (presse-papiers indisponible), pour voir ce que l'app en dit.
const copieRefusee = () => {
  Object.defineProperty(Navigator.prototype, 'clipboard', { configurable: true, get: () => ({ writeText: () => Promise.reject(new DOMException('refus', 'NotAllowedError')) }) });
  Document.prototype.execCommand = () => false;
};
if (doit(16)) {
  const ctx = await nav.newContext(iphone);
  await ctx.addInitScript(copieRefusee);
  const page = await ctx.newPage();
  const ecran = page.locator('section[aria-hidden="false"]');
  const champ = () => ecran.getByRole('textbox', { name: 'PNR Air Europa' });
  const pnr = () => page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.coffre') ?? '{}').pnr ?? null);
  // Chaque essai repart d'un Coffre connu.
  const depart = async (valeur) => {
    await page.evaluate((v) => localStorage.setItem('madrid26.v1.coffre', JSON.stringify({ pnr: v })), valeur);
    await page.reload();
    await page.waitForTimeout(900);
  };
  const modifier = async () => {
    await ecran.getByRole('button', { name: 'Afficher PNR Air Europa' }).click();
    await ecran.getByRole('button', { name: 'Modifier' }).click();
    await page.waitForTimeout(300);
  };
  await page.goto(url('/reservations', VEN));
  // Le champ vidé puis « OK » du clavier : le PNR ne doit pas disparaître.
  await depart('ABC123');
  await modifier();
  await champ().fill('');
  await champ().press('Enter');
  await page.waitForTimeout(400);
  verifier((await pnr()) === 'ABC123', `16. Coffre : un champ vidé puis « OK » n’efface pas le PNR (${await pnr()})`);
  // « Annuler » ressort sans rien changer, même après avoir tapé autre chose.
  await depart('ABC123');
  await modifier();
  await champ().fill('FAUX');
  const annuler = ecran.getByRole('button', { name: 'Annuler' });
  const aAnnuler = await visible(annuler);
  if (aAnnuler) await annuler.click();
  await page.waitForTimeout(300);
  verifier(aAnnuler && (await pnr()) === 'ABC123' && !(await visible(champ())), `16. Coffre : « Annuler » sort de la saisie sans rien changer (bouton ${aAnnuler}, PNR ${await pnr()})`);
  // Effacer reste possible, mais par un bouton qui le dit.
  await depart('ABC123');
  await modifier();
  await champ().fill('');
  const effacer = ecran.getByRole('button', { name: 'Effacer' });
  const aEffacer = await visible(effacer);
  if (aEffacer) await effacer.click();
  await page.waitForTimeout(300);
  verifier(aEffacer && (await pnr()) === null, `16. Coffre : effacer passe par un bouton « Effacer » (bouton ${aEffacer}, PNR ${await pnr()})`);
  // Une copie refusée le dit, au lieu de rester muette.
  await depart('XYZ789');
  await ecran.getByRole('button', { name: 'Copier PNR Air Europa' }).first().click(); // celui de la carte du vol
  await page.waitForTimeout(300);
  verifier(await visible(ecran.getByText('Pas copié')), '16. Coffre : une copie refusée affiche « Pas copié »');
  await ctx.close();
}

// ---------- 17. Changement de jour, l'app restée ouverte : les écrans suivent ----------
if (doit(17)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  const passerA = async (iso) => { await page.clock.setFixedTime(new Date(iso)); await faireAvancerHorloge(page); await page.waitForTimeout(600); };
  // Programme : le dimanche 20 regardé la veille au soir, l'onglet rouvre le lendemain sur le jour même.
  await page.clock.setFixedTime(new Date('2026-12-18T23:00:00+01:00'));
  await page.goto(`${BASE}?fige=1#/programme`);
  await page.waitForTimeout(900);
  await ecran.getByRole('button', { name: /^Jour 4,/ }).click();
  await page.waitForTimeout(400);
  await onglet(page, 'Aujourd\'hui');
  await passerA('2026-12-19T09:00:00+01:00');
  await onglet(page, 'Programme');
  const jourVu = await ecran.getByRole('heading', { level: 2 }).first().innerText();
  verifier(/Samedi 19 décembre/.test(jourVu), `17. Programme : le lendemain, l’onglet rouvre sur le jour même (« ${jourVu} »)`);
  // Réservations : ouvert avant l'atterrissage sur l'aller, il passe au retour une fois à Madrid.
  await page.clock.setFixedTime(new Date('2026-12-17T19:00:00+01:00'));
  await page.goto(`${BASE}?fige=1#/reservations`);
  await page.waitForTimeout(900);
  const allerAvant = await ecran.getByRole('tab', { name: 'Aller' }).getAttribute('aria-selected');
  await passerA('2026-12-17T21:00:00+01:00');
  const retourApres = await ecran.getByRole('tab', { name: 'Retour' }).getAttribute('aria-selected');
  verifier(allerAvant === 'true' && retourApres === 'true', `17. Réservations : l’aller avant l’atterrissage, puis le retour (${allerAvant}, ${retourApres})`);
  // Boutiques : les horaires suivent le jour, sauf si Victor en a choisi un autre ce jour-là.
  await page.clock.setFixedTime(new Date('2026-12-19T10:00:00+01:00'));
  await page.goto(`${BASE}?fige=1#/conseils/shopping`);
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Boutiques' }).click();
  const samedi = await ecran.getByRole('radio', { name: /19/ }).getAttribute('aria-checked');
  await passerA('2026-12-20T10:00:00+01:00');
  const dimanche = await ecran.getByRole('radio', { name: /20/ }).getAttribute('aria-checked');
  verifier(samedi === 'true' && dimanche === 'true', `17. Boutiques : les horaires passent au jour suivant (${samedi}, ${dimanche})`);
  await ctx.close();
}

// ---------- 19. Chaque page s'ouvre en haut ----------
if (doit(19)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/conseils', VEN));
  await page.waitForTimeout(900);
  await ecran.evaluate((el) => { el.scrollTop = el.scrollHeight; });
  await page.waitForTimeout(200);
  const descendu = await ecran.evaluate((el) => el.scrollTop);
  await ecran.getByRole('button', { name: /^Détaxe/ }).dispatchEvent('click'); // sans faire défiler jusqu'au bouton
  await page.waitForTimeout(700);
  const enHaut = await ecran.evaluate((el) => el.scrollTop);
  verifier(descendu > 100 && enHaut === 0, `19. Conseils : la page Détaxe s’ouvre en haut (liste descendue à ${descendu} px, page à ${enHaut} px)`);
  await page.goto(url('/explorer', VEN));
  await page.waitForTimeout(1500);
  const liste = ecran.locator('div.min-h-0.flex-1.overflow-y-auto');
  await liste.evaluate((el) => { el.scrollTop = 1500; });
  await page.waitForTimeout(200);
  const listeDescendue = await liste.evaluate((el) => el.scrollTop);
  await ecran.getByRole('list', { name: 'Lieux' }).getByRole('listitem').nth(12).getByRole('button').first().dispatchEvent('click');
  await page.waitForTimeout(900);
  const fiche = await liste.evaluate((el) => el.scrollTop);
  verifier(listeDescendue > 100 && fiche === 0, `19. Explorer : la fiche d’un lieu s’ouvre en haut (liste à ${listeDescendue} px, fiche à ${fiche} px)`);
  // Retour à la liste : elle se retrouve là où on l'avait laissée.
  await ecran.getByRole('button', { name: 'Liste', exact: true }).dispatchEvent('click');
  await page.waitForTimeout(900);
  const retour = await liste.evaluate((el) => el.scrollTop);
  verifier(Math.abs(retour - listeDescendue) <= 2, `19. Explorer : de retour à la liste, elle reprend là où on l’avait laissée (${retour} px au lieu de ${listeDescendue})`);
  await ctx.close();
}

// ---------- 20. « Ajouter à mon programme » s'affiche en entier, même depuis une fiche à mi-hauteur ----------
if (doit(20)) {
  const { ctx, page } = await iphoneNeuf();
  await page.goto(url('/explorer/vega-luna', VEN));
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'Ajouter à mon programme' }).click();
  await page.waitForTimeout(700);
  const m = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"][aria-label="Ajouter à mon programme"]');
    const voile = d?.parentElement?.querySelector(':scope > button[aria-label="Fermer"]');
    const r = d?.getBoundingClientRect();
    // Ce qui est dessiné tout en bas de l'écran, au milieu : la feuille, pas la barre d'onglets.
    const enBas = document.elementFromPoint(innerWidth / 2, innerHeight - 20);
    return { bas: Math.round(r?.bottom ?? -1), voileHaut: Math.round(voile?.getBoundingClientRect().top ?? -1), hauteur: innerHeight, dessus: Boolean(d && enBas && d.contains(enBas)) };
  });
  verifier(m.voileHaut === 0 && m.bas <= m.hauteur && m.dessus, `20. La feuille « Ajouter à mon programme » : voile dès le haut, feuille entière et au-dessus de la barre d’onglets (voile à ${m.voileHaut} px, bas à ${m.bas} sur ${m.hauteur}, au-dessus ${m.dessus})`);
  await ctx.close();
}

// ---------- 21. Montants : « 1.299 », « 1.299,90 », « 1,299.90 » se lisent partout comme 1 299 € ----------
if (doit(21)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/', VEN));
  const lus = await page.evaluate(async (racine) => {
    const { nombre } = await import(`${racine}src/lib/shopping.ts`);
    return Object.fromEntries(['49,90', '49.9', '1.299', '1.299,90', '1,299.90', '1 299', '1 299,90', '12.50', '0,5', '-20', 'abc', ''].map((t) => [t, nombre(t)]));
  }, RACINE);
  const attendus = { '49,90': 49.9, '49.9': 49.9, '1.299': 1299, '1.299,90': 1299.9, '1,299.90': 1299.9, '1 299': 1299, '1 299,90': 1299.9, '12.50': 12.5, '0,5': 0.5, '-20': null, abc: null, '': null };
  const faux = Object.entries(attendus).filter(([t, v]) => lus[t] !== v).map(([t, v]) => `« ${t} » lu ${lus[t]} au lieu de ${v}`);
  verifier(!faux.length, `21. Montants : tous les formats d’écriture sont bien lus${faux.length ? ` (${faux.join(' ; ')})` : ''}`);
  await page.goto(url('/conseils/detaxe', VEN));
  await page.waitForTimeout(700);
  await ecran.getByLabel('Magasin').fill('Loewe Serrano');
  await ecran.getByLabel('Montant en euros').fill('1.299,90');
  const ajout = ecran.getByRole('button', { name: 'Ajouter' });
  if (await ajout.isEnabled()) await ajout.click();
  verifier(/1\s299,90\s€/.test(await texte(ecran)), '21. Détaxe : un achat de « 1.299,90 » est noté 1 299,90 €');
  await page.evaluate(() => localStorage.setItem('madrid26.v1.taux-eur-ils', JSON.stringify({ taux: 3.5457, date: '2026-12-08', releve: new Date().toISOString() })));
  await page.goto(url('/conseils/argent', VEN));
  await page.waitForTimeout(700);
  await ecran.getByLabel(/Shekels/).fill('1,299');
  const euros = await ecran.getByLabel(/Euros/).inputValue();
  verifier(euros === '366,36', `21. Convertisseur : « 1,299 » ₪ (écrit à l’israélienne) donne 366,36 € (${euros})`);
  await ctx.close();
}

// ---------- 22. La carte du taxi s'ouvre par-dessus tout, animations d'entrée comprises (comme sur l'iPhone) ----------
// Les autres essais coupent les animations (?fige=1). Ici elles jouent : l'entrée des blocs laissait un flou nul
// (filter: blur(0px)), qui enfermait la feuille du taxi dans la carte de l'hôtel, au milieu de la page (capture du 12/12).
if (doit(22)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(`${BASE}?maintenant=${encodeURIComponent(VEN)}#/reservations`);
  await page.waitForTimeout(1200);
  await ecran.getByRole('tab', { name: 'Hôtel' }).click();
  await page.waitForTimeout(1500); // l'entrée de la carte de l'hôtel se joue
  const flous = await ecran.evaluate((el) => [...el.querySelectorAll('*')].filter((x) => {
    const r = x.getBoundingClientRect();
    return r.width > 100 && r.height > 100 && getComputedStyle(x).filter !== 'none';
  }).length);
  verifier(flous === 0, `22. Une fois entrés, les blocs ne gardent aucun flou (${flous} encore)`);
  await ecran.getByRole('button', { name: 'Adresse à montrer au taxi' }).click();
  await page.waitForTimeout(900);
  const m = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"][aria-label="À montrer au taxi"]');
    const voile = d?.parentElement?.querySelector(':scope > button[aria-label="Fermer"]');
    const enBas = document.elementFromPoint(innerWidth / 2, innerHeight - 20);
    const enHaut = document.elementFromPoint(innerWidth / 2, 60);
    return { bas: Math.round(d?.getBoundingClientRect().bottom ?? -1), hauteur: innerHeight, voileHaut: Math.round(voile?.getBoundingClientRect().top ?? -1), dessus: Boolean(d && enBas && d.contains(enBas)), voileDessus: Boolean(voile && enHaut === voile) };
  });
  verifier(m.voileHaut === 0 && m.bas === m.hauteur && m.dessus && m.voileDessus, `22. La carte du taxi s’ouvre par-dessus tout, voile compris (voile à ${m.voileHaut} px, bas à ${m.bas} sur ${m.hauteur}, feuille dessus ${m.dessus}, voile dessus ${m.voileDessus})`);
  await page.screenshot({ path: '/private/tmp/claude-501/s/352518859364/scratchpad/taxi-anime.png' });
  await ctx.close();
}

// ---------- 23. L'app se met à jour seule, au premier moment sans risque ----------
// Le service worker et le rechargement sont remplacés par des doubles : on vérifie quand l'app décide de se recharger.
if (doit(23)) {
  const ctx = await nav.newContext(iphone);
  await ctx.addInitScript(fausseVisibilite);
  const page = await ctx.newPage();
  await page.goto(url('/', VEN));
  await page.waitForTimeout(600);
  const cas = await page.evaluate(async (racine) => {
    let module;
    try { module = await import(`${racine}src/lib/miseAJour.ts`); } catch (e) { return { erreur: String(e) }; }
    const { installerMiseAJour } = module;
    const fauxSw = (controleur = {}) => {
      const sw = new EventTarget();
      sw.controller = controleur; // une version tourne déjà (null : première visite)
      sw.demandes = 0;
      sw.getRegistration = async () => ({ update: async () => { sw.demandes += 1; } });
      return sw;
    };
    const attendre = () => new Promise((ok) => setTimeout(ok, 50));
    const r = {};
    { // Nouvelle version pendant que l'app est devant lui : rien tout de suite ; quand il la quitte, rechargée.
      const sw = fauxSw(); let n = 0; const arreter = installerMiseAJour({ sw, recharger: () => { n += 1; } });
      sw.dispatchEvent(new Event('controllerchange')); const devant = n;
      window.__visibilite(false); const quittee = n; window.__visibilite(true); arreter();
      r.devant = { devant, quittee };
    }
    { // Première visite : la première prise en main n'est pas une nouvelle version.
      const sw = fauxSw(null); let n = 0; const arreter = installerMiseAJour({ sw, recharger: () => { n += 1; } });
      sw.dispatchEvent(new Event('controllerchange')); window.__visibilite(false); window.__visibilite(true); arreter();
      r.premiere = n;
    }
    { // Une saisie en cours : on attend qu'elle soit finie.
      const sw = fauxSw(); let n = 0; const arreter = installerMiseAJour({ sw, recharger: () => { n += 1; } });
      const champ = document.createElement('input'); document.body.append(champ); champ.focus();
      sw.dispatchEvent(new Event('controllerchange')); window.__visibilite(false); const saisie = n;
      window.__visibilite(true); champ.blur(); champ.remove(); window.__visibilite(false); const ensuite = n; window.__visibilite(true); arreter();
      r.saisie = { saisie, ensuite };
    }
    { // Une feuille ouverte (un billet montré à l'entrée) n'est jamais fermée par une mise à jour.
      const sw = fauxSw(); let n = 0; const arreter = installerMiseAJour({ sw, recharger: () => { n += 1; } });
      const d = document.createElement('div'); d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); document.body.append(d);
      sw.dispatchEvent(new Event('controllerchange')); window.__visibilite(false); const ouverte = n;
      window.__visibilite(true); d.remove(); window.__visibilite(false); const fermee = n; window.__visibilite(true); arreter();
      r.feuille = { ouverte, fermee };
    }
    { // Au retour dans l'app, on demande s'il y a une nouvelle version, pas plus d'une fois toutes les 10 min.
      const sw = fauxSw(); let t = 20 * 60_000; const arreter = installerMiseAJour({ sw, recharger: () => {}, maintenant: () => t });
      window.__visibilite(false); window.__visibilite(true); await attendre(); const une = sw.demandes;
      window.__visibilite(false); window.__visibilite(true); await attendre(); const deux = sw.demandes;
      t += 11 * 60_000; window.__visibilite(false); window.__visibilite(true); await attendre(); const trois = sw.demandes;
      arreter();
      r.demandes = { une, deux, trois };
    }
    return r;
  }, RACINE);
  if (cas.erreur) verifier(false, `23. Mise à jour : le module n’existe pas encore (${cas.erreur.slice(0, 80)})`);
  else {
    verifier(cas.devant.devant === 0 && cas.devant.quittee === 1, `23. Mise à jour : jamais sous ses yeux, appliquée quand il quitte l’app (${JSON.stringify(cas.devant)})`);
    verifier(cas.premiere === 0, `23. Mise à jour : la première visite ne recharge pas (${cas.premiere})`);
    verifier(cas.saisie.saisie === 0 && cas.saisie.ensuite === 1, `23. Mise à jour : une saisie en cours est attendue (${JSON.stringify(cas.saisie)})`);
    verifier(cas.feuille.ouverte === 0 && cas.feuille.fermee === 1, `23. Mise à jour : une feuille ouverte (un billet montré) n’est jamais fermée (${JSON.stringify(cas.feuille)})`);
    verifier(cas.demandes.une === 1 && cas.demandes.deux === 1 && cas.demandes.trois === 2, `23. Mise à jour : demandée au retour dans l’app, au plus toutes les 10 min (${JSON.stringify(cas.demandes)})`);
  }
  await ctx.close();
}

// ---------- 24. Explorer : un vrai champ de recherche, visible, qui ignore les accents ----------
if (doit(24)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/explorer', VEN));
  await page.waitForTimeout(1500);
  const champ = ecran.getByRole('searchbox', { name: 'Chercher un lieu' });
  const present = await visible(champ);
  verifier(present, '24. Explorer : le champ « Chercher un lieu » est visible d’emblée');
  if (present) {
    const lignes = () => ecran.getByRole('list', { name: 'Lieux' }).getByRole('listitem').filter({ has: page.getByRole('button') });
    const tout = await lignes().count();
    await champ.fill('reina sofia');
    await page.waitForTimeout(400);
    const trouves = await lignes().allInnerTexts();
    verifier(trouves.length >= 1 && trouves.length <= 3 && trouves.some((t) => /Reina Sofía/.test(t)), `24. Recherche « reina sofia » (sans accent) : le Reina Sofía, et presque rien d’autre (${trouves.length} lieu)`);
    await champ.fill('fuencarral');
    await page.waitForTimeout(400);
    const rue = (await lignes().allInnerTexts()).join(' | ');
    verifier(/Scuffers Fuencarral/.test(rue) && /EME Studios Fuencarral/.test(rue), '24. Recherche par rue : « fuencarral » trouve les boutiques de la rue');
    await champ.fill('retiro');
    await page.waitForTimeout(400);
    const premier = (await lignes().first().innerText()).split('\n')[0];
    verifier(/Parque del Retiro/.test(premier), `24. Recherche « retiro » : le lieu qui porte ce nom passe devant ceux de la rue ou du quartier (« ${premier} »)`);
    await champ.press('Enter');
    const range = await champ.evaluate((c) => document.activeElement !== c);
    verifier(range, '24. « Rechercher » sur le clavier : le champ lâche le focus (le clavier de l’iPhone se range)');
    await ecran.getByRole('button', { name: 'Effacer la recherche' }).click();
    await page.waitForTimeout(400);
    const apres = await lignes().count();
    verifier(apres === tout, `24. Effacer la recherche rend toute la liste (${apres} sur ${tout})`);
  }
  await ctx.close();
}

// ---------- 25. Les quatre grands musées : une ligne « Audioguide » sur leur fiche ----------
if (doit(25)) {
  const { ctx, page } = await iphoneNeuf();
  const attendus = { 'museo-del-prado': /Museo Nacional del Prado/, 'palacio-real-de-madrid': /Palacio Real de Madrid/, 'museo-reina-sofia': /6 €/, 'museo-thyssen-bornemisza': /QR/ };
  for (const [id, motif] of Object.entries(attendus)) {
    await page.goto(url(`/explorer/${id}`, VEN));
    await page.waitForTimeout(1300);
    const section = page.getByRole('region', { name: 'Audioguide' });
    const t = (await visible(section)) ? await texte(section) : '';
    verifier(motif.test(t), `25. Fiche ${id} : une ligne « Audioguide » (« ${t.slice(0, 70)} »)`);
  }
  await ctx.close();
}

// ---------- 26. Avant le départ : les apps à préparer et le Calendrier ----------
if (doit(26)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/conseils/avant', VEN));
  await page.waitForTimeout(900);
  const t = await texte(ecran);
  verifier(/Préparer les apps du voyage/.test(t) && /Mettre les rappels dans le Calendrier/.test(t), '26. Avant le départ : deux nouvelles lignes à cocher (apps, Calendrier)');
  const flighty = await ecran.getByRole('link', { name: 'Obtenir Flighty sur l’App Store' }).getAttribute('href').catch(() => null);
  verifier(/id1358823008/.test(flighty ?? ''), `26. Les apps à préparer : Flighty, avec son lien App Store (${flighty})`);
  verifier(['AlertCops', 'Citymapper', 'Traduction hors ligne', 'Plans hors ligne', 'Partager ta position'].every((n) => t.includes(n)), '26. Les apps à préparer : AlertCops, Citymapper, traduction, Plans hors ligne, partage de position');
  const cal = await ecran.getByRole('link', { name: /Ajouter au Calendrier/ }).getAttribute('href').catch(() => null);
  verifier(/madrid-rappels\.ics$/.test(cal ?? ''), `26. Un lien « Ajouter au Calendrier » vers le fichier des rappels (${cal})`);
  // L'app installée sur l'écran d'accueil ouvre un nouvel onglet dans un navigateur intégré qui reste blanc (simulateur, 12/12).
  const cible = await ecran.getByRole('link', { name: /Ajouter au Calendrier/ }).getAttribute('target').catch(() => 'absent');
  verifier(cible === null || cible === '_self', `26. Le lien du Calendrier s’ouvre dans la même fenêtre, pas dans un nouvel onglet (target : ${cible})`);
  await page.goto(url('/conseils', VEN));
  await page.waitForTimeout(600);
  const resume = await texte(ecran);
  verifier(/Avant le départ\s*Checklist, rappels du Calendrier, apps/.test(resume), '26. Conseils : la ligne « Avant le départ » annonce les rappels et les apps (une porte visible)');
  await ctx.close();
}

// ---------- 27. Le fichier des rappels pour le Calendrier de l'iPhone ----------
if (doit(27)) {
  const r = await fetch(`${BASE}madrid-rappels.ics`).catch((e) => ({ ok: false, status: String(e), headers: new Headers(), text: async () => '' }));
  const corps = await r.text();
  const type = r.headers.get('content-type') ?? '';
  verifier(r.ok && /text\/calendar/.test(type) && corps.startsWith('BEGIN:VCALENDAR\r\n'), `27. Calendrier : le fichier se télécharge (${r.status}, ${type})`);
  const evenements = corps.split('BEGIN:VEVENT').length - 1;
  verifier(evenements === 8, `27. Calendrier : 8 rendez-vous (enregistrements, vols, taxi à réserver, réveil, taxi, terminal) (${evenements})`);
  verifier(/DTSTART:20261222T040000Z[\s\S]*?SUMMARY:Taxi pour le terminal 1/.test(corps) && /TRIGGER:-PT15M/.test(corps), '27. Calendrier : le taxi du 22 à 5 h de Madrid (4 h UTC), avec une alerte 15 min avant');
  verifier(/SUMMARY:Vol UX1301 Madrid → Tel Aviv/.test(corps) && /DTSTART:20261222T073000Z/.test(corps), '27. Calendrier : le vol retour UX1301 à 8 h 30 de Madrid');
  const longues = corps.split('\r\n').filter((l) => new TextEncoder().encode(l).length > 75).length;
  verifier(!/[^\r]\n/.test(corps) && longues === 0, `27. Calendrier : lignes au format (fin CRLF, 75 octets au plus : ${longues} trop longue)`);
  verifier(!/Alcal|Regina|PNR|FlyAll/i.test(corps), '27. Calendrier : ni l’hôtel ni une référence dans le fichier public');
  // Le texte des rendez-vous : « ; » et « , » précédés d'une barre (RFC 5545, 3.3.11), lignes dépliées d'abord.
  const deplie = corps.replace(/\r\n /g, '');
  const textes = deplie.split('\r\n').filter((l) => /^(SUMMARY|DESCRIPTION|LOCATION):/.test(l)).map((l) => l.slice(l.indexOf(':') + 1));
  const nus = textes.filter((v) => /(^|[^\\])[;,]/.test(v));
  verifier(textes.length >= 16 && nus.length === 0, `27. Calendrier : points-virgules et virgules protégés dans les textes (${nus.length} sans barre${nus[0] ? ` : « ${nus[0]} »` : ''})`);
  verifier(/DESCRIPTION:Dernière valise[^\r]*Horloge/.test(deplie), '27. Calendrier : le réveil rappelle de mettre aussi une alarme dans Horloge');
}

// ---------- 28. Les trouvailles de Madrid : l'Agenda, la Galería et le Palais royal ----------
if (doit(28)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/explorer', VEN));
  await page.waitForTimeout(1200);
  await ecran.getByRole('tab', { name: 'Agenda' }).click();
  await page.waitForTimeout(500);
  const agenda = await texte(ecran);
  verifier(['Navidad en los Jerónimos', 'Madrid, Navidad de Encuentro', 'Nación Funk All-Stars'].every((x) => agenda.includes(x)), '28. Agenda : les Jerónimos, le Matadero et le concert des Jardines de Sabatini');
  await page.goto(url('/explorer/galeria-de-las-colecciones-reales', VEN));
  await page.waitForTimeout(1300);
  const galerie = await texte(page.locator('body'));
  verifier(/Galería de las Colecciones Reales/.test(galerie) && /19 h 15/.test(galerie), '28. Fiche de la Galería des collections royales : gratuite le soir, entrée jusqu’à 19 h 15');
  await page.goto(url('/explorer/palacio-real-de-madrid', VEN));
  await page.waitForTimeout(1300);
  const palais = await texte(page.locator('body'));
  verifier(/avant 17 h/.test(palais) && /cuisine/i.test(palais), '28. Fiche du Palais royal : gratuit pour toi en entrant avant 17 h, sans la cuisine ni la pharmacie');
  await page.goto(url('/conseils/transports', VEN));
  await page.waitForTimeout(800);
  verifier(/ferment à 20 h/.test(await texte(ecran)), '28. Transports : les bureaux de l’aéroport ferment à 20 h, tu atterris à 20 h 30');
  await ctx.close();
}

// ---------- 30. L'hôtel réservé pour de bon (14/12) : sa fiche, le budget, les bars, la marche réglée ----------
if (doit(30)) {
  const REGINA_GARDE = () => localStorage.setItem('madrid26.v1.hotel', JSON.stringify({ statut: 'a-reserver', nom: 'Hotel Regina', adresse: 'Calle de Alcalá 19, 28014 Madrid', lat: 40.41795, lon: -3.69983, nuits: 5, petitDejeuner: true, arrivee: 'à partir de 14 h', depart: 'avant 12 h', bagagerie: 'Bagagerie 24 h/24', site: null }));
  for (const [cas, init] of [['iPhone neuf', null], ['Regina gardé « à réserver » avant le 14/12', REGINA_GARDE]]) {
    const { ctx, page, ecran } = await iphoneNeuf(init);
    await page.goto(url('/', '2026-12-14T10:00:00+02:00'));
    await page.waitForTimeout(900);
    const t = await texte(ecran);
    verifier(!/Hôtel à réserver/.test(t) && !/Réserver l’hôtel/.test(t) && /Avant de partir/.test(t), `30. Aujourd’hui (${cas}) : ni rappel « Hôtel à réserver » ni case « Réserver l’hôtel »`);
    await page.goto(url('/reservations/hotel', '2026-12-14T10:00:00+02:00'));
    await page.waitForTimeout(900);
    const h = await texte(ecran);
    verifier(/Réservé/.test(h) && !/À réserver/.test(h.replace('« À réserver »', '')), `30. Réservations (${cas}) : l’hôtel est « Réservé »`);
    await ctx.close();
  }
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/reservations/hotel', '2026-12-14T10:00:00+02:00'));
  await page.waitForTimeout(900);
  const h = await texte(ecran);
  const attendus = ['Double Courtyard', '20 m²', 'côté cour', 'Lit queen', 'buffet inclus', 'vers 22 h', '13 h selon le fournisseur', 'Salle de sport ouverte 24 h/24', 'Métro Sevilla (ligne 2)', '9,7 sur 10', '1918'];
  const manquants = attendus.filter((a) => !h.includes(a));
  verifier(h.includes('Numéro de confirmation de l’hôtel') && !/Référence de l’hôtel/.test(h), '30. Coffre : « Numéro de confirmation de l’hôtel », en français (il le saisit lui-même)');
  verifier(!manquants.length, `30. Fiche de l’hôtel : chambre, lit, petit-déjeuner, horaires, sport, métro, note (${manquants.length ? `manque : ${manquants.join(', ')}` : 'tout y est'})`);
  const pied = ecran.getByRole('region', { name: 'À pied de l’hôtel' });
  const liens = await pied.getByRole('listitem').getByRole('link').evaluateAll((as) => as.map((a) => ({ nom: a.getAttribute('aria-label'), href: a.getAttribute('href') })));
  verifier(liens.length === 5 && liens.every((l) => /google\.com\/maps\/dir\/.*travelmode=walking/.test(l.href)) && liens.some((l) => /Chueca.*5 min, 400 m/.test(l.nom.replace(/\s+/g, ' '))) && liens.some((l) => /waypoints=/.test(l.href)),
    `30. À pied de l’hôtel : 5 trajets mesurés, chacun ouvre l’itinéraire à pied (${liens.length} liens)`);
  const budget = (await texte(ecran.getByRole('region', { name: 'Budget du voyage' }))).replace(/\s+/g, ' ');
  verifier(/1 399 ₪/.test(budget) && /645 \$/.test(budget) && /2 141 ₪/.test(budget) && /Total vols et hôtel environ 3 540 ₪/.test(budget), `30. Budget du voyage : vols 1 399 ₪, hôtel 645 $ (environ 2 141 ₪), total environ 3 540 ₪ (« ${budget.slice(0, 120)} »)`);
  // La marche réglée sur ses mesures Google Maps : Sol 3 à 5 min, La Catorce juste à côté.
  for (const [id, attendu] of [['puerta-del-sol', /^[3-5] min$/], ['la-catorce-sky-bar', /^[2-4] min$/], ['lovo-cocktail-bar', /min$/]]) {
    await page.goto(url(`/explorer/${id}`, '2026-12-18T19:00:00+01:00'));
    await page.waitForTimeout(1200);
    const bloc = await texte(ecran);
    const minutes = (bloc.match(/De l’hôtel (\d+ min)/) || [])[1] ?? 'absent';
    verifier(attendu.test(minutes), `30. Fiche ${id} : « De l’hôtel ${minutes} »`);
  }
  await page.goto(url('/conseils/transports', VEN));
  await page.waitForTimeout(800);
  verifier(/Sevilla \(ligne 2\), à la porte de l’hôtel/.test(await texte(ecran)), '30. Transports : ton métro, Sevilla (ligne 2), à la porte de l’hôtel');
  const page2 = await fetch(BASE).then((r) => r.text()).catch(() => '');
  verifier(/<meta name="robots" content="noindex, nofollow"/.test(page2), '30. Le site demande aux moteurs de recherche de ne pas le lister (noindex)');
  await ctx.close();
}

// ---------- 32. Le réveil du matin : la journée glisse, les heures fixes restent ----------
if (doit(32)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/', '2026-12-19T10:40:00+01:00'));
  await page.waitForTimeout(900);
  // Le calcul, sur des journées inventées pour l'essai (aucune donnée réelle ne change le résultat).
  const r = await page.evaluate(async (racine) => {
    const { decalerSelonReveil, decalageDu } = await import(`${racine}src/lib/reveil.ts`);
    const j = (numero, date = '2026-12-19') => ({ numero, date, titre: 'essai', ligne: '1', etapes: [] });
    const e = (id, heure, plus = {}) => ({ id, heure, titre: id, vers: 'pied', ...plus });
    const jour = [e('a', '10:00'), e('b', '12:00'), e('c', '18:00', { fixe: true }), e('d', '19:00'), e('e', '22:00'), e('f', '01:00')];
    const h = (etapes) => etapes.map((x) => `${x.id}${x.heure}${x.plusLeTemps ? '!' : ''}${x.fermee ? '#' : ''}`).join(' ');
    return {
      tot: h(decalerSelonReveil(j(3), jour, '08:00')),
      retard: h(decalerSelonReveil(j(3), jour, '09:45')), decalage: decalageDu(j(3), jour, '09:45'),
      tard: h(decalerSelonReveil(j(3), jour, '16:00')),
      arrivee: h(decalerSelonReveil(j(1, '2026-12-17'), jour, '12:00')), depart: h(decalerSelonReveil(j(6, '2026-12-22'), jour, '12:00')),
      ferme: h(decalerSelonReveil(j(3), [e('prado', '18:30', { lieuId: 'museo-del-prado' }), e('z', '23:00')], '19:00')),
    };
  }, BASE);
  verifier(r.tot === 'a10:00 b12:00 c18:00 d19:00 e22:00 f01:00', `32. Réveil tôt : le programme ne bouge pas (${r.tot})`);
  verifier(r.decalage === 60 && r.retard === 'a11:00 b13:00 c18:00 d19:00 e22:00 f01:00', `32. Réveil à 9 h 45 : le matin glisse d’une heure, l’heure fixe et la suite restent (${r.retard})`);
  verifier(r.tard === 'a17:15 b19:15! c18:00 d19:00 e22:00 f01:00', `32. Réveil à 16 h : ce qui ne tient plus avant 18 h est marqué « plus le temps » (${r.tard})`);
  verifier(r.arrivee.startsWith('a10:00') && r.depart.startsWith('a10:00'), `32. Le jour de l’arrivée et celui du départ ne bougent jamais (${r.arrivee.slice(0, 20)} | ${r.depart.slice(0, 20)})`);
  verifier(r.ferme === 'prado20:15# z23:00', `32. Une étape décalée dont le lieu est fermé à sa nouvelle heure est signalée (${r.ferme})`);

  // L'écran : le matin, la carte demande l'heure ; un toucher la dépose et la journée glisse.
  const carte = ecran.getByRole('region', { name: 'Ton réveil' });
  const vue = await visible(carte);
  verifier(vue && /Réveillé à quelle heure/.test(await carte.innerText()), '32. Aujourd’hui, le matin : la carte « Réveillé à quelle heure ? » est là');
  if (vue) {
    await carte.getByRole('button', { name: /Maintenant/ }).click();
    await page.waitForTimeout(400);
    const garde = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.reveil') ?? '{}'));
    const t = (await carte.innerText()).replace(/\s+/g, ' ');
    verifier(garde['2026-12-19'] === '10:40' && /Réveil à 10 h 40/.test(t), `32. « Maintenant » dépose 10 h 40 pour le 19 (« ${t.slice(0, 90)} »)`);
    await page.goto(url('/programme/3', '2026-12-19T10:40:00+01:00'));
    await page.waitForTimeout(900);
    const prog = await texte(ecran);
    const decale = await ecran.locator('time s').count();
    verifier(decale > 0 && /Réveil à 10 h 40/.test(prog), `32. Programme du 19 : les heures décalées montrent l’heure prévue, barrée (${decale} étape(s))`);
    await ecran.getByRole('region', { name: 'Ton réveil' }).getByRole('button', { name: 'Changer' }).click();
    await ecran.getByRole('button', { name: 'Revenir au programme prévu' }).click();
    await page.waitForTimeout(400);
    const apres = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.reveil') ?? '{}'));
    verifier(!apres['2026-12-19'] && (await ecran.locator('time s').count()) === 0, '32. « Revenir au programme prévu » efface le réveil et les heures reviennent');
  }
  // Après 15 h sans réveil déposé, la carte ne s'impose plus sur Aujourd'hui.
  await page.goto(url('/', '2026-12-19T16:30:00+01:00'));
  await page.waitForTimeout(900);
  verifier(!(await visible(ecran.getByRole('region', { name: 'Ton réveil' }))), '32. L’après-midi sans réveil déposé : pas de carte sur Aujourd’hui');
  await ctx.close();
}

// ---------- 31. Bons plans du 14/12 : petits prix, chaussures, page « Économiser », bus à 5 € ----------
if (doit(31)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/explorer', VEN));
  await page.waitForTimeout(1500);
  const lignes = () => ecran.getByRole('list', { name: 'Lieux' }).getByRole('listitem').filter({ has: page.getByRole('button') });
  const tout = await lignes().count();
  await ecran.getByRole('button', { name: 'Petits prix' }).click();
  await page.waitForTimeout(500);
  const pp = await lignes().allInnerTexts();
  verifier(pp.length >= 40 && pp.length < tout && pp.some((t) => /La Tasca Suprema/.test(t)) && pp.some((t) => /Romanticismo/.test(t)) && pp.some((t) => /Prado/.test(t)),
    `31. Explorer : « Petits prix » garde les adresses pas chères et les lieux gratuits (${pp.length} sur ${tout})`);
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Boutiques' }).click();
  await page.waitForTimeout(600);
  const bt = await texte(ecran);
  const iCh = bt.indexOf('Chaussures et sneakers');
  const iCentre = bt.indexOf('Gran Vía, Sol et Callao');
  verifier(iCh >= 0 && (iCentre === -1 || iCh < iCentre) && /Footdistrict/i.test(bt) && /Morrison/.test(bt) && /HOFF/.test(bt),
    `31. Boutiques : « Chaussures et sneakers » en tête, avec Footdistrict, Morrison et HOFF (position ${iCh}, centre ${iCentre})`);
  await ecran.getByRole('tab', { name: 'À acheter' }).click();
  await page.waitForTimeout(600);
  verifier(/Les baskets fines à profil bas/.test(await texte(ecran)), '31. À acheter : les tendances chaussures (baskets fines à profil bas…)');
  await page.goto(url('/conseils', VEN));
  await page.waitForTimeout(700);
  verifier(/Économiser Transports moins chers, gratuit jour par jour, astuces/.test(await texte(ecran)), '31. Conseils : la porte « Économiser » est dans la liste');
  await page.goto(url('/conseils/economies', VEN));
  await page.waitForTimeout(800);
  const eco = await texte(ecran);
  verifier(/17,80/.test(eco) && /7,30/.test(eco) && /Vendredi 18/.test(eco) && /Lundi 21/.test(eco), '31. Économiser : la formule de transport (17,80 €), le 10 voyages (7,30 €) et les gratuités jour par jour');
  await page.goto(url('/programme/1', VEN));
  await page.waitForTimeout(800);
  const j1 = await texte(ecran);
  verifier(/Bus Exprés jusqu’à Cibeles 5 €/.test(j1) && !/5,10/.test(j1), '31. Programme du 17 : le bus Exprés à 5 € (EMT et CRTM), plus 5,10 €');
  await page.goto(url('/explorer', VEN));
  await page.waitForTimeout(1200);
  await ecran.getByRole('tab', { name: 'Agenda' }).click();
  await page.waitForTimeout(600);
  const ag = await texte(ecran);
  verifier(/Gospel Factory/.test(ag) && /Crèche de Noël de la Puerta del Sol/.test(ag), '31. Agenda : les concerts et crèches gratuits du séjour');
  await page.goto(url('/programme/2', VEN));
  await page.waitForTimeout(900);
  const j2 = await texte(ecran);
  verifier(/Fuencarral : Scuffers, Morrison, EME Studios/.test(j2) && /Bus pour Las Rozas Village/.test(j2) && /Las Rozas Village/.test(j2) && /Retour vers Madrid/.test(j2) && /YASS/.test(j2) && !/Serrano : On/.test(j2),
    '31. Vendredi 18 : sa vraie journée (Fuencarral le midi, Las Rozas l’après-midi), puis YASS!');
  await page.goto(url('/programme/5', VEN));
  await page.waitForTimeout(900);
  const j5 = await texte(ecran);
  verifier(/Palacio Real, gratuit pour toi/.test(j5) && /Galería de las Colecciones Reales, gratuite/.test(j5) && /Nación Funk All-Stars, gratuit/.test(j5) && /en option|option/i.test(j5),
    '31. Lundi 21 : la journée gratuite (palais, Galería, concert), Melendi en option');
  await ctx.close();
}

// ---------- 33. Onglets : chaque mot tient dans son onglet, et la barre dans l'écran, de 320 à 440 px ----------
// Le vendredi et le lundi ont 5 programmes depuis le 14/12 : « Las Rozas » et « Classiques » se touchaient à 393 px.
if (doit(33)) {
  const pages = [1, 2, 3, 4, 5, 6].map((n) => `/programme/${n}`).concat(['/conseils/shopping', '/explorer', '/reservations']);
  const fautes = [];
  for (const largeur of [320, 375, 393, 440]) {
    const ctx = await nav.newContext({ ...iphone, viewport: { width: largeur, height: 800 } });
    const page = await ctx.newPage();
    for (const p of pages) {
      await page.goto(url(p, VEN));
      await page.waitForTimeout(700);
      await page.evaluate(() => document.fonts.ready);
      const f = await page.evaluate(() => [...document.querySelectorAll('[role=tablist]')].flatMap((l) => {
        const r = l.getBoundingClientRect();
        const barre = l.scrollWidth > l.clientWidth + 1 || r.right > innerWidth - 8 || r.left < 8 ? [`la barre « ${l.getAttribute('aria-label')} » déborde`] : [];
        const mots = [...l.querySelectorAll('[role=tab]')].filter((b) => (b.querySelector('span.relative') ?? b).getBoundingClientRect().width > b.getBoundingClientRect().width - 6).map((b) => `« ${b.textContent} » ne tient pas`);
        return [...barre, ...mots];
      }));
      for (const x of f) fautes.push(`${largeur} px ${p} : ${x}`);
    }
    // La barre du bas a 6 onglets depuis le 15/12 : chaque nom tient sous son icône.
    const barre = await page.evaluate(() => [...document.querySelectorAll('nav[aria-label="Sections"] button')].map((b) => {
      const t = [...b.childNodes].find((n) => n.nodeType === 3);
      const r = document.createRange(); if (t) r.selectNodeContents(t);
      return { nom: b.textContent.trim(), texte: t ? r.getBoundingClientRect().width : 0, bouton: b.getBoundingClientRect().width };
    }));
    if (barre.length !== 6) fautes.push(`${largeur} px : ${barre.length} onglets dans la barre au lieu de 6`);
    const dehors = await page.evaluate(() => {
      const n = document.querySelector('nav[aria-label="Sections"]');
      const boutons = [...(n?.querySelectorAll('button') ?? [])];
      const dernier = boutons[boutons.length - 1]?.getBoundingClientRect();
      return n ? n.scrollWidth > n.clientWidth + 1 || (dernier ? dernier.right > innerWidth + 0.5 : true) : true;
    });
    if (dehors) fautes.push(`${largeur} px : la barre du bas déborde de l’écran`);
    for (const o of barre.filter((o) => o.texte > o.bouton - 4)) fautes.push(`${largeur} px : « ${o.nom} » déborde de son onglet (${Math.round(o.texte)}/${Math.round(o.bouton)})`);
    await ctx.close();
  }
  verifier(!fautes.length, `33. Onglets : tout tient de 320 à 440 px, la barre du bas à 6 onglets comprise (${fautes.slice(0, 4).join(' ; ') || '9 écrans, 4 largeurs'})`);
}

// ---------- 34. Styliste : la capsule (8 pièces, 4 tenues) et « Ce qu'il te manque » (15/12) ----------
if (doit(34)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Tenues' }).click();
  await page.waitForTimeout(600);
  const t0 = await texte(ecran);
  verifier(/8 pièces, 4 tenues/.test(t0) && /697,88/.test(t0), '34. Tenues : la capsule en tête, 8 pièces pour 4 tenues, 697,88 € en tout');
  const carte = (nom) => ecran.getByRole('listitem').filter({ has: page.getByRole('heading', { name: nom, exact: true }) });
  const noms = ['Le soir à Chueca', 'Le dîner habillé', 'Musées sous la pluie', 'La balade du dimanche'];
  const vues = await Promise.all(noms.map((n) => carte(n).count()));
  verifier(vues.every((n) => n === 1) && /294,89/.test(await texte(carte('Le soir à Chueca'))), `34. Les 4 tenues, chacune avec son total (${vues.join(', ')})`);
  await carte('Le soir à Chueca').getByRole('button', { name: /Ajouter les 4 pièces à ma liste/ }).click();
  await page.waitForTimeout(400);
  await ecran.getByRole('tab', { name: 'Ma liste' }).click();
  await page.waitForTimeout(500);
  const liste = await texte(ecran);
  verifier(['Blouson court en cuir', 'Col roulé 100 % laine mérinos', 'Jean slim fit basique', 'Bottines chelsea en cuir'].every((n) => liste.includes(n)), '34. « Ajouter » met les 4 pièces de la tenue dans Ma liste');
  await ecran.getByRole('tab', { name: 'Tenues' }).click();
  await page.waitForTimeout(500);
  const gr = ecran.getByRole('region', { name: 'Ce qu’il te manque' });
  await gr.getByRole('button', { name: 'Jean', exact: true }).click();
  await gr.getByRole('button', { name: 'Bottines', exact: true }).click();
  await gr.getByRole('button', { name: 'C’est tout' }).click();
  await page.waitForTimeout(400);
  const manque = await texte(gr.getByRole('list', { name: 'Ce qu’il te manque' }));
  verifier(/Un manteau chaud/.test(manque) && !/Un jean/.test(manque) && !/Des bottines/.test(manque), '34. Ce qu’il te manque : le manteau oui, plus le jean ni les bottines qu’il a cochés');
  const a = await texte(carte('Le soir à Chueca'));
  verifier(/198,99/.test(a) && /à toi/i.test(a), `34. La tenue ne compte plus que le reste : 198,99 € à acheter, le jean et les bottines « à toi » (« ${a.slice(0, 160)} »)`);
  await page.reload();
  await page.waitForTimeout(1200);
  const apres = await texte(ecran.getByRole('region', { name: 'Ce qu’il te manque' }));
  verifier(/Un manteau chaud/.test(apres) && !/Un jean/.test(apres), '34. La garde-robe est gardée sur l’iPhone (après rechargement)');
  await ctx.close();
}

// ---------- 35. Styliste : la cabine d'essayage, avec ta taille et les règles sourcées (15/12) ----------
if (doit(35)) {
  const { ctx, page, ecran } = await iphoneNeuf(() => localStorage.setItem('madrid26.v1.mes-tailles', JSON.stringify({ haut: 'M', bas: '32', chaussures: '43', manteau: 'L' })));
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('tab', { name: 'Pour toi' }).click();
  await page.waitForTimeout(600);
  const cab = ecran.getByRole('region', { name: 'En cabine' });
  const t1 = await texte(cab);
  verifier(/couture de l’épaule dépasse à peine l’os de l’épaule/.test(t1) && /Ta taille : L/.test(t1) && (t1.match(/Vérifié/g) ?? []).length >= 3,
    '35. En cabine : la veste d’abord, ses 3 règles vérifiées (sources trouvées le 15/12) et ta taille de manteau (L)');
  const premiere = cab.getByRole('checkbox').first();
  await premiere.click();
  const coche = await premiere.getAttribute('aria-checked');
  // Le cuir reprend la règle des épaules : cochée pour la veste, elle doit repartir de zéro.
  await cab.getByRole('radio', { name: 'Cuir' }).click();
  await page.waitForTimeout(300);
  const cuir = await cab.getByRole('checkbox').evaluateAll((l) => l.map((b) => `${b.textContent?.slice(0, 18)}=${b.getAttribute('aria-checked')}`));
  verifier(coche === 'true' && cuir.length === 2 && cuir.every((c) => c.endsWith('=false')) && cuir.some((c) => c.startsWith('La couture')),
    `35. Une autre pièce, et les cases repartent de zéro (veste ${coche} ; cuir ${cuir.join(', ')})`);
  await cab.getByRole('radio', { name: 'Chaussures' }).click();
  await page.waitForTimeout(300);
  const t2 = await texte(cab);
  verifier(/1,3 cm devant le plus long orteil/.test(t2) && /Ta taille : 43/.test(t2), '35. Chaussures : la règle des 1,3 cm (AAOS) et ta pointure (43)');
  const marques = await cab.getByRole('list', { name: 'Ta taille selon la marque' }).getByRole('button').allInnerTexts();
  const tm = marques.join(' | ');
  verifier(marques.length === 9 && /^Scuffers/.test(marques[0] ?? '') && /65 cm/.test(tm) && /Air Force 1 taille grand/.test(tm) && !/^Zara/m.test(tm),
    `35. Ta taille selon la marque : 9 marques, les vérifiées d’abord, sans Zara (${marques.map((m) => m.split('\n')[0]).join(', ')})`);
  await ctx.close();
}

// ---------- 36. Styliste : où l'Espagne vaut le coup, et le budget réparti par priorité (15/12) ----------
if (doit(36)) {
  const ouvrir = async (init) => {
    const x = await iphoneNeuf(init);
    await x.page.goto(url('/conseils/shopping', VEN));
    await x.page.waitForTimeout(900);
    await x.ecran.getByRole('tab', { name: 'Pour toi' }).click();
    await x.page.waitForTimeout(600);
    return { ...x, zone: x.ecran.getByRole('region', { name: 'Où l’Espagne vaut le coup' }) };
  };
  const a = await ouvrir(() => localStorage.setItem('madrid26.v1.shopping-budget', '600'));
  const t = await texte(a.zone);
  const ecarts = await a.zone.getByRole('list', { name: 'Écart par marque' }).getByRole('button').allInnerTexts();
  verifier(/^Où l’Espagne vaut le coup Achète ici : .*Zara/.test(t) && ecarts.length >= 1 && ecarts.every((e) => /[−+]\d+\s%/.test(e)),
    `36. La réponse d’abord (« Achète ici »), puis chaque marque avec son écart (${ecarts.map((e) => e.split('\n').slice(0, 2).join(' ')).join(' ; ')})`);
  const marquesIci = ['Zara', 'Massimo Dutti', 'Pull&Bear', 'Bershka', 'New Balance'];
  const ligneIci = t.match(/Achète ici : ([^.]*?) (?:de \d+|\d+) à/)?.[1] ?? '';
  verifier(ecarts.length === 7 && marquesIci.every((m) => ligneIci.includes(m)) && /Un peu moins cher ici : (Nike et adidas|adidas et Nike)/.test(t)
    && /Introuvables en Israël : Scuffers et Morrison/.test(t) && /Pas comparés : Mango/.test(t),
    `36. 7 marques : « Achète ici » (${ligneIci}), Nike et adidas un peu moins chers, Scuffers et Morrison introuvables en Israël, Mango pas comparé`);
  await a.zone.getByRole('button', { name: /^Pull&Bear/ }).click();
  await a.page.waitForTimeout(300);
  verifier(/Pull&Bear[^]*?À confirmer/.test(await texte(a.zone)), '36. Un prix moins sûr (Pull&Bear en Israël) reste « À confirmer »');
  await a.zone.getByRole('button', { name: /^Pull&Bear/ }).click();
  await a.zone.getByRole('button', { name: /^Zara/ }).click();
  await a.page.waitForTimeout(400);
  const z = await texte(a.zone);
  verifier(/Jean slim fit basique/.test(z) && /3,5457/.test(z), '36. Le détail Zara est gardé : ses 6 articles et le taux du relevé');
  verifier(/300 €.*180 €.*120 €/.test(t), '36. Ton budget de 600 € réparti : 300 €, 180 € et 120 €');
  await a.ctx.close();
  const b = await ouvrir();
  const tb = await texte(b.zone);
  await b.zone.getByRole('button', { name: 'Ma liste' }).click();
  await b.page.waitForTimeout(500);
  const choisi = await b.ecran.getByRole('tab', { name: 'Ma liste' }).getAttribute('aria-selected');
  verifier(/Fixe ton budget dans Ma liste/.test(tb) && choisi === 'true', `36. Sans budget : l’invitation à le fixer, et le bouton mène à Ma liste (${choisi})`);
  await b.ctx.close();
}

// ---------- 37. Onglet Shopping : les marques, leurs logos et leurs faits (15/12) ----------
if (doit(37)) {
  const { ctx, page } = await iphoneNeuf();
  await page.goto(url('/', VEN));
  await page.waitForTimeout(800);
  const r = await page.evaluate(async (racine) => {
    const m = await import(`${racine}src/lib/marques.ts`);
    const d = await import(`${racine}src/data/marques.ts`);
    const { lieuParId } = await import(`${racine}src/data/lieux.ts`);
    const { HOTEL_PAR_DEFAUT } = await import(`${racine}src/data/sejour.ts`);
    const ven = new Date('2026-12-18T11:20:00+01:00');
    const avecLogo = d.MARQUES_VITRINE.filter((x) => x.logo);
    const statuts = await Promise.all(avecLogo.map((x) => fetch(x.logo.url).then((rep) => rep.status)));
    const rozas = m.boutiquesDe(d.marqueParId('las-rozas-village'), ven, HOTEL_PAR_DEFAUT);
    const zara = m.boutiquesDe(d.marqueParId('zara'), ven, HOTEL_PAR_DEFAUT);
    return {
      total: d.MARQUES_VITRINE.length, logos: avecLogo.length, enErreur: statuts.filter((s) => s !== 200).length,
      sansSource: avecLogo.filter((x) => !x.logo.source || !x.logo.licence).map((x) => x.id),
      lieuxInconnus: d.MARQUES_VITRINE.flatMap((x) => x.lieux).filter((id) => !lieuParId(id)),
      zara: m.ecartIsrael('Zara'), nike: m.ecartIsrael('Nike'), mango: m.ecartIsrael('Mango'),
      scuffers: m.introuvableEnIsrael('Scuffers'), nikeIntrouvable: m.introuvableEnIsrael('Nike'), eme: m.piecesDe('EME Studios').length,
      rozas: rozas.map((b) => b.minutes), zaraN: zara.length, zaraMinutes: zara.every((b) => typeof b.minutes === 'number'),
      defaut: d.EPINGLEES_PAR_DEFAUT.join(','), cle: d.CLE_EPINGLEES, familles: d.FAMILLES.map((f) => f.nom).join(' | '),
    };
  }, BASE);
  verifier(r.total === 41 && r.logos === 32 && r.enErreur === 0 && !r.sansSource.length && !r.lieuxInconnus.length,
    `37. 41 marques (Uniqlo et l’audit casual compris), 32 vrais logos servis par l’app, chacun avec sa source et sa licence (${r.logos} logos, ${r.enErreur} en erreur, sans source : ${r.sansSource.join(', ') || 'aucun'}, lieux inconnus : ${r.lieuxInconnus.join(', ') || 'aucun'})`);
  verifier(r.zara === 46 && r.nike === 19 && r.mango === null && r.scuffers && !r.nikeIntrouvable && r.eme === 5,
    `37. Les faits : Zara −46 %, Nike −19 %, Mango pas comparé, Scuffers introuvable en Israël, 5 pièces EME, dont 2 de l’audit casual (${JSON.stringify({ zara: r.zara, nike: r.nike, mango: r.mango, eme: r.eme })})`);
  verifier(r.rozas.length === 1 && r.rozas[0] === null && r.zaraN === 5 && r.zaraMinutes,
    `37. À pied : Las Rozas Village « hors du centre », les 5 Zara avec leurs minutes (${JSON.stringify(r.rozas)}, ${r.zaraN})`);
  verifier(r.defaut === 'las-rozas-village,scuffers,eme-studios,zara,mango,nike,footdistrict,hoff' && r.cle === 'marques-epinglees'
    && r.familles === 'Sneakers | Créateurs espagnols | Mode espagnole | Mode internationale | Grands magasins et outlets', `37. Tes marques par défaut et les 5 familles, dans l’ordre (${r.familles})`);
  await ctx.close();
}

// ---------- 40. Onglet Shopping : 6 onglets, et les anciens chemins qui mènent à Shopping (15/12) ----------
if (doit(40)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  const ou = () => page.evaluate(() => location.hash);
  await page.goto(url('/', VEN));
  await page.waitForTimeout(900);
  const noms = (await page.getByRole('navigation', { name: 'Sections' }).getByRole('button').allInnerTexts()).map((n) => n.trim());
  verifier(noms.join(',') === 'Aujourd\'hui,Programme,Explorer,Shopping,Réservations,Conseils', `40. La barre : 6 onglets, Shopping en 4e (${noms.join(', ')})`);
  await page.goto(url('/conseils/shopping', VEN));
  await page.waitForTimeout(900);
  const h1 = await ou();
  const ml = await ecran.getByRole('tab', { name: 'Ma liste' }).getAttribute('aria-selected').catch(() => null);
  verifier(h1.startsWith('#/shopping/guide') && ml === 'true', `40. L’ancienne adresse /conseils/shopping mène au guide, dans l’onglet Shopping (${h1}, Ma liste ${ml})`);
  await ecran.getByRole('tab', { name: 'Tenues' }).click();
  await page.waitForTimeout(400);
  verifier((await ou()) === '#/shopping/guide/tenues', `40. Changer d’onglet dans le guide change l’adresse (${await ou()})`);
  await page.getByRole('navigation', { name: 'Sections' }).getByRole('button', { name: 'Conseils' }).click();
  await page.waitForTimeout(700);
  verifier((await ou()) === '#/conseils' && (await ecran.getByRole('button', { name: /^Urgences/ }).count()) === 1,
    `40. Après l’ancienne adresse, l’onglet Conseils s’ouvre toujours sur Conseils (${await ou()})`);
  await page.goto(url('/conseils', VEN));
  await page.waitForTimeout(800);
  await ecran.getByRole('button', { name: /^Shopping/ }).click();
  await page.waitForTimeout(700);
  const h2 = await ou();
  verifier(h2 === '#/shopping', `40. Conseils › Shopping mène à l’onglet Shopping (${h2})`);
  await page.goto(url('/explorer', VEN));
  await page.waitForTimeout(1500);
  await ecran.getByRole('button', { name: 'Shopping', exact: true }).click();
  await page.waitForTimeout(500);
  await ecran.getByRole('button', { name: /dans Shopping/ }).click();
  await page.waitForTimeout(700);
  const h3 = await ou();
  verifier(h3 === '#/shopping', `40. Explorer, filtre Shopping : le bouton mène à l’onglet Shopping (${h3})`);
  await ctx.close();
}

// ---------- 41. Onglet Shopping : la Vitrine (tes marques en logos, les familles, le résumé, les portes) ----------
if (doit(41)) {
  const { ctx, page, ecran } = await iphoneNeuf(() => {
    localStorage.setItem('madrid26.v1.shopping-budget', '600');
    localStorage.setItem('madrid26.v1.shopping-liste', JSON.stringify([{ id: 'a', nom: 'Manteau en laine', magasin: 'Massimo Dutti', prix: 229, achete: true }, { id: 'c', nom: 'Mocassins', magasin: 'Camper', prix: 145, achete: false }]));
  });
  const ou = () => page.evaluate(() => location.hash);
  await page.goto(url('/shopping', VEN));
  await page.waitForTimeout(1200);
  const tes = (await ecran.getByRole('list', { name: 'Tes marques' }).getByRole('button').allInnerTexts()).map((t) => t.trim());
  verifier(tes.join(',') === 'Las Rozas Village,Scuffers,EME Studios,Zara,Mango,Nike,Footdistrict,HOFF', `41. Tes marques : les 8 par défaut, dans l’ordre (${tes.join(', ')})`);
  const familles = await Promise.all(['Sneakers', 'Créateurs espagnols', 'Mode espagnole', 'Mode internationale', 'Grands magasins et outlets'].map((f) => ecran.getByRole('heading', { name: f }).count()));
  const images = await ecran.locator('img').evaluateAll((l) => ({ n: l.length, ko: l.filter((i) => !i.complete || i.naturalWidth === 0).length }));
  verifier(familles.every((n) => n === 1) && images.n === 32 && images.ko === 0, `41. Les 5 familles, et les 32 logos tous chargés (${images.n} images, ${images.ko} pas chargées)`);
  verifier(/El Corte Inglés/.test(await texte(ecran.getByRole('list', { name: 'Grands magasins et outlets' }))), '41. Une marque sans logo garde son nom dans sa tuile (El Corte Inglés)');
  const resume = await texte(ecran.getByRole('button', { name: /Il te reste/ }));
  await ecran.getByRole('button', { name: /Il te reste/ }).click();
  await page.waitForTimeout(500);
  verifier(/371 €/.test(resume) && (await ou()) === '#/shopping/guide/liste', `41. Le résumé : ce qu’il te reste (« ${resume} ») mène à Ma liste (${await ou()})`);
  await page.goto(url('/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('button', { name: /Tes tenues et ce qu’il te manque/ }).click();
  await page.waitForTimeout(500);
  verifier((await ou()) === '#/shopping/guide/tenues', `41. La porte « Tes tenues » ouvre le guide sur Tenues (${await ou()})`);
  await page.goto(url('/shopping', VEN));
  await page.waitForTimeout(900);
  await ecran.getByRole('list', { name: 'Tes marques' }).getByRole('button', { name: 'Zara', exact: true }).click();
  await page.waitForTimeout(500);
  verifier((await ou()) === '#/shopping/marque/zara', `41. Toucher un logo ouvre la page de la marque (${await ou()})`);
  await ctx.close();
  // Relecture du 15/12 : des textes vrais (avant le séjour, budget dépassé).
  const d = await iphoneNeuf(() => {
    localStorage.setItem('madrid26.v1.shopping-budget', '600');
    localStorage.setItem('madrid26.v1.shopping-liste', JSON.stringify([{ id: 'a', nom: 'Manteau', magasin: 'Zara', prix: 612, achete: true }]));
  });
  await d.page.goto(url('/shopping', '2026-12-15T10:00:00+02:00'));
  await d.page.waitForTimeout(1200);
  const avant = await texte(d.ecran);
  verifier(/^Shopping 41 marques à Madrid, tes marques d’abord/.test(avant) && !/leurs prix/.test(avant) && /Budget dépassé 12 €/.test(avant) && /Tout est acheté/.test(avant),
    `41. Avant le séjour : un sous-titre vrai ; budget dépassé dit comme tel ; liste toute achetée (« ${avant.slice(0, 120)} »)`);
  await d.ctx.close();
}

// ---------- 39. Onglet Shopping : épingler ses marques (gardé sur l'iPhone), et des épingles d'une ancienne version ----------
if (doit(39)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/shopping', VEN));
  await page.waitForTimeout(1200);
  await ecran.getByRole('button', { name: 'Modifier' }).click();
  await ecran.getByRole('button', { name: 'Retirer Zara de tes marques' }).click();
  await ecran.getByRole('button', { name: 'Ajouter Vans à tes marques' }).click();
  await ecran.getByRole('button', { name: 'OK' }).click();
  await page.reload();
  await page.waitForTimeout(1200);
  const tes = await texte(ecran.getByRole('list', { name: 'Tes marques' }));
  const mode = await texte(ecran.getByRole('list', { name: 'Mode espagnole' }));
  verifier(/Vans/.test(tes) && !/Zara/.test(tes) && /Zara/.test(mode), `39. Modifier : Zara retirée, Vans ajoutée, et c’est gardé après rechargement (« ${tes} »)`);
  await ctx.close();
  const b = await iphoneNeuf(() => localStorage.setItem('madrid26.v1.marques-epinglees', JSON.stringify(['inconnue'])));
  await b.page.goto(url('/shopping', VEN));
  await b.page.waitForTimeout(1200);
  verifier(/Épingle tes marques avec Modifier/.test(await texte(b.ecran)), '39. Une épingle inconnue (ancienne version) est ignorée : l’invitation à épingler s’affiche');
  await b.ctx.close();
}

// ---------- 38. Onglet Shopping : la page d'une marque (ce qui compte, ses boutiques, ses pièces, sa fiche) ----------
if (doit(38)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  const ou = () => page.evaluate(() => location.hash);
  await page.goto(url('/shopping/marque/zara', VEN));
  await page.waitForTimeout(1200);
  const z = await texte(ecran);
  const boutiques = await ecran.getByRole('list', { name: 'Ses boutiques' }).getByRole('button').allInnerTexts();
  verifier(/−46\s%/.test(z) && boutiques.length === 5 && boutiques.every((b) => /\d+\sh\sà\s\d+\sh/.test(b)) && /Les tailles Zara sont les mêmes qu’en Israël/.test(z)
    && (await ecran.getByRole('heading', { name: 'Dans tes tenues' }).count()) === 1,
    `38. Zara : −46 %, ses 5 boutiques avec l’horaire du jour, la taille, ses tenues (${boutiques.length} boutiques)`);
  await ecran.getByRole('button', { name: 'Ajouter Blouson court en cuir à ta liste' }).click();
  await page.waitForTimeout(300);
  await page.goto(url('/shopping/guide/liste', VEN));
  await page.waitForTimeout(800);
  verifier(/Blouson court en cuir/.test(await texte(ecran)), '38. « + Ma liste » sur la page de Zara met la pièce dans Ma liste');
  await page.goto(url('/shopping/marque/scuffers', VEN));
  await page.waitForTimeout(1000);
  const sc = await texte(ecran);
  verifier(/Introuvable en Israël/.test(sc) && /Vendredi 18 à 12 h/.test(sc), `38. Scuffers : introuvable en Israël, et ton passage du vendredi 18 à 12 h (« ${sc.slice(0, 220)} »)`);
  await page.goto(url('/shopping/marque/las-rozas-village', VEN));
  await page.waitForTimeout(1000);
  verifier(/hors du centre/.test(await texte(ecran)), '38. Las Rozas Village : « hors du centre », pas des heures de marche');
  await page.goto(url('/shopping/marque/scalpers', VEN));
  await page.waitForTimeout(1000);
  const sp = await texte(ecran);
  verifier((await ecran.getByRole('heading', { name: 'Ses boutiques' }).count()) === 0 && (await ecran.getByRole('heading', { name: 'Sa fiche' }).count()) === 1 && !/undefined|NaN/.test(sp),
    '38. Scalpers, sans boutique dans l’app : pas de section vide, sa fiche s’affiche');
  // Relecture du 15/12 : pas de « Fermée » inventé, les passages nommés dans une étape, le statut des écarts,
  // l'adresse des marques sans boutique dans l'app, le prix d'outlet dit comme tel.
  await page.goto(url('/shopping/marque/adolfo-dominguez', VEN));
  await page.waitForTimeout(1000);
  const ad = await texte(ecran);
  verifier(/Horaires inconnus/.test(ad) && !/Fermée/.test(ad), '38. Horaires inconnus : pas de « Fermée » inventé (Adolfo Domínguez, pendant le séjour)');
  await page.goto(url('/shopping/marque/zara', VEN));
  await page.waitForTimeout(1000);
  const zp = await texte(ecran);
  const cleZ = await texte(ecran.getByRole('region', { name: 'Ce qui compte' }));
  await page.goto(url('/shopping/marque/eme-studios', VEN));
  await page.waitForTimeout(1000);
  const em = await texte(ecran);
  await page.goto(url('/shopping/marque/scuffers', VEN));
  await page.waitForTimeout(1000);
  const scp = await texte(ecran);
  verifier(/Vendredi 18 à 12 h/.test(scp) && /Vendredi 18 à 17 h 15/.test(scp) && /Vendredi 18 à 12 h/.test(em),
    '38. Dans ton programme : Scuffers à 12 h (Fuencarral) et 17 h 15 (Las Rozas), EME Studios à 12 h, nommés dans les étapes');
  await page.goto(url('/shopping/marque/massimo-dutti', VEN));
  await page.waitForTimeout(1000);
  const cleM = await texte(ecran.getByRole('region', { name: 'Ce qui compte' }));
  await page.goto(url('/shopping/marque/scuffers', VEN));
  await page.waitForTimeout(1000);
  const cleS = await texte(ecran.getByRole('region', { name: 'Ce qui compte' }));
  verifier(/zara\.com Espagne/.test(cleZ) && /Massimo Dutti Israël/.test(cleM) && /À confirmer/.test(cleM.split('Ta taille')[0]) && /Scuffers, accueil/.test(cleS),
    '38. L’écart et « introuvable » ont leur statut et leurs sources (Massimo Dutti « À confirmer »)');
  await page.goto(url('/shopping/marque/scalpers', VEN));
  await page.waitForTimeout(1000);
  verifier(/À Madrid : Gran Vía 27/.test(await texte(ecran)), '38. Scalpers, sans boutique dans l’app : son adresse vérifiée s’affiche');
  await page.goto(url('/shopping/marque/uniqlo', VEN));
  await page.waitForTimeout(1000);
  const un = await texte(ecran);
  const unB = await ecran.getByRole('list', { name: 'Ses boutiques' }).getByRole('button').allInnerTexts();
  verifier(unB.length === 3 && /Gran Vía 37|Uniqlo Gran Vía/.test(unB.join(' ')) && !/Vendredi 18 à 19 h 15/.test(un), `38. Uniqlo (demande du 15/12) : 3 boutiques vérifiées, dont Gran Vía 37 ; plus d’arrêt le 18, parti à Las Rozas (${unB.length} boutiques)`);
  await page.goto(url('/shopping/marque/new-balance', VEN));
  await page.waitForTimeout(1000);
  const nb = await texte(ecran);
  verifier(/outlet New Balance de Las Rozas Village/.test(nb) && !/boutique en ligne espagnole/.test(nb), '38. New Balance : le prix d’outlet est dit comme tel, sans note fausse');
  await page.goto(url('/shopping/marque/zara', VEN));
  await page.waitForTimeout(1000);
  await ecran.getByRole('list', { name: 'Ses boutiques' }).getByRole('button').first().click();
  await page.waitForTimeout(700);
  verifier(/^#\/explorer\/zara-/.test(await ou()), `38. Toucher une boutique ouvre sa fiche dans Explorer (${await ou()})`);
  await ctx.close();
}

// ---------- 42. Onglet Shopping : les 7 petits défauts de la relecture (15/12) ----------
if (doit(42)) {
  const reveil = () => localStorage.setItem('madrid26.v1.reveil', JSON.stringify({ '2026-12-18': '11:20' }));
  const { ctx, page, ecran } = await iphoneNeuf(reveil);
  // Le préchargement : l'onglet Shopping est chargé d'avance, comme les autres (pas d'écran blanc au premier toucher).
  await page.goto(url('/', VEN));
  await page.waitForTimeout(8000);
  const precharge = await page.evaluate(() => performance.getEntriesByType('resource').some((e) => /ecrans\/Shopping/.test(e.name)));
  verifier(precharge, '42. L’onglet Shopping se charge d’avance, sans écran blanc au premier toucher');
  // Le réveil : la page de marque donne l'heure décalée, comme le Programme.
  await page.goto(url('/shopping/marque/scuffers', VEN));
  await page.waitForTimeout(1000);
  const sc = await texte(ecran);
  verifier(/Vendredi 18 à 12 h 35/.test(sc) && !/Vendredi 18 à 12 h 00/.test(sc) && /Vendredi 18 à 17 h 15/.test(sc), '42. Réveillé à 11 h 20 : Scuffers passe à 12 h 35, comme dans le Programme ; Las Rozas, après le bus fixe, reste à 17 h 15');
  // VoiceOver : une tuile sans logo ne dit pas deux fois le nom.
  await page.goto(url('/shopping', VEN));
  await page.waitForTimeout(1000);
  verifier((await ecran.getByRole('button', { name: 'El Corte Inglés', exact: true }).count()) === 1, '42. VoiceOver lit « El Corte Inglés » une seule fois');
  // Modifier : les tuiles ne bougent pas sous le doigt ; tout se range au « OK ».
  await ecran.getByRole('button', { name: 'Modifier' }).click();
  await ecran.getByRole('button', { name: 'Retirer Zara de tes marques' }).click();
  const pendant = (await ecran.getByRole('list', { name: 'Tes marques' }).getByRole('button').evaluateAll((l) => l.map((b) => b.getAttribute('aria-label'))));
  verifier(pendant.length === 8 && pendant[3] === 'Ajouter Zara à tes marques' && pendant[4] === 'Retirer Mango de tes marques', `42. Modifier : Zara reste à sa place, avec un « + » (${pendant[3]}, ${pendant[4]})`);
  await ecran.getByRole('button', { name: 'OK' }).click();
  await page.waitForTimeout(300);
  verifier(!/Zara/.test(await texte(ecran.getByRole('list', { name: 'Tes marques' }))), '42. « OK » range la grille : Zara quitte tes marques');
  await ctx.close();
  // Le nom des marques sans logo tient dans sa tuile, à 320 et 393 px, dans la Vitrine et sur sa page.
  const fautes = [];
  for (const largeur of [320, 393]) {
    const c = await nav.newContext({ ...iphone, viewport: { width: largeur, height: 800 } });
    const pg = await c.newPage();
    for (const r of ['/shopping', '/shopping/marque/springfield']) {
      await pg.goto(url(r, VEN));
      await pg.waitForTimeout(900);
      await pg.evaluate(() => document.fonts.ready);
      const t = await pg.evaluate(() => [...document.querySelectorAll('section[aria-hidden="false"] [data-sans-logo]')].map((el) => ({ nom: el.textContent, deborde: el.scrollWidth > el.clientWidth + 1 })));
      if (!t.length) fautes.push(`${largeur} px ${r} : aucune tuile sans logo trouvée`);
      for (const x of t.filter((x) => x.deborde)) fautes.push(`${largeur} px ${r} : « ${x.nom} » est coupé`);
    }
    await c.close();
  }
  verifier(!fautes.length, `42. Les noms sans logo tiennent dans leur tuile (${fautes.slice(0, 3).join(' ; ') || 'Springfield compris'})`);
  // Changer d'onglet ne fait pas perdre ce qu'on écrivait dans Shopping.
  const d = await iphoneNeuf();
  await d.page.goto(url('/shopping/guide/liste', VEN));
  await d.page.waitForTimeout(1000);
  await d.ecran.getByLabel('Article', { exact: true }).fill('Ceinture');
  // Le clavier ouvert cache la barre d'onglets : on le ferme d'abord, comme sur l'iPhone.
  await d.page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
  await d.page.waitForTimeout(400);
  await onglet(d.page, 'Explorer');
  await d.page.waitForTimeout(600);
  await onglet(d.page, 'Shopping');
  await d.page.waitForTimeout(600);
  const garde = await d.ecran.getByLabel('Article', { exact: true }).inputValue().catch(() => '(champ disparu)');
  verifier(garde === 'Ceinture', `42. Retour dans Shopping : la saisie en cours est gardée (« ${garde} »)`);
  await d.ctx.close();
}

// ---------- 43. Shopping : l'audit casual du 15/12 (tendances en tête, 5 marques, la descente de Fuencarral) ----------
if (doit(43)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  const ou = () => page.evaluate(() => location.hash);
  await page.goto(url('/shopping/guide/tendances', VEN));
  await page.waitForTimeout(1200);
  const titres = await ecran.getByRole('heading', { level: 2 }).allInnerTexts();
  const iCasual = titres.indexOf('Pour ton style casual'); const iHiver = titres.indexOf('Les pièces de l’hiver');
  const t = await texte(ecran);
  verifier(iCasual >= 0 && iHiver > iCasual && /Le blouson court \(bomber\)/.test(t) && /Le jean droit/.test(t) && (await ecran.getByRole('button', { name: /^Ce qui manquait à l’app/ }).count()) === 1,
    `43. À acheter : « Pour ton style casual » d’abord (blouson, jean droit), l’audit dépliable, puis « Les pièces de l’hiver » (${titres.slice(0, 3).join(' / ')})`);
  await page.goto(url('/shopping', VEN));
  await page.waitForTimeout(1000);
  const inter = await texte(ecran.getByRole('list', { name: 'Mode internationale' }));
  verifier(['Uniqlo', 'Levi’s', 'Carhartt WIP', 'The North Face', 'COS'].every((m) => inter.includes(m)) && /Nude Project/.test(await texte(ecran.getByRole('list', { name: 'Créateurs espagnols' }))),
    `43. La Vitrine : Mode internationale (Uniqlo, Levi’s, Carhartt WIP, The North Face, COS), et Nude Project chez les créateurs espagnols`);
  await page.goto(url('/shopping/marque/levis', VEN));
  await page.waitForTimeout(1000);
  const lv = await texte(ecran);
  const lvB = await ecran.getByRole('list', { name: 'Ses boutiques' }).getByRole('button').count();
  verifier(lvB === 2 && /Vendredi 18 à 12 h/.test(lv) && /Pour toi\./.test(lv), `43. Levi’s : 2 boutiques vérifiées, sur ta descente de Fuencarral (12 h), et pourquoi elle colle à ton style (${lvB} boutiques)`);
  await page.goto(url('/shopping/marque/zara', VEN));
  await page.waitForTimeout(1000);
  const rangees = await ecran.getByRole('list', { name: 'À regarder' }).getByRole('listitem').count();
  await ecran.getByRole('button', { name: /^Voir ses \d+ pièces/ }).click();
  await page.waitForTimeout(800);
  const filtre = await ecran.getByRole('radio', { name: 'Zara', exact: true }).getAttribute('aria-checked').catch(() => null);
  verifier(rangees === 6 && (await ou()) === '#/shopping/guide/tendances' && filtre === 'true', `43. Zara : 6 pièces sur sa page, puis « Voir ses pièces » ouvre À acheter filtré sur Zara (${rangees}, ${await ou()}, ${filtre})`);
  await ctx.close();
}

// ---------- 44. Aujourd'hui à Madrid : l'affiche du jour (photo, « Maintenant », le plan en carte, ta journée en cartes) ----------
if (doit(44)) {
  const { ctx, page, ecran } = await iphoneNeuf();
  await page.goto(url('/', '2026-12-18T15:05:00+01:00', '&position=hotel'));
  await page.waitForTimeout(2500);
  const affiche = ecran.locator('.affiche-du-jour');
  const haut = (await affiche.count()) ? await affiche.locator('img').first().evaluate((i) => ({ src: i.getAttribute('src') ?? '', charge: i.complete && i.naturalWidth > 0 })) : { src: '', charge: false };
  const at = (await affiche.count()) ? await texte(affiche) : '';
  verifier(/rue-gran-via/.test(haut.src) && haut.charge && /Vendredi 18 décembre, jour 2 sur 6/.test(at) && /Grosse journée shopping, puis YASS!/.test(at) && /Photo : .+, CC/.test(at),
    `44. L’affiche : la photo de Gran Vía chargée, la date, le titre du jour et l’auteur de la photo (${at.slice(0, 110)})`);
  const maint = ecran.getByRole('region', { name: 'Maintenant' });
  verifier((await maint.count()) === 1 && !/\d°/.test(await texte(maint)), '44. « Maintenant » sous la photo, sans la météo répétée');
  // Ta journée : le plan en carte, puis une carte par étape, chacune avec son bouton « fait ».
  const journee = ecran.locator('section.journee');
  const ordre = (await journee.count()) ? await journee.evaluate((s) => {
    const plan = s.querySelector('.plan-carte'); const carte = s.querySelector('article[data-etape]');
    return Boolean(plan && carte && (plan.compareDocumentPosition(carte) & Node.DOCUMENT_POSITION_FOLLOWING));
  }) : false;
  const cartes = await journee.locator('article[data-etape]').count();
  const boutons = await journee.getByRole('button', { name: /^Marquer « .+ » comme fait$/ }).count();
  verifier(ordre && cartes >= 7 && boutons === cartes && (await journee.getByRole('heading', { level: 2, name: 'Ta journée' }).count()) === 1,
    `44. Ta journée : le plan d’abord, puis ${cartes} cartes, chacune avec « fait » (${boutons} boutons)`);
  // Pas deux fois la même photo à l'écran, et chaque photo porte son auteur et sa licence.
  const photos = await ecran.locator('figure.photo-lieu').evaluateAll((fs) => fs.map((f) => ({ src: f.querySelector('img')?.getAttribute('src') ?? '', credit: f.querySelector('figcaption')?.textContent ?? '' })));
  const srcs = photos.map((x) => x.src);
  verifier(photos.length >= 5 && new Set(srcs).size === srcs.length && photos.every((x) => /^Photo : .+, CC/.test(x.credit)),
    `44. ${photos.length} photos à l’écran, aucune en double, chacune avec son auteur et sa licence`);
  // La prochaine étape mise en avant, le chemin entre deux cartes, l'heure de fermeture.
  const jt = (await journee.count()) ? await texte(journee) : '';
  verifier(/Prochaine station/.test(jt) && /Puis environ \d+ min à pied/.test(jt) && /Ferme à \d+ h/.test(jt),
    '44. La prochaine station, le chemin à pied et l’heure de fermeture');
  // Le 18 n'a plus de trajet en métro entre deux lieux (Las Rozas, sa réponse du 18/12) : le samedi en a, du Reina Sofía au dîner.
  const p19 = await ctx.newPage();
  await p19.goto(url('/', '2026-12-19T09:00:00+01:00'));
  await p19.waitForTimeout(1500);
  const jt19 = await p19.locator('section[aria-hidden="false"] section.journee').innerText().catch(() => '');
  await p19.close();
  verifier(/Puis en métro ou en bus/.test(jt19), '44. Le 19 : « Puis en métro ou en bus » entre deux lieux reliés par le métro');
  // « Fait » d'un toucher sur une carte, puis décoché.
  if (boutons) {
    await journee.getByRole('button', { name: /^Marquer « .+ » comme fait$/ }).first().click();
    await page.waitForTimeout(300);
    const coche = await journee.getByRole('button', { name: /: fait, toucher pour décocher$/ }).count();
    if (coche) await journee.getByRole('button', { name: /: fait, toucher pour décocher$/ }).first().click();
    await page.waitForTimeout(300);
    verifier(coche === 1 && (await journee.getByRole('button', { name: /: fait, toucher pour décocher$/ }).count()) === 0, '44. « Fait » d’un toucher sur une carte, puis décoché');
  } else verifier(false, '44. « Fait » d’un toucher sur une carte : aucun bouton');
  // Le 17 au soir : la Puerta del Sol en haut, et le changement d'heure entre deux cartes.
  await page.goto(url('/', '2026-12-17T22:30:00+01:00', '&position=hotel'));
  await page.waitForTimeout(2000);
  const src17 = (await affiche.count()) ? await affiche.locator('img').first().getAttribute('src') : '';
  const jt17 = (await journee.count()) ? await texte(journee) : '';
  verifier(/puerta-del-sol/.test(src17 ?? '') && /À Madrid, une heure de moins/.test(jt17), '44. Le 17 au soir : la Puerta del Sol, et « À Madrid, une heure de moins » entre deux cartes');
  // Le chemin n'est écrit qu'entre deux lieux : rien entre l'aéroport et le décollage, ni « l'avion » après « Décollage ».
  verifier(!/Puis en métro ou en bus|Puis l’avion/.test(jt17), `44. Le 17 : pas de « métro ou bus » vers le décollage, ni « Puis l’avion » (${(jt17.match(/.{40}Puis (en métro ou en bus|l’avion)/) ?? [''])[0]})`);
  // Les crédits des photos, dans Conseils : chacune avec son auteur, sa licence et son lien vers Commons.
  await page.goto(url('/conseils', VEN));
  await page.waitForTimeout(800);
  const porte = ecran.getByRole('button', { name: /Crédits des photos/ });
  if (await porte.count()) { await porte.click(); await page.waitForTimeout(800); }
  const liens = await ecran.locator('a[href^="https://commons.wikimedia.org/wiki/File:"]').count();
  const licences = await ecran.locator('a[href^="https://creativecommons.org/"]').count();
  verifier(liens === 30 && licences === 30, `44. Crédits des photos : 30 photos, chacune avec son lien vers Commons et sa licence (${liens}, ${licences})`);
  // Relecture du 16/12 : chaque photo dit ce qu'elle montre (le quartier n'est pas « sa rue »), et l'auteur comme il le demande.
  const ct = await texte(ecran);
  verifier(/Footdistrict Madrid, son quartier \(la Plaza del Dos de Mayo/.test(ct) && /Fulanita de Tal, son quartier/.test(ct) && /© Matt Joseph \/ https:\/\/mattj\.io/.test(ct) && !/Zaqarbal/.test(ct),
    '44. Crédits : « son quartier » pour Footdistrict et Fulanita de Tal, « © Matt Joseph / https://mattj.io », « Luis García » comme il le demande');
  // Relecture du 16/12 : « Ferme à » suit une nuit qui passe minuit ; la photo de l'hôtel ne va qu'au Regina.
  const lib = await page.evaluate(async (racine) => {
    const { fermeA } = await import(`${racine}src/lib/horaires.ts`);
    const { photoEtape } = await import(`${racine}src/lib/photos.ts`);
    const { REPERES } = await import(`${racine}src/data/reperes.ts`);
    const vide = { lun: null, mar: null, mer: null, jeu: null, ven: null, sam: null, dim: null };
    // Les heures s'écrivent avec une espace insécable (« 6 h ») : on compare le texte lu.
    const lu = (t) => (t ?? '').replace(/\s+/g, ' ');
    const pause = { id: 'x', heure: '14:00', titre: 'Pause à l’hôtel' };
    return {
      escape: lu(fermeA(REPERES['escape-fluide'].horaires, '2026-12-19')),
      minuit: lu(fermeA({ ...vide, lun: '20:00-24:00', mar: '9:00-14:00' }, '2026-12-21')),
      bar: lu(fermeA({ ...vide, ven: '9:00-2:00' }, '2026-12-18')),
      regina: photoEtape(pause, 'Hotel Regina')?.cle ?? null,
      autre: photoEtape(pause, 'Hotel Catalonia Gran Vía')?.cle ?? null,
    };
  }, RACINE);
  verifier(lib.escape === 'Ferme à 6 h' && lib.minuit === 'Ferme à minuit' && lib.bar === 'Ferme à 2 h' && lib.regina === 'hotel-regina' && lib.autre === null,
    `44. « Ferme à 6 h » après une nuit qui passe minuit (Escape), « minuit » sinon ; la photo de l’hôtel seulement pour le Regina (${JSON.stringify(lib)})`);
  await ctx.close();
  // Relecture du 16/12 : le texte de l'affiche reste lisible sur les photos claires. On mesure le fond sous chaque ligne,
  // texte effacé : contraste moyen d'au moins 4,5 et, sur les 10 % les plus clairs, d'au moins 3.
  const lisible = async (moment, choix) => {
    const c2 = await nav.newContext(iphone);
    if (choix) await c2.addInitScript((c) => localStorage.setItem('madrid26.v1.choix-programme', JSON.stringify(c)), choix);
    const p2 = await c2.newPage();
    await p2.goto(url('/', moment, '&position=hotel'));
    await p2.waitForFunction(() => { const i = document.querySelector('section[aria-hidden="false"] .affiche-du-jour img'); return Boolean(i && i.complete && i.naturalWidth > 0); }, null, { timeout: 15000 });
    await p2.waitForTimeout(900);
    const haut = p2.locator('section[aria-hidden="false"] .affiche-du-jour');
    const lignes = await haut.evaluate((h) => {
      const r0 = h.getBoundingClientRect();
      return [...h.querySelectorAll('.affiche-texte p')].flatMap((el) => {
        const r = document.createRange(); r.selectNodeContents(el); const b = r.getBoundingClientRect();
        return b.width > 0 ? [{ texte: (el.textContent ?? '').slice(0, 22), x: b.left - r0.left, y: b.top - r0.top, w: b.width, h: b.height, largeur: r0.width }] : [];
      });
    });
    await p2.addStyleTag({ content: '.affiche-texte, .affiche-texte * { color: transparent !important; text-shadow: none !important; } .affiche-texte svg { visibility: hidden !important; }' });
    await p2.waitForTimeout(150);
    const png = await haut.screenshot();
    const mesures = lignes.length ? await p2.evaluate(async ({ b64, lignes }) => {
      const bmp = await createImageBitmap(await (await fetch(`data:image/png;base64,${b64}`)).blob());
      const c = document.createElement('canvas'); c.width = bmp.width; c.height = bmp.height;
      const x = c.getContext('2d'); x.drawImage(bmp, 0, 0);
      const k = bmp.width / lignes[0].largeur;
      const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
      return lignes.map((l) => {
        const d = x.getImageData(Math.round(l.x * k), Math.round(l.y * k), Math.max(1, Math.round(l.w * k)), Math.max(1, Math.round(l.h * k))).data;
        const L = [];
        for (let i = 0; i < d.length; i += 4) L.push(0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]));
        L.sort((a, b) => a - b);
        const moyenne = L.reduce((t, v) => t + v, 0) / L.length;
        return { texte: l.texte, moyen: Math.round((1.05 / (moyenne + 0.05)) * 10) / 10, pire: Math.round((1.05 / (L[Math.floor(L.length * 0.9)] + 0.05)) * 10) / 10 };
      });
    }, { b64: png.toString('base64'), lignes }) : [];
    await c2.close();
    return mesures;
  };
  for (const [nom, moment, choix] of [
    ['le 17 (Puerta del Sol)', '2026-12-17T22:30:00+01:00'], ['le 18 (Gran Vía)', '2026-12-18T15:05:00+01:00'],
    ['le 19 (Plaza Mayor)', '2026-12-19T08:40:00+01:00'], ['le 19, titre long (Musées)', '2026-12-19T08:40:00+01:00', { '2026-12-19': 'musees' }],
    ['le 20 (Retiro)', '2026-12-20T21:30:00+01:00'], ['le 21 (Templo de Debod)', '2026-12-21T23:50:00+01:00'],
  ]) {
    const m = await lisible(moment, choix);
    verifier(m.length >= 2 && m.every((l) => l.moyen >= 4.5 && l.pire >= 3),
      `44. Affiche lisible ${nom} : ${m.map((l) => `« ${l.texte} » ${l.moyen}:1 (pire ${l.pire})`).join(', ')}`);
  }
}

await nav.close();

// ---------- 7. Le plan d'Explorer garde ce que Victor a déplacé (Chromium : WebKit sans écran ne dessine pas le plan) ----------
const chrome = await chromium.launch({ args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
if (doit(7)) {
  const ctx = await chrome.newContext({ ...iphone, timezoneId: 'Europe/Madrid' });
  const page = await ctx.newPage();
  await page.goto(`${BASE}?fige=1#/explorer/juana-la-loca`); // horloge réelle
  await page.waitForFunction(() => document.querySelector('.maplibregl-canvas'), null, { timeout: 20000 });
  await page.waitForTimeout(3000); // le plan se pose sur le lieu choisi
  // On compte chaque recadrage du plan (easeTo de MapLibre), sur le module même que l'app a chargé.
  const charge = await page.evaluate(async () => {
    const adresse = performance.getEntriesByType('resource').map((r) => r.name).find((n) => /\/maplibre-gl\.js/.test(n));
    if (!adresse) return false;
    const ml = await import(adresse);
    const Carte = ml.Map ?? ml.default?.Map;
    const origine = Carte.prototype.easeTo;
    window.__recadrages = 0;
    Carte.prototype.easeTo = function (...a) { window.__recadrages += 1; return origine.apply(this, a); };
    window.__canevas = document.querySelector('.maplibregl-canvas');
    return true;
  });
  verifier(charge, '7. Plan d’Explorer : MapLibre trouvé pour compter les recadrages');
  await faireAvancerHorloge(page);
  await page.waitForTimeout(400);
  await faireAvancerHorloge(page);
  await page.waitForTimeout(1200);
  const apresHorloge = await page.evaluate(() => window.__recadrages);
  verifier(apresHorloge === 0, `7. Plan d’Explorer : l’horloge qui avance ne recadre pas le plan (${apresHorloge} recadrage)`);
  await onglet(page, 'Programme');
  await onglet(page, 'Explorer');
  await page.waitForTimeout(1200);
  const retour = await page.evaluate(() => ({ meme: document.contains(window.__canevas), recadrages: window.__recadrages }));
  verifier(retour.meme && retour.recadrages === 0, `7. Plan d’Explorer : retrouvé tel quel après un tour par Programme (même plan ${retour.meme}, ${retour.recadrages} recadrage)`);
  await ctx.close();
}

// ---------- 18. Plan vivant : les couleurs du nouveau jour, l'app restée ouverte (Chromium) ----------
if (doit(18)) {
  const ctx = await chrome.newContext({ ...iphone, timezoneId: 'Europe/Madrid' });
  const page = await ctx.newPage();
  // L'horloge figée cache le journal des ressources de la page : l'adresse de MapLibre est relevée côté essai.
  let adresseML = null;
  page.on('request', (q) => { if (!adresseML && /\/maplibre-gl\.js/.test(q.url())) adresseML = q.url(); });
  await page.clock.setFixedTime(new Date('2026-12-19T04:59:00+01:00')); // encore la nuit du vendredi (J2)
  await page.goto(`${BASE}?fige=1&position=hotel#/`);
  await page.waitForFunction(() => document.querySelector('.plan-vivant .maplibregl-canvas'), null, { timeout: 20000 });
  await page.waitForTimeout(2500);
  const pret = await page.evaluate(async (adresse) => {
    if (!adresse) return 'MapLibre introuvable';
    const ml = await import(adresse);
    const Carte = ml.Map ?? ml.default?.Map;
    const origine = Carte.prototype.setPaintProperty;
    window.__couleursLigne = [];
    Carte.prototype.setPaintProperty = function (couche, prop, valeur, ...reste) {
      if (couche === 'ligne' && prop === 'line-color') window.__couleursLigne.push(valeur);
      return origine.call(this, couche, prop, valeur, ...reste);
    };
    return true;
  }, adresseML);
  const avant = await page.evaluate(() => getComputedStyle(document.querySelector('.plan-vivant')).getPropertyValue('--ligne').trim());
  await page.clock.setFixedTime(new Date('2026-12-19T05:01:00+01:00')); // le samedi commence (J3)
  await faireAvancerHorloge(page);
  await page.waitForTimeout(1200);
  const r = await page.evaluate(() => ({ apres: getComputedStyle(document.querySelector('.plan-vivant')).getPropertyValue('--ligne').trim(), peint: window.__couleursLigne }));
  const peint = r.peint ?? [];
  verifier(pret === true && avant !== r.apres && peint.includes(r.apres), `18. Plan vivant : à 5 h, la ligne prend la couleur du nouveau jour (${pret === true ? '' : `${pret} ; `}${avant} → ${r.apres}, peint : ${peint.join(', ') || 'rien'})`);
  await ctx.close();
}

// ---------- 29. Version de production : le fichier du Calendrier s'ouvre, le service worker ne le remplace pas par l'app ----------
if (doit(29)) {
  const ctx = await chrome.newContext({ ...iphone, timezoneId: 'Europe/Madrid', acceptDownloads: true });
  const page = await ctx.newPage();
  const joignable = await page.goto(APERCU, { waitUntil: 'load' }).then(() => true, () => false);
  if (joignable) {
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.reload({ waitUntil: 'load' });
    const controle = await page.evaluate(() => Boolean(navigator.serviceWorker.controller));
    const telechargement = page.waitForEvent('download', { timeout: 15000 }).catch(() => null);
    await page.goto(`${APERCU}madrid-rappels.ics`).catch(() => {});
    const dl = await telechargement;
    const corps = dl ? readFileSync(await dl.path(), 'utf8') : await page.evaluate(() => document.body?.innerText?.slice(0, 80) ?? '');
    verifier(controle && corps.startsWith('BEGIN:VCALENDAR'), `29. Production : le fichier du Calendrier s’ouvre, service worker actif (${controle ? 'contrôlée' : 'pas de service worker'} ; « ${corps.slice(0, 30).replace(/\r?\n/g, ' ')} »)`);
  } else verifier(false, `29. Aperçu de production joignable (${APERCU})`);
  await ctx.close();
}

// ---------- 11. Météo sans réseau : le vieux relevé garde son heure (version de production, service worker) ----------
if (doit(11)) {
  const ctx = await chrome.newContext({ ...iphone, timezoneId: 'Europe/Madrid' });
  // Open-Meteo est remplacé par une prévision fixe : aucune vraie requête, et une coupure qu'on maîtrise.
  const jours = Array.from({ length: 16 }, (_, i) => new Date(Date.now() + i * 86400e3).toLocaleDateString('en-CA', { timeZone: 'Europe/Madrid' }));
  const heures = jours.flatMap((d) => Array.from({ length: 24 }, (_, h) => `${d}T${String(h).padStart(2, '0')}:00`));
  const prevision = {
    current: { temperature_2m: 7.5, weather_code: 3, is_day: 1 },
    hourly: { time: heures, temperature_2m: heures.map(() => 7.5), weather_code: heures.map(() => 3), precipitation_probability: heures.map(() => 10) },
    daily: { time: jours, weather_code: jours.map(() => 3), temperature_2m_max: jours.map(() => 11), temperature_2m_min: jours.map(() => 3), precipitation_probability_max: jours.map(() => 10), sunrise: jours.map((d) => `${d}T08:30`), sunset: jours.map((d) => `${d}T17:50`) },
  };
  let reseau = true;
  const vues = [];
  await ctx.route('https://api.open-meteo.com/**', (r) => {
    vues.push(`${reseau ? 'en ligne' : 'coupé'}${r.request().serviceWorker() ? ' (service worker)' : ' (page)'}`);
    return reseau ? r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(prevision) }) : r.abort('internetdisconnected');
  });
  const page = await ctx.newPage();
  const joignable = await page.goto(APERCU, { waitUntil: 'load' }).then(() => true, () => false);
  verifier(joignable, `11. Aperçu de production joignable (${APERCU})`);
  if (joignable) {
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.evaluate(() => localStorage.removeItem('madrid26.v1.meteo'));
    await page.reload({ waitUntil: 'load' }); // le service worker contrôle la page : la météo passe par lui
    await page.waitForFunction(() => localStorage.getItem('madrid26.v1.meteo'), null, { timeout: 15000 });
    const ilYa3h = new Date(Date.now() - 3 * 3600e3).toISOString();
    await page.evaluate((d) => { const m = JSON.parse(localStorage.getItem('madrid26.v1.meteo')); m.releve = d; localStorage.setItem('madrid26.v1.meteo', JSON.stringify(m)); }, ilYa3h);
    reseau = false;
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(2500);
    const releve = await page.evaluate(() => JSON.parse(localStorage.getItem('madrid26.v1.meteo') ?? 'null')?.releve);
    const caches = await page.evaluate(async () => (await caches.keys()).join(', '));
    verifier(releve === ilYa3h, `11. Météo sans réseau : le relevé garde son heure d’il y a 3 h (${releve === ilYa3h ? 'gardée' : `réécrite : ${releve}`} ; requêtes : ${vues.join(', ')} ; caches : ${caches})`);
    const t = await page.evaluate(() => document.querySelector('section[aria-hidden="false"]')?.innerText ?? '');
    verifier(/relevé/.test(t), '11. Météo sans réseau : l’écran dit de quand date le relevé');
  }
  await ctx.close();
}
await chrome.close();

console.log(echecs.length ? `\n${echecs.length} échec(s).` : '\nTout tient : les 13 automates, les billets et les points fragiles.');
process.exit(echecs.length ? 1 : 0);
