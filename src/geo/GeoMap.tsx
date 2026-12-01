import React, {useMemo} from 'react';
import {geoGraticule, geoMercator, geoPath, GeoProjection} from 'd3-geo';
import {feature, mesh} from 'topojson-client';
import {useCurrentFrame} from 'remotion';
import countriesTopo from 'world-atlas/countries-50m.json';
import landTopo from 'world-atlas/land-50m.json';
import {Cam, LonLat, Route, routeSlice} from './util';
import {F, Theme} from './theme';

// ===== Data geografis (Natural Earth 1:50m via github.com/topojson/world-atlas) =====
const topoC = countriesTopo as any;
const topoL = landTopo as any;
const LAND = feature(topoL, topoL.objects.land) as any;
const COUNTRIES: Record<string, any> = {};
(feature(topoC, topoC.objects.countries) as any).features.forEach((f: any) => {
  COUNTRIES[f.id] = f;
});
const BORDERS = mesh(topoC, topoC.objects.countries, (a: any, b: any) => a !== b) as any;
const GRATICULE = geoGraticule().step([5, 5])();

export const W = 1080;
export const H = 1920;
export const MAP_CY = 860; // pusat kamera di layar (sedikit di atas tengah, ruang untuk teks bawah)

export const makeProjection = (cam: Cam): GeoProjection =>
  geoMercator()
    .rotate([-cam.lon, 0])
    .center([0, cam.lat])
    .scale(W / ((cam.span * Math.PI) / 180))
    .translate([W / 2, MAP_CY])
    .clipExtent([
      [-80, -80],
      [W + 80, H + 80],
    ]);

export type RouteDraw = {
  route: Route;
  progress: number;
  color?: string;
  width?: number;
  ghost?: boolean; // tampilkan seluruh rute samar (putus-putus)
  dashed?: boolean; // garis tempuh putus-putus bergerak
  vehicle?: 'sail' | 'steamer' | 'plane' | null;
  vehicleScale?: number;
  opacity?: number;
};

export type Marker = {
  lon: number;
  lat: number;
  label: string;
  sub?: string;
  a: number; // 0..1 kemunculan
  side?: 'left' | 'right' | 'up' | 'down';
  color?: string;
  pulse?: boolean;
  size?: number;
};

export type AreaLabel = {lon: number; lat: number; text: string; a: number; size?: number; spacing?: number};

type Props = {
  cam: Cam;
  theme: Theme;
  highlights?: Record<string, number>;
  routes?: RouteDraw[];
  markers?: Marker[];
  labels?: AreaLabel[];
  extra?: (project: (p: LonLat) => [number, number], frame: number) => React.ReactNode;
};

const toD = (pts: [number, number][]) =>
  pts.length < 2 ? '' : 'M' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L');

// ===== Kendaraan =====
const SailShip: React.FC<{color: string; hull: string; frame: number}> = ({color, hull, frame}) => {
  const bob = Math.sin(frame / 9) * 3;
  const tilt = Math.sin(frame / 13) * 3;
  return (
    <g transform={`translate(0,${bob}) rotate(${tilt})`}>
      <path d="M-58,-4 Q-30,6 0,4 Q30,6 58,-4" stroke={color} strokeWidth={2} fill="none" opacity={0.6} />
      <path d="M-50,-14 L52,-14 L40,4 L-42,4 Z" fill={hull} stroke={color} strokeWidth={2.5} />
      <path d="M2,-14 V-92 M-24,-14 V-72 M28,-14 V-62" stroke={color} strokeWidth={2.5} />
      <path d="M4,-88 Q34,-60 4,-22 Z" fill={color} opacity={0.92} />
      <path d="M-22,-68 Q2,-48 -22,-22 Z" fill={color} opacity={0.82} />
      <path d="M30,-58 Q50,-40 30,-22 Z" fill={color} opacity={0.75} />
      <path d="M2,-92 L18,-87 L2,-82 Z" fill={color} />
    </g>
  );
};

