// Le plan vivant d'Aujourd'hui : la ligne du jour tracée sur le vrai plan de Madrid (stations reliées comme une
// ligne de métro), les stations passées pleines, la prochaine cerclée, la position de Victor et son trajet vers
// elle ; le soir, les bars et clubs ouverts autour. Sans réseau, la ligne et les points restent : seul le fond
// manque hors du centre gardé. Chargé à la demande (MapLibre est lourd).
import { useEffect, useRef } from 'react';
import { LocateFixed } from 'lucide-react';
import { Map as CarteML, AttributionControl, LngLatBounds, setWorkerUrl, type GeoJSONSource, type MapLayerMouseEvent, type MapOptions } from 'maplibre-gl';
import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import positron from '../explorer/positron.json';
import { habiller } from '../explorer/Carte';
import type { Point } from '../lib/copilote';

setWorkerUrl(urlWorker);

export interface StationPlan { id: string; lieuId: string | null; lat: number; lon: number; etat: 'faite' | 'suivante' | 'plus-tard' }
export interface PropsPlan {
  stations: StationPlan[];
  position: Point | null;
  /** Où aller maintenant (trajet en pointillé depuis Victor). */
  cible: Point | null;
  /** Le soir : les lieux ouverts autour. */
  autour: { id: string; lat: number; lon: number }[];
  /** Ce que le cadrage doit montrer ; il ne bouge que si cleCadrage change (pas à chaque pas de Victor). */
  cadrage: Point[];
  cleCadrage: string;
  /** Le jour du séjour : sa couleur habille la ligne ; quand il change (à 5 h, l'app ouverte), le plan se repeint. */
  jour: number;
  onLieu: (id: string) => void;
}

const couleur = (nom: string, el: Element) => getComputedStyle(el).getPropertyValue(nom).trim() || '#e1261c';
const ligneGeo = (pts: Point[]) => ({ type: 'Feature' as const, properties: {}, geometry: { type: 'LineString' as const, coordinates: pts.map((p) => [p.lon, p.lat]) } });
const points = (liste: { id: string; lat: number; lon: number; [k: string]: unknown }[]) => ({
  type: 'FeatureCollection' as const,
  features: liste.map(({ lat, lon, ...props }) => ({ type: 'Feature' as const, properties: props, geometry: { type: 'Point' as const, coordinates: [lon, lat] } })),
});

