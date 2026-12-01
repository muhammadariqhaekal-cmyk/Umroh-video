import {geoDistance, geoInterpolate} from 'd3-geo';

export type LonLat = [number, number];

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** 0→1 antara detik a dan b (dengan easing). */
export const ramp = (t: number, a: number, b: number, ease = easeInOut) => ease(clamp01((t - a) / (b - a)));

/** Jendela tampil: fade-in di a, fade-out di b. */
export const win = (t: number, a: number, b: number, fin = 0.45, fout = 0.45) =>
  Math.min(ramp(t, a, a + fin, easeOut), 1 - ramp(t, b - fout, b, easeInOut));

export type Cam = {lon: number; lat: number; span: number};
export type CamKey = Cam & {t: number};

/** Kamera peta: interpolasi antar keyframe; span (lebar bujur yang terlihat) diinterpolasi logaritmik. */
export const cameraAt = (t: number, keys: CamKey[]): Cam => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t <= b.t) {
      const p = easeInOut(clamp01((t - a.t) / (b.t - a.t)));
      return {
        lon: lerp(a.lon, b.lon, p),
        lat: lerp(a.lat, b.lat, p),
        span: Math.exp(lerp(Math.log(a.span), Math.log(b.span), p)),
      };
    }
  }
  return keys[keys.length - 1];
};

/** Haluskan garis waypoint (Chaikin) supaya rute melengkung alami. */
const chaikin = (pts: LonLat[], iter = 3): LonLat[] => {
  let p = pts;
  for (let k = 0; k < iter; k++) {
    const out: LonLat[] = [p[0]];
    for (let i = 0; i < p.length - 1; i++) {
      const [x0, y0] = p[i];
      const [x1, y1] = p[i + 1];
      out.push([0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1]);
      out.push([0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1]);
    }
    out.push(p[p.length - 1]);
    p = out;
  }
  return p;
};

export type Route = {pts: LonLat[]; cum: number[]; total: number; km: number};

/** Bangun rute: dihaluskan (opsional) lalu dipadatkan mengikuti lingkaran besar. */
export const buildRoute = (waypoints: LonLat[], smooth = true): Route => {
  const base = smooth ? chaikin(waypoints) : waypoints;
  const pts: LonLat[] = [base[0]];
  for (let i = 0; i < base.length - 1; i++) {
    const d = geoDistance(base[i], base[i + 1]);
    const n = Math.max(1, Math.ceil(d / 0.004));
    const f = geoInterpolate(base[i], base[i + 1]);
    for (let k = 1; k <= n; k++) pts.push(f(k / n) as LonLat);
  }
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + geoDistance(pts[i - 1], pts[i]));
  const total = cum[cum.length - 1];
  return {pts, cum, total, km: total * 6371};
};

/** Potongan rute dari 0 sampai progress (0–1). */
export const routeSlice = (r: Route, progress: number): LonLat[] => {
  const target = clamp01(progress) * r.total;
  const out: LonLat[] = [];
  for (let i = 0; i < r.pts.length; i++) {
    if (r.cum[i] <= target) out.push(r.pts[i]);
    else {
      const prev = r.cum[i - 1];
      const f = (target - prev) / (r.cum[i] - prev || 1);
      out.push(geoInterpolate(r.pts[i - 1], r.pts[i])(f) as LonLat);
      break;
    }
  }
  return out;
};

export const routePoint = (r: Route, progress: number): LonLat => {
  const s = routeSlice(r, progress);
  return s[s.length - 1];
};

/** Fraksi rute (0–1) yang paling dekat ke suatu titik — untuk tahu kapan kapal "tiba". */
export const fractionNear = (r: Route, p: LonLat) => {
  let best = 0;
  let bd = Infinity;
  r.pts.forEach((q, i) => {
    const d = geoDistance(q, p);
    if (d < bd) {
      bd = d;
      best = i;
    }
  });
  return r.cum[best] / r.total;
};

export const fmtKm = (n: number) => Math.round(n).toLocaleString('id-ID');

export const fmtCoord = (lon: number, lat: number) => {
  const dm = (v: number) => {
    const a = Math.abs(v);
    const d = Math.floor(a);
    const m = Math.floor((a - d) * 60);
    return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}′`;
  };
  return `${dm(lat)}${lat >= 0 ? 'LU' : 'LS'}  ${dm(lon)}${lon >= 0 ? 'BT' : 'BB'}`;
};
