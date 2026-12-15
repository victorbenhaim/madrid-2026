// Écran « Aujourd'hui ». Avant le départ : le compte à rebours et ce qui reste à faire.
// À Madrid (de l'atterrissage du 17 au soir du 21) : le plan vivant et le copilote (src/aujourdhui/Maintenant.tsx),
// puis un rappel et la ligne du jour. Le jour du vol (avant l'atterrissage, puis le 22) : le compte à rebours du vol.
import { useNavigate } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { Revele } from '../components/Revele';
import { Rappel } from '../components/Rappel';
import { LigneDuJour } from '../components/LigneDuJour';
import { RentrerHotel } from '../components/RentrerHotel';
import { CarteReveil, useReveils } from '../components/Reveil';
import { decalageDu, decalerSelonReveil } from '../lib/reveil';
import { Maintenant } from '../aujourdhui/Maintenant';
import { useMaintenant } from '../lib/maintenant';
import { phase, minutesEntre, duree, heureFr, dateLongue, majuscule, morceaux, dateLocale } from '../lib/temps';
import { useMeteo, decrire, previsionDu, libelleReleve } from '../lib/meteo';
import { useStockage } from '../lib/stockage';
import { useCoches } from '../lib/coches';
import { useUnSeulToucher } from '../lib/geste';
import { instantEtape, ordonner, prochaine, etapesDuJour, cleOrdre, type Ajout } from '../lib/programme';
import { jourNumero } from '../data/programme';
import { VOLS, HOTEL_PAR_DEFAUT, JOURS_DU_SEJOUR, LENDEMAIN } from '../data/sejour';
import { rappelsDu } from '../data/rappels';
import { type AchatDetaxe, CLE_DETAXE, achatsDuSuivi } from '../lib/detaxe';
import { type Article, CLE_LISTE } from '../lib/shopping';
import { CHECKLIST_DEPART } from '../data/checklists';
import type { Hotel } from '../data/types';
import { Journee } from '../aujourdhui/Journee';
import { photoDuJour } from '../lib/photos';

const COULEURS = ['--j1', '--j2', '--j3', '--j4', '--j5', '--j1'];

