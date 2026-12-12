// Le plan de Madrid : tuiles vectorielles gratuites d'OpenFreeMap (données OpenStreetMap, sans clé),
// habillées comme la maquette « Línea » en clair et en sombre. Les lieux sont des points à la couleur du jour,
// l'hôtel une station cerclée d'encre. Chargé à la demande (MapLibre est lourd) : rien avant d'ouvrir Explorer.
import { useEffect, useRef } from 'react';
import { Map as CarteML, setWorkerUrl, type GeoJSONSource, type MapLayerMouseEvent, type MapOptions } from 'maplibre-gl';
// MapLibre cherche son « worker » à côté de son propre fichier ; Vite le déplace : on lui donne l'adresse du worker empaqueté.
import urlWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';

setWorkerUrl(urlWorker);
import positron from './positron.json';
import type { Lieu } from '../data/types';

export interface PropsCarte {
  lieux: Lieu[];
  /** Le lieu dont la fiche est ouverte : le plan s'y pose quand il change, jamais à chaque affichage de l'écran. */
  choisi: Lieu | null;
  hotel: { lat: number; lon: number };
  favoris: string[];
  onChoisir: (id: string) => void;
  /** Hauteur (px) cachée en bas par la feuille : le plan centre ce qui reste visible. */
  masqueBas: number;
}

type Theme = 'clair' | 'sombre';
const PEINTURE: Record<Theme, Record<string, Record<string, string>>> = {
  clair: {
    background: { 'background-color': '#e9ecf0' }, park: { 'fill-color': '#d3e6cc' }, water: { 'fill-color': '#c4d8e8' },
    landuse_residential: { 'fill-color': '#e3e6eb' }, landcover_wood: { 'fill-color': '#cfe2c8' }, building: { 'fill-color': '#d9dde4' },
    highway_minor: { 'line-color': '#ffffff' }, highway_path: { 'line-color': '#f4f5f7' }, highway_major_inner: { 'line-color': '#ffffff' },
    highway_major_casing: { 'line-color': '#cfd4dc' }, 'highway-name-minor': { 'text-color': '#565c69', 'text-halo-color': '#ffffff' },
    'highway-name-major': { 'text-color': '#565c69', 'text-halo-color': '#ffffff' }, 'highway-name-path': { 'text-color': '#7a808c', 'text-halo-color': '#ffffff' },
    label_other: { 'text-color': '#3c414b', 'text-halo-color': '#ffffff' }, label_city: { 'text-color': '#14161b', 'text-halo-color': '#ffffff' },
  },
  sombre: {
    background: { 'background-color': '#0e131b' }, park: { 'fill-color': '#13261b' }, water: { 'fill-color': '#132536' },
    landuse_residential: { 'fill-color': '#121821' }, landcover_wood: { 'fill-color': '#13261b' }, building: { 'fill-color': '#1a222e' },
    highway_minor: { 'line-color': '#283141' }, highway_path: { 'line-color': '#1f2734' }, highway_major_inner: { 'line-color': '#334056' },
    highway_major_casing: { 'line-color': '#0e131b' }, 'highway-name-minor': { 'text-color': '#a7aebb', 'text-halo-color': '#0e131b' },
    'highway-name-major': { 'text-color': '#a7aebb', 'text-halo-color': '#0e131b' }, 'highway-name-path': { 'text-color': '#8a92a1', 'text-halo-color': '#0e131b' },
    label_other: { 'text-color': '#c5cbd6', 'text-halo-color': '#0e131b' }, label_city: { 'text-color': '#f1f3f7', 'text-halo-color': '#0e131b' },
    // Ce que Positron dessine en blanc ou en gris clair : à éteindre de nuit.
    highway_motorway_inner: { 'line-color': '#3a4760' }, highway_motorway_bridge_inner: { 'line-color': '#3a4760' }, tunnel_motorway_inner: { 'line-color': '#2a3446' },
    highway_motorway_casing: { 'line-color': '#0e131b' }, highway_motorway_bridge_casing: { 'line-color': '#0e131b' }, tunnel_motorway_casing: { 'line-color': '#0e131b' },
    highway_major_subtle: { 'line-color': '#283141' }, highway_motorway_subtle: { 'line-color': '#283141' },
    railway: { 'line-color': '#2a3446' }, railway_dashline: { 'line-color': '#1a222e' }, railway_transit: { 'line-color': '#2a3446' }, railway_transit_dashline: { 'line-color': '#1a222e' },
    railway_service: { 'line-color': '#2a3446' }, railway_service_dashline: { 'line-color': '#1a222e' },
    'aeroway-area': { 'fill-color': '#1a222e' }, 'aeroway-runway': { 'line-color': '#2a3446' }, 'aeroway-taxiway': { 'line-color': '#222b38' }, 'aeroway-runway-casing': { 'line-color': '#222b38' },
    road_area_pier: { 'fill-color': '#0e131b' }, road_pier: { 'line-color': '#0e131b' }, waterway: { 'line-color': '#132536' },
    boundary_2: { 'line-color': '#3a4558' }, boundary_3: { 'line-color': '#3a4558' },
    water_name_point_label: { 'text-color': '#7f9cc4', 'text-halo-color': '#0e131b' }, water_name_line_label: { 'text-color': '#7f9cc4', 'text-halo-color': '#0e131b' },
    airport: { 'text-color': '#a7aebb', 'text-halo-color': '#0e131b' }, label_village: { 'text-color': '#c5cbd6', 'text-halo-color': '#0e131b' },
    label_town: { 'text-color': '#c5cbd6', 'text-halo-color': '#0e131b' },
  },
};
// Ce que le thème sombre a changé doit revenir à l'original en clair : on garde les couleurs d'origine.
const ORIGINE: Record<string, Record<string, unknown>> = {};

