// Barre d'état d'iPhone dessinée seulement en mode capture (?cadre=1) : l'heure, l'île, le réseau, la batterie.
export function BarreEtat() {
  if (!document.documentElement.classList.contains('cadre')) return null;
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-[54px] items-center justify-between pl-[50px] pr-[34px] pt-1.5 text-[17px] font-semibold tracking-[-0.01em] text-encre">
        <span className="num">9:41</span>
        <span className="absolute left-1/2 top-[11px] h-[37px] w-[126px] -translate-x-1/2 rounded-[20px] bg-black" />
        <span className="flex items-center gap-1.5">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.6c2.3 0 4.4.9 6 2.4l1.1-1.1A10 10 0 0 0 8 1 10 10 0 0 0 .9 3.9L2 5C3.6 3.5 5.7 2.6 8 2.6Zm0 3.2c1.4 0 2.7.5 3.7 1.4l1.1-1.1A6.8 6.8 0 0 0 8 4.2c-1.8 0-3.5.7-4.8 1.9l1.1 1.1c1-.9 2.3-1.4 3.7-1.4Zm0 3.2c-.6 0-1.1.2-1.5.6L8 11.1l1.5-1.5C9.1 9.2 8.6 9 8 9Z" /></svg>
          <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.5" stroke="currentColor" opacity=".4" /><rect x="2" y="2" width="20" height="9" rx="2" fill="currentColor" /><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" opacity=".4" /></svg>
        </span>
      </div>
      <div aria-hidden className="pointer-events-none fixed bottom-2 left-1/2 z-50 h-[5px] w-[139px] -translate-x-1/2 rounded-[3px] bg-encre" />
    </>
  );
}