const Steamer: React.FC<{color: string; hull: string; frame: number}> = ({color, hull, frame}) => {
  const bob = Math.sin(frame / 10) * 2.5;
  return (
    <g transform={`translate(0,${bob})`}>
      {[0, 1, 2, 3].map((i) => {
        const k = ((frame / 30 + i / 4) % 1 + 1) % 1;
        return (
          <circle key={i} cx={-4 - k * 70} cy={-52 - k * 26} r={7 + k * 16} fill={color} opacity={0.35 * (1 - k)} />
        );
      })}
      <path d="M-62,-4 Q-30,6 0,4 Q30,6 62,-4" stroke={color} strokeWidth={2} fill="none" opacity={0.6} />
      <path d="M-58,-14 L60,-14 L48,4 L-50,4 Z" fill={hull} stroke={color} strokeWidth={2.5} />
      <path d="M-34,-28 H30 V-14 H-34 Z" fill={hull} stroke={color} strokeWidth={2.5} />
      <path d="M-8,-54 H8 V-28 H-8 Z" fill={color} />
      <path d="M-44,-14 V-50 M44,-14 V-46" stroke={color} strokeWidth={2.5} />
      <path d="M-44,-50 L44,-46" stroke={color} strokeWidth={1.2} opacity={0.7} />
    </g>
  );
};

const Plane: React.FC<{color: string}> = ({color}) => (
  <g transform="rotate(90) translate(-50,-50) scale(0.5)">
    <path
      d="M100 20 L112 80 L180 120 L180 135 L112 115 L108 160 L130 175 L130 185 L100 178 L70 185 L70 175 L92 160 L88 115 L20 135 L20 120 L88 80 Z"
      fill={color}
    />
  </g>
);