const themeActuel = (): Theme => (document.documentElement.dataset.theme === 'sombre' ? 'sombre' : 'clair');
const couleur = (nom: string, racine: Element) => getComputedStyle(racine).getPropertyValue(nom).trim() || '#e3368c';

export function habiller(carte: CarteML, conteneur: Element) {
  const t = themeActuel();
  type Prop = Parameters<CarteML['setPaintProperty']>[1];
  // Première fois : on retient la peinture d'origine de chaque propriété qu'un thème touche.
  for (const peinture of Object.values(PEINTURE)) {
    for (const [couche, props] of Object.entries(peinture)) {
      if (!carte.getLayer(couche)) continue;
      ORIGINE[couche] ??= {};
      for (const prop of Object.keys(props)) if (!(prop in ORIGINE[couche]!)) ORIGINE[couche]![prop] = carte.getPaintProperty(couche, prop as Prop);
    }
  }
  for (const [couche, props] of Object.entries(ORIGINE)) {
    for (const [prop, origine] of Object.entries(props)) {
      const val = PEINTURE[t][couche]?.[prop] ?? origine;
      if (val !== undefined && val !== null) carte.setPaintProperty(couche, prop as Prop, val as Parameters<CarteML['setPaintProperty']>[2]);
    }
  }
  const fonce = couleur('--ligne-fonce', conteneur);
  const surface = couleur('--surface', conteneur);
  const encre = couleur('--encre', conteneur);
  if (carte.getLayer('lieux')) {
    carte.setPaintProperty('lieux', 'circle-color', fonce);
    carte.setPaintProperty('lieux', 'circle-stroke-color', surface);
    carte.setPaintProperty('lieu-choisi', 'circle-color', fonce);
    carte.setPaintProperty('lieu-choisi', 'circle-stroke-color', surface);
    carte.setPaintProperty('hotel', 'circle-color', surface);
    carte.setPaintProperty('hotel', 'circle-stroke-color', encre);
  }
}

const geojson = (lieux: Lieu[], favoris: string[]) => ({
  type: 'FeatureCollection' as const,
  features: lieux.map((l) => ({
    type: 'Feature' as const,
    properties: { id: l.id, fav: favoris.includes(l.id) ? 1 : 0 },
    geometry: { type: 'Point' as const, coordinates: [l.lon, l.lat] },
  })),
});

