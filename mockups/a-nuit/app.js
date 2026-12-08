// Piste A, « Nuit de décembre » : rendu des trois écrans et mouvement.
// Signature : à l'ouverture, la guirlande s'allume ampoule après ampoule, une seule fois.
const S = window.SEJOUR;
const C = window.CARTES;
const ic = (nom, classe) => K.icone(nom, classe);

// ---------- Ornements ----------
function etoile(classe) {
  const pts = [];
  for (let i = 0; i < 10; i += 1) {
    const r = i % 2 ? 2.1 : 5;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(5.5 + r * Math.cos(a)).toFixed(2)},${(5.5 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `<svg viewBox="0 0 11 11" class="${classe}" aria-hidden="true"><polygon points="${pts.join(' ')}"/></svg>`;
}

// Lacería : étoile à huit pointes reliée à ses voisines, en filet d'or.
function azulejo() {
  return `<svg class="azulejo" aria-hidden="true" width="100%" height="100%">
    <defs><pattern id="laceria" width="44" height="44" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="currentColor" stroke-width="1">
        <rect x="12" y="12" width="20" height="20"/>
        <rect x="12" y="12" width="20" height="20" transform="rotate(45 22 22)"/>
        <path d="M0 0L8 8M44 0L36 8M0 44L8 36M44 44L36 36M22 0V6M22 38V44M0 22H6M38 22H44"/>
        <circle cx="22" cy="22" r="3"/>
      </g></pattern></defs>
    <rect width="100%" height="100%" fill="url(#laceria)"/></svg>`;
}

// La guirlande : deux fils en chaînette, des ampoules suspendues, un halo chaud par ampoule.
function guirlande() {
  const L = 393;
  const brins = [
    { y0: 6, creux: 40, n: 15, r: 0.8, op: 0.55 },
    { y0: -4, creux: 62, n: 13, r: 1, op: 1 },
  ];
  let svg = `<svg viewBox="0 0 ${L} 74" preserveAspectRatio="none" aria-hidden="true">
    <defs><radialGradient id="halo-a"><stop offset="0" stop-color="var(--halo)"/><stop offset="1" stop-color="var(--halo)" stop-opacity="0"/></radialGradient></defs>`;
  let index = 0;
  for (const b of brins) {
    // Bézier quadratique : y(t) = (1-t)²·y0 + 2t(1-t)·c + t²·y0, avec le creux au milieu.
    const c = 2 * b.creux - b.y0;
    svg += `<path class="fil" d="M-14 ${b.y0} Q${L / 2} ${c} ${L + 14} ${b.y0}" opacity="${b.op}"/>`;
    for (let i = 1; i <= b.n; i += 1) {
      const t = i / (b.n + 1);
      const x = (1 - t) ** 2 * -14 + 2 * t * (1 - t) * (L / 2) + t ** 2 * (L + 14);
      const y = (1 - t) ** 2 * b.y0 + 2 * t * (1 - t) * c + t ** 2 * b.y0;
      svg += `<g class="ampoule" style="--i:${index}" opacity="${b.op}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${b.r})">
        <circle class="lueur" cx="0" cy="9" r="17"/>
        <rect class="douille" x="-1.6" y="0" width="3.2" height="3.4" rx="0.8"/>
        <ellipse class="verre" cx="0" cy="8.2" rx="3.3" ry="4.8"/></g>`;
      index += 1;
    }
  }
  return `${svg}</svg>`;
}

// ---------- Plan de Madrid : fenêtre autour des lieux, au rapport de la boîte ----------
function fenetre(points, ratio, marge) {
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  let [x0, x1, y0, y1] = [Math.min(...xs) - marge, Math.max(...xs) + marge, Math.min(...ys) - marge, Math.max(...ys) + marge];
  let w = x1 - x0;
  let h = y1 - y0;
  if (w / h > ratio) { const nh = w / ratio; y0 -= (nh - h) / 2; h = nh; } else { const nw = h * ratio; x0 -= (nw - w) / 2; w = nw; }
  return [x0, y0, w, h];
}

// ---------- Écran « Aujourd'hui » ----------
function rendreAujourdhui() {
  const minutes = K.minutesEntre(S.maintenant, S.vol.depart.iso);
  const h = Math.floor(minutes / 60);
  const m = String(minutes % 60).padStart(2, '0');
  const etoiles = Array.from({ length: S.jour.total }, (_, i) => etoile(i < S.jour.numero ? 'faite' : 'a-venir')).join('');
  const etapes = S.programme.map((e) => {
    if (e.fuseau) return `<li class="fuseau revele">${ic('horloge')}${e.fuseau}</li>`;
    const action = e.suivante && e.action
      ? `<div class="actions"><a class="bouton-petit" href="${e.action.url}" target="_blank" rel="noopener">${ic('itineraire')}${e.action.libelle}</a></div>` : '';
    return `<li class="etape revele ${e.suivante ? 'suivante' : ''}">
      <time class="num">${K.heure(e.heure)}</time><span class="losange" aria-hidden="true"></span>
      <div><h3>${e.titre}</h3>${e.detail ? `<p>${e.detail}</p>` : ''}${action}</div></li>`;
  }).join('');

  document.querySelector('[data-ecran="aujourdhui"]').innerHTML = `
    <div class="guirlande">${guirlande()}</div>
    <header class="entete-jour revele">
      <p class="etiquette">Jour ${S.jour.numero} sur ${S.jour.total}</p>
      <div class="etoiles" role="img" aria-label="Premier jour sur six">${etoiles}</div>
      <h1 class="titre-ecran">${S.jour.nom}</h1>
    </header>
    <div class="compte revele">
      <p class="avant">Décollage dans</p>
      <p class="chiffres num" aria-label="${h} heures ${m}">${h}<small>h</small>${m}</p>
      <p class="vol">Vol <b>${S.vol.numero}</b>, Tel Aviv vers Madrid</p>
    </div>
    <p class="meteo revele">${ic('averse')}<span><b>${S.meteo.ceSoir}°</b> ce soir à Madrid, petit risque d'averse</span></p>
    <aside class="rappel revele">
      ${ic('rappel')}
      <p>Enregistrement ouvert<span>Depuis mardi 16 h 05, choisis ta place</span></p>
      <a class="bouton-petit" href="https://www.aireuropa.com/" target="_blank" rel="noopener">S'enregistrer</a>
    </aside>
    <section class="programme">
      <header class="revele"><h2>Programme du jour</h2><span class="etiquette">Heure d'Israël</span></header>
      <ol class="etapes">${etapes}</ol>
    </section>`;
}

// ---------- Écran « Résas » : le billet du vol aller ----------
function rendreVol() {
  const v = S.vol;
  const duree = K.duree(K.minutesEntre(v.depart.iso, v.arrivee.iso));
  const coffre = v.coffre.map((c) => `<li>
      <div><span class="lib">${c.libelle}</span><span class="masque" aria-label="masqué">••••••</span></div>
      <button class="copier" type="button" data-copier="Copier" aria-label="Copier ${c.libelle}">
        ${ic('copier', 'ic-copie')}${ic('coche', 'ic-coche')}<span class="etat">Copier</span></button></li>`).join('');
  document.querySelector('[data-ecran="vol"]').innerHTML = `
    <header class="entete-simple revele">
      <p class="etiquette">Réservations</p>
      <h1 class="titre-ecran">${v.sens}</h1>
    </header>
    <article class="billet revele" style="--y-perf: 404px" aria-label="Billet du vol ${v.numero}">
      <div class="haut">
        <div class="ligne-tete"><span class="etiquette">${v.compagnie}</span><span class="num">${v.numero}</span></div>
        <p class="date">${v.date}</p>
      </div>
      <div class="trajet">
        <svg class="fond" viewBox="0 0 ${C.vol.vb.join(' ')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path class="terres" d="${C.vol.terres}"/>
          <path class="arc" d="${C.vol.arc}"/>
          <circle class="point" cx="${C.vol.tlv[0]}" cy="${C.vol.tlv[1]}" r="3"/>
          <circle class="point" cx="${C.vol.mad[0]}" cy="${C.vol.mad[1]}" r="3"/>
        </svg>
        <span class="ville-carte" style="left:${(C.vol.tlv[0] / C.vol.vb[0] * 100).toFixed(1)}%;top:${(C.vol.tlv[1] / C.vol.vb[1] * 100).toFixed(1)}%">Tel Aviv</span>
        <span class="ville-carte" style="left:${(C.vol.mad[0] / C.vol.vb[0] * 100).toFixed(1)}%;top:${(C.vol.mad[1] / C.vol.vb[1] * 100).toFixed(1)}%">Madrid</span>
      </div>
      <div class="codes"><span class="code">${v.depart.code}</span><span class="fleche">${ic('avion')}</span><span class="code">${v.arrivee.code}</span></div>
      <div class="haut">
        <div class="horaires">
          <div><p class="ville">${v.depart.ville}</p><p class="h num">${K.heure(v.depart.heure)}</p><p class="terminal">${v.depart.terminal ?? 'Terminal à confirmer'}</p></div>
          <p class="duree">${duree}<br>direct</p>
          <div><p class="ville">${v.arrivee.ville}</p><p class="h num">${K.heure(v.arrivee.heure)}</p><p class="terminal">${v.arrivee.terminal ?? 'Terminal à confirmer'}</p></div>
        </div>
      </div>
      <div class="perforation" aria-hidden="true"></div>
      <div class="talon">
        ${azulejo()}
        <dl>
          <div><dt>Tarif</dt><dd>${v.tarif}<span>${v.formule}</span></dd></div>
          <div><dt>Bagages</dt><dd>${v.bagages.soute}<span>${v.bagages.cabine}</span></dd></div>
          <div><dt>Enregistrement</dt><dd><span class="etat-ouvert">En ligne, ouvert</span><span>Depuis le 15 décembre, ${K.heure('16:05')}</span></dd></div>
        </dl>
        <a class="bouton" href="https://www.aireuropa.com/" target="_blank" rel="noopener">${ic('siege')}S'enregistrer et choisir sa place</a>
      </div>
    </article>
    <section class="coffre revele" aria-label="Références du Coffre">
      <header>${ic('cadenas')}Dans ton Coffre</header>
      <ul>${coffre}</ul>
    </section>
    <p class="note-coffre revele">Saisies une fois, gardées sur cet iPhone, jamais en ligne.</p>`;
}

// ---------- Écran « Explorer » : la fiche d'un lieu ----------
function rendreLieu() {
  const l = S.lieu;
  const P = C.plan;
  if (!l || !P.lieux) return;
  const hotel = P.lieux.hotel;
  const ici = P.lieux[l.cle];
  // Les deux lieux tiennent dans la bande visible du plan, entre la barre du haut et la fiche.
  const haut = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--haut')) || 0;
  const bande = [haut + 60, haut + 318];
  const [bx, by, bw, bh] = fenetre([hotel, ici], 393 / (bande[1] - bande[0]), 34);
  const k = bw / 393;
  const [vx, vy, vw, vh] = [bx, by - bande[0] * k, bw, (380 + haut) * k];
  const pos = ([x, y]) => `left:${(((x - vx) / vw) * 100).toFixed(2)}%;top:${(((y - vy) / vh) * 100).toFixed(2)}%`;
  const commander = l.commander.map((c) => `<li>${c.plat}${c.note ? `<span>${c.note}</span>` : ''}</li>`).join('');
  document.querySelector('[data-ecran="lieu"]').innerHTML = `
    <div class="fiche-carte">
      <svg viewBox="${vx} ${vy} ${vw} ${vh}" style="width:100%;height:100%;left:0;top:0;transform:none" aria-hidden="true">
        <path class="parc" d="${P.parcs}"/>
        <path class="rue" d="${P.voies}"/><path class="rue" d="${P.service}"/>
        <path class="pietonne" d="${P.pietonnes}"/>
        <path class="majeure" d="${P.majeures}"/>
        ${P.trajets?.[l.cle] ? `<path class="trajet-pied" d="${P.trajets[l.cle]}"/>` : ''}
      </svg>
      <div class="fondu"></div>
      <span class="repere-hotel" style="${pos(hotel)}">${etoile('faite')}</span>
      <span class="etiquette-carte" style="${pos([hotel[0], hotel[1] - 12])}">Ton hôtel</span>
      <span class="repere-lieu" style="${pos(ici)}"></span>
      <div class="barre">
        <a class="rond" href="#" data-vers="aujourdhui" aria-label="Retour">${ic('retour')}</a>
        <button class="rond" type="button" data-partager="${l.nom}" aria-label="Partager">${ic('partager')}</button>
      </div>
    </div>
    <article class="fiche">
      <div class="plaque revele"><small>${l.quartier}</small><b>${l.rue}</b></div>
      <h1 class="revele">${l.nom}</h1>
      <p class="genre revele">${l.genre}</p>
      <p class="verif revele">${ic(l.verifie ? 'verifie' : 'aconfirmer')}${l.verifie ? `Vérifié le ${l.source.date}` : 'À confirmer'}</p>
      <div class="reperes revele">
        <div><b class="num">${l.distance.minutes}<small style="font-size:14px"> min</small></b><span>à pied de l'hôtel</span></div>
        <div><b class="num">${l.distance.km}</b><span>kilomètre</span></div>
        <div><b>${l.prix}</b><span>${l.prixDetail}</span></div>
      </div>
      <section class="bloc revele"><h2>Pourquoi y aller</h2><p>${l.pourquoi}</p></section>
      <section class="bloc revele"><h2>Quoi commander</h2><ul class="commande">${commander}</ul></section>
      <section class="bloc revele"><h2>Horaires</h2><p class="horaire-jour"><span>Ce jeudi 17 décembre</span><b class="num">${l.horaires.heures}</b></p></section>
      <a class="bouton revele" href="${l.maps}" target="_blank" rel="noopener">${ic('itineraire')}Y aller avec Google Maps</a>
      <button class="bouton secondaire revele" type="button" data-favori aria-pressed="false">${ic('favori')}<span class="etat">Ajouter aux favoris</span></button>
      <p class="source revele">Source : ${l.source.nom}, ${l.source.date}. Adresse : ${l.adresse}.</p>
    </article>`;
}

// ---------- Mouvement ----------
window.PISTE = {
  // Changement d'onglet : l'ancien écran s'efface dans un léger flou, le nouveau se révèle.
  async transition(ancien, nouveau) {
    if (!ancien || K.reduit) return;
    const sortie = ancien.animate(
      [{ opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(6px)' }],
      { duration: 220, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' },
    );
    await sortie.finished;
    sortie.cancel();
  },
  entree(ecran, { premiere }) {
    const elements = [...ecran.querySelectorAll('.revele')];
    elements.forEach((el, i) => { el.classList.remove('vu'); el.style.setProperty('--d', `${Math.min(i, 8) * 70}ms`); });
    requestAnimationFrame(() => requestAnimationFrame(() => elements.forEach((el) => el.classList.add('vu'))));
    if (premiere && ecran.dataset.ecran === 'aujourdhui') allumer(ecran);
  },
};

// L'allumage : de gauche à droite, une ampoule toutes les 60 ms, puis plus rien ne bouge.
function allumer(ecran) {
  const ampoules = [...ecran.querySelectorAll('.ampoule')].sort((a, b) =>
    a.transform.baseVal[0].matrix.e - b.transform.baseVal[0].matrix.e);
  if (K.reduit) { ampoules.forEach((a) => a.classList.add('allumee')); return; }
  ampoules.forEach((a, i) => setTimeout(() => a.classList.add('allumee'), 260 + i * 60));
}

K.demarrer(() => {
  rendreAujourdhui();
  rendreVol();
  rendreLieu();
  if (K.fige) document.querySelectorAll('.ampoule').forEach((a) => a.classList.add('allumee'));
});
