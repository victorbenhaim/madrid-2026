// Copier une référence dans le presse-papiers (geste de l'utilisateur requis sur iPhone).
export async function copier(texte: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    // Repli pour les navigateurs qui refusent l'API : un champ caché, sélectionné puis copié.
    try {
      const champ = document.createElement('textarea');
      champ.value = texte;
      champ.setAttribute('readonly', '');
      champ.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
      document.body.append(champ);
      champ.select();
      const ok = document.execCommand('copy');
      champ.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
