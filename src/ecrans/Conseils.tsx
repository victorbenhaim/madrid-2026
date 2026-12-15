// Écran « Conseils » : une liste de sujets (façon Réglages d'iOS), chacun ouvre sa page.
// Chaque fait affiche sa source et son statut ; les checklists se cochent et restent sur l'iPhone.
import type { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  ChevronRight, ChevronLeft, PlaneTakeoff, TrainFront, Clock, Receipt, Coins, ShieldAlert, Siren, Languages, Luggage, ListChecks,
  Smartphone, CloudSun, Phone, Check, Banknote, ShoppingBag, CalendarPlus, PiggyBank, Camera, type LucideIcon,
} from 'lucide-react';
import { EnTete } from '../components/EnTete';
import { Revele } from '../components/Revele';
import { PRATIQUE, type Fait } from '../data/pratique';
import { PHRASES, CHECKLIST_VALISE } from '../data/conseils';
import { CHECKLIST_DEPART, APPS_A_PREPARER, type ElementChecklist } from '../data/checklists';
import { useCoches } from '../lib/coches';
import { APPLIS, type Appli } from '../data/applis';
import { Convertisseur } from '../components/Convertisseur';
import { SuiviDetaxe } from '../components/SuiviDetaxe';
import { BoutonEcouter } from '../components/BoutonEcouter';
import { PiedSource } from '../components/PiedSource';
import { NotifsVoyage } from '../components/NotifsVoyage';
import { CREDITS, photo, nomPhoto, lienLicence, type Photo } from '../lib/photos';
import { REPERES } from '../data/reperes';

/** `vers` : un sujet qui a quitté Conseils pour son propre onglet (Shopping, le 15/12) ; la ligne y mène. */
interface Sujet { id: string; titre: string; Icone: LucideIcon; resume: string; vers?: string }
const SUJETS: Sujet[] = [
  { id: 'shopping', titre: 'Shopping', Icone: ShoppingBag, resume: 'Tes marques, ta liste, tes tenues', vers: '/shopping' },
  // Sa demande du 14/12 : dépenser moins en profitant (hors bars et soirées). Les faits viennent de .recherche/economies.json.
  { id: 'economies', titre: 'Économiser', Icone: PiggyBank, resume: 'Transports moins chers, gratuit jour par jour, astuces' },
  { id: 'depart22', titre: 'Le matin du 22', Icone: PlaneTakeoff, resume: 'Réveil, taxi, terminal 1' },
  { id: 'transports', titre: 'Transports', Icone: TrainFront, resume: 'Les applis, le métro, l’aéroport' },
  { id: 'argent', titre: 'Euros et shekels', Icone: Banknote, resume: 'Le convertisseur, même sans réseau' },
  { id: 'rythme', titre: 'Rythme espagnol', Icone: Clock, resume: 'Repas tardifs, magasins, dimanche' },
  { id: 'detaxe', titre: 'Détaxe', Icone: Receipt, resume: 'Tes achats et la marche à suivre' },
  { id: 'pourboires', titre: 'Pourboires', Icone: Coins, resume: 'Facultatifs, quelques euros' },
  { id: 'securite', titre: 'Sécurité', Icone: ShieldAlert, resume: 'Pickpockets à Sol et dans le métro' },
  { id: 'urgences', titre: 'Urgences', Icone: Siren, resume: '112, police, ambassades' },
  { id: 'meteo', titre: 'Le climat en décembre', Icone: CloudSun, resume: 'Normales, coucher du soleil' },
  { id: 'phrases', titre: '30 phrases d’espagnol', Icone: Languages, resume: 'À lire ou à écouter' },
  { id: 'valise', titre: 'La valise', Icone: Luggage, resume: 'Checklist' },
  { id: 'avant', titre: 'Avant le départ', Icone: ListChecks, resume: 'Checklist, rappels du Calendrier, apps' },
  { id: 'installer', titre: 'Installer l’app', Icone: Smartphone, resume: 'Sur l’écran d’accueil de l’iPhone' },
  // Les photos de l'affiche du jour (15/12) : leurs auteurs et leurs licences, comme elles le demandent.
  { id: 'photos', titre: 'Crédits des photos', Icone: Camera, resume: 'Leurs auteurs et leurs licences' },
];

