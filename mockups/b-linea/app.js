// Piste B, « Línea » : rendu des trois écrans et mouvement.
// Signature : à l'ouverture, la ligne du jour se trace de haut en bas, station après station.
// Explorer : la fiche est une feuille qu'on tire au doigt, avec un ressort qui garde l'élan.
const S = window.SEJOUR;
const C = window.CARTES;
const ic = (nom, classe) => K.icone(nom, classe);
const JOURS = ['--j1', '--j2', '--j3', '--j4', '--j5', '--j6'];

// ---------- Aujourd'hui ----------
function rendreAujourdhui() {
  const minutes = K.minutesEntre(S.maintenant, S.vol.depart.iso);
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, '0');
  const reseau = JOURS.map((v, i) => `<i style="--c: var(${v})" class="${i === S.jour.numero - 1 ? 'aujourdhui' : ''}"></i>`).join('');

  let precedent = null;
  const stations = S.programme.map((e) => {
    if (e.fuseau) return `<li class="changement revele"><span></span><span class="rail"></span><p>${e.fuseau}</p></li>`;
    const classes = [precedent ? `avant-${precedent}` : '', e.vers ? `apres-${e.vers}` : '', e.suivante ? 'suivante' : ''].join(' ');
    precedent = e.vers;
    const action = e.suivante && e.action
      ? `<a class="btn" href="${e.action.url}" target="_blank" rel="noopener">${ic('itineraire')}${e.action.libelle}</a>` : '';
    return `<li class="station ${classes}">
      <time class="num">${K.heure(e.heure)}</time><span class="rail"><i></i></span>
      <div class="contenu">${e.suivante ? '<span class="etiquette-suivante">Prochaine station</span>' : ''}
        <h3>${e.titre}</h3>${e.detail ? `<p>${e.detail}</p>` : ''}${action}</div></li>`;
  }).join('');

  document.querySelector('[data-ecran="aujourdhui"]').innerHTML = `
    <header class="entete revele">
      <div class="ligne-jour"><span class="badge-ligne">J${S.jour.numero}</span><p>${S.jour.nom}<span>Jour ${S.jour.numero} sur ${S.jour.total}</span></p></div>
      <div class="reseau" aria-hidden="true">${reseau}</div>
    </header>
    <div class="compte revele">
      <p class="avant">Décollage dans</p>
      <p class="chiffres num" aria-label="${h} heures ${m}">${h}<small>h</small>${m}</p>
      <p class="vol"><b>${S.vol.numero}</b> Tel Aviv, puis Madrid à ${K.heure(S.vol.arrivee.heure)}</p>
    </div>
    <p class="meteo revele">${ic('averse')}<span><b>${S.meteo.ceSoir}°</b> ce soir à Madrid, petit risque d'averse</span></p>
    <aside class="rappel revele">
      ${ic('rappel')}
      <p>Enregistrement ouvert<span>Depuis mardi 16 h 05, choisis ta place</span></p>
      <a class="btn" href="https://www.aireuropa.com/" target="_blank" rel="noopener">S'enregistrer</a>
    </aside>
    <div class="section-titre revele"><h2>Ta ligne du jour</h2><span>Heure d'Israël</span></div>
    <ol class="stations trace">${stations}</ol>`;
}

