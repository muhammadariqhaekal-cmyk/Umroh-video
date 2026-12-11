import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const usePop = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping, stiffness: 140, mass: 0.7}});
};

export const useEase = (delay: number, len = 18) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay, fps, config: {damping: 200}, durationInFrames: len});
};

/** Muncul: naik + fade (flat, tanpa blur). */
export const Rise: React.FC<{delay: number; y?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  delay,
  y = 40,
  style,
  children,
}) => {
  const p = useEase(delay);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * y}px)`, ...style}}>{children}</div>;
};

/** Muncul: membesar dengan sedikit pantulan. */
export const Pop: React.FC<{delay: number; style?: React.CSSProperties; children: React.ReactNode; origin?: string}> = ({
  delay,
  style,
  children,
  origin = 'center',
}) => {
  const p = usePop(delay);
  return (
    <div style={{opacity: Math.min(1, p * 1.5), transform: `scale(${p})`, transformOrigin: origin, ...style}}>{children}</div>
  );
};

/** Fade masuk/keluar adegan + geser halus. */
export const useSceneFade = (inLen = 10, outLen = 10) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = interpolate(frame, [0, inLen], [0, 1], clamp);
  const b = interpolate(frame, [durationInFrames - outLen, durationInFrames], [1, 0], clamp);
  return Math.min(a, b);
};

export const useBob = (speed = 18, amp = 6, phase = 0) => {
  const frame = useCurrentFrame();
  return Math.sin(frame / speed + phase) * amp;
};
