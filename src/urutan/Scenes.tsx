import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, SERIF} from '../berapa/theme';
import {Pop, Rise, clamp, useBob} from '../berapa/anim';
import {Man, Woman} from '../berapa/Characters';
import {Laptop, Plane, Star8} from '../berapa/Props';
import {Frame, Headline, Sub} from './ui';
import {T, at} from './data';

const Chip: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number}> = ({
  children,
  bg = C.emerald,
  color = C.white,
  size = 44,
}) => (
  <div
    style={{
      background: bg,
      color,
      fontFamily: HEAD,
      fontWeight: 700,
      fontSize: size,
      padding: '20px 38px',
      borderRadius: 24,
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      maxWidth: 940,
    }}
  >
    {children}
  </div>
);

const Label: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = C.gold}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color, letterSpacing: 5, textAlign: 'center'}}>{children}</div>
);

/** Ka'bah flat sederhana (simbol Makkah). */
const Kaaba: React.FC<{size?: number}> = ({size = 240}) => (
  <svg viewBox="0 0 200 200" width={size}>
    <path d="M30 60 L100 36 L170 60 L170 170 L100 192 L30 170 Z" fill={C.ink} />
    <path d="M100 36 L170 60 L100 82 L30 60 Z" fill="#3a3934" />
    <path d="M30 86 L100 108 L170 86 L170 102 L100 124 L30 102 Z" fill={C.gold} />
    <path d="M100 82 L100 192" stroke="#1d1c19" strokeWidth={3} />
    <rect x="118" y="132" width="26" height="40" rx="3" fill={C.gold} transform="skewY(-18) translate(0 52)" />
  </svg>
);

/** Kubah hijau (simbol Madinah). */
const GreenDome: React.FC<{size?: number}> = ({size = 240}) => (
  <svg viewBox="0 0 200 200" width={size}>
    <rect x="20" y="130" width="160" height="62" rx="6" fill={C.white} stroke={C.sandDark} strokeWidth={4} />
    <path d="M50 132 Q50 58 100 50 Q150 58 150 132 Z" fill={C.emeraldLight} />
    <path d="M70 132 Q70 76 100 70 Q112 74 120 86 Q100 90 92 132 Z" fill={C.white} opacity={0.25} />
    <rect x="96" y="22" width="8" height="30" fill={C.gold} />
    <circle cx="100" cy="18" r="8" fill={C.gold} />
    <rect x="164" y="40" width="16" height="92" fill={C.white} stroke={C.sandDark} strokeWidth={3} />
    <path d="M162 42 L172 14 L182 42 Z" fill={C.gold} />
  </svg>
);

/** Kain ihram terlipat. */
const IhramCloth: React.FC<{size?: number}> = ({size = 200}) => (
  <svg viewBox="0 0 200 140" width={size}>
    <rect x="10" y="40" width="180" height="90" rx="14" fill={C.white} stroke={C.sandDark} strokeWidth={5} />
    <rect x="22" y="14" width="156" height="40" rx="12" fill={C.white} stroke={C.sandDark} strokeWidth={5} />
    <path d="M30 80 L170 80 M30 100 L170 100" stroke={C.sandDark} strokeWidth={4} />
  </svg>
);

/** Mobil flat (perjalanan darat Madinah -> Bir Ali -> Makkah). */
const Car: React.FC<{size?: number}> = ({size = 220}) => (
  <svg viewBox="0 0 220 110" width={size}>
    <path d="M14 70 L30 40 Q38 26 56 26 L150 26 Q168 26 178 40 L200 66 Q210 70 210 80 L210 88 L10 88 L10 78 Q10 72 14 70 Z" fill={C.emerald} />
    <path d="M44 44 Q48 36 58 36 L98 36 L98 62 L36 62 Z M108 36 L146 36 Q156 36 162 44 L174 62 L108 62 Z" fill={C.white} opacity={0.85} />
    <circle cx="56" cy="90" r="17" fill={C.ink} />
    <circle cx="164" cy="90" r="17" fill={C.ink} />
    <circle cx="56" cy="90" r="7" fill={C.goldLight} />
    <circle cx="164" cy="90" r="7" fill={C.goldLight} />
  </svg>
);

