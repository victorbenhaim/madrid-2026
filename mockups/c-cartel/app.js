// Piste C, « Cartel » : rendu des trois écrans et mouvement.
// Signature : les grands chiffres et les codes d'aéroport arrivent comme sur un panneau à palettes,
// et chaque écran s'ouvre comme une affiche qu'on déroule depuis l'onglet touché.
const S = window.SEJOUR;
const C = window.CARTES;
const ic = (nom, classe) => K.icone(nom, classe);
const plein = (nom, classe) => (window.ICONES.cPlein[nom] ?? '').replace('<svg', `<svg aria-hidden="true" focusable="false" class="ic ${classe}"`);
const palettes = (texte) => [...texte].map((c) => (c === ' ' ? ' ' : `<span class="flap" data-c="${c}">${c}</span>`)).join('');

function rendreOnglets() {
  const onglets = [
    ['aujourdhui', 'aujourdhui', "Aujourd'hui"], ['programme', 'programme', 'Programme'],
    ['lieu', 'explorer', 'Explorer'], ['vol', 'resas', 'Résas'], ['conseils', 'conseils', 'Conseils'],
  ];
  document.querySelector('.onglets').innerHTML = onglets.map(([vers, icone, nom]) =>
    `<a href="#" data-vers="${vers}">${ic(icone, 'ic-trait')}${plein(icone, 'ic-plein')}${nom}</a>`).join('');
}

// ---------- Aujourd'hui ----------
function rendreAujourdhui() {
  const minutes = K.minutesEntre(S.maintenant, S.vol.depart.iso);
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, '0');
  const cases = Array.from({ length: S.jour.total }, (_, i) => `<i class="${i < S.jour.numero ? 'fait' : ''}"></i>`).join('');
  const moments = S.programme.map((e) => {
    if (e.fuseau) return `<li class="fuseau volet">${ic('horloge')}${e.fuseau}</li>`;
    const action = e.suivante && e.action
      ? `<a class="pilule" href="${e.action.url}" target="_blank" rel="noopener">${ic('itineraire')}${e.action.libelle}</a>` : '';
    return `<li class="moment volet ${e.suivante ? 'suivante' : ''}"><time class="num">${K.heure(e.heure).replace(/ /g, ' ')}</time>
      <div><h3>${e.titre}</h3>${e.detail ? `<p>${e.detail}</p>` : ''}${action}</div></li>`;
  }).join('');

  document.querySelector('[data-ecran="aujourdhui"]').innerHTML = `
    <div class="bandeau volet"><span>${S.jour.nom}</span><span>Jour ${S.jour.numero} sur ${S.jour.total}<span class="cases" aria-hidden="true">${cases}</span></span></div>
    <div class="decompte volet">
      <p class="affiche num" aria-label="${h} heures ${m}">${palettes(String(h))}<span class="unite">h</span>${palettes(m)}</p>
      <p class="sous">avant le décollage</p>
      <p class="vol">${S.vol.numero}, Tel Aviv vers Madrid, ${K.heure(S.vol.depart.heure)}</p>
    </div>
    <div class="filet volet"></div>
    <div class="ligne-info volet">
      <p><b>Enregistrement ouvert</b>depuis mardi 16 h 05</p>
      <a class="pilule" href="https://www.aireuropa.com/" target="_blank" rel="noopener">S'enregistrer</a>
    </div>
    <div class="filet volet"></div>
    <div class="ligne-info volet">
      <p><b>Ce soir à Madrid</b>petit risque d'averse, ${S.meteo.min}° au plus froid</p>
      <span class="gros num">${S.meteo.ceSoir}°</span>
    </div>
    <section class="journee">
      <h2 class="volet">La journée, heure d'Israël</h2>
      <ol>${moments}</ol>
    </section>`;
}

