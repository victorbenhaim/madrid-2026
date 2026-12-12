// Météo de Madrid par Open-Meteo (gratuit, sans clé). Le dernier relevé est gardé sur l'iPhone avec son heure :
// sans réseau, l'app montre ce relevé et dit de quand il date. Ce relevé est la seule copie : ni le service worker
// ni le cache du navigateur ne doivent répondre à la place du réseau (un vieux relevé passerait pour frais).
import { useEffect, useState } from 'react';
import { Sun, Moon, CloudSun, CloudMoon, Cloud, CloudFog, CloudDrizzle, CloudRain, CloudSnow, CloudLightning, type LucideIcon } from 'lucide-react';
import { lire, ecrire } from './stockage';
import { morceaux, dateLocale, heureDe } from './temps';

const ADRESSE =
  'https://api.open-meteo.com/v1/forecast?latitude=40.4168&longitude=-3.7038' +
  '&current=temperature_2m,weather_code,is_day' +
  '&hourly=temperature_2m,weather_code,precipitation_probability' +
  '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset' +
  '&timezone=Europe%2FMadrid&forecast_days=16';

export interface Meteo {
  actuel: { temperature: number; code: number; jour: boolean };
  horaire: { heures: string[]; temperatures: number[]; codes: number[]; pluie: (number | null)[] };
  quotidien: { dates: string[]; codes: number[]; max: number[]; min: number[]; pluie: (number | null)[]; lever: string[]; coucher: string[] };
}
interface Releve { releve: string; meteo: Meteo }

const CLE = 'meteo';
const FRAIS_MS = 30 * 60 * 1000;

async function telecharger(): Promise<Meteo> {
  const r = await fetch(ADRESSE, { cache: 'no-store' });
  if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
  const d = await r.json();
  return {
    actuel: { temperature: d.current.temperature_2m, code: d.current.weather_code, jour: d.current.is_day === 1 },
    horaire: { heures: d.hourly.time, temperatures: d.hourly.temperature_2m, codes: d.hourly.weather_code, pluie: d.hourly.precipitation_probability },
    quotidien: {
      dates: d.daily.time, codes: d.daily.weather_code, max: d.daily.temperature_2m_max, min: d.daily.temperature_2m_min,
      pluie: d.daily.precipitation_probability_max, lever: d.daily.sunrise, coucher: d.daily.sunset,
    },
  };
}

export function useMeteo(): { meteo: Meteo | null; releve: Date | null; horsLigne: boolean } {
  const [etat, setEtat] = useState<Releve | null>(() => lire<Releve | null>(CLE, null));
  const [horsLigne, setHorsLigne] = useState(false);
  useEffect(() => {
    let annule = false;
    const rafraichir = async () => {
      const actuel = lire<Releve | null>(CLE, null);
      if (actuel && Date.now() - new Date(actuel.releve).getTime() < FRAIS_MS) return;
      try {
        const meteo = await telecharger();
        const nouveau = { releve: new Date().toISOString(), meteo };
        ecrire(CLE, nouveau);
        if (!annule) { setEtat(nouveau); setHorsLigne(false); }
      } catch {
        if (!annule) setHorsLigne(true);
      }
    };
    rafraichir();
    const visible = () => { if (document.visibilityState === 'visible') rafraichir(); };
    document.addEventListener('visibilitychange', visible);
    return () => { annule = true; document.removeEventListener('visibilitychange', visible); };
  }, []);
  return { meteo: etat?.meteo ?? null, releve: etat ? new Date(etat.releve) : null, horsLigne };
}

/** « relevé à 14 h 05 », « relevé hier à 14 h 05 » ou « relevé le 18 à 14 h 05 » (heure de Madrid). */
export function libelleReleve(releve: Date, maintenant: Date): string {
  const jour = dateLocale(releve);
  const quand = jour === dateLocale(maintenant) ? '' : jour === dateLocale(new Date(maintenant.getTime() - 86400000)) ? 'hier ' : `le ${Number(jour.slice(8))} `;
  return `relevé ${quand}à ${heureDe(releve)}`;
}

/** Codes météo de l'OMM → libellé français et icône. */
export function decrire(code: number, jour = true): { libelle: string; Icone: LucideIcon } {
  if (code === 0) return { libelle: jour ? 'Grand soleil' : 'Ciel dégagé', Icone: jour ? Sun : Moon };
  if (code === 1 || code === 2) return { libelle: jour ? 'Éclaircies' : 'Quelques nuages', Icone: jour ? CloudSun : CloudMoon };
  if (code === 3) return { libelle: 'Couvert', Icone: Cloud };
  if (code === 45 || code === 48) return { libelle: 'Brouillard', Icone: CloudFog };
  if (code >= 51 && code <= 57) return { libelle: 'Bruine', Icone: CloudDrizzle };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { libelle: code >= 80 ? 'Averses' : 'Pluie', Icone: CloudRain };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { libelle: 'Neige', Icone: CloudSnow };
  if (code >= 95) return { libelle: 'Orage', Icone: CloudLightning };
  return { libelle: 'Nuageux', Icone: Cloud };
}

/** La prévision d'une date (AAAA-MM-JJ) si elle est dans les 16 jours couverts. */
export function previsionDu(meteo: Meteo | null, date: string) {
  if (!meteo) return null;
  const i = meteo.quotidien.dates.indexOf(date);
  if (i === -1) return null;
  return {
    code: meteo.quotidien.codes[i] ?? 0,
    max: Math.round(meteo.quotidien.max[i] ?? 0),
    min: Math.round(meteo.quotidien.min[i] ?? 0),
    pluie: meteo.quotidien.pluie[i] ?? null,
    coucher: meteo.quotidien.coucher[i] ?? null,
  };
}

/** Température prévue à une heure donnée (« AAAA-MM-JJTHH:00 », heure de Madrid). */
export function temperatureA(meteo: Meteo | null, dateHeure: string): number | null {
  if (!meteo) return null;
  const i = meteo.horaire.heures.indexOf(dateHeure);
  return i === -1 ? null : Math.round(meteo.horaire.temperatures[i] ?? 0);
}

/** Le temps à Madrid à l'heure qu'il est : la prévision de cette heure, sinon le dernier relevé. */
export function meteoDeLHeure(meteo: Meteo | null, maintenant: Date): { temperature: number; code: number; jour: boolean } | null {
  if (!meteo) return null;
  const m = morceaux(maintenant);
  const i = meteo.horaire.heures.indexOf(`${dateLocale(maintenant)}T${String(m.heure).padStart(2, '0')}:00`);
  if (i < 0) return meteo.actuel;
  return { temperature: meteo.horaire.temperatures[i] ?? meteo.actuel.temperature, code: meteo.horaire.codes[i] ?? meteo.actuel.code, jour: m.heure >= 8 && m.heure < 18 };
}
