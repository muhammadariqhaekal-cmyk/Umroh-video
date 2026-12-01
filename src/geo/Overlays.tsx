import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {F, Theme} from './theme';
import {Cam, clamp01, easeOut, fmtCoord, ramp, win} from './util';
import {LineIcon} from './LineIcon';

export const useT = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame / fps;
};

/** Grain film, vignette, gelap atas/bawah supaya teks terbaca. */
export const Atmos: React.FC<{theme: Theme; tint?: string; tintOpacity?: number}> = ({theme, tint, tintOpacity = 0}) => {
  const frame = useCurrentFrame();
  const night = theme.name === 'night';
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {tint && tintOpacity > 0 && <AbsoluteFill style={{background: tint, opacity: tintOpacity, mixBlendMode: night ? 'normal' : 'multiply'}} />}
      <AbsoluteFill
        style={{
          background: night
            ? 'linear-gradient(180deg, rgba(2,6,10,0.85) 0%, rgba(2,6,10,0) 22%, rgba(2,6,10,0) 62%, rgba(2,6,10,0.9) 100%)'
            : 'linear-gradient(180deg, rgba(233,220,190,0.9) 0%, rgba(233,220,190,0) 22%, rgba(233,220,190,0) 64%, rgba(233,220,190,0.92) 100%)',
        }}
      />
      <AbsoluteFill style={{background: `radial-gradient(ellipse 85% 70% at 50% 46%, transparent 45%, ${theme.vignette} 100%)`}} />
      <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: theme.grainOpacity, mixBlendMode: theme.grainBlend}}>
        <filter id="grainF">
          <feTurbulence type="fractalNoise" baseFrequency={night ? 0.9 : 0.6} numOctaves={2} seed={Math.floor(frame / 4) % 7} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grainF)" />
      </svg>
      {!night && (
        // noda perkamen
        <AbsoluteFill
          style={{
            background:
              'radial-gradient(circle at 18% 12%, rgba(120,80,30,0.18), transparent 18%), radial-gradient(circle at 86% 78%, rgba(120,80,30,0.16), transparent 20%), radial-gradient(circle at 70% 30%, rgba(120,80,30,0.08), transparent 14%)',
            mixBlendMode: 'multiply',
          }}
        />
      )}
      <div style={{position: 'absolute', inset: 30, border: `2px solid ${theme.panelBorder}`, opacity: 0.5}} />
      <div style={{position: 'absolute', inset: 40, border: `1px solid ${theme.panelBorder}`, opacity: 0.35}} />
    </AbsoluteFill>
  );
};

/** Kompas mawar angin. */
const Compass: React.FC<{theme: Theme; size?: number}> = ({theme, size = 150}) => {
  const frame = useCurrentFrame();
  const wob = Math.sin(frame / 40) * 4;
  const c = theme.ink;
  return (
    <svg width={size} height={size} viewBox="-100 -100 200 200" style={{opacity: 0.85}}>
      <circle r={84} fill="none" stroke={c} strokeWidth={2} opacity={0.6} />
      <circle r={70} fill="none" stroke={c} strokeWidth={1} opacity={0.4} strokeDasharray="2 6" />
      <g transform={`rotate(${wob})`}>
        <path d="M0,-80 L12,0 L0,80 L-12,0 Z" fill={c} opacity={0.85} />
        <path d="M-80,0 L0,12 L80,0 L0,-12 Z" fill={c} opacity={0.5} />
        <path d="M0,-80 L12,0 L0,0 Z" fill={theme.accent} />
        <path d="M-40,-40 L6,-6 L40,40 L-6,6 Z" fill={c} opacity={0.3} />
        <path d="M40,-40 L6,6 L-40,40 L-6,-6 Z" fill={c} opacity={0.3} />
      </g>
      <text y={-88} textAnchor="middle" fontFamily={F.title} fontWeight={700} fontSize={26} fill={c}>
        U
      </text>
    </svg>
  );
};

