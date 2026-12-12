// « Billets » : captures de QR code et PDF (YASS, musées…) gardés sur cet iPhone, à montrer même sans réseau.
// Ouvert en grand sur fond blanc (lisible par les lecteurs de QR code), l'écran reste allumé tant qu'il est affiché.
import { useEffect, useRef, useState } from 'react';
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

type Verrou = { release: () => Promise<void>; addEventListener: (type: 'release', f: () => void) => void };

/** L'écran reste allumé tant que le billet est montré (si l'iPhone le permet). L'iPhone relâche ce verrou
 *  quand l'app passe en arrière-plan : on le redemande au retour, pour montrer le QR code à l'entrée. */
function useEcranAllume() {
  useEffect(() => {
    const nav = navigator as Navigator & { wakeLock?: { request: (t: 'screen') => Promise<Verrou> } };
    if (!nav.wakeLock) return;
    let verrou: Verrou | null = null;
    let enCours = false;
    let fini = false;
    const demander = () => {
      if (fini || enCours || verrou || document.visibilityState !== 'visible') return;
      enCours = true;
      nav.wakeLock!.request('screen')
        .then((v) => {
          // Feuille déjà fermée pendant la demande : on rend aussitôt le verrou (sinon l'écran ne s'éteindrait plus).
          if (fini) { void v.release().catch(() => undefined); return; }
          verrou = v;
          v.addEventListener('release', () => { if (verrou === v) verrou = null; });
        })
        .catch(() => undefined)
        .finally(() => { enCours = false; });
    };
    demander();
    document.addEventListener('visibilitychange', demander);
    return () => {
      fini = true;
      document.removeEventListener('visibilitychange', demander);
      void verrou?.release().catch(() => undefined);
    };
  }, []);
}

function VueBillet({ billet, onRetire }: { billet: BilletGarde; onRetire: () => void }) {
  const url = useAdresse(billet);
  const [nom, setNom] = useState(billet.nom);
  const [confirmer, setConfirmer] = useState(false);
  useEcranAllume();
  // Le nom se garde à la sortie du champ, mais aussi quand la feuille se ferme et quand l'app passe en
  // arrière-plan (l'iPhone peut alors la fermer) : il n'est jamais perdu, même sans toucher « OK ».
  const dernier = useRef({ billet, nom, garde: billet.nom, retire: false });
  dernier.current.billet = billet;
  dernier.current.nom = nom;
  const garderNom = () => {
    const d = dernier.current;
    const n = d.nom.trim();
    if (d.retire || n === d.garde) return;
    d.garde = n;
    void renommerBillet(d.billet, n);
  };
  const garder = useRef(garderNom);
  garder.current = garderNom;
  useEffect(() => {
    const cache = () => { if (document.visibilityState === 'hidden') garder.current(); };
    document.addEventListener('visibilitychange', cache);
    return () => { document.removeEventListener('visibilitychange', cache); garder.current(); };
  }, []);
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
          <button type="button" onClick={() => { dernier.current.retire = true; void retirerBillet(billet.id).then(onRetire); }} className={`${bouton} bg-danger text-white`}>Oui, retirer</button>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirmer(true)} className={`${bouton} mt-3 w-full text-danger`}><Trash2 aria-hidden size={18} /> Retirer ce billet</button>
      )}
    </div>
  );
}