export function Conseils(_: { actif: boolean }) {
  const { pathname } = useLocation();
  const naviguer = useNavigate();
  const id = pathname.split('/')[2];
  const sujet = SUJETS.find((s) => s.id === id);
  if (sujet) return <PageSujet sujet={sujet} onRetour={() => naviguer('/conseils')} />;
  return (
    <div>
      <EnTete titre="Conseils" />
      <Revele i={1} as="section" className="mx-[var(--marge)] mt-4 overflow-hidden rounded-liste bg-surface shadow-carte">
        {SUJETS.map((s) => (
          <button key={s.id} type="button" onClick={() => naviguer(s.vers ?? `/conseils/${s.id}`)}
            className="flex min-h-[60px] w-full items-center gap-3.5 px-4 text-left active:bg-surface-2 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
            <s.Icone aria-hidden size={22} strokeWidth={1.85} className="shrink-0 text-ligne-texte" />
            <span className="min-w-0 flex-1 py-2.5">
              <span className="block text-corps font-semibold">{s.titre}</span>
              <span className="block truncate text-note text-encre-2">{s.resume}</span>
            </span>
            <ChevronRight aria-hidden size={18} className="shrink-0 text-encre-3" />
          </button>
        ))}
      </Revele>
      <p className="mx-[var(--marge)] mt-3 text-note text-encre-2">Faits vérifiés du 8 au 12 décembre 2026 ; chaque page cite ses sources.</p>
    </div>
  );
}

function PageSujet({ sujet, onRetour }: { sujet: Sujet; onRetour: () => void }) {
  let contenu: ReactNode;
  switch (sujet.id) {
    case 'depart22': contenu = <><Matin22 /><Faits faits={PRATIQUE.depart22 ?? []} /></>; break;
    case 'urgences': contenu = <><Numeros /><Faits faits={PRATIQUE.urgences ?? []} /></>; break;
    case 'phrases': contenu = <Phrases />; break;
    case 'transports': contenu = <><Applis /><h2 className="mx-[var(--marge)] mt-7 text-titre-3 font-bold tracking-[-0.02em]">Billets et horaires</h2><Faits faits={PRATIQUE.transports ?? []} /></>; break;
    case 'argent': contenu = <Convertisseur />; break;
    case 'detaxe': contenu = <><SuiviDetaxe /><h2 className="mx-[var(--marge)] text-titre-3 font-bold tracking-[-0.02em]">La marche à suivre</h2><Faits faits={PRATIQUE.detaxe ?? []} /></>; break;
    case 'valise': contenu = <Checklist liste={CHECKLIST_VALISE} />; break;
    case 'avant': contenu = <><Checklist liste={CHECKLIST_DEPART} /><RappelsCalendrier /><NotifsVoyage /><AppsAPreparer /></>; break;
    case 'installer': contenu = <Installer />; break;
    case 'photos': contenu = <CreditsPhotos />; break;
    default: contenu = <Faits faits={PRATIQUE[sujet.id] ?? []} />;
  }
  return (
    <div>
      <div className="px-2 pt-1">
        <button type="button" onClick={onRetour} className="inline-flex min-h-11 items-center gap-0.5 pr-3 text-legende font-semibold text-ligne-texte">
          <ChevronLeft aria-hidden size={22} /> Conseils
        </button>
      </div>
      <EnTete titre={sujet.titre} />
      <Revele i={1} className="mt-4">{contenu}</Revele>
    </div>
  );
}

