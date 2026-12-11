import React, {useEffect, useState} from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  continueRender,
  delayRender,
  getStaticFiles,
  random,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {C, FONT_FILES} from './theme';
import {VO_FILE, layout} from './data';
import {Star8} from './Props';
import {CtaScene, HelperScene, HookScene, HotelScene, NoPackageScene, OthersScene, SeasonScene, TicketScene} from './Scenes';

const SCENES = {
  hook: HookScene,
  noPackage: NoPackageScene,
  ticket: TicketScene,
  hotel: HotelScene,
  season: SeasonScene,
  others: OthersScene,
  helper: HelperScene,
  cta: CtaScene,
};

const useLocalFonts = () => {
  const [handle] = useState(() => delayRender('Memuat font lokal'));
  useEffect(() => {
    Promise.all(
      FONT_FILES.map(async (f) => {
        const face = new FontFace(f.family, `url(${f.url})`, {weight: f.weight});
        await face.load();
        document.fonts.add(face);
      }),
    )
      .catch((e) => console.warn('Font gagal dimuat', e))
      .finally(() => continueRender(handle));
  }, [handle]);
};

const DOTS = Array.from({length: 14}, (_, i) => ({
  x: random(`bx${i}`) * 100,
  y: random(`by${i}`) * 100,
  s: 26 + random(`bs${i}`) * 40,
  r: random(`br${i}`) * 360,
  v: 0.2 + random(`bv${i}`) * 0.4,
}));

/** Latar krem pasir dengan ornamen bintang emas yang berputar pelan. */
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.sand}}>
      <AbsoluteFill
        style={{background: `radial-gradient(circle at 50% 40%, ${C.white} 0%, ${C.sand} 55%, ${C.sandDark} 100%)`, opacity: 0.8}}
      />
      {DOTS.map((d, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${d.x}%`,
            top: `${d.y}%`,
            opacity: 0.12,
            transform: `rotate(${d.r + frame * d.v}deg) translateY(${Math.sin(frame / 40 + i) * 10}px)`,
          }}
        >
          <Star8 size={d.s} color={i % 3 === 0 ? C.emerald : C.gold} />
        </div>
      ))}
      {/* garis bingkai emas tipis */}
      <div style={{position: 'absolute', inset: 34, border: `3px solid ${C.goldLight}`, borderRadius: 40, opacity: 0.7}} />
    </AbsoluteFill>
  );
};

export const BerapaVideo: React.FC = () => {
  useLocalFonts();
  const hasVo = getStaticFiles().some((f) => f.name === VO_FILE);
  return (
    <AbsoluteFill>
      <Background />
      {layout().map(({id, from, dur}) => {
        const Scene = SCENES[id];
        return (
          <Sequence key={id} from={from} durationInFrames={dur} name={id}>
            <Scene />
          </Sequence>
        );
      })}
      {hasVo ? <Audio src={staticFile(VO_FILE)} /> : null}
    </AbsoluteFill>
  );
};
