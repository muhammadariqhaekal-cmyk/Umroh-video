import React from 'react';
import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, HEAD, SERIF} from '../berapa/theme';
import {Pop, Rise, clamp, useBob, usePop} from '../berapa/anim';
import {Man, Woman} from '../berapa/Characters';
import {Mosque, Star8} from '../berapa/Props';
import {ClockTower, Gate, HotelCard, Pin, Wallet} from './Props';
import {Frame, Headline, NumberBadge, Sub} from './ui';
import {at} from './data';

const Chip: React.FC<{children: React.ReactNode; bg?: string; color?: string; size?: number}> = ({
  children,
  bg = C.emerald,
  color = C.white,
  size = 46,
}) => (
  <div
    style={{
      background: bg,
      color,
      fontFamily: HEAD,
      fontWeight: 700,
      fontSize: size,
      padding: '20px 40px',
      borderRadius: 24,
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      gap: 18,
    }}
  >
    {children}
  </div>
);

const CheckIcon: React.FC<{size?: number; color?: string}> = ({size = 40, color = C.white}) => (
  <svg viewBox="0 0 40 40" width={size}>
    <path d="M8 21 L17 30 L33 11" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CrossIcon: React.FC<{size?: number; color?: string}> = ({size = 40, color = C.white}) => (
  <svg viewBox="0 0 40 40" width={size}>
    <path d="M10 10 L30 30 M30 10 L10 30" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/* ---------- 1. Hook: deg-degan nyasar ---------- */

const QMark: React.FC<{x: number; y: number; delay: number; s?: number}> = ({x, y, delay, s = 90}) => {
  const bob = useBob(14, 8, delay);
  return (
    <Pop delay={delay} style={{position: 'absolute', left: x, top: y + bob}}>
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: s, color: C.gold}}>?</div>
    </Pop>
  );
};

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const look = Math.floor(frame / 22) % 2 === 1;
  return (
    <Frame gap={30}>
      <Rise delay={0}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.gold, letterSpacing: 6, textAlign: 'center'}}>
          PERTAMA KALI KE MASJIDIL HARAM
        </div>
      </Rise>
      <div style={{position: 'relative', width: 940, height: 760}}>
        {/* deretan pintu yang mirip */}
        {[0, 1, 2, 3, 4].map((i) => (
          <Rise key={i} delay={4 + i * 3} style={{position: 'absolute', left: i * 188, top: 40, opacity: 0.9}}>
            <Gate size={180} num="??" color={i % 2 ? C.emerald : C.emeraldLight} />
          </Rise>
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, top: 310, height: 10, borderRadius: 5, background: C.sandDark}} />
        <div style={{position: 'absolute', left: 330, top: 250}}>
          <Man height={500} ihram flip={look} armUp={interpolate(frame, [30, 44], [0, 40], clamp)} />
        </div>
        <QMark x={180} y={330} delay={26} />
        <QMark x={700} y={300} delay={36} s={110} />
        <QMark x={240} y={560} delay={46} s={70} />
        <QMark x={680} y={560} delay={56} s={80} />
      </div>
      <Headline parts={['yang paling bikin deg-degan:', {hl: 'nyasar'}]} size={80} delay={at('hook', 3.9)} />
    </Frame>
  );
};

/* ---------- 2. Konteks: luas, pintu banyak, mirip ---------- */

export const ContextScene: React.FC = () => {
  const frame = useCurrentFrame();
  const shift = interpolate(frame, [0, 260], [0, -420], clamp);
  const nums = ['1', '45', '64', '79', '86', '94', '100', '120', '?'];
  return (
    <Frame gap={40}>
      <Headline parts={['Luas,', 'pintunya', {hl: 'banyak,'}, 'dan', {hl: 'semua mirip'}]} size={84} delay={2} />
      <div style={{position: 'relative', width: 940, height: 420, overflow: 'hidden', borderRadius: 30}}>
        <div style={{position: 'absolute', left: shift, top: 60, display: 'flex', gap: 24}}>
          {nums.map((n, i) => (
            <Gate key={i} size={170} num={n} color={i % 2 ? C.emerald : C.emeraldLight} />
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 40, height: 10, borderRadius: 5, background: C.sandDark}} />
      </div>
      <Pop delay={at('context', 11.1)}>
        <Chip bg={C.emerald}>
          <Star8 size={50} color={C.goldLight} />
          <span>
            <span style={{color: C.goldLight}}>3 patokan</span> supaya nggak nyasar
          </span>
        </Chip>
      </Pop>
      <Rise delay={at('context', 12.5)}>
        <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 38, color: C.ink, opacity: 0.8}}>yang selalu saya ajarkan ke jamaah</div>
      </Rise>
    </Frame>
  );
};