// ---------- Résas ----------
function rendreVol() {
  const v = S.vol;
  const duree = K.duree(K.minutesEntre(v.depart.iso, v.arrivee.iso));
  const coffre = v.coffre.map((c) => `<li>
      <div><span class="lib">${c.libelle}</span><span class="masque" aria-label="masqué">••••••</span></div>
      <button class="copier" type="button" data-copier="Copier" aria-label="Copier ${c.libelle}">${ic('copier', 'ic-copie')}${ic('coche', 'ic-coche')}<span class="etat">Copier</span></button></li>`).join('');
  document.querySelector('[data-ecran="vol"]').innerHTML = `
    <header class="entete revele"><h1 class="grand-titre">Réservations</h1></header>
    <div class="segments revele" role="tablist" aria-label="Réservations">
      <button type="button" role="tab" aria-selected="true">Vol aller</button>
      <button type="button" role="tab" aria-selected="false">Vol retour</button>
      <button type="button" role="tab" aria-selected="false">Hôtel</button>
    </div>
    <article class="carte-vol revele" style="--y-perf: 386px" aria-label="Billet du vol ${v.numero}">
      <div class="vue">
        <svg viewBox="0 0 ${C.vol.vb.join(' ')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path class="terres" d="${C.vol.terres}"/>
          <path class="arc" d="${C.vol.arc}"/>
          <circle class="bout" cx="${C.vol.tlv[0]}" cy="${C.vol.tlv[1]}" r="5"/>
          <circle class="bout" cx="${C.vol.mad[0]}" cy="${C.vol.mad[1]}" r="5"/>
        </svg>
        <span class="ville-carte" style="left:${(C.vol.tlv[0] / C.vol.vb[0] * 100).toFixed(1)}%;top:${(C.vol.tlv[1] / C.vol.vb[1] * 100).toFixed(1)}%;transform:translate(calc(-100% - 10px), -135%)">Tel Aviv</span>
        <span class="ville-carte" style="left:${(C.vol.mad[0] / C.vol.vb[0] * 100).toFixed(1)}%;top:${(C.vol.mad[1] / C.vol.vb[1] * 100).toFixed(1)}%">Madrid</span>
      </div>
      <div class="corps">
        <p class="compagnie"><b>${v.compagnie}</b><span class="num">${v.numero}, ${v.date.replace(' 2026', '').toLowerCase()}</span></p>
        <div class="troncon"><span class="code">${v.depart.code}</span><span class="rail-h">${ic('avion')}</span><span class="code">${v.arrivee.code}</span></div>
        <div class="extremites">
          <div><p class="h num">${K.heure(v.depart.heure)}</p><p>${v.depart.ville}</p><p>${v.depart.terminal ?? 'Terminal à confirmer'}</p></div>
          <p class="duree">${duree}<br>direct</p>
          <div><p class="h num">${K.heure(v.arrivee.heure)}</p><p>${v.arrivee.ville}</p><p>${v.arrivee.terminal ?? 'Terminal à confirmer'}</p></div>
        </div>
      </div>
      <div class="perf" aria-hidden="true"></div>
      <dl class="details">
        <div><dt>Tarif</dt><dd>${v.tarif}<span>${v.formule}</span></dd></div>
        <div><dt>Bagages</dt><dd>${v.bagages.soute}<span>${v.bagages.cabine}</span></dd></div>
        <div><dt>Enregistrement</dt><dd class="ouvert">Ouvert<span>depuis mardi 16 h 05</span></dd></div>
        <a class="btn large" href="https://www.aireuropa.com/" target="_blank" rel="noopener">${ic('siege')}S'enregistrer et choisir sa place</a>
      </dl>
    </article>
    <section class="groupe revele" aria-label="Références du Coffre">
      <h2>${ic('cadenas')}Coffre</h2>
      <ul>${coffre}</ul>
      <p class="note">Tu les saisis une fois. Elles restent sur cet iPhone, jamais en ligne.</p>
    </section>`;
}

