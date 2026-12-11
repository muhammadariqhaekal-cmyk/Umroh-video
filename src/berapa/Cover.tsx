import React, {useEffect, useState} from 'react';
import {AbsoluteFill, continueRender, delayRender} from 'remotion';
import {C, FONT_FILES, HEAD, SERIF} from './theme';
import {Man} from './Characters';
import {Star8} from './Props';

/** Sampul Reels 1080x1920. Isi penting di tengah (area 1080x1350) supaya aman saat dipotong di grid. */
export const BerapaCover: React.FC = () => {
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
        [8, 14, 60], [84, 10, 44], [12, 80, 50], [88, 76, 70], [70, 30, 30], [20, 40, 34],
      ].map(([x, y, s], i) => (
        <div key={i} style={{position: 'absolute', left: `${x}%`, top: `${y}%`, opacity: 0.16, transform: `rotate(${i * 20}deg)`}}>
          <Star8 size={s} color={i % 2 ? C.emerald : C.gold} />
        </div>
      ))}
      <div style={{position: 'absolute', inset: 34, border: `3px solid ${C.goldLight}`, borderRadius: 40}} />

      <AbsoluteFill style={{top: 285, bottom: 285, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 40}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.gold, letterSpacing: 8}}>UMROH MANDIRI</div>
        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 150,
            lineHeight: 1.0,
            color: C.emeraldDark,
            textAlign: 'center',
            marginTop: 14,
          }}
        >
          <span style={{background: `linear-gradient(transparent 60%, ${C.goldLight} 60%)`, padding: '0 10px'}}>BERAPA?</span>
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 44, color: C.ink, opacity: 0.85, marginTop: 26}}>
          jawaban jujurnya di sini
        </div>

        <div style={{position: 'relative', marginTop: 30, width: 700, height: 700}}>
          {/* gelembung tanya */}
          <div
            style={{
              position: 'absolute',
              right: 40,
              top: 20,
              width: 220,
              height: 190,
              borderRadius: 60,
              background: C.gold,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: 150,
              color: C.white,
              boxShadow: `0 10px 0 ${C.emeraldDark}22`,
            }}
          >
            ?
          </div>
          <div style={{position: 'absolute', right: 190, top: 190, width: 0, height: 0, borderLeft: '30px solid transparent', borderRight: '30px solid transparent', borderTop: `44px solid ${C.gold}`, transform: 'rotate(20deg)'}} />
          {/* HP */}
          <div
            style={{
              position: 'absolute',
              left: 463,
              top: 300,
              width: 120,
              height: 210,
              borderRadius: 22,
              background: C.emeraldDark,
              border: `8px solid ${C.emeraldDark}`,
              transform: 'rotate(-12deg)',
              zIndex: 3,
            }}
          >
            <div style={{width: '100%', height: '100%', borderRadius: 14, background: C.white, display: 'flex', flexDirection: 'column', gap: 10, padding: 12}}>
              <div style={{height: 22, borderRadius: 11, background: C.sandDark, width: '80%'}} />
              <div style={{height: 22, borderRadius: 11, background: C.emerald, width: '70%', alignSelf: 'flex-end'}} />
              <div style={{height: 22, borderRadius: 11, background: C.sandDark, width: '85%'}} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 90, bottom: 0, zIndex: 2}}>
            <Man height={680} ihram armUp={52} />
          </div>
        </div>
      </AbsoluteFill>

      <div style={{position: 'absolute', bottom: 190, left: 0, right: 0, textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 38, color: C.emeraldDark}}>
        @muhammadariqhaekal
      </div>
    </AbsoluteFill>
  );
};