/* ---------- 3. Patokan 1: nomor & nama pintu ---------- */

export const GateScene: React.FC = () => {
  const frame = useCurrentFrame();
  const snap = at('gate', 19.0);
  const flash = interpolate(frame, [snap, snap + 3, snap + 14], [0, 1, 0], clamp);
  const phoneIn = usePop(at('gate', 18.5));
  const glow = interpolate(frame, [at('gate', 16.0), at('gate', 16.6)], [0, 1], clamp);
  return (
    <Frame gap={26}>
      <NumberBadge n={1} />
      <Headline parts={['Hafalkan', {hl: 'nomor & nama'}, 'pintu masuk']} size={80} delay={4} />
      <Sub delay={at('gate', 18.5)}>lalu foto papannya</Sub>
      <div style={{position: 'relative', width: 940, height: 560}}>
        <Rise delay={8} style={{position: 'absolute', left: 120, top: 20}}>
          <Gate size={360} num="79" name="KING FAHD GATE" glow={glow} />
        </Rise>
        {/* HP memotret */}
        <div
          style={{
            position: 'absolute',
            left: 560,
            top: 110,
            opacity: Math.min(1, phoneIn * 1.4),
            transform: `translateX(${(1 - phoneIn) * 200}px) rotate(-8deg)`,
          }}
        >
          <div style={{width: 250, height: 420, borderRadius: 40, background: C.emeraldDark, padding: 14}}>
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 28,
                background: C.sand,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 14,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{background: C.gold, color: C.white, fontFamily: HEAD, fontWeight: 800, fontSize: 64, padding: '4px 26px', borderRadius: 14}}>79</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 22, color: C.emeraldDark}}>KING FAHD GATE</div>
              {/* sudut bidik kamera */}
              {[
                {left: 16, top: 16, bl: 1, bt: 1},
                {right: 16, top: 16, br: 1, bt: 1},
                {left: 16, bottom: 16, bl: 1, bb: 1},
                {right: 16, bottom: 16, br: 1, bb: 1},
              ].map((c, i) => (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    width: 34,
                    height: 34,
                    left: c.left,
                    right: c.right,
                    top: c.top,
                    bottom: c.bottom,
                    borderLeft: c.bl ? `5px solid ${C.emerald}` : undefined,
                    borderRight: c.br ? `5px solid ${C.emerald}` : undefined,
                    borderTop: c.bt ? `5px solid ${C.emerald}` : undefined,
                    borderBottom: c.bb ? `5px solid ${C.emerald}` : undefined,
                  }}
                />
              ))}
              <div style={{position: 'absolute', inset: 0, background: C.white, opacity: flash}} />
            </div>
          </div>
        </div>
      </div>
      <Pop delay={at('gate', 20.2)}>
        <Chip bg={C.gold} size={40}>
          <CheckIcon />
          tahu harus kembali ke mana
        </Chip>
      </Pop>
    </Frame>
  );
};

/* ---------- 4. Patokan 2: titik kumpul ---------- */

export const MeetScene: React.FC = () => {
  const frame = useCurrentFrame();
  const walk = interpolate(frame, [20, 120], [0, 1], clamp);
  const pinDrop = usePop(at('meet', 23.9), 9);
  const warn = at('meet', 30.2);
  return (
    <Frame gap={26}>
      <NumberBadge n={2} />
      <Headline parts={['Sepakati', {hl: 'titik kumpul'}]} size={88} delay={4} />
      <Sub delay={at('meet', 25.9)}>misalnya di luar pintu bernomor tertentu, atau dekat menara jam</Sub>
      <div style={{position: 'relative', width: 940, height: 560}}>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 30, height: 8, borderRadius: 4, background: C.sandDark}} />
        <Rise delay={at('meet', 28.9)} style={{position: 'absolute', right: 30, bottom: 34}}>
          <ClockTower size={190} />
        </Rise>
        <Rise delay={at('meet', 26.6)} style={{position: 'absolute', left: 0, bottom: 34}}>
          <Gate size={190} num="1" />
        </Rise>
        <div
          style={{
            position: 'absolute',
            left: 420,
            top: 40,
            transform: `translateY(${(1 - pinDrop) * -300}px)`,
            opacity: Math.min(1, pinDrop * 2),
          }}
        >
          <Pin size={110} color={C.gold} />
        </div>
        <div style={{position: 'absolute', bottom: 30, left: interpolate(walk, [0, 1], [170, 330])}}>
          <Man height={300} ihram phase={frame / 4} />
        </div>
        <div style={{position: 'absolute', bottom: 30, left: interpolate(walk, [0, 1], [640, 470])}}>
          <Woman height={280} flip phase={frame / 4 + 1} />
        </div>
      </div>
      <Pop delay={warn}>
        <Chip bg={C.red} size={36}>
          <CrossIcon size={34} />
          jangan janjian di tengah keramaian tawaf
        </Chip>
      </Pop>
    </Frame>
  );
};

