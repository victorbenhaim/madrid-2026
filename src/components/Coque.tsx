// La coque de l'app : les six écrans restent montés (le plan d'Explorer ne se recharge pas, chaque écran
// garde sa position de défilement), un seul est visible. La barre d'onglets reste en bas, toujours.
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { Sunrise, Route, Compass, ShoppingBag, Ticket, Lightbulb, type LucideIcon } from 'lucide-react';
import { ContexteEntree } from './Revele';
import { Barriere } from './Barriere';
import { ContexteCalque } from './Feuille';
import { BarreEtat } from './BarreEtat';
import { useMaintenant } from '../lib/maintenant';
import { phase } from '../lib/temps';
import { Aujourdhui } from '../ecrans/Aujourdhui';
import { versionRemplacee } from '../lib/miseAJour';
import { useSynchroNotifs } from './NotifsVoyage';
// Seul « Aujourd'hui » part avec l'app ; les autres écrans se chargent à leur première ouverture
// (ils sont tout de même gardés hors ligne par le service worker dès la première visite).
const Programme = lazy(() => import('../ecrans/Programme').then((m) => ({ default: m.Programme })));
// Développement seulement : ?maquette=a|b|c remplace Aujourd'hui par une maquette de la signature Línea.
const MAQUETTE = import.meta.env.DEV && new URLSearchParams(location.search).has('maquette');
// ?maquette=shopping-a|b|c|fiche : les maquettes de l'onglet Shopping (15/12), à la place d'Aujourd'hui.
const MAQUETTE_SHOPPING = MAQUETTE && (new URLSearchParams(location.search).get('maquette') ?? '').startsWith('shopping');
const Maquettes = import.meta.env.DEV ? lazy(() => import('../maquettes/Maquettes').then((m) => ({ default: m.Maquettes }))) : null;
const MaquettesShopping = import.meta.env.DEV ? lazy(() => import('../maquettes/MaquettesShopping').then((m) => ({ default: m.MaquettesShopping }))) : null;
const Explorer = lazy(() => import('../ecrans/Explorer').then((m) => ({ default: m.Explorer })));
const Shopping = lazy(() => import('../ecrans/Shopping').then((m) => ({ default: m.Shopping })));
const Reservations = lazy(() => import('../ecrans/Reservations').then((m) => ({ default: m.Reservations })));
const Conseils = lazy(() => import('../ecrans/Conseils').then((m) => ({ default: m.Conseils })));

export type Onglet = 'aujourdhui' | 'programme' | 'explorer' | 'shopping' | 'reservations' | 'conseils';

const ONGLETS: { id: Onglet; racine: string; nom: string; Icone: LucideIcon; Ecran: ComponentType<{ actif: boolean }> }[] = [
  { id: 'aujourdhui', racine: '/', nom: "Aujourd'hui", Icone: Sunrise, Ecran: MAQUETTE_SHOPPING && MaquettesShopping ? MaquettesShopping : MAQUETTE && Maquettes ? Maquettes : Aujourdhui },
  { id: 'programme', racine: '/programme', nom: 'Programme', Icone: Route, Ecran: Programme },
  { id: 'explorer', racine: '/explorer', nom: 'Explorer', Icone: Compass, Ecran: Explorer },
  // Sa demande du 15/12 : le shopping a son onglet, avec ses marques en logos.
  { id: 'shopping', racine: '/shopping', nom: 'Shopping', Icone: ShoppingBag, Ecran: Shopping },
  { id: 'reservations', racine: '/reservations', nom: 'Réservations', Icone: Ticket, Ecran: Reservations },
  { id: 'conseils', racine: '/conseils', nom: 'Conseils', Icone: Lightbulb, Ecran: Conseils },
];

export function ongletDe(chemin: string): Onglet {
  const premier = chemin.split('/')[1] ?? '';
  return (ONGLETS.find((o) => o.racine === `/${premier}`)?.id ?? 'aujourdhui');
}

