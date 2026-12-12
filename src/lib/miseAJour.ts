// La mise à jour de l'app, sans que Victor ait à la fermer puis la rouvrir deux fois.
// Au retour dans l'app (et toutes les 30 min quand elle est devant lui), on demande s'il existe une nouvelle version ;
// le service worker la télécharge et prend la main. L'app se recharge alors au premier moment sans risque : quand
// elle passe en arrière-plan, sans saisie en cours ni feuille ouverte. Jamais sous ses yeux : un billet montré à
// l'entrée d'une soirée ne doit pas se fermer tout seul.

interface Outils {
  sw: Pick<ServiceWorkerContainer, 'controller' | 'addEventListener' | 'removeEventListener' | 'getRegistration'>;
  recharger: () => void;
  /** L'heure (remplaçable pour les essais). */
  maintenant?: () => number;
}

const ENTRE_DEUX_DEMANDES = 10 * 60_000;

// Une nouvelle version a pris la main pendant que l'app tournait : les morceaux de l'ancienne n'existent plus.
let remplacee = false;
/** Vrai dès qu'une nouvelle version a pris la main : l'app passera sur elle au premier moment sans risque. */
export const versionRemplacee = () => remplacee;

export function installerMiseAJour({ sw, recharger, maintenant = Date.now }: Outils): () => void {
  // À la première visite, le service worker prend la main pour la première fois : ce n'est pas une nouvelle version.
  let uneVersionTournait = Boolean(sw.controller);
  let enAttente = false;
  let derniereDemande = -Infinity;

  const sansRisque = () =>
    document.visibilityState === 'hidden'
    && !(document.activeElement instanceof HTMLElement && document.activeElement.matches('input, textarea, select'))
    && !document.querySelector('[role="dialog"][aria-modal="true"]');
  const appliquer = () => {
    if (!enAttente || !sansRisque()) return;
    enAttente = false;
    recharger();
  };
  const demander = () => {
    if (document.visibilityState !== 'visible' || maintenant() - derniereDemande < ENTRE_DEUX_DEMANDES) return;
    derniereDemande = maintenant();
    void sw.getRegistration().then((r) => r?.update()).catch(() => undefined);
  };
  const nouvelleVersion = () => {
    if (!uneVersionTournait) { uneVersionTournait = true; return; }
    remplacee = true;
    enAttente = true;
    appliquer();
  };
  const visibilite = () => { appliquer(); demander(); };

  sw.addEventListener('controllerchange', nouvelleVersion);
  document.addEventListener('visibilitychange', visibilite);
  const minuteur = window.setInterval(demander, 30 * 60_000);
  return () => {
    sw.removeEventListener('controllerchange', nouvelleVersion);
    document.removeEventListener('visibilitychange', visibilite);
    clearInterval(minuteur);
  };
}