/* ---------- 5. Patokan 3: lokasi hotel + kartu nama ---------- */

export const HotelScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cardStart = at('hotel', 35.6);
  const slide = interpolate(frame, [cardStart + 20, cardStart + 44], [0, 1], clamp);
  const pinBob = useBob(10, 8);
  return (
    <Frame gap={26}>
      <NumberBadge n={3} />
      <Headline parts={['Simpan', {hl: 'lokasi hotel'}, 'di Maps']} size={84} delay={4} />
      <Sub delay={at('hotel', 35.6)}>dan selipkan kartu nama hotel di dompet</Sub>
      <div style={{position: 'relative', width: 940, height: 600}}>
        {/* HP dengan peta */}
        <Pop delay={6} style={{position: 'absolute', left: 30, top: 10}}>
          <div style={{width: 300, height: 540, borderRadius: 44, background: C.emeraldDark, padding: 14}}>
            <div style={{width: '100%', height: '100%', borderRadius: 32, background: C.white, position: 'relative', overflow: 'hidden'}}>
              <svg viewBox="0 0 272 512" width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
                <rect width="272" height="512" fill="#EEF3EC" />
                <path d="M-10 140 L290 200 M-10 330 L290 290 M90 -10 L120 530 M200 -10 L180 530" stroke={C.white} strokeWidth={22} />
                <path d="M-10 140 L290 200 M-10 330 L290 290 M90 -10 L120 530 M200 -10 L180 530" stroke={C.sandDark} strokeWidth={4} opacity={0.7} />
                <path d="M110 400 Q130 300 190 240" fill="none" stroke={C.emerald} strokeWidth={8} strokeDasharray="4 14" strokeLinecap="round" />
                <circle cx="110" cy="400" r="12" fill={C.emerald} stroke={C.white} strokeWidth={4} />
              </svg>
              <div style={{position: 'absolute', left: 150, top: 150 + pinBob}}>
                <Pin size={80} color={C.red} />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 20,
                  right: 20,
                  bottom: 22,
                  background: C.white,
                  borderRadius: 18,
                  padding: '12px 16px',
                  fontFamily: HEAD,
                  fontWeight: 700,
                  fontSize: 24,
                  color: C.emeraldDark,
                  boxShadow: '0 4px 0 rgba(0,0,0,0.06)',
                  border: `3px solid ${C.sandDark}`,
                }}
              >
                Hotel saya
              </div>
            </div>
          </div>
        </Pop>
        {/* dompet + kartu */}
        <Pop delay={cardStart - 6} style={{position: 'absolute', right: 10, top: 300}}>
          <Wallet size={420} />
        </Pop>
        <Pop delay={cardStart} style={{position: 'absolute', right: 40, top: 80}}>
          <div style={{transform: `translateY(${slide * 200}px) rotate(${-6 + slide * 6}deg)`}}>
            <HotelCard size={360} />
          </div>
        </Pop>
        <Pop delay={cardStart - 6} style={{position: 'absolute', right: 10, top: 340}}>
          {/* kantong depan dompet supaya kartu tampak masuk */}
          <svg viewBox="0 0 260 180" width={420}>
            <rect x="6" y="60" width="248" height="114" rx="22" fill={C.emeraldDark} />
            <rect x="180" y="92" width="74" height="50" rx="14" fill={C.emerald} />
            <circle cx="208" cy="117" r="9" fill={C.goldLight} />
          </svg>
        </Pop>
      </div>
      <Pop delay={at('hotel', 37.8)}>
        <Chip bg={C.gold} size={40}>
          HP mati? kartu ini yang menolong
        </Chip>
      </Pop>
    </Frame>
  );
};

/* ---------- 6. Tenang & fokus ibadah ---------- */