// ---------- Résas ----------
function rendreVol() {
  const v = S.vol;
  const duree = K.duree(K.minutesEntre(v.depart.iso, v.arrivee.iso));
  const coffre = v.coffre.map((c) => `<li>
      <div><span class="lib">${c.libelle}</span><span class="masque" aria-label="masqué">••••••</span></div>
      <button class="copier" type="button" data-copier="Copier" aria-label="Copier ${c.libelle}">${ic('copier', 'ic-copie')}${ic('coche', 'ic-coche')}<span class="etat">Copier</span></button></li>`).join('');
  document.querySelector('[data-ecran="vol"]').innerHTML = `
    <p class="tete-vol volet"><span>${v.sens}, ${S.jour.nom.toLowerCase()}</span><span class="num">${v.numero}</span></p>
    <div class="codes-vol volet" aria-label="De ${v.depart.ville} à ${v.arrivee.ville}">
      <span class="avion-arc">${ic('avion')}</span>
      <span class="affiche">${palettes(v.depart.code)}</span>
      <span class="duree-c">${duree}<br>direct</span>
      <span class="affiche arrivee">${palettes(v.arrivee.code)}</span>
    </div>
    <div class="heures volet">
      <div><p class="h num">${K.heure(v.depart.heure)}</p><p>${v.depart.ville}, ${v.depart.terminal ?? 'terminal à confirmer'}</p></div>
      <div><p class="h num">${K.heure(v.arrivee.heure)}</p><p>${v.arrivee.ville}, ${v.arrivee.terminal ?? 'terminal à confirmer'}</p></div>
    </div>
    <div class="trou volet" aria-hidden="true"></div>
    <dl class="lignes-vol volet">
      <div><dt>Compagnie</dt><dd>${v.compagnie}</dd></div>
      <div><dt>Tarif</dt><dd>${v.tarif}<span>${v.formule}</span></dd></div>
      <div><dt>Bagages</dt><dd>${v.bagages.soute}<span>${v.bagages.cabine}</span></dd></div>
      <div><dt>Enregistrement</dt><dd>Ouvert en ligne<span>depuis mardi 15 décembre, 16 h 05</span></dd></div>
      <a class="pilule large" href="https://www.aireuropa.com/" target="_blank" rel="noopener">${ic('siege')}S'enregistrer et choisir sa place</a>
    </dl>
    <section class="coffre-c volet" aria-label="Références du Coffre">
      <h2>${ic('cadenas')}Coffre</h2>
      <ul>${coffre}</ul>
      <p class="note-c">Saisies une fois, gardées sur cet iPhone, jamais en ligne.</p>
    </section>`;
}