/* ---------- 1. Hook ---------- */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const swing = Math.sin(frame / 10) * 6;
  return (
    <Frame gap={30}>
      <Rise delay={0}>
        <Label>UMROH MANDIRI</Label>
      </Rise>
      <Headline parts={[{hl: 'Makkah'}, 'dulu atau', {hl: 'Madinah'}, 'dulu?']} size={92} delay={at('hook', T.makkah0)} />
      <div style={{position: 'relative', width: 940, height: 560}}>
        <Pop delay={at('hook', T.makkah0)} style={{position: 'absolute', left: 20, top: 40}}>
          <div style={{transform: `rotate(${-swing}deg)`}}>
            <Kaaba size={250} />
          </div>
        </Pop>
        <Pop delay={at('hook', T.madinah0)} style={{position: 'absolute', right: 20, top: 40}}>
          <div style={{transform: `rotate(${swing}deg)`}}>
            <GreenDome size={250} />
          </div>
        </Pop>
        <div style={{position: 'absolute', left: 340, top: 90}}>
          <Man height={460} ihram flip={Math.floor(frame / 24) % 2 === 1} />
        </div>
        <Pop delay={at('hook', T.madinah0) + 6} style={{position: 'absolute', left: 430, top: 10}}>
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 110, color: C.gold}}>?</div>
        </Pop>
      </div>
      <Pop delay={at('hook', T.ihram0)}>
        <Chip bg={C.gold} size={42}>menentukan di mana kamu harus berihram</Chip>
      </Pop>
    </Frame>
  );
};