/** HUD navigasi: koordinat pusat kamera, kompas, skala jarak. */
export const HUD: React.FC<{theme: Theme; cam: Cam; a?: number}> = ({theme, cam, a = 1}) => {
  // km per piksel pada lintang pusat (Mercator)
  const s = 1080 / ((cam.span * Math.PI) / 180);
  const kmPerPx = (6371 * Math.cos((cam.lat * Math.PI) / 180)) / s;
  const nice = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000];
  const target = kmPerPx * 220;
  const km = nice.reduce((b, n) => (Math.abs(n - target) < Math.abs(b - target) ? n : b), nice[0]);
  const px = km / kmPerPx;
  return (
    <AbsoluteFill style={{opacity: a, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', right: 70, top: 300}}>
        <Compass theme={theme} size={130} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 76,
          top: 316,
          fontFamily: F.mono,
          fontSize: 24,
          color: theme.inkSoft,
          letterSpacing: 1,
          lineHeight: 1.6,
        }}
      >
        <div>{fmtCoord(cam.lon, cam.lat)}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6}}>
          <div style={{width: px, height: 10, border: `2px solid ${theme.inkSoft}`, borderTop: 'none', display: 'flex'}}>
            <div style={{flex: 1, background: theme.inkSoft, opacity: 0.6}} />
            <div style={{flex: 1}} />
          </div>
          <span>{km.toLocaleString('id-ID')} km</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Kepala video: judul seri + label bab. */
export const Header: React.FC<{theme: Theme; series: string; chapter?: string; chapterKey?: string; chapterA?: number}> = ({
  theme,
  series,
  chapter,
  chapterKey,
  chapterA = 1,
}) => (
  <div style={{position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center'}}>
    <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 9, color: theme.inkSoft, textTransform: 'uppercase'}}>{series}</div>
    {chapter && (
      <div
        style={{
          marginTop: 14,
          opacity: chapterA,
          transform: `translateY(${(1 - chapterA) * 16}px)`,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 18,
          fontFamily: F.title,
          fontWeight: 700,
          fontSize: 38,
          letterSpacing: 4,
          color: theme.ink,
        }}
      >
        {chapterKey && (
          <span style={{fontFamily: F.mono, fontSize: 24, color: theme.accent, border: `2px solid ${theme.accent}`, padding: '4px 12px', letterSpacing: 2}}>
            {chapterKey}
          </span>
        )}
        {chapter}
      </div>
    )}
  </div>
);

export type Phrase = {s: number; e: number; text: string};

/** Subtitle: kata menyala bertahap mengikuti durasi tiap frasa. */
export const Captions: React.FC<{theme: Theme; phrases: Phrase[]; bottom?: number}> = ({theme, phrases, bottom = 300}) => {
  const t = useT();
  const idx = phrases.findIndex((p, i) => {
    const next = phrases[i + 1];
    const end = next ? Math.min(next.s - 0.05, p.e + 1.2) : p.e + 1.5;
    return t >= p.s - 0.2 && t < end;
  });
  if (idx < 0) return null;
  const p = phrases[idx];
  const next = phrases[idx + 1];
  const end = next ? Math.min(next.s - 0.05, p.e + 1.2) : p.e + 1.5;
  const a = win(t, p.s - 0.2, end, 0.2, 0.2);
  const words = p.text.split(' ');
  const total = words.reduce((n, w) => n + w.length + 1, 0);
  let acc = 0;
  const night = theme.name === 'night';
  return (
    <div style={{position: 'absolute', left: 80, right: 80, bottom, display: 'flex', justifyContent: 'center', opacity: a}}>
      <div
        style={{
          textAlign: 'center',
          fontFamily: F.body,
          fontWeight: 600,
          fontSize: 46,
          lineHeight: 1.36,
          color: theme.ink,
          transform: `translateY(${(1 - a) * 14}px)`,
        }}
      >
        {words.map((w, i) => {
          const at = p.s + ((acc + w.length * 0.3) / total) * (p.e - p.s);
          acc += w.length + 1;
          const lit = clamp01((t - at + 0.12) / 0.18);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                marginRight: '0.26em',
                opacity: 0.38 + 0.62 * lit,
                color: lit > 0.5 ? theme.ink : theme.inkSoft,
                textShadow: night ? '0 3px 18px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.9)' : '0 0 12px rgba(244,234,210,0.95), 0 0 3px rgba(244,234,210,1)',
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Kartu info dengan ikon. */
export const Chip: React.FC<{theme: Theme; icon: string; text: string; sub?: string; a: number; iconColor?: string}> = ({theme, icon, text, sub, a, iconColor}) => (
  <div
    style={{
      opacity: a,
      transform: `translateY(${(1 - a) * 26}px) scale(${0.94 + 0.06 * a})`,
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      padding: '16px 26px 16px 18px',
      background: theme.panel,
      border: `2px solid ${theme.panelBorder}`,
      borderRadius: 6,
      boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
    }}
  >
    <LineIcon name={icon} size={58} color={iconColor ?? theme.accent} progress={a} />
    <div>
      <div style={{fontFamily: F.body, fontWeight: 700, fontSize: 32, color: theme.ink, letterSpacing: 0.5}}>{text}</div>
      {sub && <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 23, color: theme.inkSoft, marginTop: 2}}>{sub}</div>}
    </div>
  </div>
);

export const ChipRow: React.FC<{top: number; children: React.ReactNode; gap?: number; column?: boolean}> = ({top, children, gap = 16, column}) => (
  <div
    style={{
      position: 'absolute',
      top,
      left: 60,
      right: 60,
      display: 'flex',
      flexDirection: column ? 'column' : 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
      gap,
    }}
  >
    {children}
  </div>
);

/** Angka besar yang menghitung naik. */
export const BigStat: React.FC<{
  theme: Theme;
  top: number;
  a: number;
  value: string;
  label: string;
  kicker?: string;
  color?: string;
  size?: number;
}> = ({theme, top, a, value, label, kicker, color, size = 150}) => (
  <div style={{position: 'absolute', top, left: 0, right: 0, textAlign: 'center', opacity: a, transform: `scale(${0.9 + 0.1 * easeOut(a)})`}}>
    {kicker && <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, letterSpacing: 8, color: theme.inkSoft, textTransform: 'uppercase'}}>{kicker}</div>}
    <div
      style={{
        fontFamily: F.title,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.05,
        color: color ?? theme.accent,
        textShadow: theme.name === 'night' ? '0 8px 40px rgba(0,0,0,0.8)' : '0 0 24px rgba(244,234,210,0.9)',
      }}
    >
      {value}
    </div>
    <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 32, letterSpacing: 3, color: theme.ink, textTransform: 'uppercase'}}>{label}</div>
  </div>
);