/** Les photos d'Aujourd'hui (Wikimedia Commons) : chacune avec son auteur, sa page et sa licence. */
function CreditsPhotos() {
  const photos = Object.keys(CREDITS).map(photo).filter((p): p is Photo => Boolean(p))
    .sort((a, b) => nomPhoto(a.cle).localeCompare(nomPhoto(b.cle), 'fr'));
  return (
    <>
      <p className="mx-[var(--marge)] text-legende leading-[1.45] text-encre-2">
        Les photos d’Aujourd’hui viennent de Wikimedia Commons, sous licence libre. Elles sont réduites pour tenir dans l’app, sans autre retouche.
      </p>
      <ul className="mx-[var(--marge)] mt-4 overflow-hidden rounded-liste bg-surface shadow-carte">
        {photos.map((p) => {
          const licence = lienLicence(p.credit.licence);
          return (
            <li key={p.cle} className="flex gap-3 px-4 py-3 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
              <img src={p.url} alt="" loading="lazy" decoding="async" className="mt-0.5 h-14 w-14 shrink-0 rounded-[10px] bg-surface-2 object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-legende font-semibold">
                  {nomPhoto(p.cle)}
                  {p.credit.sujet === 'rue' && REPERES[p.cle] ? <span className="font-normal text-encre-2">, sa rue</span> : null}
                  {p.credit.sujet === 'quartier' ? <span className="font-normal text-encre-2">, son quartier ({p.credit.montre})</span> : null}
                </p>
                <p className="text-note text-encre-2 [overflow-wrap:anywhere]">{p.credit.auteur}</p>
                <p className="flex flex-wrap gap-x-4 text-note font-semibold text-ligne-texte">
                  <a href={p.credit.page} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">Sa page sur Commons</a>
                  {licence ? <a href={licence} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center">{p.credit.licence}</a>
                    : <span className="inline-flex min-h-11 items-center font-normal text-encre-2">{p.credit.licence}</span>}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Faits({ faits }: { faits: Fait[] }) {
  if (!faits.length) return null;
  return (
    <ul className="mx-[var(--marge)] mt-4 overflow-hidden rounded-liste bg-surface shadow-carte">
      {faits.map((f) => (
        <li key={f.fait.slice(0, 40)} className="px-4 py-3.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
          <p className="text-legende leading-[1.45]">{f.fait}</p>
          <PiedSource statut={f.statut} sources={f.sources} />
        </li>
      ))}
    </ul>
  );
}

/** Les rappels du voyage dans le Calendrier de l'iPhone : il préviendra à l'heure, même app fermée (fichier fait au build). */
function RappelsCalendrier() {
  return (
    <section className="mx-[var(--marge)] mt-7" aria-label="Tes rappels dans le Calendrier">
      <h2 className="mb-2 text-titre-3 font-bold tracking-[-0.02em]">Tes rappels dans le Calendrier</h2>
      <div className="rounded-carte bg-surface p-4 shadow-carte">
        <p className="text-legende leading-[1.45]">Les ouvertures d’enregistrement, tes deux vols, la réservation du taxi la veille, le réveil et le taxi de 5 h : le Calendrier de ton iPhone te préviendra, même app fermée.</p>
        {/* Même fenêtre, jamais target="_blank" : depuis l'app installée sur l'écran d'accueil, un nouvel onglet
            s'ouvre dans un navigateur intégré qui reste blanc. En même fenêtre, iOS montre « 8 évènements · Tout
            ajouter » par-dessus l'app, qui ne bouge pas (vu sur le simulateur iOS 26.4, le 12/12/2026). */}
        <a href={`${import.meta.env.BASE_URL}madrid-rappels.ics`}
          className="mt-3 flex min-h-[50px] items-center justify-center gap-2 rounded-bouton bg-ligne-fonce text-legende font-semibold text-white active:scale-[0.97]">
          <CalendarPlus aria-hidden size={19} /> Ajouter au Calendrier
        </a>
        <p className="mt-2 text-note text-encre-2">Ni ton hôtel ni tes références ne sont dans ce fichier.</p>
      </div>
    </section>
  );
}

/** Ce que l'app ne fait pas en direct (sans serveur), d'autres apps le font : à installer en Wi-Fi avant de partir. */
function AppsAPreparer() {
  return (
    <section className="mx-[var(--marge)] mt-7" aria-label="Les apps à préparer">
      <h2 className="text-titre-3 font-bold tracking-[-0.02em]">Les apps à préparer</h2>
      <p className="mb-2 mt-0.5 text-note text-encre-2">Ce que ton app ne peut pas faire en direct, celles-ci le font. À installer en Wi-Fi avant de partir.</p>
      <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
        {APPS_A_PREPARER.map((a) => (
          <li key={a.nom} className="flex items-start gap-3 px-4 py-3.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
            <div className="min-w-0 flex-1">
              <p className="text-corps font-semibold">{a.nom}</p>
              <p className="mt-0.5 text-legende leading-[1.4] text-encre-2">{a.usage}</p>
              <PiedSource statut={a.statut} sources={a.sources} />
            </div>
            {a.lien && a.appli ? (
              <a href={a.lien} target="_blank" rel="noopener" aria-label={`Obtenir ${a.appli} sur l’App Store`}
                className="flex min-h-11 shrink-0 items-center rounded-full bg-surface-2 px-4 text-legende font-bold text-ligne-texte shadow-[inset_0_0_0_1px_var(--filet)] active:scale-[0.97]">Obtenir</a>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

const GROUPES_APPLIS: [Appli['groupe'], string][] = [['transports', 'Métro, bus, train'], ['itineraires', 'Itinéraires'], ['taxi', 'Taxi et VTC']];

function Applis() {
  return (
    <div className="mx-[var(--marge)]">
      {GROUPES_APPLIS.map(([groupe, titre]) => (
        <section key={groupe} className="mt-6 first:mt-0">
          <h2 className="mb-2 text-titre-3 font-bold tracking-[-0.02em]">{titre}</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {APPLIS.filter((a) => a.groupe === groupe).map((a) => (
              <li key={a.nom} className="flex items-start gap-3 px-4 py-3.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                <div className="min-w-0 flex-1">
                  <p className="text-corps font-semibold">{a.nom}</p>
                  <p className="mt-0.5 text-legende leading-[1.4] text-encre-2">{a.usage}</p>
                  <PiedSource statut={a.statut} sources={a.sources} />
                </div>
                {a.lien ? (
                  <a href={a.lien} target="_blank" rel="noopener" aria-label={`Obtenir ${a.nom} sur l’App Store`}
                    className="flex min-h-11 shrink-0 items-center rounded-full bg-surface-2 px-4 text-legende font-bold text-ligne-texte shadow-[inset_0_0_0_1px_var(--filet)] active:scale-[0.97]">Obtenir</a>
                ) : null}
              </li>
            ))}
          </ul>
          {groupe === 'transports' ? <p className="mx-1 mt-2 text-note text-encre-2">La carte de transport dans le téléphone (« Mi Tarjeta Transporte ») n’existe que sur Android : sur iPhone, on paie le métro par carte bancaire sans contact.</p> : null}
        </section>
      ))}
    </div>
  );
}

function Matin22() {
  const etapes: [string, string, string][] = [
    ['4 h 15', 'Réveil', 'Le métro n’ouvre qu’à 6 h : trop tard pour un vol à 8 h 30.'],
    ['5 h 00', 'Taxi devant l’hôtel', '33 € fixe jusqu’au terminal 1, jour et nuit. Environ 16 min sans trafic (calcul d’itinéraire OpenStreetMap).'],
    ['5 h 20', 'Terminal 1', 'Détaxe aux bornes DIVA avant d’enregistrer la valise ; Air Europa aux comptoirs 206 à 222, étage 1, ouverts dès 5 h 30 ; puis contrôle des passeports (vol hors Schengen).'],
    ['8 h 30', 'Décollage du vol UX1301', 'Arrivée à Tel Aviv à 14 h 20, heure d’Israël.'],
  ];
  return (
    <section className="mx-[var(--marge)]">
      <p className="text-legende text-encre-2">Pourquoi 3 h d’avance : l’Agencia Tributaria conseille 3 h pour valider la détaxe ; sans achats à détaxer, partir à 5 h 30 suffit (Air Europa conseille 2 h 30 pour un vol européen hors Schengen).</p>
      <ol className="mt-4 overflow-hidden rounded-liste bg-surface shadow-carte">
        {etapes.map(([h, t, d]) => (
          <li key={h} className="grid grid-cols-[64px_minmax(0,1fr)] gap-3 px-4 py-3.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
            <span className="num pt-px text-legende font-bold text-ligne-texte">{h}</span>
            <span><b className="block text-corps font-semibold">{t}</b><span className="text-legende text-encre-2">{d}</span></span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Numeros() {
  const numeros: [string, string][] = [['112', 'Urgences, partout en Europe'], ['091', 'Policía Nacional'], ['092', 'Policía Municipal']];
  return (
    <div className="mx-[var(--marge)] grid grid-cols-3 gap-2">
      {numeros.map(([n, l]) => (
        <a key={n} href={`tel:${n}`} className="flex min-h-[88px] flex-col items-center justify-center gap-1 rounded-carte bg-surface text-center shadow-carte active:scale-[0.97]">
          <span className="flex items-center gap-1 text-titre-2 font-bold"><Phone aria-hidden size={18} /> {n}</span>
          <span className="px-1 text-mini leading-tight text-encre-2">{l}</span>
        </a>
      ))}
    </div>
  );
}

function Phrases() {
  return (
    <div className="mx-[var(--marge)]">
      <p className="text-note text-encre-2">Prononciation : « th » comme en anglais, « kh » pour la jota (un r raclé), « é » toujours fermé. Le haut-parleur fait entendre la phrase avec la voix espagnole de l’iPhone.</p>
      {PHRASES.map((g) => (
        <section key={g.theme} className="mt-5">
          <h2 className="mb-2 text-titre-3 font-bold tracking-[-0.02em]">{g.theme}</h2>
          <ul className="overflow-hidden rounded-liste bg-surface shadow-carte">
            {g.phrases.map((p) => (
              <li key={p.es} className="flex items-center gap-2 py-3 pl-4 pr-1.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                <div className="min-w-0 flex-1">
                  <p lang="es" className="text-corps font-semibold">{p.es}</p>
                  <p className="text-legende text-ligne-texte">{p.prononciation}</p>
                  <p className="text-note text-encre-2">{p.fr}</p>
                </div>
                <BoutonEcouter texte={p.es} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Checklist({ liste }: { liste: ElementChecklist[] }) {
  const { estFait, basculer } = useCoches();
  const faits = liste.filter((c) => estFait(c.id)).length;
  return (
    <div className="mx-[var(--marge)]">
      <p className="num text-note text-encre-2">{faits} sur {liste.length}</p>
      <ul className="mt-2 overflow-hidden rounded-liste bg-surface shadow-carte">
        {liste.map((c) => {
          const fait = estFait(c.id);
          return (
            <li key={c.id} className="[&+&]:shadow-[inset_0_1px_0_var(--filet)]">
              <button type="button" role="checkbox" aria-checked={fait} onClick={() => basculer(c.id)}
                className="flex min-h-[56px] w-full items-center gap-3 px-4 py-2.5 text-left">
                <span aria-hidden className={`grid h-[24px] w-[24px] shrink-0 place-items-center rounded-full transition-colors duration-200 ${fait ? 'bg-ligne-fonce text-white' : 'shadow-[inset_0_0_0_2px_var(--filet-fort)]'}`}>
                  {fait ? <Check size={15} strokeWidth={3} /> : null}
                </span>
                <span className="min-w-0">
                  <span className={`block text-corps ${fait ? 'text-encre-3 line-through decoration-[var(--filet-fort)]' : ''}`}>{c.titre}</span>
                  {c.detail ? <span className="block text-note text-encre-2">{c.detail}</span> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Installer() {
  const etapes = [
    'Ouvre l’adresse de l’app dans Safari (pas dans une autre app).',
    'Touche Partager : le carré avec une flèche, ou « ••• » puis « Partager » sur les iOS récents.',
    'Touche « Sur l’écran d’accueil » (sous « En voir plus » si besoin), laisse « Ouvrir comme app web » activé, puis « Ajouter ».',
    'Ouvre l’app une fois en Wi-Fi : elle garde alors tout pour fonctionner sans réseau.',
  ];
  return (
    <ol className="mx-[var(--marge)] overflow-hidden rounded-liste bg-surface shadow-carte">
      {etapes.map((e, i) => (
        <li key={e} className="flex gap-3 px-4 py-3.5 [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
          <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ligne-fonce text-note font-bold text-white">{i + 1}</span>
          <span className="text-legende leading-[1.45]">{e}</span>
        </li>
      ))}
    </ol>
  );
}
