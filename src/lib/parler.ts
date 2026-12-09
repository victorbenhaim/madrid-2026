// Faire entendre une phrase en espagnol d'Espagne avec une voix de l'iPhone (elle marche sans réseau).
export const peutParler = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

export function parler(texte: string): void {
  if (!peutParler) return;
  const s = window.speechSynthesis;
  s.cancel();
  const u = new SpeechSynthesisUtterance(texte);
  u.lang = 'es-ES';
  const voix = s.getVoices();
  const espagnole = voix.find((v) => v.lang === 'es-ES' && v.localService) ?? voix.find((v) => v.lang === 'es-ES') ?? voix.find((v) => v.lang.startsWith('es'));
  if (espagnole) u.voice = espagnole;
  u.rate = 0.92;
  s.speak(u);
}
