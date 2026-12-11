import React from 'react';
import {C} from './theme';

type P = {size?: number; style?: React.CSSProperties};

export const Plane: React.FC<P> = ({size = 220, style}) => (
  <svg viewBox="0 0 200 120" width={size} style={style}>
    <path d="M10 62 Q10 50 30 50 L150 50 Q190 52 194 62 Q190 72 150 74 L30 74 Q10 74 10 62 Z" fill={C.white} stroke={C.emeraldDark} strokeWidth={4} />
    <path d="M80 52 L120 8 L138 8 L112 52 Z" fill={C.emerald} />
    <path d="M80 72 L120 114 L138 114 L112 72 Z" fill={C.emerald} />
    <path d="M18 52 L8 22 L24 22 L44 52 Z" fill={C.gold} />
    {[60, 76, 92, 108, 124, 140].map((x) => (
      <circle key={x} cx={x} cy={60} r={4} fill={C.emeraldLight} />
    ))}
  </svg>
);

export const Calendar: React.FC<P & {marked?: number[]; label?: string}> = ({size = 300, style, marked = [], label = 'JADWAL'}) => (
  <svg viewBox="0 0 220 220" width={size} style={style}>
    <rect x="10" y="24" width="200" height="186" rx="22" fill={C.white} stroke={C.emeraldDark} strokeWidth={5} />
    <path d="M10 46 Q10 24 32 24 L188 24 Q210 24 210 46 L210 70 L10 70 Z" fill={C.emerald} />
    <text x="110" y="56" textAnchor="middle" fontFamily="PoppinsX" fontWeight={700} fontSize={20} fill={C.white} letterSpacing={3}>
      {label}
    </text>
    <rect x="52" y="8" width="12" height="32" rx="6" fill={C.gold} />
    <rect x="156" y="8" width="12" height="32" rx="6" fill={C.gold} />
    {Array.from({length: 20}, (_, i) => {
      const x = 30 + (i % 5) * 40;
      const y = 92 + Math.floor(i / 5) * 30;
      const on = marked.includes(i);
      return <circle key={i} cx={x} cy={y} r={on ? 13 : 7} fill={on ? C.gold : C.sandDark} />;
    })}
  </svg>
);

export const Mosque: React.FC<P & {color?: string}> = ({size = 360, style, color = C.emerald}) => (
  <svg viewBox="0 0 300 220" width={size} style={style}>
    <rect x="20" y="40" width="20" height="170" fill={color} />
    <path d="M18 42 L30 8 L42 42 Z" fill={C.gold} />
    <rect x="260" y="40" width="20" height="170" fill={color} />
    <path d="M258 42 L270 8 L282 42 Z" fill={C.gold} />
    <rect x="60" y="120" width="180" height="90" fill={color} />
    <path d="M90 122 Q90 50 150 44 Q210 50 210 122 Z" fill={color} />
    <rect x="146" y="18" width="8" height="28" fill={C.gold} />
    {[80, 120, 160, 200].map((x) => (
      <path key={x} d={`M${x} 210 L${x} 168 Q${x + 10} 150 ${x + 20} 168 L${x + 20} 210 Z`} fill={C.goldLight} />
    ))}
  </svg>
);

export const Hotel: React.FC<P & {floors?: number; color?: string}> = ({size = 200, style, floors = 6, color = C.gold}) => {
  const h = floors * 34 + 40;
  return (
    <svg viewBox={`0 0 140 ${h}`} width={size} style={style}>
      <rect x="10" y="20" width="120" height={h - 20} rx="6" fill={color} />
      <rect x="0" y="10" width="140" height="18" rx="5" fill={C.emeraldDark} />
      {Array.from({length: floors}, (_, r) =>
        [0, 1, 2].map((c) => (
          <rect key={`${r}${c}`} x={26 + c * 34} y={40 + r * 34} width={22} height={22} rx={3} fill={C.white} opacity={0.85} />
        )),
      )}
    </svg>
  );
};

