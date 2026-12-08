// Outils communs aux trois maquettes. Chargé dans <head> : il pose le thème et le cadre
// avant le premier affichage (pas de flash), puis branche onglets, icônes et petites interactions.
(() => {
  const params = new URLSearchParams(location.search);
  const html = document.documentElement;
  const sombreSysteme = matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = params.get('theme') ?? (sombreSysteme ? 'sombre' : 'clair');
  html.dataset.theme = theme === 'clair' ? 'clair' : 'sombre';
  if (params.get('cadre') === '1') html.classList.add('cadre');
  if (params.get('fige') === '1') html.classList.add('fige');

  const K = {
    params,
    fige: params.get('fige') === '1',
    get reduit() { return matchMedia('(prefers-reduced-motion: reduce)').matches; },
    attendre: (ms) => new Promise((r) => setTimeout(r, ms)),

    // « 16:05 » → « 16 h 05 » ; « 0:30 » → « 0 h 30 » (espaces insécables).
    heure(hhmm) {
      const [h, m] = hhmm.split(':').map(Number);
      return `${h} h ${String(m).padStart(2, '0')}`;
    },
    duree(minutes) {
      const h = Math.floor(minutes / 60);
      const m = minutes % 60;
      return h ? `${h} h ${String(m).padStart(2, '0')}` : `${m} min`;
    },
    minutesEntre(a, b) { return Math.round((new Date(b) - new Date(a)) / 60000); },

    icone(nom, classe = '') {
      const jeu = html.dataset.jeu ?? 'a';
      const svg = window.ICONES?.[jeu]?.[nom];
      if (!svg) { console.warn('icône absente', jeu, nom); return ''; }
      return svg.replace('<svg', `<svg aria-hidden="true" focusable="false" class="ic ${classe}"`);
    },
    monterIcones(racine = document) {
      racine.querySelectorAll('[data-icone]').forEach((el) => {
        el.outerHTML = K.icone(el.dataset.icone, el.className);
      });
    },

    // Les écrans de la maquette. La piste peut fournir window.PISTE.transition(ancien, nouveau).
    ecranActuel: null,
    async montrer(nom, { anime = true } = {}) {
      const nouveau = document.querySelector(`.ecran[data-ecran="${nom}"]`);
      if (!nouveau || nouveau === K.ecranActuel) return;
      const ancien = K.ecranActuel;
      K.ecranActuel = nouveau;
      document.querySelectorAll('[data-vers]').forEach((b) => {
        const actif = b.dataset.vers === nom;
        b.classList.toggle('actif', actif);
        if (actif) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      });
      nouveau.classList.add('actif');
      nouveau.scrollTop = 0;
      html.dataset.ecran = nom;
      const p = window.PISTE;
      if (anime && !K.fige && p?.transition) await p.transition(ancien, nouveau);
      if (ancien) ancien.classList.remove('actif');
      if (!K.fige) p?.entree?.(nouveau, { premiere: !ancien });
    },

    barreEtat() {
      const barre = document.createElement('div');
      barre.className = 'barre-etat';
      barre.setAttribute('aria-hidden', 'true');
      barre.innerHTML = `<span class="num">9:41</span><span class="ile"></span>
        <span class="systeme">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.1-1.1A10 10 0 0 0 8 1 10 10 0 0 0 .9 3.9L2 5C3.6 3.5 5.7 2.6 8 2.6Zm0 3.2c1.4 0 2.7.5 3.7 1.4l1.1-1.1A6.8 6.8 0 0 0 8 4.2c-1.8 0-3.5.7-4.8 1.9l1.1 1.1c1-.9 2.3-1.4 3.7-1.4Zm0 3.2c-.6 0-1.1.2-1.5.6L8 11.1l1.5-1.5C9.1 9.2 8.6 9 8 9Z"/></svg>
          <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity=".4"/></svg>
        </span>`;
      const indicateur = document.createElement('div');
      indicateur.className = 'indicateur';
      document.body.append(barre, indicateur);
    },

    // Petites interactions communes : copier une référence, garder un lieu en favori.
    brancher() {
      document.addEventListener('click', async (e) => {
        const vers = e.target.closest('[data-vers]');
        if (vers) { e.preventDefault(); K.montrer(vers.dataset.vers); return; }
        const copier = e.target.closest('[data-copier]');
        if (copier) {
          e.preventDefault();
          copier.classList.add('copie');
          copier.querySelector('.etat')?.replaceChildren(document.createTextNode('Copié'));
          clearTimeout(copier._minuteur);
          copier._minuteur = setTimeout(() => {
            copier.classList.remove('copie');
            copier.querySelector('.etat')?.replaceChildren(document.createTextNode(copier.dataset.copier));
          }, 1600);
          return;
        }
        const partager = e.target.closest('[data-partager]');
        if (partager) {
          e.preventDefault();
          if (navigator.share) navigator.share({ title: partager.dataset.partager, url: location.href }).catch(() => {});
          return;
        }
        const favori = e.target.closest('[data-favori]');
        if (favori) {
          e.preventDefault();
          const actif = favori.getAttribute('aria-pressed') !== 'true';
          favori.setAttribute('aria-pressed', String(actif));
          favori.querySelector('.etat')?.replaceChildren(document.createTextNode(actif ? 'Dans tes favoris' : 'Ajouter aux favoris'));
        }
      });
    },

    demarrer(rendu) {
      const lancer = () => {
        rendu?.();
        K.monterIcones();
        if (html.classList.contains('cadre')) K.barreEtat();
        K.brancher();
        K.montrer(params.get('ecran') ?? 'aujourdhui', { anime: false });
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
      else lancer();
    },
  };
  window.K = K;
})();
