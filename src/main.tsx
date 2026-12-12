import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { rechargerUneFois } from './components/Barriere';
import { installerMiseAJour, versionRemplacee } from './lib/miseAJour';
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

// Après une mise à jour, l'ancienne version peut demander un morceau qui n'existe plus : on recharge une fois.
// Sauf si la nouvelle version a déjà pris la main : l'app passera sur elle quand il la quittera (miseAJour), et un
// préchargement de fond ne doit pas la recharger sous ses yeux. Un écran qu'il ouvre, lui, tombe dans sa Barriere.
addEventListener('vite:preloadError', (e) => { if (!versionRemplacee() && rechargerUneFois()) e.preventDefault(); });
// Les nouvelles versions s'installent seules, au premier moment sans risque (voir src/lib/miseAJour.ts).
if (!import.meta.env.DEV && 'serviceWorker' in navigator) installerMiseAJour({ sw: navigator.serviceWorker, recharger: () => location.reload() });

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
