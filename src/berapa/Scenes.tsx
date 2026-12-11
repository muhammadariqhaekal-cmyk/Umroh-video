import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, HEAD, SERIF} from './theme';
import {Pop, Rise, clamp, useBob, useEase, usePop, useSceneFade} from './anim';
import {Child, Man, Woman} from './Characters';
import {Calendar, Hotel, Laptop, Mosque, Passport, Plane, Plate, Star8, Tag, Train} from './Props';

/* ---------- komponen teks ---------- */

type Part = string | {hl: string};

/** Judul besar; bagian {hl} disorot emas. Kata muncul satu per satu. */
const Headline: React.FC<{parts: Part[]; size?: number; delay?: number; color?: string}> = ({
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

const Sub: React.FC<{children: React.ReactNode; delay: number; size?: number}> = ({children, delay, size = 44}) => (
  <Rise delay={delay} y={20}>
    <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: size, color: C.ink, textAlign: 'center', opacity: 0.82, maxWidth: 880}}>
      {children}
    </div>
  </Rise>
);

const NumberBadge: React.FC<{n: number; delay?: number}> = ({n, delay = 0}) => (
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
const Frame: React.FC<{children: React.ReactNode; gap?: number; justify?: 'center' | 'flex-start'}> = ({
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

/* ---------- 1. Hook: DM masuk ---------- */

const Bubble: React.FC<{text: string; delay: number; side?: 'l' | 'r'}> = ({text, delay, side = 'l'}) => (
  <Pop delay={delay} origin={side === 'l' ? 'left bottom' : 'right bottom'} style={{alignSelf: side === 'l' ? 'flex-start' : 'flex-end'}}>
    <div
      style={{
        background: side === 'l' ? C.sandDark : C.emerald,
        color: side === 'l' ? C.ink : C.white,
        fontFamily: HEAD,
        fontWeight: 500,
        fontSize: 36,
        padding: '18px 26px',
        borderRadius: 30,
        borderBottomLeftRadius: side === 'l' ? 6 : 30,
        maxWidth: 470,
      }}
    >
      {text}
    </div>
  </Pop>
);

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const shake = frame > 44 && frame < 60 ? Math.sin(frame * 2.4) * 5 : 0;
  const count = Math.min(99, Math.floor(interpolate(frame, [6, 70], [1, 99], clamp)));
  return (
    <Frame gap={44}>
      <Rise delay={0}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.gold, letterSpacing: 6, textTransform: 'uppercase'}}>
          Pertanyaan paling sering di DM
        </div>
      </Rise>
      <Pop delay={2}>
        <div
          style={{
            position: 'relative',
            width: 660,
            height: 940,
            borderRadius: 64,
            background: C.white,
            border: `14px solid ${C.emeraldDark}`,
            padding: '30px 34px',
            display: 'flex',
            flexDirection: 'column',
            gap: 26,
            transform: `rotate(${shake * 0.3}deg)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 18, paddingBottom: 18, borderBottom: `3px solid ${C.sandDark}`}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: C.gold}} />
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: C.ink}}>Pesan baru</div>
            <div
              style={{
                marginLeft: 'auto',
                background: C.red,
                color: C.white,
                fontFamily: HEAD,
                fontWeight: 800,
                fontSize: 28,
                borderRadius: 26,
                padding: '6px 18px',
              }}
            >
              {count}+
            </div>
          </div>
          <Bubble text="Assalamu'alaikum, Kak" delay={8} />
          <Bubble text="Umroh mandiri berapa, Kak?" delay={18} />
          <Bubble text="Paket mandirinya harga berapa ya?" delay={30} />
          <Bubble text="Kak, budget umroh mandiri berapa?" delay={42} />
        </div>
      </Pop>
    </Frame>
  );
};

/* ---------- 2. Tidak ada harga paket ---------- */

export const NoPackageScene: React.FC = () => {
  const frame = useCurrentFrame();
  const tagDrop = usePop(6, 10);
  const strike = interpolate(frame, [34, 46], [0, 1], clamp);
  return (
    <Frame gap={30}>
      <Headline parts={['Umroh mandiri', {hl: 'nggak punya'}, 'harga paket']} size={86} />
      <div style={{position: 'relative', width: 900, height: 640, display: 'flex', alignItems: 'flex-end', justifyContent: 'center'}}>
        <div style={{position: 'absolute', left: 40, bottom: 0}}>
          <Man height={560} armUp={interpolate(frame, [20, 34], [0, 70], clamp)} />
        </div>
        <div
          style={{
            position: 'absolute',
            right: 30,
            top: 120,
            transform: `translateY(${(1 - tagDrop) * -500}px) rotate(${-10 + Math.sin(frame / 14) * 3}deg)`,
          }}
        >
          <Tag size={420} />
          <svg viewBox="0 0 300 180" width={420} style={{position: 'absolute', inset: 0}}>
            <path
              d="M40 20 L280 160"
              stroke={C.red}
              strokeWidth={16}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - strike}
            />
            <path
              d="M280 20 L40 160"
              stroke={C.red}
              strokeWidth={16}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - interpolate(frame, [44, 56], [0, 1], clamp)}
            />
          </svg>
        </div>
      </div>
      <Pop delay={128}>
        <div
          style={{
            background: C.emerald,
            color: C.white,
            fontFamily: HEAD,
            fontWeight: 700,
            fontSize: 50,
            padding: '22px 44px',
            borderRadius: 24,
          }}
        >
          Biayanya, <span style={{color: C.goldLight}}>kamu yang tentukan</span>
        </div>
      </Pop>
    </Frame>
  );
};

/* ---------- 3. Tiket ---------- */

export const TicketScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const t = interpolate(frame, [4, durationInFrames - 6], [0, 1], clamp);
  const x = interpolate(t, [0, 1], [-260, 1100]);
  const y = 260 - Math.sin(t * Math.PI) * 220;
  return (
    <Frame gap={34}>
      <NumberBadge n={1} />
      <Headline parts={[{hl: 'Tiket'}, 'pesawat']} size={96} delay={4} />
      <Sub delay={14}>tergantung rute & tanggal berangkat</Sub>
      <div style={{position: 'relative', width: 940, height: 560}}>
        <svg width={940} height={560} style={{position: 'absolute', inset: 0}}>
          <path d="M60 470 Q470 -40 880 470" fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" />
          <circle cx="60" cy="470" r="18" fill={C.emerald} />
          <circle cx="880" cy="470" r="18" fill={C.emerald} />
        </svg>
        <div style={{position: 'absolute', left: 10, top: 500, fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.emeraldDark}}>
          Indonesia
        </div>
        <div style={{position: 'absolute', right: 10, top: 500, fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.emeraldDark}}>
          Saudi
        </div>
        <div style={{position: 'absolute', left: x - 120, top: y, transform: `rotate(${interpolate(t, [0, 0.5, 1], [-22, 0, 22])}deg)`}}>
          <Plane size={240} />
        </div>
        <Pop delay={24} style={{position: 'absolute', left: 330, top: 300}}>
          <Calendar size={280} marked={[3, 4, 11, 12]} label="TANGGAL" />
        </Pop>
      </div>
    </Frame>
  );
};

/* ---------- 4. Hotel ---------- */

export const HotelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const walk = interpolate(frame, [70, 200], [0, 1], clamp);
  return (
    <Frame gap={30}>
      <NumberBadge n={2} />
      <Headline parts={[{hl: 'Hotel'}, 'Makkah & Madinah']} size={84} delay={4} />
      <Sub delay={14}>dekat masjid, atau sedikit jalan kaki & lebih hemat</Sub>
      <div style={{position: 'relative', width: 940, height: 600, marginTop: 10}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, height: 8, borderRadius: 4, background: C.sandDark}} />
        <Rise delay={8} style={{position: 'absolute', left: 300, bottom: 46}}>
          <Mosque size={340} />
        </Rise>
        <Pop delay={20} origin="bottom" style={{position: 'absolute', left: 120, bottom: 46}}>
          <Hotel size={160} floors={9} color={C.gold} />
        </Pop>
        <Pop delay={30} origin="bottom" style={{position: 'absolute', right: 0, bottom: 46}}>
          <Hotel size={150} floors={5} color={C.emeraldLight} />
        </Pop>
        <Rise delay={26} style={{position: 'absolute', left: 60, top: 40}}>
          <div style={{background: C.gold, color: C.white, fontFamily: HEAD, fontWeight: 700, fontSize: 32, padding: '10px 22px', borderRadius: 18}}>
            dekat
          </div>
        </Rise>
        <Rise delay={36} style={{position: 'absolute', right: 0, top: 170}}>
          <div style={{background: C.emerald, color: C.white, fontFamily: HEAD, fontWeight: 700, fontSize: 32, padding: '10px 22px', borderRadius: 18}}>
            lebih hemat
          </div>
        </Rise>
        <svg width={940} height={600} style={{position: 'absolute', inset: 0}}>
          <path
            d="M800 548 L640 548"
            stroke={C.emeraldDark}
            strokeWidth={6}
            strokeDasharray="14 16"
            strokeLinecap="round"
            opacity={interpolate(frame, [34, 44], [0, 1], clamp)}
          />
        </svg>
        <div style={{position: 'absolute', bottom: 40, left: interpolate(walk, [0, 1], [760, 620])}}>
          <Man height={150} ihram flip phase={frame / 4} />
        </div>
      </div>
    </Frame>
  );
};

/* ---------- 5. Durasi & musim ---------- */

const Bar: React.FC<{label: string; h: number; color: string; delay: number}> = ({label, h, color, delay}) => {
  const p = useEase(delay, 26);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, width: 300}}>
      <div style={{height: 380, display: 'flex', alignItems: 'flex-end'}}>
        <div style={{width: 150, height: h * p, background: color, borderRadius: '20px 20px 6px 6px'}} />
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.emeraldDark, textAlign: 'center', lineHeight: 1.2, whiteSpace: 'pre-line'}}>{label}</div>
    </div>
  );
};

export const SeasonScene: React.FC = () => {
  const frame = useCurrentFrame();
  const flip = Math.floor(interpolate(frame, [6, 60], [0, 4], clamp));
  return (
    <Frame gap={30}>
      <NumberBadge n={3} />
      <Headline parts={[{hl: 'Durasi'}, '&', {hl: 'musim'}]} size={96} delay={4} />
      <Sub delay={12}>berapa lama di sana, dan kapan berangkat</Sub>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 20, marginTop: 20}}>
        <Pop delay={10}>
          <Calendar size={240} marked={[flip * 4, flip * 4 + 1, flip * 4 + 2]} label="HARI" />
        </Pop>
        <Bar label={'Liburan &\nRamadan'} h={360} color={C.gold} delay={22} />
        <Bar label="Musim sepi" h={170} color={C.emeraldLight} delay={30} />
      </div>
    </Frame>
  );
};

/* ---------- 6. Visa, transportasi, harian ---------- */

const Card: React.FC<{delay: number; label: string; children: React.ReactNode}> = ({delay, label, children}) => {
  const bob = useBob(20, 6, delay);
  return (
    <Pop delay={delay}>
      <div
        style={{
          width: 290,
          height: 360,
          background: C.white,
          borderRadius: 34,
          border: `4px solid ${C.sandDark}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 22,
          transform: `translateY(${bob}px)`,
        }}
      >
        {children}
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.emeraldDark, textAlign: 'center', lineHeight: 1.2, whiteSpace: 'pre-line'}}>{label}</div>
      </div>
    </Pop>
  );
};