/** Kalimat penekanan besar di tengah layar. */
export const Emphasis: React.FC<{theme: Theme; text: string; a: number; top?: number; size?: number; color?: string}> = ({theme, text, a, top = 760, size = 96, color}) => (
  <div style={{position: 'absolute', top, left: 70, right: 70, textAlign: 'center', opacity: a}}>
    <div
      style={{
        fontFamily: F.title,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.12,
        letterSpacing: 6 + (1 - a) * 18,
        color: color ?? theme.ink,
        filter: `blur(${(1 - a) * 8}px)`,
        textShadow: theme.name === 'night' ? '0 10px 50px rgba(0,0,0,0.95)' : '0 0 30px rgba(244,234,210,1)',
      }}
    >
      {text}
    </div>
  </div>
);

/** Stempel miring ala dokumen pelabuhan. */
export const Stamp: React.FC<{text: string; sub?: string; color: string; a: number; x: number; y: number; rot?: number}> = ({text, sub, color, a, x, y, rot = -10}) => {
  const s = 1.6 - 0.6 * easeOut(a);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,
        opacity: a,
        border: `5px double ${color}`,
        padding: '10px 26px',
        color,
        textAlign: 'center',
        fontFamily: F.title,
        fontWeight: 700,
        fontSize: 54,
        letterSpacing: 8,
        background: 'rgba(0,0,0,0.04)',
      }}
    >
      {text}
      {sub && <div style={{fontFamily: F.mono, fontSize: 22, letterSpacing: 3, marginTop: 2}}>{sub}</div>}
    </div>
  );
};

/** Hitung naik angka (mis. jarak km). */
export const countUp = (t: number, a: number, b: number, to: number) => Math.round(to * ramp(t, a, b));

/** Handle Instagram kecil di bawah. */
export const IGHandle: React.FC<{theme: Theme; handle: string; a?: number}> = ({theme, handle, a = 1}) => (
  <div style={{position: 'absolute', bottom: 200, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: 0.8 * a}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, fontFamily: F.body, fontWeight: 600, fontSize: 26, letterSpacing: 1.5, color: theme.inkSoft}}>
      <svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke={theme.inkSoft} strokeWidth={2}>
        <rect x={3} y={3} width={18} height={18} rx={5} />
        <circle cx={12} cy={12} r={4} />
        <circle cx={17.3} cy={6.7} r={0.6} fill={theme.inkSoft} />
      </svg>
      {handle}
    </div>
  </div>
);