export const Passport: React.FC<P> = ({size = 200, style}) => (
  <svg viewBox="0 0 160 200" width={size} style={style}>
    <rect x="10" y="6" width="140" height="188" rx="14" fill={C.emerald} />
    <circle cx="80" cy="82" r="30" fill="none" stroke={C.goldLight} strokeWidth={5} />
    <path d="M50 82 H110 M80 52 V112" stroke={C.goldLight} strokeWidth={3} />
    <text x="80" y="158" textAnchor="middle" fontFamily="PoppinsX" fontWeight={800} fontSize={24} fill={C.goldLight} letterSpacing={4}>
      VISA
    </text>
  </svg>
);

export const Train: React.FC<P> = ({size = 220, style}) => (
  <svg viewBox="0 0 220 150" width={size} style={style}>
    <path d="M20 40 Q20 20 60 20 L170 20 Q206 30 210 90 L210 110 L20 110 Z" fill={C.white} stroke={C.emeraldDark} strokeWidth={5} />
    <path d="M150 28 Q196 40 202 84 L150 84 Z" fill={C.emeraldLight} />
    <rect x="20" y="92" width="190" height="10" fill={C.gold} />
    {[36, 72, 108].map((x) => (
      <rect key={x} x={x} y={44} width={28} height={30} rx={5} fill={C.emeraldLight} />
    ))}
    <circle cx="60" cy="122" r="12" fill={C.ink} />
    <circle cx="170" cy="122" r="12" fill={C.ink} />
    <rect x="0" y="136" width="220" height="6" rx="3" fill={C.sandDark} />
  </svg>
);

export const Plate: React.FC<P> = ({size = 200, style}) => (
  <svg viewBox="0 0 200 160" width={size} style={style}>
    <ellipse cx="100" cy="100" rx="86" ry="48" fill={C.white} stroke={C.emeraldDark} strokeWidth={5} />
    <ellipse cx="100" cy="96" rx="56" ry="28" fill={C.sandDark} />
    <path d="M60 92 Q100 40 140 92 Z" fill={C.gold} />
    <circle cx="86" cy="76" r="8" fill={C.emeraldLight} />
    <circle cx="112" cy="70" r="7" fill={C.red} />
  </svg>
);

export const Laptop: React.FC<P> = ({size = 300, style}) => (
  <svg viewBox="0 0 260 170" width={size} style={style}>
    <rect x="30" y="6" width="200" height="130" rx="10" fill={C.emeraldDark} />
    <rect x="40" y="16" width="180" height="110" rx="4" fill={C.white} />
    {[34, 58, 82, 106].map((y, i) => (
      <g key={y}>
        <rect x="54" y={y - 8} width="14" height="14" rx="3" fill={i < 3 ? C.gold : C.sandDark} />
        <rect x="76" y={y - 5} width={110 - i * 12} height="8" rx="4" fill={C.sandDark} />
      </g>
    ))}
    <path d="M0 140 L260 140 L246 164 L14 164 Z" fill={C.emerald} />
  </svg>
);

export const Tag: React.FC<P> = ({size = 360, style}) => (
  <svg viewBox="0 0 300 180" width={size} style={style}>
    <path d="M60 10 L280 10 Q290 10 290 20 L290 160 Q290 170 280 170 L60 170 L10 90 Z" fill={C.goldLight} stroke={C.gold} strokeWidth={6} />
    <circle cx="58" cy="90" r="12" fill={C.sand} stroke={C.gold} strokeWidth={5} />
    <text x="180" y="78" textAnchor="middle" fontFamily="PoppinsX" fontWeight={700} fontSize={30} fill={C.emeraldDark} letterSpacing={6}>
      PAKET
    </text>
    <text x="180" y="130" textAnchor="middle" fontFamily="PoppinsX" fontWeight={800} fontSize={44} fill={C.emeraldDark}>
      Rp ???
    </text>
  </svg>
);

/** Bintang delapan (ornamen Islami sederhana). */
export const Star8: React.FC<P & {color?: string}> = ({size = 60, style, color = C.gold}) => (
  <svg viewBox="-50 -50 100 100" width={size} style={style}>
    <rect x="-30" y="-30" width="60" height="60" fill={color} />
    <rect x="-30" y="-30" width="60" height="60" fill={color} transform="rotate(45)" />
  </svg>
);
