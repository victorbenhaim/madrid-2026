// Maquette b : la ligne du jour tracée sur le vrai plan de Madrid (stations reliées comme une ligne de métro),
// les stations passées pleines, la prochaine cerclée, la position de Victor et son trajet vers la prochaine.
import { useEffect, useRef } from 'react';
import { Map as CarteML, LngLatBounds, setWorkerUrl, type MapOptions } from 'maplibre-gl';
import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import positron from '../explorer/positron.json';
import { habiller } from '../explorer/Carte';
import { REPERES } from '../data/reperes';
import type { Etape } from '../data/types';
import type { Point } from '../lib/copilote';

setWorkerUrl(urlWorker);
const couleur = (nom: string, el: Element) => getComputedStyle(el).getPropertyValue(nom).trim() || '#e1261c';

export default function CartePlan({ etapes, coches, position, prochaine }: { etapes: Etape[]; coches: string[]; position: Point | null; prochaine: string | null }) {
  const boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = boite.current!;
    // Les étapes « en option » (un concert à l'autre bout de la ville) ne font pas partie de la ligne.
    const stations = etapes.filter((e) => !e.option).map((e) => ({ e, r: (e.lieuId && REPERES[e.lieuId]) || (e.evenementId && REPERES[e.evenementId]) || null }))
      .filter((x): x is { e: Etape; r: NonNullable<typeof x.r> } => Boolean(x.r));
    const coord = (x: { r: { lat: number; lon: number } }) => [x.r.lon, x.r.lat] as [number, number];
    const iSuiv = stations.findIndex((x) => x.e.id === prochaine);
    const c = new CarteML({ container: el, style: positron as unknown as MapOptions['style'], center: [-3.705, 40.415], zoom: 14, attributionControl: { compact: true, customAttribution: 'OpenFreeMap' }, dragRotate: false, pitchWithRotate: false, fadeDuration: 0 });
    c.on('load', () => {
      habiller(c, el);
      // Pas de « Madrid » en travers de la ligne ; l'attribution reste, repliée en « i ».
      for (const couche of c.getStyle().layers ?? []) if (couche.id.startsWith('label_city')) c.setLayoutProperty(couche.id, 'visibility', 'none');
      el.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show');
      const ligne = couleur('--ligne', el);
      const surface = couleur('--surface', el);
      const ligneGeo = (pts: [number, number][]) => ({ type: 'Feature' as const, properties: {}, geometry: { type: 'LineString' as const, coordinates: pts } });
      c.addSource('ligne', { type: 'geojson', data: ligneGeo(stations.map(coord)) });
      c.addSource('faite', { type: 'geojson', data: ligneGeo(stations.slice(0, Math.max(1, iSuiv)).map(coord)) });
      c.addSource('stations', { type: 'geojson', data: { type: 'FeatureCollection', features: stations.map((x, k) => ({ type: 'Feature', properties: { etat: coches.includes(x.e.id) ? 'faite' : k === iSuiv ? 'suivante' : 'plus-tard' }, geometry: { type: 'Point', coordinates: coord(x) } })) } });
      c.addLayer({ id: 'ligne', type: 'line', source: 'ligne', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ligne, 'line-width': 7, 'line-opacity': 0.35 } });
      c.addLayer({ id: 'faite', type: 'line', source: 'faite', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ligne, 'line-width': 7 } });
      if (position && iSuiv >= 0) {
        c.addSource('trajet', { type: 'geojson', data: ligneGeo([[position.lon, position.lat], coord(stations[iSuiv]!)]) });
        c.addLayer({ id: 'trajet', type: 'line', source: 'trajet', layout: { 'line-cap': 'round' }, paint: { 'line-color': '#0a84ff', 'line-width': 4, 'line-dasharray': [0.6, 1.6] } });
      }
      c.addLayer({ id: 'stations', type: 'circle', source: 'stations', paint: {
        'circle-radius': ['match', ['get', 'etat'], 'suivante', 11, 7],
        'circle-color': ['match', ['get', 'etat'], 'faite', ligne, surface],
        'circle-stroke-color': ligne, 'circle-stroke-width': ['match', ['get', 'etat'], 'suivante', 6, 3.5],
      } });
      if (position) {
        c.addSource('moi', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [position.lon, position.lat] } } });
        c.addLayer({ id: 'moi-halo', type: 'circle', source: 'moi', paint: { 'circle-radius': 16, 'circle-color': '#0a84ff', 'circle-opacity': 0.18 } });
        c.addLayer({ id: 'moi', type: 'circle', source: 'moi', paint: { 'circle-radius': 7, 'circle-color': '#0a84ff', 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 3 } });
      }
      // Cadrage sur ce qui compte maintenant : la station d'avant, la prochaine et les deux suivantes.
      const b = new LngLatBounds();
      const debut = Math.max(0, iSuiv - 1);
      (iSuiv >= 0 ? stations.slice(debut, iSuiv + 3) : stations).forEach((x) => b.extend(coord(x)));
      if (position) b.extend([position.lon, position.lat]);
      c.fitBounds(b, { padding: { top: 120, bottom: 80, left: 48, right: 48 }, duration: 0, maxZoom: 16 });
    });
    return () => c.remove();
  }, [etapes, coches, position, prochaine]);
  return <div ref={boite} className="absolute inset-0" style={{ position: 'absolute', inset: 0 }} aria-label="La ligne du jour sur le plan" role="img" />;
}
