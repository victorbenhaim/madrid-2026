import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

// Thème : celui de l'iPhone, et il suit ses changements. ?theme=clair|sombre le force (captures).
const params = new URLSearchParams(location.search);
const force = params.get('theme');
const systeme = matchMedia('(prefers-color-scheme: dark)');
const poserTheme = () => {
  document.documentElement.dataset.theme = force === 'clair' || force === 'sombre' ? force : systeme.matches ? 'sombre' : 'clair';
};
poserTheme();
systeme.addEventListener('change', poserTheme);
// Mode capture : un iPhone 15 Pro simulé (zones de sécurité), seulement pour les outils de vérification.
if (params.get('cadre') === '1') document.documentElement.classList.add('cadre');
// Mode capture : tout est posé dans son état final, sans animation d'entrée.
if (params.get('fige') === '1') document.documentElement.classList.add('fige');

// Une fois l'app affichée et au calme : garder le plan du centre pour le hors ligne.
if (!params.has('cadre')) {
  const plusTard = (f: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(f) : setTimeout(f, 4000));
  addEventListener('load', () => plusTard(() => {
    void import('./lib/horsLigne').then((m) => m.preparerHorsLigne());
    // Le taux euro-shekel du jour, gardé pour le convertisseur sans réseau.
    void import('./lib/taux').then((m) => m.rafraichirTaux());
  }));
}

createRoot(document.getElementById('racine')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
