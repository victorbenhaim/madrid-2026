// « Billets » : captures de QR code et PDF (YASS, musées…) gardés sur cet iPhone, à montrer même sans réseau.
// Ouvert en grand sur fond blanc (lisible par les lecteurs de QR code), l'écran reste allumé tant qu'il est affiché.
import { useEffect, useState } from 'react';
import { ChevronRight, Plus, Ticket, Trash2 } from 'lucide-react';
import { Feuille } from './Feuille';
import { ajouterBillets, renommerBillet, retirerBillet, useBillets, type BilletGarde } from '../lib/billets';

const ligne = '[&+&]:shadow-[inset_0_1px_0_var(--filet)]';

/** Adresse locale du fichier, créée et libérée avec l'affichage (sûr en mode strict de React). */
function useAdresse(b: BilletGarde): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const u = URL.createObjectURL(new Blob([b.donnees], { type: b.type }));
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [b]);
  return url;
}

export function Billets() {
  const { billets, indisponible } = useBillets();
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [echec, setEchec] = useState(false);
  const choisi = billets?.find((b) => b.id === ouvert) ?? null;
  const ajouter = async (champ: HTMLInputElement) => {
    const fichiers = [...(champ.files ?? [])];
    champ.value = '';
    if (!fichiers.length) return;
    try {
      await ajouterBillets(fichiers);
      setEchec(false);
    } catch {
      setEchec(true);
    }
  };
  return (
    <section>
      <h2 className="mb-2 ml-1 flex items-center gap-1.5 text-note font-semibold text-encre-2"><Ticket aria-hidden size={15} strokeWidth={2} /> Billets</h2>
      <div className="overflow-hidden rounded-liste bg-surface shadow-carte">
        {billets?.map((b) => <LigneBillet key={b.id} billet={b} onOuvrir={() => setOuvert(b.id)} />)}
        <label className={`flex min-h-[52px] cursor-pointer items-center gap-3 px-4 text-corps font-semibold text-ligne-texte has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 ${ligne}`}>
          <Plus aria-hidden size={20} strokeWidth={2.2} /> Ajouter une capture ou un PDF
          <input type="file" accept="image/*,application/pdf" multiple className="sr-only" onChange={(e) => void ajouter(e.currentTarget)} />
        </label>
      </div>
      <p className="mx-1 mt-2 text-note text-encre-2">
        {echec || indisponible
          ? 'Impossible de garder ce fichier ici. Ouvre l’app depuis l’écran d’accueil, hors navigation privée.'
          : 'Le QR code de la YASS ou d’un musée : il reste sur cet iPhone et s’ouvre sans réseau.'}
      </p>
      <Feuille ouverte={!!choisi} onFermer={() => setOuvert(null)} titre={choisi?.nom || 'Billet'}>
        {choisi ? <VueBillet key={choisi.id} billet={choisi} onRetire={() => setOuvert(null)} /> : null}
      </Feuille>
    </section>
  );
}

function LigneBillet({ billet, onOuvrir }: { billet: BilletGarde; onOuvrir: () => void }) {
  const url = useAdresse(billet);
  const pdf = billet.type === 'application/pdf';
  return (
    <button type="button" onClick={onOuvrir} className={`flex min-h-[64px] w-full items-center gap-3 px-4 py-2 text-left ${ligne}`}>
      <span className="h-12 w-12 shrink-0 overflow-hidden rounded-[9px] bg-white shadow-[inset_0_0_0_1px_var(--filet)]">
        {url ? <img src={url} alt="" className="h-full w-full object-cover object-top" /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-corps font-semibold ${billet.nom ? '' : 'text-encre-2'}`}>{billet.nom || 'À nommer'}</span>
        <span className="block text-note text-encre-2">{pdf ? 'PDF' : 'Image'}</span>
      </span>
      <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
    </button>
  );
}

function VueBillet({ billet, onRetire }: { billet: BilletGarde; onRetire: () => void }) {
  const url = useAdresse(billet);
  const [nom, setNom] = useState(billet.nom);
  const [confirmer, setConfirmer] = useState(false);
  // Écran allumé pendant qu'on montre le billet à l'entrée (si l'iPhone le permet).
  useEffect(() => {
    let verrou: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<{ release: () => Promise<void> }> } };
    nav.wakeLock?.request('screen').then((v) => { verrou = v; }).catch(() => undefined);
    return () => { void verrou?.release().catch(() => undefined); };
  }, []);
  const garderNom = () => { if (nom.trim() !== billet.nom) void renommerBillet(billet, nom.trim()); };
  const bouton = 'flex min-h-[50px] items-center justify-center gap-2 rounded-bouton text-legende font-semibold';
  return (
    <div className="pb-1">
      <div className="mt-2 overflow-hidden rounded-[14px] bg-white shadow-[inset_0_0_0_1px_var(--filet)]">
        {url ? <img src={url} alt={nom ? `Billet ${nom}` : 'Billet'} className="mx-auto block max-h-[60dvh] w-full object-contain" /> : <div className="h-[40dvh]" />}
      </div>
      <label className="mt-4 block">
        <span className="ml-1 text-note font-semibold text-encre-2">Nom</span>
        <input value={nom} onChange={(e) => setNom(e.target.value)} onBlur={garderNom} enterKeyHint="done" placeholder="YASS, Prado…"
          onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur(); }}
          className="mt-1 w-full rounded-[12px] bg-surface-2 px-3.5 py-3 text-corps outline-none shadow-[inset_0_0_0_1px_var(--filet)] placeholder:text-encre-3" />
      </label>
      {confirmer ? (
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button type="button" onClick={() => setConfirmer(false)} className={`${bouton} bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)]`}>Garder</button>
          <button type="button" onClick={() => { void retirerBillet(billet.id).then(onRetire); }} className={`${bouton} bg-danger text-white`}>Oui, retirer</button>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirmer(true)} className={`${bouton} mt-3 w-full text-danger`}><Trash2 aria-hidden size={18} /> Retirer ce billet</button>
      )}
    </div>
  );
}