/* ---------- 2. Madinah dulu ---------- */
export const MadinahScene: React.FC = () => {
  const frame = useCurrentFrame();
  const drive = interpolate(frame, [at('madinah', T.birAli) - 4, at('madinah', T.birAli) + 70], [0, 1], clamp);
  return (
    <Frame gap={26}>
      <Rise delay={0}>
        <Label>RUTE 1 · MADINAH DULU</Label>
      </Rise>
      <Headline parts={['Mendarat di Madinah:', {hl: 'belum perlu ihram'}]} size={80} delay={4} />
      <div style={{position: 'relative', width: 940, height: 560}}>
        <Rise delay={6} style={{position: 'absolute', left: 0, top: 60}}>
          <GreenDome size={250} />
        </Rise>
        <Rise delay={8} style={{position: 'absolute', right: 0, top: 80}}>
          <Kaaba size={220} />
        </Rise>
        {/* jalur Madinah -> Makkah dengan titik Bir Ali */}
        <div style={{position: 'absolute', left: 120, right: 110, top: 380, height: 8, borderRadius: 4, background: C.sandDark}} />
        <div style={{position: 'absolute', left: 120, width: `${drive * 71}%`, top: 380, height: 8, borderRadius: 4, background: C.emerald}} />
        <Pop delay={at('madinah', T.birAli)} style={{position: 'absolute', left: 250, top: 300}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div style={{background: C.gold, color: C.white, fontFamily: HEAD, fontWeight: 800, fontSize: 34, padding: '8px 22px', borderRadius: 16}}>
              Miqat Bir Ali
            </div>
            <div style={{width: 34, height: 34, borderRadius: 17, background: C.gold, border: `6px solid ${C.white}`, marginTop: 14}} />
          </div>
        </Pop>
        <div style={{position: 'absolute', top: 420, left: interpolate(drive, [0, 1], [60, 560])}}>
          <Car size={220} />
        </div>
      </div>
      <Sub delay={at('madinah', T.birAli)}>niat ihram di Bir Ali (Dzulhulaifah), saat berangkat ke Makkah</Sub>
      <Pop delay={at('madinah', T.santai)}>
        <Chip bg={C.emerald} size={40}>
          <Star8 size={44} color={C.goldLight} />
          lebih santai untuk yang pertama kali
        </Chip>
      </Pop>
    </Frame>
  );
};

/* ---------- 3. Makkah dulu ---------- */
export const MakkahScene: React.FC = () => {
  const frame = useCurrentFrame();
  const fly = interpolate(frame, [0, 200], [0, 1], clamp);
  const bob = useBob(14, 6);
  const line = at('makkah', T.melewati);
  const cross = interpolate(frame, [line, line + 20], [0, 1], clamp);
  return (
    <Frame gap={26}>
      <Rise delay={0}>
        <Label>RUTE 2 · MAKKAH DULU (VIA JEDDAH)</Label>
      </Rise>
      <Headline parts={['Pakai kain ihram', {hl: 'sebelum naik pesawat'}]} size={78} delay={4} />
      <div style={{position: 'relative', width: 940, height: 520}}>
        {/* garis miqat di udara */}
        <div style={{position: 'absolute', left: 600, top: 20, bottom: 40, width: 0, borderLeft: `6px dashed ${C.gold}`}} />
        <Pop delay={at('makkah', T.miqat2)} style={{position: 'absolute', left: 520, top: 0}}>
          <div style={{background: C.gold, color: C.white, fontFamily: HEAD, fontWeight: 800, fontSize: 30, padding: '6px 18px', borderRadius: 14}}>
            garis miqat
          </div>
        </Pop>
        <div style={{position: 'absolute', top: 170 + bob, left: interpolate(fly, [0, 1], [-40, 480])}}>
          <Plane size={300} />
        </div>
        <Rise delay={8} style={{position: 'absolute', left: 30, top: 330}}>
          <IhramCloth size={200} />
        </Rise>
        <Pop delay={at('makkah', T.niatUdara)} style={{position: 'absolute', left: 280, top: 360}}>
          <div style={{background: C.white, border: `4px solid ${C.emerald}`, color: C.emeraldDark, fontFamily: HEAD, fontWeight: 700, fontSize: 34, padding: '12px 24px', borderRadius: 20}}>
            niat di udara ✓
          </div>
        </Pop>
        <div style={{position: 'absolute', right: 0, top: 300, opacity: 0.5 + cross * 0.5}}>
          <Kaaba size={200} />
        </div>
      </div>
      <Sub delay={at('makkah', T.niatUdara)}>niat sebelum pesawat melewati miqat</Sub>
      <Pop delay={at('makkah', T.kru)}>
        <Chip bg={C.gold} size={40}>biasanya kru memberi pengumuman</Chip>
      </Pop>
    </Frame>
  );
};

/* ---------- 4. Beda pendapat ulama ---------- */
const OpinionCard: React.FC<{title: string; body: string; delay: number; tone: string}> = ({title, body, delay, tone}) => (
  <Pop delay={delay}>
    <div style={{width: 880, background: C.white, borderRadius: 30, border: `5px solid ${tone}`, padding: '28px 36px'}}>
      <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 44, color: tone}}>{title}</div>
      <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 36, color: C.ink, marginTop: 8, lineHeight: 1.3}}>{body}</div>
    </div>
  </Pop>
);