export const OthersScene: React.FC = () => (
  <Frame gap={40}>
    <Headline parts={['Lalu', {hl: 'visa,'}, {hl: 'transportasi,'}, '&', {hl: 'kebutuhan harian'}]} size={76} delay={2} />
    <div style={{display: 'flex', gap: 22, marginTop: 20}}>
      <Card delay={10} label="Visa">
        <Passport size={150} />
      </Card>
      <Card delay={24} label="Transportasi">
        <Train size={210} />
      </Card>
      <Card delay={38} label={'Kebutuhan\nharian'}>
        <Plate size={200} />
      </Card>
    </div>
    <Pop delay={120}>
      <div style={{background: C.emerald, color: C.white, fontFamily: HEAD, fontWeight: 700, fontSize: 46, padding: '20px 40px', borderRadius: 24}}>
        Semua <span style={{color: C.goldLight}}>sesuai budget kamu</span>
      </div>
    </Pop>
  </Frame>
);

/* ---------- 7. Saya bantu menyusun ---------- */

const Check: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const p = usePop(delay);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 20, opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * 40}px)`}}>
      <div
        style={{
          width: 54,
          height: 54,
          borderRadius: 14,
          background: C.gold,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${p})`,
        }}
      >
        <svg viewBox="0 0 40 40" width={36}>
          <path d="M8 21 L17 30 L33 11" fill="none" stroke={C.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.emeraldDark}}>{text}</div>
    </div>
  );
};