// ---------- Explorer ----------
function rendreLieu() {
  const l = S.lieu;
  const P = C.plan;
  if (!l || !P.lieux) return;
  const pts = [P.lieux.hotel, P.lieux[l.cle]];
  const Lc = 353;
  const Hc = 210;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  let w = Math.max(...xs) - Math.min(...xs) + 70;
  let h = Math.max(...ys) - Math.min(...ys) + 70;
  if (w / h > Lc / Hc) h = (w * Hc) / Lc; else w = (h * Lc) / Hc;
  const vx = (Math.max(...xs) + Math.min(...xs)) / 2 - w / 2;
  const vy = (Math.max(...ys) + Math.min(...ys)) / 2 - h / 2;
  const k = w / Lc;
  const pos = ([x, y]) => `left:${(((x - vx) / w) * 100).toFixed(2)}%;top:${(((y - vy) / h) * 100).toFixed(2)}%`;
  const commander = l.commander.map((c) => `<li>${c.plat}${c.note ? `<span>${c.note}</span>` : ''}</li>`).join('');
  document.querySelector('[data-ecran="lieu"]').innerHTML = `
    <div class="haut-lieu volet">
      <a class="rond" href="#" data-vers="aujourdhui" aria-label="Retour">${ic('retour')}</a>
      <button class="rond" type="button" data-favori aria-pressed="false" aria-label="Ajouter aux favoris">${ic('favori')}<span class="etat sr">Ajouter aux favoris</span></button>
    </div>
    <header class="nom-lieu volet">
      <p class="genre">${l.genre}</p>
      <h1 class="titre-etroit">${l.nom}</h1>
    </header>
    <div class="plan-c volet" aria-label="Plan : de ton hôtel à ${l.nom}">
      <svg viewBox="${vx} ${vy} ${w} ${h}" aria-hidden="true">
        <path class="rue" d="${P.voies}" stroke-width="${2.2 * k}"/><path class="rue" d="${P.pietonnes}" stroke-width="${1.6 * k}"/>
        <path class="majeure" d="${P.majeures}" stroke-width="${4 * k}"/>
        ${P.trajets?.[l.cle] ? `<path class="trajet" d="${P.trajets[l.cle]}" stroke-width="${5 * k}"/>` : ''}
      </svg>
      <span class="marque hotel" style="${pos(P.lieux.hotel)}"></span>
      <span class="marque lieu" style="${pos(P.lieux[l.cle])}"></span>
      <span class="nom-hotel" style="${pos(P.lieux.hotel)}">Hôtel</span>
    </div>
    <div class="chiffres-lieu volet">
      <div><b class="num">${l.distance.minutes} min</b><span>à pied</span></div>
      <div><b class="num">${l.horaires.ferme}</b><span>${l.horaires.fermeLibelle}</span></div>
      <div><b>${l.prix}</b><span>${l.prixDetail}</span></div>
    </div>
    <div class="texte-lieu">
      <section class="volet"><h2>Pourquoi y aller</h2><p>${l.pourquoi}</p></section>
      <section class="volet"><h2>Quoi commander</h2><ul>${commander}</ul></section>
      <a class="pilule large volet" href="${l.maps}" target="_blank" rel="noopener">${ic('itineraire')}Y aller avec Google Maps</a>
      <p class="verif-c volet">${ic(l.verifie ? 'verifie' : 'aconfirmer')}<span>${l.verifie ? `Vérifié le ${l.source.date}` : 'À confirmer'}, source : ${l.source.nom}. ${l.adresse}.</span></p>
    </div>`;
}

// ---------- Mouvement ----------
let origine = { x: 196, y: 820 };
addEventListener('pointerdown', (e) => { origine = { x: e.clientX, y: e.clientY }; }, true);

window.PISTE = {
  // L'écran suivant se déroule en cercle depuis le doigt (l'onglet touché), comme une affiche qu'on colle.
  async transition(ancien, nouveau) {
    if (!ancien || K.reduit) return;
    nouveau.style.zIndex = 2;
    const a = nouveau.animate(
      [{ clipPath: `circle(0px at ${origine.x}px ${origine.y}px)` }, { clipPath: `circle(1000px at ${origine.x}px ${origine.y}px)` }],
      { duration: 460, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' },
    );
    await a.finished;
    nouveau.style.zIndex = '';
  },
  entree(ecran) {
    const volets = [...ecran.querySelectorAll('.volet')];
    volets.forEach((el, i) => { el.classList.remove('vu'); el.style.setProperty('--d', `${Math.min(i, 9) * 55}ms`); });
    requestAnimationFrame(() => requestAnimationFrame(() => volets.forEach((el) => el.classList.add('vu'))));
    if (!K.reduit) retourner(ecran);
  },
};

// Le panneau à palettes : chaque caractère défile quelques fois puis se pose, de gauche à droite.
function retourner(ecran) {
  const flaps = [...ecran.querySelectorAll('.flap')];
  flaps.forEach((f, i) => {
    const final = f.dataset.c;
    const jeu = /\d/.test(final) ? '0123456789' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let tours = 5 + i * 2;
    const tic = () => {
      if (tours <= 0) { f.textContent = final; return; }
      f.textContent = tours === 1 ? final : jeu[Math.floor(Math.random() * jeu.length)];
      f.animate([{ transform: 'rotateX(-80deg)', opacity: 0.5 }, { transform: 'none', opacity: 1 }], { duration: 70, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
      tours -= 1;
      setTimeout(tic, 62);
    };
    setTimeout(tic, 160 + i * 40);
  });
}

K.demarrer(() => {
  rendreOnglets();
  rendreAujourdhui();
  rendreVol();
  rendreLieu();
});
