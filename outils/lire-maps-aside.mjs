// Lit sur Google Maps, dans le navigateur Aside de Victor (lecture seule, ses propres onglets ouverts puis fermés),
// l'état, l'adresse et les horaires de la semaine des lieux encore « à confirmer ».
// Les horaires s'ouvrent par « horario de la semana » ou, sur certaines fiches, par « Ver más horarios ».
// Entrée : .recherche/verif/a-verifier.json ; sortie : .recherche/verif/maps.jsonl (une ligne par lieu).
// node outils/lire-maps-aside.mjs [taille du paquet]
import { execFile } from 'node:child_process';
import { readFile, appendFile } from 'node:fs/promises';
import { promisify } from 'node:util';
import path from 'node:path';

const exec = promisify(execFile);
const racine = path.resolve(import.meta.dirname, '..');
const lieux = JSON.parse(await readFile(path.join(racine, '.recherche/verif/a-verifier.json'), 'utf8'));
const sortie = path.join(racine, '.recherche/verif/maps.jsonl');
const deja = new Set((await readFile(sortie, 'utf8').catch(() => '')).split('\n').filter(Boolean).map((l) => JSON.parse(l).id));
const restants = lieux.filter((l) => !deja.has(l.id));
const PAQUET = Number(process.argv[2] ?? 10);
// Attente après l'ouverture de la fiche (ms) : à allonger pour une 2e passe sur les fiches restées vides.
const ATTENTE = Number(process.env.ATTENTE ?? 3800);

const script = (paquet) => `
const LIEUX = ${JSON.stringify(paquet.map(({ id, q }) => ({ id, q })))};
for (const l of LIEUX) {
  const r = { id: l.id };
  let pg = null;
  try {
    pg = await openTab("https://www.google.com/maps/search/?api=1&hl=es&query=" + encodeURIComponent(l.q));
    await sleep(${ATTENTE});
    r.url = pg.url();
    Object.assign(r, JSON.parse(await pg.evaluate(() => {
      const t = document.body.innerText;
      const h1 = (document.querySelector("h1") || {}).innerText || "";
      const b = [...document.querySelectorAll("[aria-label]")].find((e) => /horario de la semana|más horarios/i.test(e.getAttribute("aria-label")));
      if (b) b.click();
      return JSON.stringify({ nom: h1, ferme: /Cerrado permanentemente/i.test(t), fermeTemp: /Cerrado temporalmente/i.test(t),
        adresse: (t.match(/[^\\n]{0,80}\\b28\\d{3} Madrid[^\\n]{0,20}/) || [""])[0] });
    })));
    await sleep(2500);
    r.jours = JSON.parse(await pg.evaluate(() => JSON.stringify([...document.querySelectorAll("table tr")]
      .map((tr) => tr.innerText.replace(/\\s+/g, " ").trim())
      .filter((x) => /^(lunes|martes|miércoles|jueves|viernes|sábado|domingo)\\b/i.test(x))
      .filter((x, i, t) => t.findIndex((y) => y.split(" ")[0] === x.split(" ")[0]) === i))));
  } catch (e) { r.erreur = String(e).slice(0, 160); }
  if (pg) await closeTab(pg);
  console.log("LIEU " + JSON.stringify(r));
}
console.log("GSTACK_STEP_OK");
`;

for (let i = 0; i < restants.length; i += PAQUET) {
  const paquet = restants.slice(i, i + PAQUET);
  const { stdout } = await exec('aside', ['repl', script(paquet)], { maxBuffer: 8 * 1024 * 1024, timeout: 170_000 }).catch((e) => ({ stdout: e.stdout ?? '' }));
  const lignes = stdout.split('\n').filter((l) => l.startsWith('LIEU '));
  for (const l of lignes) await appendFile(sortie, `${l.slice(5)}\n`);
  const ok = stdout.includes('GSTACK_STEP_OK');
  console.log(`paquet ${i / PAQUET + 1} : ${lignes.length}/${paquet.length} lus${ok ? '' : ' (script interrompu)'}`);
}