export function Aujourdhui({ actif }: { actif: boolean }) {
  const maintenant = useMaintenant();
  const p = phase(maintenant);
  const [hotel] = useStockage<Hotel>('hotel', HOTEL_PAR_DEFAUT);
  const [coches, setCoches] = useStockage<string[]>('coches', []);
  const { estFait, basculer } = useCoches();
  const unSeul = useUnSeulToucher();
  const [ordres] = useStockage<Record<string, string[]>>('ordre', {});
  const [choix] = useStockage<Record<string, string>>('choix-programme', {});
  const [ajouts] = useStockage<Record<string, Ajout[]>>('ajouts', {});
  const [notifsActives] = useStockage<boolean>('notifs', false);
  const [reveils] = useReveils();
  const { meteo, releve, horsLigne } = useMeteo();
  const naviguer = useNavigate();
  const [achatsDetaxe] = useStockage<AchatDetaxe[]>(CLE_DETAXE, []);
  const [articles] = useStockage<Article[]>(CLE_LISTE, []);
  const rappels = rappelsDu({ maintenant, hotel, coches, derAValider: achatsDuSuivi(achatsDetaxe, articles).filter((a) => a.der).length, notifs: notifsActives });
  const cocher = (id: string) => setCoches((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const [aller, retour] = VOLS;

  // ---------- Le héros : ce qui compte maintenant ----------
  let hero: { avant: string; chiffres: string; sous: string };
  const numero = p.nom === 'pendant' ? p.jour : p.nom === 'avant' ? 1 : 6;
  const jour = jourNumero(numero);
  const { variante, etapes: duJour } = etapesDuJour(jour, choix[jour.date], ajouts[jour.date]);
  const rangees = ordonner(duJour, ordres[cleOrdre(jour.date, variante.id)]);
  // Le réveil déposé ce matin décale le début de journée (src/lib/reveil.ts).
  const decalage = decalageDu(jour, rangees, reveils[jour.date]);
  const etapes = decalerSelonReveil(jour, rangees, reveils[jour.date]);
  const suivante = p.nom === 'pendant' ? prochaine(jour, etapes, maintenant, coches) : null;
  const aMadrid = p.nom === 'pendant' && p.jour <= 5 && !!aller && maintenant >= new Date(aller.arrivee.iso);
  // La première étape du lendemain (dans le programme choisi), pour « Repos » une fois la journée finie.
  const lendemain = numero < 6 ? jourNumero(numero + 1) : null;
  const demain = lendemain
    ? (() => { const d = etapesDuJour(lendemain, choix[lendemain.date], ajouts[lendemain.date]); return ordonner(d.etapes, ordres[cleOrdre(lendemain.date, d.variante.id)]).find((e) => !e.fuseau) ?? null; })()
    : null;
  if (p.nom === 'avant' && aller) {
    hero = { avant: 'Départ dans', chiffres: duree(minutesEntre(maintenant, new Date(aller.depart.iso))), sous: `Vol ${aller.numero}, jeudi 17 décembre à 16 h 05, heure d’Israël` };
  } else if (p.nom === 'pendant' && aller && maintenant < new Date(aller.depart.iso)) {
    hero = { avant: 'Décollage dans', chiffres: duree(minutesEntre(maintenant, new Date(aller.depart.iso))), sous: `${aller.numero} Tel Aviv, puis Madrid à 20 h 30` };
  } else if (p.nom === 'pendant' && aller && maintenant < new Date(aller.arrivee.iso)) {
    hero = { avant: 'Atterrissage dans', chiffres: duree(minutesEntre(maintenant, new Date(aller.arrivee.iso))), sous: `Madrid-Barajas, ${aller.arrivee.terminal?.toLowerCase()}` };
  } else if (p.nom === 'pendant' && retour && p.jour === 6 && maintenant < new Date(retour.depart.iso)) {
    hero = { avant: 'Décollage dans', chiffres: duree(Math.max(0, minutesEntre(maintenant, new Date(retour.depart.iso)))), sous: `${retour.numero}, terminal 1, arrivée à Tel Aviv à 14 h 20` };
  } else if (p.nom === 'pendant' && suivante) {
    const dans = minutesEntre(maintenant, instantEtape(jour, suivante));
    hero = { avant: 'Prochaine station', chiffres: dans <= 0 ? 'Maintenant' : duree(dans), sous: `${heureFr(suivante.heure)}, ${suivante.titre}` };
  } else if (p.nom === 'pendant') {
    hero = { avant: 'Plus rien au programme', chiffres: 'Repos', sous: 'Demain se prépare dans l’onglet Programme' };
  } else {
    hero = { avant: 'Bon retour', chiffres: 'À bientôt', sous: `${majuscule(dateLongue(LENDEMAIN.date))} : ${LENDEMAIN.libelle.toLowerCase()}` };
  }

  // ---------- Météo : l'heure en cours à Madrid (prévision horaire), et la journée qui compte ----------
  const aujourdMadrid = dateLocale(maintenant);
  const m = morceaux(maintenant);
  const cleHeure = `${aujourdMadrid}T${String(m.heure).padStart(2, '0')}:00`;
  const iHeure = meteo?.horaire.heures.indexOf(cleHeure) ?? -1;
  const actuel = meteo
    ? iHeure > -1
      ? { temperature: meteo.horaire.temperatures[iHeure] ?? meteo.actuel.temperature, code: meteo.horaire.codes[iHeure] ?? meteo.actuel.code, jour: m.heure >= 8 && m.heure < 18 }
      : meteo.actuel
    : null;
  const descr = actuel ? decrire(actuel.code, actuel.jour) : null;
  const dateJour = p.nom === 'avant' ? JOURS_DU_SEJOUR[0] : aujourdMadrid;
  const previsionJour = previsionDu(meteo, dateJour);

  const restants = CHECKLIST_DEPART.filter((c) => !estFait(c.id));

  const entete = (titre: string) => (
    <>
      <Revele i={4} className="mx-[var(--marge)] mb-2.5 flex items-baseline justify-between">
        <h2 className="text-titre-2 font-bold tracking-[-0.02em]">{titre}</h2>
        <span className="text-note text-encre-2">{numero === 1 ? 'Heure d’Israël, puis de Madrid' : 'Heure de Madrid'}</span>
      </Revele>
      {/* Le programme suivi ce jour-là, et la porte vers les autres (choisis dans Programme). */}
      {jour.variantes?.length ? (
        <Revele i={4} className="mx-[var(--marge)] -mt-1">
          <button type="button" onClick={() => naviguer(`/programme/${numero}`)} className="inline-flex min-h-11 items-center gap-0.5 text-left text-legende font-semibold text-ligne-texte">
            Programme « {variante.nom} », ou {jour.variantes.length} autre{jour.variantes.length > 1 ? 's' : ''} au choix <ChevronRight aria-hidden size={17} />
          </button>
        </Revele>
      ) : null}
    </>
  );
  // Une fois à Madrid (après l'atterrissage du 17 et jusqu'au départ du 22) : rentrer d'un geste.
  const rentrer = aller && retour && maintenant >= new Date(aller.arrivee.iso) && maintenant < new Date(retour.depart.iso) ? <RentrerHotel /> : null;
  const ligneDuJour = (
    <section className="mt-[30px]">
      {entete('Ta ligne du jour')}
      <div className="mx-[var(--marge)] pb-1 pt-2">
        <LigneDuJour jour={jour} etapes={etapes} coches={coches} prochaineId={suivante?.id ?? null} onCocher={cocher} itineraire={!aMadrid} />
      </div>
      {rentrer}
    </section>
  );

  if (aMadrid) {
    return (
      <div data-jour={numero}>
        <Maintenant jour={jour} etapes={etapes} coches={coches} maintenant={maintenant} hotel={{ lat: hotel.lat, lon: hotel.lon }} actif={actif}
          meteo={meteo} releve={releve} horsLigne={horsLigne} onCocher={cocher} demain={demain} titre={variante.idee}
          journee={(plan) => (
            // L'affiche du jour (15/12) : le plan en carte, puis une grande carte par étape.
            <section className="journee mt-[30px]">
              {entete('Ta journée')}
              <div className="mt-2">{plan}</div>
              <div className="mx-[var(--marge)] mt-5">
                <Journee jour={jour} etapes={etapes} coches={coches} prochaineId={suivante?.id ?? null} onCocher={cocher} dejaVue={photoDuJour(numero)?.cle ?? null} hotel={hotel.nom} />
              </div>
              {rentrer}
            </section>
          )}>
          {/* Le matin (de 5 h à 15 h), ou une fois l'heure déposée : la carte du réveil, du J2 au J5. */}
          {numero >= 2 && numero <= 5 && (reveils[jour.date] || (morceaux(maintenant).heure >= 5 && morceaux(maintenant).heure < 15))
            ? <div className="mt-5"><CarteReveil jour={jour} decalage={decalage} /></div> : null}
          {rappels.map((r, n) => <Rappel key={r.id} rappel={r} i={3} suite={n > 0} />)}
        </Maintenant>
      </div>
    );
  }

  return (
    <div data-jour={numero}>
      {/* En-tête : le jour et le réseau des six lignes */}
      <Revele as="header" className="px-[var(--marge)] pt-2.5">
        <div className="flex items-center gap-2.5">
          <span className="grid h-[30px] min-w-[30px] place-items-center rounded-full bg-ligne-fonce px-1.5 text-legende font-bold tracking-[-0.02em] text-white">
            {p.nom === 'avant' ? `J−${p.joursAvant}` : `J${numero}`}
          </span>
          <p className="text-legende font-semibold">
            {p.nom === 'avant' ? 'Avant le départ' : majuscule(dateLongue(JOURS_DU_SEJOUR[numero - 1] ?? JOURS_DU_SEJOUR[0]))}
            <span className="block text-note font-normal text-encre-2">
              {p.nom === 'pendant' ? `Jour ${numero} sur 6, ${jour.ligne.charAt(0).toLowerCase()}${jour.ligne.slice(1)}` : p.nom === 'avant' ? 'Madrid du 17 au 22 décembre' : 'Voyage terminé'}
            </span>
          </p>
        </div>
        <div className="mt-3.5 grid grid-cols-6 gap-1" aria-hidden>
          {COULEURS.map((c, i) => {
            const passe = p.nom === 'apres' || (p.nom === 'pendant' && i + 1 <= numero);
            return <i key={c + i} className="h-[5px] rounded-[3px]" style={{ background: `var(${c})`, opacity: passe ? 1 : 0.22 }} />;
          })}
        </div>
      </Revele>

      {/* Le héros */}
      <Revele i={1} className="px-[var(--marge)] pt-[26px]">
        <p className="text-corps font-medium text-encre-2">{hero.avant}</p>
        <p className="num mt-1 text-[80px] font-bold leading-[0.95] tracking-[-0.055em]">
          {hero.chiffres.split(/(\d+)/).map((morceau, i) =>
            /\d/.test(morceau) ? <span key={i}>{morceau}</span> : <small key={i} className="mx-1 text-[44px] font-medium tracking-[-0.03em] text-encre-2">{morceau.trim()}</small>,
          )}
        </p>
        <p className="mt-2.5 text-legende text-encre-2">{hero.sous}</p>
      </Revele>

      {/* Météo : maintenant à Madrid, puis la journée qui compte (le 17 avant le départ, aujourd'hui pendant).
          Sa place (deux lignes, 38 px) est gardée avant qu'elle n'arrive : rien ne saute en dessous. */}
      {actuel && descr ? (
        <Revele i={2} className="mx-[var(--marge)] mt-2 flex min-h-[38px] items-start gap-2 text-legende text-encre-2">
          <descr.Icone aria-hidden size={20} strokeWidth={1.85} className="mt-px shrink-0 text-encre" />
          <p>
            <b className="font-semibold text-encre">{Math.round(actuel.temperature)}°</b> à Madrid, {descr.libelle.toLowerCase()}
            {previsionJour ? (
              <span className="block text-note text-encre-3">
                {`${p.nom === 'avant' ? 'Jeudi 17' : 'Aujourd\u2019hui'}\u00a0: de ${previsionJour.min}° à ${previsionJour.max}°`}
                {previsionJour.pluie !== null && previsionJour.pluie >= 20 ? `, pluie ${previsionJour.pluie}\u00a0%` : ''}
                {horsLigne && releve ? `, ${libelleReleve(releve, maintenant)}` : ''}
              </span>
            ) : null}
          </p>
        </Revele>
      ) : <div aria-hidden className="mx-[var(--marge)] mt-2 min-h-[38px]" />}

      {/* Les rappels du moment, le plus important d'abord. Trois au plus (le 21 au soir) : aucun ne se cache. */}
      {rappels.map((r, n) => <Rappel key={r.id} rappel={r} i={3} suite={n > 0} />)}

      {/* Pendant le séjour : la ligne du jour. Avant : ce qu'il reste à faire. */}
      {p.nom === 'pendant' ? ligneDuJour : p.nom === 'avant' ? (
        <section className="mt-[30px]">
          <Revele i={4} className="mx-[var(--marge)] mb-2.5 flex items-baseline justify-between">
            <h2 className="text-titre-2 font-bold tracking-[-0.02em]">Avant de partir</h2>
            <span className="num text-note text-encre-2">{CHECKLIST_DEPART.length - restants.length} sur {CHECKLIST_DEPART.length}</span>
          </Revele>
          <Revele i={5} as="section" className="mx-[var(--marge)] overflow-hidden rounded-liste bg-surface shadow-carte">
            {restants.slice(0, 4).map((c) => (
              <button key={c.id} type="button" onClick={() => unSeul(() => basculer(c.id))} className="flex min-h-[56px] w-full items-center gap-3 px-4 text-left [&+&]:shadow-[inset_0_1px_0_var(--filet)]">
                <span aria-hidden className="h-[22px] w-[22px] shrink-0 rounded-full shadow-[inset_0_0_0_2px_var(--filet-fort)]" />
                <span className="text-corps">{c.titre}</span>
              </button>
            ))}
            <button type="button" onClick={() => naviguer('/conseils')} className="flex min-h-[52px] w-full items-center justify-between px-4 text-legende font-semibold text-ligne-texte shadow-[inset_0_1px_0_var(--filet)]">
              Toute la liste dans Conseils <ChevronRight aria-hidden size={18} />
            </button>
          </Revele>
        </section>
      ) : null}
    </div>
  );
}