export default function PlanVivant(props: PropsPlan) {
  const boite = useRef<HTMLDivElement>(null);
  const carte = useRef<CarteML | null>(null);
  const pret = useRef(false);
  const dernier = useRef(props);
  dernier.current = props;
  const repeindre = useRef<() => void>(() => undefined);

  const peindre = () => {
    const c = carte.current;
    const el = boite.current;
    if (!c || !el || !pret.current) return;
    const { stations, position, cible, autour } = dernier.current;
    const faites = stations.filter((s) => s.etat === 'faite');
    const iSuiv = stations.findIndex((s) => s.etat === 'suivante');
    (c.getSource('ligne') as GeoJSONSource).setData(ligneGeo(stations));
    (c.getSource('faite') as GeoJSONSource).setData(ligneGeo(iSuiv > 0 ? stations.slice(0, iSuiv) : faites.length === stations.length ? stations : []));
    (c.getSource('stations') as GeoJSONSource).setData(points(stations.map((s) => ({ id: s.id, lat: s.lat, lon: s.lon, etat: s.etat, lieu: s.lieuId ?? '' }))));
    (c.getSource('trajet') as GeoJSONSource).setData(ligneGeo(position && cible ? [position, cible] : []));
    (c.getSource('moi') as GeoJSONSource).setData(points(position ? [{ id: 'moi', ...position }] : []));
    (c.getSource('autour') as GeoJSONSource).setData(points(autour.map((a) => ({ ...a, lieu: a.id }))));
  };

  const cadrer = (anime: boolean) => {
    const c = carte.current;
    const pts = dernier.current.cadrage;
    if (!c || !pts.length) return;
    const b = new LngLatBounds();
    pts.forEach((p) => b.extend([p.lon, p.lat]));
    const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
    c.fitBounds(b, { padding: { top: 128, bottom: 64, left: 44, right: 44 }, maxZoom: 16, duration: anime && !reduit ? 500 : 0 });
  };

  useEffect(() => {
    const el = boite.current!;
    const c = new CarteML({
      container: el, style: positron as unknown as MapOptions['style'], center: [-3.7038, 40.4168], zoom: 14,
      attributionControl: false, dragRotate: false, pitchWithRotate: false,
      fadeDuration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 200,
    });
    c.touchZoomRotate.disableRotation();
    // Les crédits du plan à gauche, au-dessus de la feuille (à droite, le bouton pour recentrer).
    c.addControl(new AttributionControl({ compact: true, customAttribution: 'OpenFreeMap' }), 'bottom-left');
    el.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
    carte.current = c;
    const peinture = () => {
      habiller(c, el);
      const ligne = couleur('--ligne', el);
      const surface = couleur('--surface', el);
      c.setPaintProperty('ligne', 'line-color', ligne);
      c.setPaintProperty('faite', 'line-color', ligne);
      c.setPaintProperty('stations', 'circle-color', ['match', ['get', 'etat'], 'faite', ligne, surface]);
      c.setPaintProperty('stations', 'circle-stroke-color', ligne);
      c.setPaintProperty('autour', 'circle-color', couleur('--ligne-fonce', el));
      c.setPaintProperty('autour', 'circle-stroke-color', surface);
    };
    repeindre.current = () => { if (pret.current) peinture(); };
    // Dès que le style est lu (sans attendre les tuiles) : le thème sombre est posé avant la première image, pas de flash clair.
    const installer = () => {
      for (const couche of c.getStyle().layers ?? []) if (couche.id.startsWith('label_city')) c.setLayoutProperty(couche.id, 'visibility', 'none');
      el.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
      const vide = { type: 'FeatureCollection' as const, features: [] };
      for (const id of ['ligne', 'faite', 'trajet']) c.addSource(id, { type: 'geojson', data: ligneGeo([]) });
      for (const id of ['stations', 'moi', 'autour']) c.addSource(id, { type: 'geojson', data: vide });
      c.addLayer({ id: 'ligne', type: 'line', source: 'ligne', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-width': 7, 'line-opacity': 0.32 } });
      c.addLayer({ id: 'faite', type: 'line', source: 'faite', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-width': 7 } });
      c.addLayer({ id: 'trajet', type: 'line', source: 'trajet', layout: { 'line-cap': 'round' }, paint: { 'line-color': '#0a84ff', 'line-width': 4, 'line-dasharray': [0.6, 1.6] } });
      c.addLayer({ id: 'autour', type: 'circle', source: 'autour', paint: { 'circle-radius': 7, 'circle-stroke-width': 2.5 } });
      c.addLayer({ id: 'stations', type: 'circle', source: 'stations', paint: {
        'circle-radius': ['match', ['get', 'etat'], 'suivante', 11, 7],
        'circle-stroke-width': ['match', ['get', 'etat'], 'suivante', 6, 3.5],
      } });
      c.addLayer({ id: 'moi-halo', type: 'circle', source: 'moi', paint: { 'circle-radius': 16, 'circle-color': '#0a84ff', 'circle-opacity': 0.18 } });
      c.addLayer({ id: 'moi', type: 'circle', source: 'moi', paint: { 'circle-radius': 7, 'circle-color': '#0a84ff', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 3 } });
      peinture();
      pret.current = true;
      peindre();
      cadrer(false);
      const choisir = (e: MapLayerMouseEvent) => { const id = e.features?.[0]?.properties?.lieu; if (typeof id === 'string' && id) dernier.current.onLieu(id); };
      c.on('click', 'stations', choisir);
      c.on('click', 'autour', choisir);
    };
    if (c.isStyleLoaded()) installer(); else c.once('style.load', installer);
    const obs = new MutationObserver(() => { if (pret.current) peinture(); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { obs.disconnect(); c.remove(); carte.current = null; pret.current = false; };
  }, []);

  // Les données suivent Victor ; le cadrage seulement quand le moment change.
  useEffect(() => { peindre(); });
  useEffect(() => { if (pret.current) cadrer(true); }, [props.cleCadrage]);
  // Un nouveau jour, l'app restée ouverte : la ligne prend la couleur du jour (lue sur la page, déjà à jour ici).
  useEffect(() => { repeindre.current(); }, [props.jour]);

  return (
    <>
      <div ref={boite} className="plan-vivant absolute inset-0" style={{ position: 'absolute', inset: 0 }} role="img" aria-label="La ligne du jour sur le plan de Madrid" />
      <button type="button" onClick={() => cadrer(true)} aria-label="Recentrer le plan"
        className="absolute bottom-10 right-[var(--marge)] grid h-11 w-11 place-items-center rounded-full bg-surface/95 text-encre shadow-carte backdrop-blur-md active:scale-95">
        <LocateFixed aria-hidden size={20} />
      </button>
    </>
  );
}