export default function Carte({ lieux, choisi, hotel, favoris, onChoisir, masqueBas }: PropsCarte) {
  const boite = useRef<HTMLDivElement>(null);
  const carte = useRef<CarteML | null>(null);
  const pret = useRef(false);
  const rappel = useRef(onChoisir);
  rappel.current = onChoisir;

  useEffect(() => {
    const conteneur = boite.current!;
    const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const c = new CarteML({
      container: conteneur,
      style: positron as unknown as MapOptions['style'],
      center: [hotel.lon, hotel.lat],
      zoom: 14.2,
      attributionControl: { compact: true, customAttribution: 'OpenFreeMap' },
      pitchWithRotate: false,
      dragRotate: false,
      fadeDuration: reduit ? 0 : 200,
    });
    c.touchZoomRotate.disableRotation();
    carte.current = c;
    c.on('load', () => {
      c.addSource('lieux', { type: 'geojson', data: geojson(lieux, favoris) });
      c.addSource('hotel', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [hotel.lon, hotel.lat] } } });
      c.addLayer({ id: 'lieux', type: 'circle', source: 'lieux', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 4, 16, 8], 'circle-stroke-width': 2 } });
      c.addLayer({ id: 'lieu-choisi', type: 'circle', source: 'lieux', filter: ['==', ['get', 'id'], ''], paint: { 'circle-radius': 12, 'circle-stroke-width': 4 } });
      c.addLayer({ id: 'hotel', type: 'circle', source: 'hotel', paint: { 'circle-radius': 8, 'circle-stroke-width': 4 } });
      habiller(c, conteneur);
      pret.current = true;
      c.on('click', 'lieux', (e: MapLayerMouseEvent) => {
        const id = e.features?.[0]?.properties?.id;
        if (typeof id === 'string') rappel.current(id);
      });
      c.on('mouseenter', 'lieux', () => { c.getCanvas().style.cursor = 'pointer'; });
      c.on('mouseleave', 'lieux', () => { c.getCanvas().style.cursor = ''; });
    });
    // Le thème change avec l'iPhone : on rhabille le plan sans le recharger.
    const obs = new MutationObserver(() => { if (pret.current) habiller(c, conteneur); });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => { obs.disconnect(); c.remove(); carte.current = null; pret.current = false; };
    // La carte se crée une seule fois ; les changements passent par les effets suivants.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const c = carte.current;
    if (!c || !pret.current) return;
    (c.getSource('lieux') as GeoJSONSource | undefined)?.setData(geojson(lieux, favoris));
  }, [lieux, favoris]);

  // Le plan se pose sur le lieu choisi quand il change, ou quand la feuille change de hauteur : pas quand l'écran
  // se rafraîchit (toutes les 30 s), ce qui défaisait ce que Victor avait déplacé du doigt.
  useEffect(() => {
    const c = carte.current;
    if (!c) return;
    const appliquer = () => {
      c.setFilter('lieu-choisi', ['==', ['get', 'id'], choisi?.id ?? '']);
      if (!choisi) return;
      const reduit = matchMedia('(prefers-reduced-motion: reduce)').matches;
      c.easeTo({ center: [choisi.lon, choisi.lat], zoom: Math.max(c.getZoom(), 15), padding: { top: 60, bottom: masqueBas, left: 0, right: 0 }, duration: reduit ? 0 : 650 });
    };
    if (pret.current) appliquer(); else c.once('load', appliquer);
  }, [choisi, masqueBas]);

  useEffect(() => {
    const c = carte.current;
    const src = c && pret.current ? (c.getSource('hotel') as GeoJSONSource | undefined) : undefined;
    src?.setData({ type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: [hotel.lon, hotel.lat] } });
  }, [hotel.lat, hotel.lon]);

  // Style en ligne : la feuille de MapLibre force « position: relative » sur son conteneur.
  return <div ref={boite} style={{ position: 'absolute', inset: 0 }} aria-label="Plan de Madrid" role="region" />;
}
