import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C} from './theme';

type Base = {height?: number; armUp?: number; flip?: boolean; style?: React.CSSProperties; phase?: number};

/** Pria berbaju koko + peci, flat, wajah tanpa detail. */
export const Man: React.FC<Base & {shirt?: string; ihram?: boolean}> = ({
  height = 520,
  armUp = 0,
  flip,
  style,
  phase = 0,
  shirt = C.emerald,
  ihram,
}) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f / 16 + phase) * 3;
  const body = ihram ? C.white : shirt;
  return (
    <svg viewBox="0 0 200 400" height={height} style={{overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined, ...style}}>
      <ellipse cx="100" cy="392" rx="70" ry="8" fill="rgba(0,0,0,0.08)" />
      <g transform={`translate(0 ${breathe * 0.3})`}>
        {/* kaki */}
        <rect x="74" y="330" width="22" height="58" rx="8" fill={ihram ? C.skin : C.emeraldDark} />
        <rect x="104" y="330" width="22" height="58" rx="8" fill={ihram ? C.skin : C.emeraldDark} />
        <ellipse cx="84" cy="388" rx="16" ry="7" fill={C.ink} />
        <ellipse cx="116" cy="388" rx="16" ry="7" fill={C.ink} />
        {/* badan */}
        <path d="M52 140 Q100 116 148 140 L156 340 Q100 352 44 340 Z" fill={body} stroke={ihram ? C.sandDark : 'none'} strokeWidth={3} />
        {ihram ? <path d="M60 136 L148 230 L150 250 L56 160 Z" fill={C.sandDark} opacity={0.7} /> : null}
        {!ihram ? <rect x="96" y="132" width="8" height="60" rx="3" fill={C.goldLight} /> : null}
        {/* lengan kiri (diam) */}
        <rect x="34" y="144" width="26" height="130" rx="13" fill={body} stroke={ihram ? C.sandDark : 'none'} strokeWidth={3} />
        <circle cx="47" cy="280" r="13" fill={C.skin} />
        {/* lengan kanan (bisa diangkat) */}
        <g transform={`rotate(${-armUp + breathe * 0.4} 152 150)`}>
          <rect x="140" y="144" width="26" height="130" rx="13" fill={body} stroke={ihram ? C.sandDark : 'none'} strokeWidth={3} />
          <circle cx="153" cy="280" r="13" fill={C.skin} />
        </g>
        {/* leher + kepala */}
        <rect x="90" y="104" width="20" height="26" fill={C.skin2} />
        <circle cx="100" cy="74" r="38" fill={C.skin} />
        <path d="M66 82 Q100 140 134 82 Q130 108 100 116 Q70 108 66 82 Z" fill={C.ink} opacity={0.85} />
        {/* peci (pria berihram tidak menutup kepala, jadi tampil rambut) */}
        {ihram ? (
          <path d="M64 66 Q62 34 100 34 Q138 34 136 66 Q120 50 100 50 Q80 50 64 66 Z" fill={C.ink} />
        ) : (
          <>
            <path d="M64 58 Q64 30 100 30 Q136 30 136 58 Z" fill={C.ink} />
            <rect x="64" y="52" width="72" height="8" rx="3" fill={C.gold} />
          </>
        )}
      </g>
    </svg>
  );
};

/** Wanita berhijab, flat. */
export const Woman: React.FC<Base & {hijab?: string; dress?: string}> = ({
  height = 480,
  armUp = 0,
  flip,
  style,
  phase = 1,
  hijab = C.gold,
  dress = C.emeraldLight,
}) => {
  const f = useCurrentFrame();
  const breathe = Math.sin(f / 16 + phase) * 3;
  return (
    <svg viewBox="0 0 200 400" height={height} style={{overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined, ...style}}>
      <ellipse cx="100" cy="392" rx="70" ry="8" fill="rgba(0,0,0,0.08)" />
      <g transform={`translate(0 ${breathe * 0.3})`}>
        <ellipse cx="84" cy="388" rx="15" ry="7" fill={C.ink} />
        <ellipse cx="116" cy="388" rx="15" ry="7" fill={C.ink} />
        <path d="M58 150 Q100 126 142 150 L164 384 Q100 394 36 384 Z" fill={dress} />
        <rect x="38" y="150" width="26" height="128" rx="13" fill={dress} transform="rotate(8 51 150)" />
        <circle cx="38" cy="280" r="12" fill={C.skin} />
        <g transform={`rotate(${-armUp + breathe * 0.4} 148 156)`}>
          <rect x="136" y="150" width="26" height="128" rx="13" fill={dress} transform="rotate(-8 149 150)" />
          <circle cx="162" cy="280" r="12" fill={C.skin} />
        </g>
        {/* hijab menjuntai */}
        <path d="M56 84 Q56 32 100 30 Q144 32 144 84 L156 180 Q100 204 44 180 Z" fill={hijab} />
        <ellipse cx="100" cy="82" rx="30" ry="34" fill={C.skin} />
        <path d="M68 70 Q100 30 132 70" fill="none" stroke={hijab} strokeWidth={10} />
      </g>
    </svg>
  );
};

/** Anak kecil (pakai figur pria, diperkecil). */
export const Child: React.FC<Base> = (p) => <Man {...p} height={p.height ?? 280} shirt={C.gold} />;
