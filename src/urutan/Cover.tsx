import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {C, FONT_FILES, HEAD, SERIF} from '../berapa/theme';
import {Man} from '../berapa/Characters';
import {Star8} from '../berapa/Props';
import {Kaaba, GreenDome} from './Scenes';

/** Sampul Reels 1080x1920. Isi penting di tengah (area 1080x1350) supaya aman saat dipotong di grid. */
export const UrutanCover: React.FC = () => {
  const [handle] = useState(() => delayRender('font sampul'));
  useEffect(() => {
    Promise.all(
      FONT_FILES.map(async (f) => {
        const face = new FontFace(f.family, `url(${f.url})`, {weight: f.weight});
        await face.load();
        document.fonts.add(face);
      }),
    ).finally(() => continueRender(handle));
  }, [handle]);

  return (
    <AbsoluteFill style={{background: C.sand}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 55%, ${C.white} 0%, ${C.sand} 55%, ${C.sandDark} 100%)`}} />
      {[
        [8, 14, 60], [84, 10, 44], [12, 80, 50], [88, 76, 70], [74, 32, 30], [16, 42, 34],
      ].map(([x, y, s], i) => (
        <div key={i} style={{position: 'absolute', left: `${x}%`, top: `${y}%`, opacity: 0.16, transform: `rotate(${i * 20}deg)`}}>
          <Star8 size={s} color={i % 2 ? C.emerald : C.gold} />
        </div>
      ))}
      <div style={{position: 'absolute', inset: 34, border: `3px solid ${C.goldLight}`, borderRadius: 40}} />

      <AbsoluteFill style={{top: 285, bottom: 285, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 40}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.gold, letterSpacing: 8}}>UMROH MANDIRI</div>
        <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 112, lineHeight: 1.05, color: C.emeraldDark, textAlign: 'center', marginTop: 14}}>
          <span style={{background: `linear-gradient(transparent 60%, ${C.goldLight} 60%)`, padding: '0 10px'}}>MAKKAH</span> atau{' '}
          <span style={{background: `linear-gradient(transparent 60%, ${C.goldLight} 60%)`, padding: '0 10px'}}>MADINAH</span> dulu?
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 46, color: C.emerald, marginTop: 22}}>beda urutan, beda tempat ihram</div>

        <div style={{position: 'relative', marginTop: 30, width: 860, height: 560}}>
          <div style={{position: 'absolute', left: 0, top: 120}}>
            <Kaaba size={260} />
          </div>
          <div style={{position: 'absolute', right: 0, top: 110}}>
            <GreenDome size={270} />
          </div>
          <div style={{position: 'absolute', left: 300, bottom: 0}}>
            <Man height={540} ihram armUp={60} />
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 10, borderRadius: 5, background: C.sandDark}} />
        </div>
      </AbsoluteFill>

      <div style={{position: 'absolute', bottom: 190, left: 0, right: 0, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: C.emeraldDark}}>
        @muhammadariqhaekal
      </div>
    </AbsoluteFill>
  );
};
