import React from 'react';

/** Ikon garis sederhana (viewBox 100×100), digambar sesuai progress 0–1. */
const P: Record<string, string[]> = {
  pot: ['M18 44 H82 L76 80 Q75 86 69 86 H31 Q25 86 24 80 Z', 'M12 44 H88', 'M36 34 Q40 26 36 18', 'M50 34 Q54 26 50 18', 'M64 34 Q68 26 64 18'],
  fish: ['M14 50 Q40 22 70 50 Q40 78 14 50 Z', 'M70 50 L88 36 L84 50 L88 64 Z', 'M30 46 A2 2 0 1 0 30.1 46'],
  water: ['M50 14 Q74 46 74 62 A24 24 0 0 1 26 62 Q26 46 50 14 Z', 'M38 64 Q40 74 50 76'],
  deed: ['M24 14 H64 L78 28 V86 H24 Z', 'M64 14 V28 H78', 'M34 44 H68', 'M34 56 H68', 'M34 68 H56'],
  jewel: ['M30 36 L42 22 H58 L70 36 L50 84 Z', 'M30 36 H70', 'M42 22 L50 36 L58 22', 'M50 36 V84'],
  minaret: ['M40 88 V40 H60 V88', 'M36 40 H64', 'M44 40 V30 Q50 18 56 30 V40', 'M50 18 V10', 'M30 88 H70', 'M72 30 Q80 40 72 50', 'M80 24 Q92 40 80 56'],
  virus: ['M50 30 A20 20 0 1 0 50.1 30', 'M50 30 V18', 'M50 70 V82', 'M30 50 H18', 'M70 50 H82', 'M36 36 L28 28', 'M64 64 L72 72', 'M64 36 L72 28', 'M36 64 L28 72'],
  flag: ['M26 90 V12', 'M26 14 H76 V50 H26'],
  shroud: ['M50 12 Q70 12 70 34 V78 Q70 90 50 90 Q30 90 30 78 V34 Q30 12 50 12 Z', 'M30 34 H70', 'M30 62 H70'],
  book: ['M50 26 Q34 16 14 20 V78 Q34 74 50 84 Q66 74 86 78 V20 Q66 16 50 26 Z', 'M50 26 V84'],
  palm: ['M50 90 Q46 60 52 34', 'M52 34 Q30 24 16 36', 'M52 34 Q36 14 22 16', 'M52 34 Q60 12 78 16', 'M52 34 Q74 26 86 40', 'M52 34 Q56 22 50 10', 'M30 90 H70'],
  sun: ['M50 32 A18 18 0 1 0 50.1 32', 'M50 10 V20', 'M50 80 V90', 'M10 50 H20', 'M80 50 H90', 'M22 22 L29 29', 'M71 71 L78 78', 'M78 22 L71 29', 'M29 71 L22 78'],
  moon: ['M60 14 A36 36 0 1 0 86 62 A28 28 0 0 1 60 14 Z'],
  clock: ['M50 14 A36 36 0 1 0 50.1 14', 'M50 28 V50 L66 60'],
  kaaba: ['M18 34 L50 20 L82 34 L50 48 Z', 'M18 34 L50 48 V86 L18 72 Z', 'M50 48 L82 34 V72 L50 86 Z', 'M18 46 L50 60 L82 46'],
  person: ['M50 16 A12 12 0 1 0 50.1 16', 'M28 88 V64 Q28 46 50 46 Q72 46 72 64 V88'],
  anchor: ['M50 22 A8 8 0 1 0 50.1 22', 'M50 30 V86', 'M34 44 H66', 'M20 62 Q22 86 50 86 Q78 86 80 62'],
  coin: ['M50 18 A32 32 0 1 0 50.1 18', 'M58 38 Q50 32 42 38 Q38 46 50 50 Q62 54 58 62 Q50 68 42 62', 'M50 30 V70'],
  wind: ['M12 40 H62 Q76 40 76 28 Q76 18 64 18', 'M12 56 H78 Q90 56 90 68 Q90 80 78 80', 'M12 72 H48'],
  snow: ['M50 12 V88', 'M17 31 L83 69', 'M17 69 L83 31', 'M42 18 L50 26 L58 18', 'M42 82 L50 74 L58 82'],
  sujud: ['M24 70 A9 9 0 1 0 24.1 70', 'M34 76 Q48 56 62 62 L74 80', 'M10 86 H90'],
};

export type LineIconName = keyof typeof P;

export const LineIcon: React.FC<{name: string; size?: number; color: string; progress?: number; stroke?: number}> = ({
  name,
  size = 64,
  color,
  progress = 1,
  stroke = 5,
}) => (
  <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {(P[name] ?? []).map((d, i) => (
      <path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, progress * 1.6 - i * 0.1))} />
    ))}
  </svg>
);