const Recap: React.FC<{text: string; delay: number}> = ({text, delay}) => {
  const p = usePop(delay);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, opacity: Math.min(1, p * 1.4), transform: `translateX(${(1 - p) * 40}px)`}}>
      <div style={{width: 50, height: 50, borderRadius: 14, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${p})`}}>
        <CheckIcon size={34} />
      </div>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.emeraldDark}}>{text}</div>
    </div>
  );
};

export const CalmScene: React.FC = () => (
  <Frame gap={30}>
    <Headline parts={['Lebih', {hl: 'tenang,'}, 'fokus', {hl: 'beribadah'}]} size={88} delay={2} />
    <div style={{position: 'relative', width: 940, height: 520}}>
      <Rise delay={4} style={{position: 'absolute', left: 260, top: 40}}>
        <Mosque size={420} />
      </Rise>
      <div style={{position: 'absolute', left: 60, bottom: 0}}>
        <Man height={360} ihram />
      </div>
      <div style={{position: 'absolute', right: 70, bottom: 0}}>
        <Woman height={330} flip />
      </div>
    </div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
      <Recap text="Nomor & nama pintu" delay={20} />
      <Recap text="Titik kumpul" delay={32} />
      <Recap text="Lokasi & kartu hotel" delay={44} />
    </div>
  </Frame>
);

/* ---------- 7. CTA: ketik PINTU di DM ---------- */

export const CtaScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const typeStart = at('cta', 47.5);
  const word = 'PINTU';
  const typed = Math.max(0, Math.min(word.length, Math.floor((frame - typeStart) / 4)));
  const sent = frame > typeStart + 26;
  const sentPop = usePop(typeStart + 26);
  const pulse = 1 + Math.max(0, Math.sin(frame / 6)) * 0.05;
  const caret = Math.floor(frame / (fps / 3)) % 2 === 0;
  return (
    <Frame gap={34}>
      <Headline parts={['Mau', {hl: 'checklist'}, 'persiapan umroh mandiri?']} size={78} delay={2} />
      <Pop delay={at('cta', 47.2)}>
        <div style={{width: 720, borderRadius: 50, background: C.white, border: `12px solid ${C.emeraldDark}`, padding: '26px 30px', display: 'flex', flexDirection: 'column', gap: 22}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, paddingBottom: 16, borderBottom: `3px solid ${C.sandDark}`}}>
            <div style={{width: 60, height: 60, borderRadius: 30, background: C.emerald, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Star8 size={34} color={C.goldLight} />
            </div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: C.ink}}>muhammadariqhaekal</div>
          </div>
          <div style={{height: 110, display: 'flex', alignItems: 'center', justifyContent: 'flex-end'}}>
            {sent ? (
              <div style={{transform: `scale(${sentPop})`, transformOrigin: 'right bottom', background: C.emerald, color: C.white, fontFamily: HEAD, fontWeight: 800, fontSize: 50, padding: '16px 36px', borderRadius: 34, borderBottomRightRadius: 8}}>
                PINTU
              </div>
            ) : null}
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{flex: 1, height: 74, borderRadius: 37, border: `3px solid ${C.sandDark}`, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.ink}}>
              {sent ? <span style={{opacity: 0.4}}>Kirim pesan...</span> : word.slice(0, typed)}
              {!sent && caret ? <span style={{color: C.emerald}}>|</span> : null}
            </div>
            <div style={{width: 74, height: 74, borderRadius: 37, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg viewBox="0 0 40 40" width={38}>
                <path d="M6 20 L34 8 L24 34 L19 22 Z" fill={C.white} />
              </svg>
            </div>
          </div>
        </div>
      </Pop>
      <Pop delay={at('cta', 48.6)}>
        <div style={{transform: `scale(${pulse})`, background: C.gold, color: C.white, fontFamily: HEAD, fontWeight: 800, fontSize: 54, padding: '22px 56px', borderRadius: 60}}>
          Ketik <span style={{color: C.emeraldDark}}>PINTU</span> di DM
        </div>
      </Pop>
      <Rise delay={at('cta', 49.3)}>
        <div style={{fontFamily: HEAD, fontWeight: 500, fontSize: 40, color: C.ink, opacity: 0.85}}>nanti saya kirimkan, gratis</div>
      </Rise>
      <Rise delay={at('cta', 50.2)}>
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 40, color: C.emeraldDark}}>@muhammadariqhaekal</div>
      </Rise>
    </Frame>
  );
};
