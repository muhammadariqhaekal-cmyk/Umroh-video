import {LonLat, buildRoute} from './util';

export const PL: Record<string, LonLat> = {
  aceh: [95.32, 5.55],
  padang: [100.35, -0.95],
  minang: [100.37, -0.31], // Bukittinggi / Agam
  batavia: [106.82, -6.12],
  banten: [106.15, -6.03],
  surabaya: [112.73, -7.2],
  makassar: [119.41, -5.13],
  singapura: [103.85, 1.29],
  johor: [103.76, 1.6],
  kamaran: [42.6, 15.35],
  jeddah: [39.17, 21.49],
  makkah: [39.83, 21.42],
  cgk: [106.65, -6.13],
};

/** Jalur laut historis kira-kira: Batavia – Selat Malaka – Samudra Hindia – Teluk Aden – Bab el-Mandeb – Kamaran – Jeddah. */
const SEA: LonLat[] = [
  [106.82, -5.95],
  [107.3, -4.6],
  [107.35, -2.6],
  [106.2, -0.4],
  [104.6, 1.1],
  [103.6, 1.2],
  [101.6, 2.4],
  [99.6, 3.95],
  [97.6, 5.6],
  [95.2, 6.4],
  [88, 6.6],
  [81, 5.3],
  [72, 9],
  [62, 12],
  [54, 13.7],
  [48, 12.7],
  [45, 12.45],
  [43.45, 12.65],
  [42.85, 13.9],
  [42.45, 15.3],
  [41.4, 17.6],
  [40.15, 19.9],
  [39.1, 21.48],
];

export const SEA_ROUTE = buildRoute(SEA);

/** Rute pulang: Jeddah → ... → Singapura (berhenti di Selat Malaka). */
export const RETURN_ROUTE = buildRoute(SEA.slice(5).reverse());

export const FLIGHT = buildRoute([PL.cgk, PL.jeddah], false);
export const ARC_BANTEN = buildRoute([PL.banten, PL.makkah], false);
export const ARC_MINANG = buildRoute([PL.minang, PL.makkah], false);

/** Dari Selat Singapura/Johor pulang ke Batavia. */
export const HOME_ROUTE = buildRoute(SEA.slice(0, 6).reverse());