export const HelperScene: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <Frame gap={30}>
      <Headline parts={['Saya', {hl: 'tidak jualan'}, 'paket.']} size={80} delay={2} />
      <Headline parts={['Saya', {hl: 'bantu kamu'}, 'menyusunnya.']} size={80} delay={76} />
      <div style={{position: 'relative', width: 940, height: 430, marginTop: 6}}>
        <div style={{position: 'absolute', left: 0, bottom: 0}}>
          <Man height={400} armUp={interpolate(frame, [30, 44], [0, 55], clamp)} />
        </div>
        <Pop delay={22} origin="bottom" style={{position: 'absolute', left: 250, bottom: 30}}>
          <Laptop size={300} />
        </Pop>
        <div style={{position: 'absolute', left: 250, right: 0, bottom: 0, height: 34, borderRadius: 10, background: C.gold, opacity: 0.9}} />
        <div style={{position: 'absolute', right: 150, bottom: 0}}>
          <Woman height={360} flip />
        </div>
        <div style={{position: 'absolute', right: 10, bottom: 0}}>
          <Child height={220} flip phase={2} />
        </div>
        <div style={{position: 'absolute', right: 300, bottom: 0}}>
          <Man height={390} flip phase={3} shirt={C.emeraldDark} />
        </div>
      </div>
      <div style={{display: 'flex', flexDirection: 'column', gap: 18, alignSelf: 'center', marginTop: 8}}>
        <Check text="Sesuai budget kamu" delay={144} />
        <Check text="Harga riil, tanpa markup" delay={186} />
        <Check text="Bayar langsung ke penyedia" delay={228} />
      </div>
    </Frame>
  );
};