// ---------- Explorer ----------
function rendreLieu() {
  const l = S.lieu;
  const P = C.plan;
  if (!l || !P.lieux) return;
  const ecran = document.querySelector('[data-ecran="lieu"]');
  const L = 393;
  const H = 470;
  const haut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--haut')) || 0;
  const visible = [haut + 56, 316]; // bande du plan visible au-dessus de la feuille
  const pts = [P.lieux.hotel, P.lieux[l.cle]];
  // Fenêtre : les deux lieux tiennent dans la bande visible, avec de l'air.
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const marge = 40;
  let w = Math.max(...xs) - Math.min(...xs) + marge * 2;
  let hv = Math.max(...ys) - Math.min(...ys) + marge * 2;
  const ratioV = L / (visible[1] - visible[0]);
  if (w / hv > ratioV) hv = w / ratioV; else w = hv * ratioV;
  const echelle = L / w;
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const vx = cx - w / 2;
  const vy = cy - ((visible[0] + visible[1]) / 2) / echelle;
  const vw = w;
  const vh = H / echelle;
  const pos = ([x, y]) => `left:${((x - vx) * echelle).toFixed(1)}px;top:${((y - vy) * echelle).toFixed(1)}px`;
  const k = 1 / echelle; // épaisseurs exprimées en pixels d'écran
  const rue = (d, largeur) => `<path class="bord" d="${d}" stroke-width="${(largeur + 1.4) * k}"/><path class="rue" d="${d}" stroke-width="${largeur * k}"/>`;
  const commander = l.commander.map((c) => `<li>${c.plat}${c.note ? `<span>${c.note}</span>` : ''}</li>`).join('');
  const milieu = P.milieux?.[l.cle];

  ecran.innerHTML = `
    <div class="plan" aria-label="Plan : de ton hôtel à ${l.nom}">
      <svg viewBox="${vx} ${vy} ${vw} ${vh}" aria-hidden="true">
        <path class="parc" d="${P.parcs}"/>
        <path class="bat" d="${window.BATIMENTS ?? ''}"/>
        ${rue(P.service, 3)}${rue(P.pietonnes, 4.5)}${rue(P.voies, 6)}${rue(P.majeures, 10)}
        ${P.trajets?.[l.cle] ? `<path class="trajet" d="${P.trajets[l.cle]}" style="stroke-width:${5 * k};stroke-dasharray:0.1 ${9 * k}"/>` : ''}
      </svg>
      <span class="marque gare" style="${pos(P.lieux.hotel)}"></span>
      <span class="bulle" style="${pos(P.lieux.hotel)}">Hôtel Regina</span>
      <span class="marque epingle" style="${pos(P.lieux[l.cle])}">${ic('diner')}</span>
      ${milieu ? `<span class="bulle trajet-duree num" style="${pos(milieu)}">${l.distance.minutes} min</span>` : ''}
      <div class="haut-carte">
        <a class="rond" href="#" data-vers="aujourdhui" aria-label="Retour">${ic('retour')}</a>
        <button class="rond" type="button" data-partager="${l.nom}" aria-label="Partager">${ic('partager')}</button>
      </div>
    </div>
    <article class="feuille" aria-label="${l.nom}">
      <span class="poignee" aria-hidden="true"></span>
      <div class="defile">
        <h1>${l.nom}</h1>
        <p class="genre">${l.genre}</p>
        <div class="actions">
          <a class="btn" href="${l.maps}" target="_blank" rel="noopener">${ic('itineraire')}Y aller</a>
          <button class="btn neutre" type="button" data-favori aria-pressed="false">${ic('favori')}<span class="etat">Favori</span></button>
          <button class="btn neutre" type="button" data-partager="${l.nom}">${ic('partager')}Partager</button>
        </div>
        <div class="faits">
          <div><span>À pied</span><b class="num">${l.distance.minutes} min</b></div>
          <div><span>Ce jeudi</span><b class="num">${l.horaires.heures}</b></div>
          <div><span>Prix</span><b>${l.prix}</b></div>
        </div>
        <section><h2>Pourquoi y aller</h2><p>${l.pourquoi}</p></section>
        <section><h2>Quoi commander</h2><ul class="liste">${commander}</ul></section>
        <p class="verif">${ic(l.verifie ? 'verifie' : 'aconfirmer')}<span>${l.verifie ? `Vérifié le ${l.source.date}` : 'À confirmer'}, source : ${l.source.nom}. ${l.adresse}.</span></p>
      </div>
    </article>`;
  brancherFeuille(ecran.querySelector('.feuille'));
}

