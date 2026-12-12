// Une barrière d'erreur : si un écran (ou le plan) ne peut pas s'afficher, le reste de l'app tient debout.
// Cas connu : l'app se met à jour pendant qu'elle est ouverte, et l'ancienne version demande un morceau
// (un écran, le plan) que la nouvelle a effacé. On recharge alors l'app une fois, d'elle-même, sur la nouvelle version.
import { Component, type ReactNode } from 'react';

const CLE = 'madrid26.rechargement';

/** L'erreur d'un morceau de l'app introuvable (Safari, Chrome, Firefox, et le préchargement de Vite). */
export const morceauManquant = (e: unknown) =>
  /Importing a module script failed|dynamically imported module|Unable to preload CSS/i.test(e instanceof Error ? e.message : String(e));

// Une page qu'on quitte coupe ses téléchargements en cours : ce n'est pas un morceau manquant, et la recharger
// détournerait la navigation demandée (un lien ouvert dans Safari pendant que le plan arrive, par exemple).
let enPartance = false;
addEventListener('beforeunload', () => { enPartance = true; });
addEventListener('pageshow', () => { enPartance = false; }); // revenue par « Précédent »

/** Recharge l'app, sauf si elle vient déjà de le faire (pas de boucle si le morceau manque toujours) ou si on la quitte. */
export function rechargerUneFois(): boolean {
  if (enPartance) return false;
  try {
    if (Date.now() - Number(sessionStorage.getItem(CLE) ?? 0) < 15_000) return false;
    sessionStorage.setItem(CLE, String(Date.now()));
  } catch {
    return false; // sans mémoire de séance, impossible d'éviter une boucle : on laisse le bouton
  }
  location.reload();
  return true;
}

export class Barriere extends Component<{ children: ReactNode; repli?: ReactNode }, { tombe: boolean }> {
  override state = { tombe: false };

  static getDerivedStateFromError() {
    return { tombe: true };
  }

  override componentDidCatch(erreur: unknown) {
    if (morceauManquant(erreur)) rechargerUneFois();
  }

  override render() {
    if (!this.state.tombe) return this.props.children;
    if (this.props.repli !== undefined) return this.props.repli;
    return (
      <div className="mx-[var(--marge)] mt-16 text-center">
        <p className="text-corps font-semibold">Cet écran n’a pas pu s’ouvrir</p>
        <button type="button" onClick={() => location.reload()}
          className="mt-4 inline-flex min-h-11 items-center rounded-bouton bg-ligne-fonce px-4 text-legende font-semibold text-white">
          Recharger l’app
        </button>
      </div>
    );
  }
}
