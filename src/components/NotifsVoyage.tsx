// Les notifications du voyage : activer, essayer, couper (le calcul et l'abonnement sont dans src/lib/notifs.ts).
// Sur iPhone, seulement dans l'app posée sur l'écran d'accueil ; la permission se demande sur un toucher.
import { useEffect, useMemo, useState } from 'react';
import { Bell, BellOff } from 'lucide-react';
import { useStockage } from '../lib/stockage';
import type { Ajout } from '../lib/programme';
import { VOLS } from '../data/sejour';
import { activerNotifs, couperNotifs, essaiNotifs, etatNotifs, heureDe, planningNotifs, renvoyerPlanning, type EtatNotifs, type Notif } from '../lib/notifs';

/** Le planning des notifications pour le programme choisi sur cet iPhone (le même que l'écran Programme). */
export function usePlanningNotifs(): Notif[] {
  const [choix] = useStockage<Record<string, string>>('choix-programme', {});
  const [ordres] = useStockage<Record<string, string[]>>('ordre', {});
  const [ajouts] = useStockage<Record<string, Ajout[]>>('ajouts', {});
  const [reveils] = useStockage<Record<string, string>>('reveil', {});
  // Un planning impossible à calculer ne doit jamais faire tomber l'app : pas de notification, c'est tout.
  return useMemo(() => { try { return planningNotifs({ choix, ordres, ajouts, reveils }); } catch { return []; } }, [choix, ordres, ajouts, reveils]);
}

/** Notifications activées : le serveur reçoit le planning à l'ouverture de l'app et à chaque changement de programme. */
export function useSynchroNotifs() {
  const [actives] = useStockage<boolean>('notifs', false);
  const planning = usePlanningNotifs();
  const empreinte = JSON.stringify(planning);
  useEffect(() => {
    if (!actives || !planning.length) return undefined;
    const t = window.setTimeout(() => { void renvoyerPlanning(planning).catch(() => undefined); }, 2000);
    return () => clearTimeout(t);
  }, [actives, empreinte]); // l'empreinte suit le contenu du planning
}

const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
/** « jeudi 17 à 11 h (heure d’Israël) » : avant l'atterrissage à Madrid, l'heure est celle d'Israël. */
function quandLisible(quand: string): string {
  const d = new Date(quand);
  const israel = VOLS[0] ? d.getTime() < Date.parse(VOLS[0].arrivee.iso) : false;
  const local = new Date(d.getTime() + (israel ? 2 : 1) * 3600_000);
  return `${JOURS[local.getUTCDay()]} ${local.getUTCDate()} à ${heureDe(d, israel ? 'israel' : 'madrid')}${israel ? ' (heure d’Israël)' : ''}`;
}

export function NotifsVoyage() {
  const planning = usePlanningNotifs();
  const [etat, setEtat] = useState<EtatNotifs | null>(null);
  const [, setActives] = useStockage<boolean>('notifs', false);
  const [message, setMessage] = useState('');
  const changer = (e: EtatNotifs) => { setEtat(e); setActives(e === 'actif'); };
  useEffect(() => {
    let vivant = true;
    void etatNotifs().then((e) => { if (vivant) changer(e); });
    return () => { vivant = false; };
  }, []); // une seule lecture, à l'ouverture
  const prochaine = planning.find((n) => Date.parse(n.quand) > Date.now());
  const activer = () => { setMessage(''); setEtat('en-cours'); void activerNotifs(planning).then(changer); };
  const essayer = () => { setMessage('Envoi…'); void essaiNotifs().then((ok) => setMessage(ok ? 'Essai envoyé : la notification arrive dans quelques secondes.' : 'L’essai n’est pas parti. Réessaie avec du réseau.')).catch(() => setMessage('L’essai n’est pas parti. Réessaie avec du réseau.')); };
  const couper = () => { setMessage(''); void couperNotifs().then(() => changer('inactif')); };
  const bouton = 'flex min-h-[50px] items-center justify-center gap-2 rounded-bouton text-legende font-semibold active:scale-[0.97]';

  return (
    <section id="notifs" className="mx-[var(--marge)] mt-7" aria-label="Notifications du voyage">
      <h2 className="mb-2 text-titre-3 font-bold tracking-[-0.02em]">Notifications du voyage</h2>
      <div className="rounded-carte bg-surface p-4 shadow-carte">
        <p className="text-legende leading-[1.45]">Ta journée chaque matin à 9 h, les gratuités du jour, YASS! une heure avant, l’arrivée et le départ.</p>
        {etat === null ? null : etat === 'hors-ecran' ? (
          <p className="mt-3 text-legende font-semibold">Pour les recevoir, ouvre l’app depuis son icône sur ton écran d’accueil, puis reviens ici.</p>
        ) : etat === 'impossible' ? (
          <p className="mt-3 text-legende text-encre-2">Cet appareil ne peut pas recevoir les notifications de l’app.</p>
        ) : etat === 'refuse' ? (
          <p className="mt-3 text-legende font-semibold">Bloquées. Pour les ouvrir : Réglages › Notifications › Madrid, puis Autoriser.</p>
        ) : etat === 'actif' ? (
          <>
            <p className="mt-3 flex items-center gap-2 text-legende font-semibold text-ok"><Bell aria-hidden size={18} /> Activées</p>
            {prochaine ? <p className="mt-1 text-note text-encre-2">Prochaine : {quandLisible(prochaine.quand)}, « {prochaine.titre} ».</p> : null}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={essayer} className={`${bouton} bg-ligne-fonce text-white`}>Envoyer un essai</button>
              <button type="button" onClick={couper} className={`${bouton} bg-surface-2 shadow-[inset_0_0_0_1px_var(--filet)]`}><BellOff aria-hidden size={17} /> Couper</button>
            </div>
          </>
        ) : (
          <>
            {etat === 'erreur' ? <p className="mt-3 text-legende font-semibold text-attention">Ça n’a pas marché : vérifie le réseau, puis réessaie.</p> : null}
            <button type="button" onClick={activer} disabled={etat === 'en-cours'}
              className={`${bouton} mt-3 w-full bg-ligne-fonce text-white disabled:opacity-60`}>
              <Bell aria-hidden size={19} /> {etat === 'en-cours' ? 'Un instant…' : etat === 'erreur' ? 'Réessayer' : 'Activer les notifications'}
            </button>
          </>
        )}
        {message ? <p className="mt-2 text-note text-encre-2" role="status">{message}</p> : null}
        <p className="mt-2 text-note text-encre-2">Envoyées par ton serveur, il faut du réseau. Il ne reçoit que ce programme, rien du Coffre.</p>
      </div>
    </section>
  );
}