/* ---------- 8. CTA ---------- */

const CtaCard: React.FC<{title: string; sub: string; delay: number; dark?: boolean}> = ({title, sub, delay, dark}) => (
  <Pop delay={delay}>
    <div
      style={{
        width: 860,
        padding: '34px 44px',
        borderRadius: 34,
        background: dark ? C.emerald : C.white,
        border: `5px solid ${dark ? C.emeraldDark : C.gold}`,
        display: 'flex',
        alignItems: 'center',
        gap: 30,
      }}
    >
      <Star8 size={70} color={dark ? C.goldLight : C.gold} />
      <div>
        <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 50, color: dark ? C.white : C.emeraldDark, lineHeight: 1.1}}>{title}</div>
        <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 32, color: dark ? C.goldLight : C.ink, marginTop: 8, opacity: 0.9}}>{sub}</div>
      </div>
    </div>
  </Pop>
);

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.max(0, Math.sin(frame / 6)) * 0.05;
  return (
    <Frame gap={38}>
      <Headline parts={['Mulai hitung', {hl: 'budget umroh'}, 'kamu']} size={88} delay={2} />
      <CtaCard title="Kalkulator Budget" sub="hitung sendiri komponen biayamu" delay={86} />
      <CtaCard title="Umroh Planning Session" sub="kalau sudah serius berangkat" delay={136} dark />
      <Pop delay={174}>
        <div
          style={{
            marginTop: 20,
            transform: `scale(${pulse})`,
            background: C.gold,
            color: C.white,
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 56,
            padding: '24px 60px',
            borderRadius: 60,
            display: 'flex',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <svg viewBox="0 0 40 40" width={46}>
            <path d="M20 34 V8 M9 18 L20 7 L31 18" fill="none" stroke={C.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Link di bio
        </div>
      </Pop>
      <Rise delay={184}>
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: C.emeraldDark}}>@muhammadariqhaekal</div>
      </Rise>
    </Frame>
  );
};