export function Coque() {
  useSynchroNotifs();
  const { pathname } = useLocation();
  const naviguer = useNavigate();
  const actif = ongletDe(pathname);
  const reduit = useReducedMotion();
  const maintenant = useMaintenant();
  const p = phase(maintenant);
  // La couleur du jour en cours habille toute l'app (le Programme la change pour le jour affiché).
  const jourCouleur = p.nom === 'pendant' ? p.jour : p.nom === 'avant' ? 1 : 6;
  // Dernière adresse vue dans chaque onglet : y revenir retrouve l'écran tel qu'on l'a laissé.
  const dernieres = useRef<Record<Onglet, string>>({ aujourdhui: '/', programme: '/programme', explorer: '/explorer', shopping: '/shopping', reservations: '/reservations', conseils: '/conseils' });
  const [ouverts, setOuverts] = useState<Set<Onglet>>(() => new Set([actif]));
  // Le calque où s'affichent les feuilles : la coque elle-même (elle porte la couleur du jour).
  const [calque, setCalque] = useState<HTMLDivElement | null>(null);
  const sections = useRef<Partial<Record<Onglet, HTMLElement | null>>>({});

  // Un nouveau jour : l'onglet Programme rouvre sur le jour même, plus sur le jour regardé la veille.
  // (Déclaré avant l'effet suivant : à l'ouverture, une adresse #/programme/4 reste retenue.)
  const cleJour = p.nom === 'pendant' ? `jour-${p.jour}` : p.nom;
  useEffect(() => { dernieres.current.programme = '/programme'; }, [cleJour]);

  useEffect(() => {
    dernieres.current[actif] = pathname;
    setOuverts((s) => (s.has(actif) ? s : new Set(s).add(actif)));
  }, [actif, pathname]);

  // Une autre page dans le même onglet (un sujet de Conseils, un autre jour du Programme) s'ouvre en haut,
  // pas à la hauteur où l'on lisait la précédente. Avant l'affichage : rien ne saute.
  const cheminVu = useRef(pathname);
  useLayoutEffect(() => {
    const avant = cheminVu.current;
    cheminVu.current = pathname;
    if (avant !== pathname && ongletDe(avant) === actif) sections.current[actif]?.scrollTo({ top: 0 });
  }, [pathname, actif]);

  const toucher = (o: (typeof ONGLETS)[number]) => {
    if (o.id === actif) {
      // Toucher l'onglet déjà ouvert : retour à sa racine, en haut.
      sections.current[o.id]?.scrollTo({ top: 0, behavior: reduit ? 'auto' : 'smooth' });
      if (pathname !== o.racine) naviguer(o.racine);
      return;
    }
    naviguer(dernieres.current[o.id]);
  };

  // Clavier ouvert : la barre d'onglets se cache (sinon iOS la remonte entre le texte et le clavier).
  // Elle revient quand plus aucun champ n'a le focus. Un champ retiré de la page pendant la saisie (le budget
  // validé par « OK ») ne prévient pas : tant que le clavier est ouvert, on surveille aussi les changements de la page.
  useEffect(() => {
    const racine = document.documentElement;
    const champ = (t: EventTarget | null) => t instanceof HTMLElement && t.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=button]), textarea, select');
    const verifier = () => { if (!champ(document.activeElement)) { delete racine.dataset.clavier; changements.disconnect(); } };
    const changements = new MutationObserver(verifier);
    const entre = (e: FocusEvent) => {
      if (!champ(e.target)) return;
      racine.dataset.clavier = '1';
      changements.observe(document.body, { childList: true, subtree: true });
    };
    const sort = () => { setTimeout(verifier, 60); };
    document.addEventListener('focusin', entre);
    document.addEventListener('focusout', sort);
    return () => { document.removeEventListener('focusin', entre); document.removeEventListener('focusout', sort); changements.disconnect(); };
  }, []);
  // Les autres écrans se chargent d'avance, pour que leur premier passage ne soit plus blanc. Pas pendant
  // l'ouverture : lancé tout de suite, ce préchargement (le plan d'Explorer pèse lourd) retardait l'affichage
  // d'une seconde (Lighthouse 97 → 88). On attend la fin du chargement, puis 6 s, puis un moment calme.
  useEffect(() => {
    const precharger = () => {
      // Une nouvelle version a pris la main entre-temps : elle a effacé les morceaux de celle-ci (essai réel,
      // outils/eprouver-mise-a-jour.mjs : le préchargement échouait et l'app se rechargeait sous ses yeux).
      if (versionRemplacee()) return;
      for (const morceau of [import('../ecrans/Programme'), import('../ecrans/Conseils'), import('../ecrans/Reservations'), import('../ecrans/Explorer')]) {
        morceau.catch(() => undefined); // d'avance seulement : un échec ici n'empêche rien
      }
    };
    let minuteur = 0;
    const apresChargement = () => {
      minuteur = window.setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(precharger) : precharger()), 6000);
    };
    if (document.readyState === 'complete') apresChargement(); else window.addEventListener('load', apresChargement, { once: true });
    return () => { window.removeEventListener('load', apresChargement); clearTimeout(minuteur); };
  }, []);

  return (
    <div ref={setCalque} className="relative h-dvh overflow-hidden isolate bg-fond" data-jour={jourCouleur}>
      <ContexteCalque.Provider value={calque}>
        <BarreEtat />
        {ONGLETS.map(({ id, nom, Ecran }) => {
          const visible = id === actif;
          // Un écran jamais ouvert n'est pas monté ; un écran ouvert reste monté et caché.
          if (!ouverts.has(id) && !visible) return null;
          return (
            <motion.section
              key={id}
              ref={(el) => { sections.current[id] = el; }}
              aria-label={nom}
              aria-hidden={!visible}
              inert={!visible}
              className="absolute inset-0 overflow-y-auto overflow-x-clip overscroll-contain [scrollbar-width:none]"
              style={{ paddingTop: 'var(--haut)', paddingBottom: 'calc(var(--onglets) + var(--bas) + 24px)', visibility: visible ? 'visible' : 'hidden' }}
              initial={false}
              animate={{ opacity: visible ? 1 : 0 }}
              transition={{ duration: visible ? 0.18 : 0, ease: [0.16, 1, 0.3, 1] }}
            >
              <ContexteEntree.Provider value={{ jouer: true }}>
                {/* Un écran qui ne peut pas s'afficher ne fait pas tomber les autres, ni la barre d'onglets. */}
                <Barriere>
                  <Suspense fallback={null}>
                    <Ecran actif={visible} />
                  </Suspense>
                </Barriere>
              </ContexteEntree.Provider>
            </motion.section>
          );
        })}

        <nav
          aria-label="Sections"
          className="barre-onglets absolute inset-x-0 bottom-0 z-20 grid px-0.5 pt-1.5"
          // Chaque onglet a au moins la largeur de son nom (« Réservations » fait 64 px), puis une part égale du reste.
          style={{ gridTemplateColumns: `repeat(${ONGLETS.length}, minmax(max-content, 1fr))`, paddingBottom: 'calc(var(--bas) + 2px)', background: 'var(--barre)', boxShadow: 'inset 0 0.5px 0 rgb(120 128 145 / 0.35)' }}
        >
          {ONGLETS.map((o) => {
            const est = o.id === actif;
            return (
              <button
                key={o.id}
                type="button"
                onClick={() => toucher(o)}
                aria-current={est ? 'page' : undefined}
                className={`flex min-h-[50px] flex-col items-center justify-center gap-[3px] px-0.5 text-[length:clamp(9px,2.67vw,10px)] font-medium leading-[1.1] tracking-normal transition-transform duration-150 active:scale-[0.94] ${est ? 'text-ligne-texte' : 'text-encre-3'}`}
              >
                <o.Icone aria-hidden size={25} strokeWidth={est ? 2.2 : 1.8} />
                {o.nom}
              </button>
            );
          })}
        </nav>
      </ContexteCalque.Provider>
    </div>
  );
}
