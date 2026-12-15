import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD} from '../berapa/theme';
import {Pop, Rise, clamp, useSceneFade} from '../berapa/anim';

export type Part = string | {hl: string};

/** Judul besar; bagian {hl} disorot emas. Kata muncul satu per satu. */
export const Headline: React.FC<{parts: Part[]; size?: number; delay?: number; color?: string}> = ({
  parts,
  size = 84,
  delay = 4,
  color = C.emeraldDark,
}) => {
  const words: {w: string; hl: boolean}[] = [];
  parts.forEach((p) => {
    const hl = typeof p !== 'string';
    (typeof p === 'string' ? p : p.hl).split(' ').filter(Boolean).forEach((w) => words.push({w, hl}));
  });
  return (
    <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: size, lineHeight: 1.15, color, textAlign: 'center', maxWidth: 920}}>
      {words.map((x, i) => (
        <Rise key={i} delay={delay + i * 2.5} y={26} style={{display: 'inline-block', marginRight: '0.26em'}}>
          <span
            style={
              x.hl
                ? {background: `linear-gradient(transparent 58%, ${C.goldLight} 58%)`, padding: '0 4px', color: C.emerald}
                : undefined
            }
          >
            {x.w}
          </span>
        </Rise>
      ))}
    </div>
  );
};

export const Sub: React.FC<{children: React.ReactNode; delay: number; size?: number}> = ({children, delay, size = 44}) => (
  <Rise delay={delay} y={20}>
    <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: size, color: C.ink, textAlign: 'center', opacity: 0.82, maxWidth: 880}}>
      {children}
    </div>
  </Rise>
);

export const NumberBadge: React.FC<{n: number; delay?: number}> = ({n, delay = 0}) => (
  <Pop delay={delay}>
    <div
      style={{
        width: 110,
        height: 110,
        borderRadius: 55,
        background: C.emerald,
        border: `6px solid ${C.goldLight}`,
        color: C.white,
        fontFamily: HEAD,
        fontWeight: 800,
        fontSize: 58,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {n}
    </div>
  </Pop>
);

/** Kerangka adegan: area aman IG (atas 200px, bawah 380px). */
export const Frame: React.FC<{children: React.ReactNode; gap?: number; justify?: 'center' | 'flex-start'}> = ({
  children,
  gap = 40,
  justify = 'center',
}) => {
  const o = useSceneFade();
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 200], [1.0, 1.03], clamp);
  return (
    <AbsoluteFill
      style={{
        opacity: o,
        transform: `scale(${zoom})`,
        padding: '230px 70px 380px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: justify,
        gap,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