// ---------- La feuille : glisser au doigt, élan projeté, ressort critique ----------
function brancherFeuille(feuille) {
  const haut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--haut')) || 0;
  const crans = [haut + 10, 316];
  let y = crans[1];
  let anim = null;
  const poser = (v) => { y = v; feuille.style.transform = `translate3d(0, ${v}px, 0)`; };
  poser(y);

  // Ressort d'Apple : amortissement 1 (pas de rebond) et réponse 0,35 s, ou 0,8 après un geste vif.
  function ressort(cible, vitesse, amortissement) {
    cancelAnimationFrame(anim);
    if (K.reduit) { poser(cible); return; }
    const w0 = (2 * Math.PI) / 0.35;
    let v = vitesse;
    let precedent = performance.now();
    const pas = (t) => {
      let dt = Math.min(0.032, (t - precedent) / 1000);
      precedent = t;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        const a = -w0 * w0 * (y - cible) - 2 * amortissement * w0 * v;
        v += a * h;
        y += v * h;
        dt -= h;
      }
      poser(y);
      if (Math.abs(y - cible) > 0.3 || Math.abs(v) > 4) anim = requestAnimationFrame(pas);
      else poser(cible);
    };
    anim = requestAnimationFrame(pas);
  }

  let depart = null;
  const historique = [];
  feuille.addEventListener('pointerdown', (e) => {
    const zone = e.target.closest('.poignee, h1, .genre') || feuille.querySelector('.defile').scrollTop === 0;
    if (!zone || e.target.closest('a, button')) return;
    cancelAnimationFrame(anim);
    feuille.setPointerCapture(e.pointerId);
    depart = { py: e.clientY, y };
    historique.length = 0;
  });
  feuille.addEventListener('pointermove', (e) => {
    if (!depart) return;
    let cible = depart.y + (e.clientY - depart.py);
    // Au-delà des crans, la feuille résiste de plus en plus (élastique).
    if (cible < crans[0]) { const d = crans[0] - cible; cible = crans[0] - (d * 600 * 0.55) / (600 + 0.55 * d); }
    poser(cible);
    historique.push({ t: e.timeStamp, y: e.clientY });
    while (historique.length > 5) historique.shift();
  });
  const lacher = (e) => {
    if (!depart) return;
    depart = null;
    const a = historique[0];
    const b = historique[historique.length - 1];
    const vitesse = a && b && b.t > a.t ? ((b.y - a.y) / (b.t - a.t)) * 1000 : 0;
    const projete = y + ((vitesse / 1000) * 0.998) / (1 - 0.998);
    const cible = crans.reduce((p, c) => (Math.abs(c - projete) < Math.abs(p - projete) ? c : p));
    ressort(cible, vitesse, Math.abs(vitesse) > 700 ? 0.8 : 1);
  };
  feuille.addEventListener('pointerup', lacher);
  feuille.addEventListener('pointercancel', lacher);
}

// ---------- Mouvement ----------
window.PISTE = {
  async transition(ancien) {
    if (!ancien || K.reduit) return;
    const a = ancien.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' });
    await a.finished;
    a.cancel();
  },
  entree(ecran, { premiere }) {
    const elements = [...ecran.querySelectorAll('.revele')];
    elements.forEach((el, i) => { el.classList.remove('vu'); el.style.setProperty('--d', `${Math.min(i, 8) * 60}ms`); });
    requestAnimationFrame(() => requestAnimationFrame(() => elements.forEach((el) => el.classList.add('vu'))));
    const ligne = ecran.querySelector('.stations.trace');
    if (ligne) tracer(ligne, premiere);
  },
};

// Le rail se déroule station par station (260 ms par tronçon), puis tout reste immobile.
function tracer(ligne, premiere) {
  const items = [...ligne.children];
  ligne.classList.remove('part');
  if (!premiere || K.reduit) { ligne.classList.add('part'); return; }
  items.forEach((li, i) => li.style.setProperty('--t', `${380 + i * 150}ms`));
  requestAnimationFrame(() => requestAnimationFrame(() => ligne.classList.add('part')));
}

K.demarrer(() => {
  rendreAujourdhui();
  rendreVol();
  rendreLieu();
});