export const KhilafScene: React.FC = () => (
  <Frame gap={30}>
    <Rise delay={0}>
      <Label>SOAL BANDARA JEDDAH</Label>
    </Rise>
    <Headline parts={['Ulama', {hl: 'berbeda pendapat'}]} size={88} delay={4} />
    <OpinionCard
      title="Mayoritas ulama"
      body="Jeddah bukan miqat bagi jamaah dari arah Indonesia. Ihram sebelum mendarat."
      delay={at('khilaf', T.mayoritas)}
      tone={C.emerald}
    />
    <OpinionCard title="Fatwa MUI" body="Membolehkan ihram dari Jeddah (Bandara King Abdulaziz)." delay={at('khilaf', T.mui)} tone={C.gold} />
    <Pop delay={at('khilaf', T.tenang)}>
      <Chip bg={C.emeraldDark} size={42}>
        <Star8 size={44} color={C.goldLight} />
        ambil yang paling menenangkan hatimu
      </Chip>
    </Pop>
  </Frame>
);

/* ---------- 5. Kesimpulan ---------- */
export const RuleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const strike = interpolate(frame, [at('rule', T.selera), at('rule', T.selera) + 10], [0, 1], clamp);
  return (
    <Frame gap={34}>
      <Rise delay={0}>
        <Label>JADI</Label>
      </Rise>
      <Headline parts={['Tentukan urutan kota dari', {hl: 'rute & jam penerbangan'}]} size={80} delay={4} />
      <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
        <Pop delay={10}>
          <Plane size={300} />
        </Pop>
        <Pop delay={16}>
          <div style={{background: C.white, border: `4px solid ${C.emerald}`, borderRadius: 24, padding: '20px 28px', fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.emeraldDark, lineHeight: 1.5}}>
            ✈ CGK → MED<br />✈ CGK → JED
          </div>
        </Pop>
      </div>
      <Pop delay={at('rule', T.selera) - 6}>
        <div style={{position: 'relative', fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: C.red}}>
          bukan sekadar selera
          <div style={{position: 'absolute', left: -10, top: '52%', height: 7, borderRadius: 4, background: C.red, width: `${strike * 105}%`}} />
        </div>
      </Pop>
    </Frame>
  );
};

/* ---------- 6. Penutup ---------- */
export const PlanScene: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.max(0, Math.sin(frame / 6)) * 0.05;
  return (
    <Frame gap={34}>
      <Rise delay={2}>
        <Label>BINGUNG URUTAN YANG PAS UNTUK RUTE KAMU?</Label>
      </Rise>
      <Headline parts={['Yuk,', {hl: 'petakan'}, 'rencana umroh mandiri kamu']} size={84} delay={at('plan', T.petakan)} />
      <div style={{position: 'relative', width: 900, height: 450}}>
        <Pop delay={at('plan', T.petakan) + 6} style={{position: 'absolute', left: 250, top: 20}}>
          <Laptop size={400} />
        </Pop>
        <div style={{position: 'absolute', left: 30, bottom: 0}}>
          <Man height={400} armUp={interpolate(frame, [20, 34], [0, 50], clamp)} />
        </div>
        <div style={{position: 'absolute', right: 30, bottom: 0}}>
          <Woman height={360} flip />
        </div>
      </div>
      <Pop delay={at('plan', T.konsultasi)}>
        <div style={{width: 860, padding: '30px 40px', borderRadius: 34, background: C.emerald, border: `5px solid ${C.emeraldDark}`, display: 'flex', alignItems: 'center', gap: 28}}>
          <Star8 size={66} color={C.goldLight} />
          <div>
            <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: C.white, lineHeight: 1.1}}>Umroh Planning Session</div>
            <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 32, color: C.goldLight, marginTop: 8}}>konsultasikan rencanamu bareng saya</div>
          </div>
        </div>
      </Pop>
      <Pop delay={at('plan', T.link)}>
        <div style={{transform: `scale(${pulse})`, background: C.gold, color: C.white, fontFamily: HEAD, fontWeight: 800, fontSize: 50, padding: '22px 50px', borderRadius: 60}}>
          Link di bio · atau DM saya
        </div>
      </Pop>
      <Rise delay={at('plan', T.link) + 12}>
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: C.emeraldDark}}>@muhammadariqhaekal</div>
      </Rise>
    </Frame>
  );
};

export {Kaaba, GreenDome};