export const GeoMap: React.FC<Props> = ({cam, theme, highlights = {}, routes = [], markers = [], labels = [], extra}) => {
  const frame = useCurrentFrame();
  const proj = useMemo(() => makeProjection(cam), [cam.lon, cam.lat, cam.span]);
  const path = geoPath(proj);
  const landD = path(LAND) ?? '';
  const project = (p: LonLat) => (proj(p) ?? [-9999, -9999]) as [number, number];
  const night = theme.name === 'night';

  return (
    <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
      <defs>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={theme.seaTop} />
          <stop offset="1" stopColor={theme.seaBottom} />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <rect width={W} height={H} fill="url(#sea)" />
      <path d={path(GRATICULE) ?? ''} fill="none" stroke={theme.grid} strokeWidth={1} />

      {/* garis-garis air di sekitar pantai, khas peta laut kuno */}
      {[54, 34, 18].map((w, i) => (
        <path
          key={w}
          d={landD}
          fill="none"
          stroke={theme.waterLine}
          strokeWidth={w}
          strokeLinejoin="round"
          opacity={night ? [0.04, 0.06, 0.1][i] : [0.07, 0.1, 0.16][i]}
        />
      ))}

      <path d={landD} fill={theme.land} stroke="none" />

      {/* wilayah yang disorot */}
      {Object.entries(highlights).map(([id, v]) =>
        v > 0.001 && COUNTRIES[id] ? (
          <g key={id} opacity={v}>
            <path d={path(COUNTRIES[id]) ?? ''} fill={theme.highlight} opacity={night ? 0.16 : 0.3} filter="url(#soft)" />
            <path d={path(COUNTRIES[id]) ?? ''} fill={theme.highlight} fillOpacity={night ? 0.12 : 0.28} stroke={theme.highlight} strokeWidth={3} />
          </g>
        ) : null,
      )}

      <path d={path(BORDERS) ?? ''} fill="none" stroke={theme.border} strokeWidth={1.4} strokeDasharray="6 5" />
      <path d={landD} fill="none" stroke={theme.landStroke} strokeWidth={night ? 1.6 : 1.8} opacity={0.9} />

      {/* label wilayah */}
      {labels.map((l, i) => {
        if (l.a <= 0.001) return null;
        const [x, y] = project([l.lon, l.lat]);
        return (
          <text
            key={i}
            x={x}
            y={y}
            textAnchor="middle"
            fontFamily={F.serif}
            fontStyle="italic"
            fontWeight={600}
            fontSize={l.size ?? 40}
            letterSpacing={(l.spacing ?? 10) * (0.6 + 0.4 * l.a)}
            fill={theme.ink}
            opacity={0.7 * l.a}
          >
            {l.text}
          </text>
        );
      })}

      {/* rute */}
      {routes.map((r, i) => {
        const color = r.color ?? theme.route;
        const width = r.width ?? 5;
        const done = routeSlice(r.route, r.progress).map(project);
        const ghost = r.ghost ? r.route.pts.map(project) : null;
        const head = done[done.length - 1];
        const prev = done[Math.max(0, done.length - 6)];
        const ang = (Math.atan2(head[1] - prev[1], head[0] - prev[0]) * 180) / Math.PI;
        const flip = head[0] - prev[0] < -0.01;
        const vs = r.vehicleScale ?? 1;
        return (
          <g key={i} opacity={r.opacity ?? 1}>
            {ghost && <path d={toD(ghost)} fill="none" stroke={theme.routeGhost} strokeWidth={width * 0.6} strokeDasharray="4 10" strokeLinecap="round" />}
            {done.length > 1 && (
              <>
                <path d={toD(done)} fill="none" stroke={color} strokeWidth={width * 2.6} opacity={0.18} strokeLinecap="round" strokeLinejoin="round" />
                <path
                  d={toD(done)}
                  fill="none"
                  stroke={color}
                  strokeWidth={width}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={r.dashed ? '16 12' : undefined}
                  strokeDashoffset={r.dashed ? -frame * 1.2 : undefined}
                />
              </>
            )}
            {r.vehicle && r.progress > 0 && r.progress < 1.0001 && (
              <g transform={`translate(${head[0]},${head[1]})`}>
                {r.vehicle === 'plane' ? (
                  <g transform={`rotate(${ang}) scale(${vs})`} filter="url(#glow)">
                    <Plane color={night ? '#fff6e2' : theme.ink} />
                  </g>
                ) : (
                  <g transform={`scale(${(flip ? -1 : 1) * vs},${vs})`}>
                    {r.vehicle === 'sail' ? (
                      <SailShip color={night ? '#f5e3b8' : theme.ink} hull={night ? '#3a2a1a' : '#8b5a33'} frame={frame} />
                    ) : (
                      <Steamer color={night ? '#f5e3b8' : theme.ink} hull={night ? '#2b2b2b' : '#5a3a22'} frame={frame} />
                    )}
                  </g>
                )}
              </g>
            )}
          </g>
        );
      })}

      {extra && extra(project, frame)}

      {/* penanda kota */}
      {markers.map((m, i) => {
        if (m.a <= 0.001) return null;
        const [x, y] = project([m.lon, m.lat]);
        const c = m.color ?? theme.accent;
        const s = m.size ?? 1;
        const side = m.side ?? 'right';
        const dx = side === 'right' ? 34 : side === 'left' ? -34 : 0;
        const dy = side === 'up' ? -46 : side === 'down' ? 60 : 0;
        const anchor = side === 'right' ? 'start' : side === 'left' ? 'end' : 'middle';
        return (
          <g key={i} opacity={m.a}>
            {m.pulse !== false &&
              [0, 1].map((k) => {
                const ph = ((frame / 45 + k / 2) % 1 + 1) % 1;
                return <circle key={k} cx={x} cy={y} r={(10 + ph * 46) * s} fill="none" stroke={c} strokeWidth={2.5} opacity={(1 - ph) * 0.8} />;
              })}
            <circle cx={x} cy={y} r={11 * s * m.a} fill={c} stroke={night ? '#0a1824' : '#f4ead2'} strokeWidth={3} />
            <text
              x={x + dx}
              y={y + dy + 12}
              textAnchor={anchor}
              fontFamily={F.title}
              fontWeight={700}
              fontSize={38 * s}
              letterSpacing={4}
              fill={theme.ink}
              stroke={night ? 'rgba(4,9,15,0.85)' : 'rgba(244,234,210,0.9)'}
              strokeWidth={8}
              paintOrder="stroke"
            >
              {m.label}
            </text>
            {m.sub && (
              <text
                x={x + dx}
                y={y + dy + 50 * s}
                textAnchor={anchor}
                fontFamily={F.body}
                fontWeight={500}
                fontSize={25 * s}
                letterSpacing={2}
                fill={c}
                stroke={night ? 'rgba(4,9,15,0.85)' : 'rgba(244,234,210,0.9)'}
                strokeWidth={7}
                paintOrder="stroke"
              >
                {m.sub}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};
