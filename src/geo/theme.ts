import {loadFont as loadCinzel} from '@remotion/google-fonts/Cinzel';
import {loadFont as loadCormorant} from '@remotion/google-fonts/CormorantGaramond';
import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadPlex} from '@remotion/google-fonts/IBMPlexMono';
import {loadFont as loadAmiri} from '@remotion/google-fonts/Amiri';

loadCinzel('normal', {weights: ['500', '700']});
loadCormorant('italic', {weights: ['500', '600']});
loadCormorant('normal', {weights: ['500', '600']});
loadMontserrat('normal', {weights: ['400', '500', '600', '700']});
loadPlex('normal', {weights: ['400', '500']});
loadAmiri('normal', {weights: ['400', '700']});

export const F = {
  title: '"Cinzel", Georgia, serif',
  serif: '"Cormorant Garamond", Georgia, serif',
  body: '"Montserrat", "Helvetica Neue", Arial, sans-serif',
  mono: '"IBM Plex Mono", Menlo, monospace',
  arabic: '"Amiri", serif',
};

export type Theme = {
  name: string;
  seaTop: string;
  seaBottom: string;
  land: string;
  landStroke: string;
  waterLine: string;
  border: string;
  grid: string;
  highlight: string;
  route: string;
  routeGhost: string;
  ink: string; // warna teks utama
  inkSoft: string;
  accent: string; // emas / merah
  danger: string;
  panel: string; // latar kartu
  panelBorder: string;
  vignette: string;
  grainBlend: 'overlay' | 'multiply' | 'soft-light';
  grainOpacity: number;
};

/** Video 1 — "Malam Samudra": navy pekat, garis emas, emosional. */
export const NIGHT: Theme = {
  name: 'night',
  seaTop: '#0a1824',
  seaBottom: '#04090f',
  land: '#1b2a30',
  landStroke: '#d6b16a',
  waterLine: '#d6b16a',
  border: 'rgba(214,177,106,0.28)',
  grid: 'rgba(214,177,106,0.10)',
  highlight: '#e9c37a',
  route: '#f3d48f',
  routeGhost: 'rgba(243,212,143,0.22)',
  ink: '#f5ead3',
  inkSoft: 'rgba(245,234,211,0.72)',
  accent: '#e9c37a',
  danger: '#e0705a',
  panel: 'rgba(6,14,22,0.78)',
  panelBorder: 'rgba(233,195,122,0.45)',
  vignette: 'rgba(0,0,0,0.85)',
  grainBlend: 'overlay',
  grainOpacity: 0.16,
};

/** Video 2 — "Peta Kuno": perkamen, tinta coklat, rute merah. */
export const PARCHMENT: Theme = {
  name: 'parchment',
  seaTop: '#e8dcbf',
  seaBottom: '#d9c69e',
  land: '#cdb184',
  landStroke: '#4a3220',
  waterLine: '#6b4a2b',
  border: 'rgba(74,50,32,0.35)',
  grid: 'rgba(74,50,32,0.12)',
  highlight: '#b8572f',
  route: '#a3271b',
  routeGhost: 'rgba(163,39,27,0.25)',
  ink: '#2e1f12',
  inkSoft: 'rgba(46,31,18,0.75)',
  accent: '#a3271b',
  danger: '#a3271b',
  panel: 'rgba(244,234,210,0.93)',
  panelBorder: 'rgba(74,50,32,0.55)',
  vignette: 'rgba(70,42,18,0.75)',
  grainBlend: 'multiply',
  grainOpacity: 0.22,
};
