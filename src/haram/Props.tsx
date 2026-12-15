import React from 'react';
import {C} from '../berapa/theme';

type P = {size?: number; style?: React.CSSProperties};

/** Pintu lengkung masjid dengan papan nomor di atasnya. */
export const Gate: React.FC<P & {num?: string; name?: string; color?: string; glow?: number}> = ({
  size = 200,
  style,
  num = '79',
  name,
  color = C.emerald,
  glow = 0,
}) => (
  <svg viewBox="0 0 200 300" width={size} style={{overflow: 'visible', ...style}}>
    <rect x="6" y="70" width="188" height="230" rx="6" fill={C.white} stroke={C.sandDark} strokeWidth={4} />
    <path d="M30 300 L30 160 Q30 96 100 90 Q170 96 170 160 L170 300 Z" fill={color} />
    <path d="M48 300 L48 166 Q48 116 100 110 Q152 116 152 166 L152 300 Z" fill={C.emeraldDark} opacity={0.35} />
    <line x1="100" y1="112" x2="100" y2="300" stroke={C.goldLight} strokeWidth={3} opacity={0.6} />
    {/* papan nomor */}
    {glow > 0 ? <rect x="36" y={-6} width="128" height="74" rx="16" fill={C.goldLight} opacity={glow * 0.7} /> : null}
    <rect x="44" y="2" width="112" height="58" rx="12" fill={C.gold} />
    <text x="100" y="45" textAnchor="middle" fontFamily="PoppinsX" fontWeight={800} fontSize={40} fill={C.white}>
      {num}
    </text>
    {name ? (
      <text x="100" y="86" textAnchor="middle" fontFamily="PoppinsX" fontWeight={700} fontSize={16} fill={C.emeraldDark} letterSpacing={1}>
        {name}
      </text>
    ) : null}
  </svg>
);

/** Menara jam (patokan titik kumpul), versi flat sederhana. */
export const ClockTower: React.FC<P> = ({size = 260, style}) => (
  <svg viewBox="0 0 160 420" width={size} style={style}>
    <rect x="76" y="0" width="8" height="40" fill={C.gold} />
    <circle cx="80" cy="6" r="7" fill={C.gold} />
    <path d="M56 110 L80 36 L104 110 Z" fill={C.emerald} />
    <rect x="40" y="108" width="80" height="110" rx="6" fill={C.emeraldDark} />
    <circle cx="80" cy="162" r="34" fill={C.white} stroke={C.gold} strokeWidth={6} />
    <path d="M80 162 L80 138 M80 162 L96 170" stroke={C.emeraldDark} strokeWidth={5} strokeLinecap="round" />
    <rect x="28" y="216" width="104" height="204" rx="4" fill={C.emerald} />
    {[0, 1, 2, 3, 4].map((r) => (
      <rect key={r} x="44" y={234 + r * 36} width="72" height="18" rx="3" fill={C.goldLight} opacity={0.55} />
    ))}
  </svg>
);

/** Penanda lokasi (pin). */
export const Pin: React.FC<P & {color?: string}> = ({size = 120, style, color = C.red}) => (
  <svg viewBox="0 0 100 130" width={size} style={style}>
    <path d="M50 126 Q12 76 12 48 A38 38 0 0 1 88 48 Q88 76 50 126 Z" fill={color} />
    <circle cx="50" cy="48" r="16" fill={C.white} />
  </svg>
);

/** Kartu nama hotel. */
export const HotelCard: React.FC<P> = ({size = 360, style}) => (
  <svg viewBox="0 0 300 180" width={size} style={style}>
    <rect x="4" y="4" width="292" height="172" rx="18" fill={C.white} stroke={C.gold} strokeWidth={6} />
    <rect x="4" y="4" width="90" height="172" rx="18" fill={C.emerald} />
    <rect x="70" y="4" width="24" height="172" fill={C.emerald} />
    <rect x="28" y="56" width="42" height="64" rx="4" fill={C.goldLight} />
    {[0, 1, 2].map((r) => (
      <rect key={r} x="36" y={64 + r * 18} width="26" height="10" rx="2" fill={C.emerald} opacity={0.7} />
    ))}
    <text x="118" y="60" fontFamily="PoppinsX" fontWeight={800} fontSize={26} fill={C.emeraldDark}>
      HOTEL
    </text>
    <rect x="118" y="80" width="150" height="10" rx="5" fill={C.sandDark} />
    <rect x="118" y="102" width="120" height="10" rx="5" fill={C.sandDark} />
    <rect x="118" y="124" width="140" height="10" rx="5" fill={C.sandDark} />
    <circle cx="262" cy="150" r="10" fill={C.gold} />
  </svg>
);

/** Dompet terbuka. */
export const Wallet: React.FC<P> = ({size = 320, style}) => (
  <svg viewBox="0 0 260 180" width={size} style={style}>
    <rect x="6" y="30" width="248" height="144" rx="22" fill={C.emeraldDark} />
    <rect x="6" y="30" width="248" height="40" rx="18" fill={C.emerald} />
    <rect x="180" y="92" width="74" height="50" rx="14" fill={C.emerald} />
    <circle cx="208" cy="117" r="9" fill={C.goldLight} />
  </svg>
);
