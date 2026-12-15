import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {C, FONT_FILES, HEAD, SERIF} from '../berapa/theme';
import {Man} from '../berapa/Characters';
import {Star8} from '../berapa/Props';
import {Gate, Pin} from './Props';

/** Sampul Reels 1080x1920. Isi penting di tengah (area 1080x1350) supaya aman saat dipotong di grid. */
export const HaramCover: React.FC = () => {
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
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.gold, letterSpacing: 8}}>3 PATOKAN</div>
        <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 132, lineHeight: 1.0, color: C.emeraldDark, textAlign: 'center', marginTop: 14}}>
          <span style={{background: `linear-gradient(transparent 60%, ${C.goldLight} 60%)`, padding: '0 10px'}}>ANTI NYASAR</span>
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.emerald, marginTop: 22}}>di Masjidil Haram</div>
        <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 40, color: C.ink, opacity: 0.85, marginTop: 10}}>wajib tahu sebelum pertama kali ke sana</div>

        <div style={{position: 'relative', marginTop: 30, width: 760, height: 620}}>
          <div style={{position: 'absolute', right: 20, top: 40}}>
            <Gate size={300} num="79" name="KING FAHD GATE" />
          </div>
          <div style={{position: 'absolute', right: 0, top: -20}}>
            <Pin size={84} color={C.red} />
          </div>
          <div style={{position: 'absolute', left: 60, bottom: 0}}>
            <Man height={600} ihram armUp={60} />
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
