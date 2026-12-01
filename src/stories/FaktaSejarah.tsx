import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {GeoMap, Marker, RouteDraw} from '../geo/GeoMap';
import {Atmos, BigStat, Captions, Chip, ChipRow, Emphasis, HUD, Header, IGHandle, Phrase, Stamp, useT} from '../geo/Overlays';
import {F, PARCHMENT} from '../geo/theme';
import {LineIcon} from '../geo/LineIcon';
import {ARC_BANTEN, ARC_MINANG, HOME_ROUTE, PL, RETURN_ROUTE, SEA_ROUTE} from '../geo/places';
import {CamKey, cameraAt, easeOut, fmtKm, fractionNear, lerp, ramp, routePoint, win} from '../geo/util';

export const FS_SEC = 105.6;
const T = PARCHMENT;

// Waktu tiap frasa diambil dari jeda napas di fakta_sejarah.mp3
export const FS_PHRASES: Phrase[] = [
  {s: 0.0, e: 1.01, text: 'Tahukah kamu...'},
  {s: 1.46, e: 7.05, text: 'rendang hitam khas Minangkabau dan ikan kayu dari Aceh lahir dari perjalanan haji masa lalu?'},
  {s: 7.54, e: 9.26, text: 'Karena kapal belum punya pendingin,'},
  {s: 9.61, e: 16.36, text: 'masyarakat Nusantara meracik rempah khusus agar lauk mampu bertahan hingga enam bulan di tengah lembapnya lautan.'},
  {s: 16.89, e: 24.45, text: 'Sebelum merapat ke Pelabuhan Jeddah, kapal jamaah dari Nusantara wajib singgah berminggu-minggu di Pulau Kamaran, lepas pantai Yaman.'},
  {s: 24.9, e: 27.97, text: 'Di pulau gersang inilah mereka menjalani karantina medis ketat...'},
  {s: 28.48, e: 31.71, text: 'demi mencegah wabah kolera dan pes masuk ke Tanah Suci.'},
  {s: 32.27, e: 36.97, text: 'Tradisi mengumandangkan adzan saat melepas keluarga berhaji bukan sekadar seremoni.'},
  {s: 37.4, e: 38.64, text: 'Pada abad kesembilan belas,'},
  {s: 38.94, e: 43.15, text: 'angka kematian jamaah di perjalanan mencapai sepuluh hingga dua puluh persen.'},
  {s: 43.64, e: 46.0, text: 'Adzan itu adalah doa tolak bala...'},
  {s: 46.53, e: 49.12, text: 'pelepas rindu yang mungkin tak lagi bertemu.'},
  {s: 49.72, e: 51.79, text: 'Tak semua yang selamat bisa langsung pulang.'},
  {s: 52.24, e: 56.24, text: 'Banyak jamaah yang kehabisan bekal atau terjerat utang kepada perantara.'},
  {s: 56.68, e: 60.21, text: 'Akibatnya, mereka terpaksa turun di Singapura atau Johor...'},
  {s: 60.58, e: 65.9, text: 'bekerja bertahun-tahun sebagai buruh perkebunan demi melunasi ongkos pulang ke kampung halaman.'},
  {s: 66.35, e: 69.69, text: 'Sebagian lainnya memilih tak pulang bukan karena tiada biaya,'},
  {s: 70.15, e: 73.59, text: 'melainkan menetap bertahun-tahun di Makkah sebagai mukimin.'},
  {s: 74.03, e: 80.01, text: 'Dari pengorbanan inilah lahir ulama-ulama besar Nusantara yang menjadi imam dan pengajar di Masjidil Haram...'},
  {s: 80.44, e: 84.64, text: 'seperti Syekh Nawawi al-Bantani dan Syekh Ahmad Khatib al-Minangkabawi.'},
  {s: 85.17, e: 91.56, text: 'Memasuki awal abad kedua puluh, kapal uap Kongsi Tiga memangkas waktu tempuh menjadi tiga hingga empat minggu.'},
  {s: 92.0, e: 93.65, text: 'Namun bagi jamaah kelas dek...'},
  {s: 94.05, e: 97.8, text: 'perjalanan tetap berarti tidur beralaskan tikar di ruang terbuka—'},
  {s: 98.23, e: 100.09, text: 'kepanasan di bawah terik matahari,'},
  {s: 100.44, e: 102.6, text: 'dan menggigil diterpa angin malam.'},
];

const CH: {t: number; key: string; title: string}[] = [
  {t: 0, key: 'FAKTA 01', title: 'Bekal dari Dapur Nusantara'},
  {t: 16.7, key: 'FAKTA 02', title: 'Karantina Pulau Kamaran'},
  {t: 32.0, key: 'FAKTA 03', title: 'Adzan di Dermaga'},
  {t: 49.5, key: 'FAKTA 04', title: '“Haji Kontrak”'},
  {t: 66.1, key: 'FAKTA 05', title: 'Mukimin & Ulama Besar'},
  {t: 84.9, key: 'FAKTA 06', title: 'Era Kapal Uap Kongsi Tiga'},
];

const CAM: CamKey[] = [
  {t: 0, lon: 104, lat: 0, span: 62},
  {t: 2.0, lon: 99, lat: 2.2, span: 15},
  {t: 7.4, lon: 98.6, lat: 2.4, span: 14},
  {t: 10.5, lon: 101, lat: 0, span: 24},
  {t: 16.4, lon: 97, lat: 3, span: 26},
  {t: 21, lon: 68, lat: 9, span: 40},
  {t: 24.0, lon: 42.8, lat: 15.2, span: 8},
  {t: 27.9, lon: 42.7, lat: 15.4, span: 7.5},
  {t: 29.8, lon: 41.2, lat: 18.3, span: 14},
  {t: 32.0, lon: 41.2, lat: 18.3, span: 14},
  {t: 34.0, lon: 109, lat: -3.5, span: 26},
  {t: 37.0, lon: 108, lat: -4, span: 24},
  {t: 39.5, lon: 73, lat: 8, span: 84},
  {t: 49.4, lon: 72, lat: 8, span: 80},
  {t: 51.5, lon: 45, lat: 15, span: 30},
  {t: 55.5, lon: 85, lat: 6, span: 40},
  {t: 58.0, lon: 103.7, lat: 1.7, span: 6},
  {t: 63.0, lon: 104, lat: 1.2, span: 7},
  {t: 65.9, lon: 105.5, lat: -2, span: 16},
  {t: 67.5, lon: 39.8, lat: 21.42, span: 5.5},
  {t: 73.6, lon: 39.82, lat: 21.42, span: 4.2},
  {t: 76.5, lon: 73, lat: 8, span: 86},
  {t: 84.6, lon: 73, lat: 8, span: 88},
  {t: 91.6, lon: 72, lat: 8, span: 84},
  {t: 93.5, lon: 75, lat: 7, span: 13},
  {t: 102.6, lon: 72, lat: 8, span: 11},
  {t: FS_SEC, lon: 72, lat: 8, span: 11},
];

const F_ACEH = fractionNear(SEA_ROUTE, [95.2, 6.4]);
const F_KAMARAN = fractionNear(SEA_ROUTE, PL.kamaran);
const F_MID = fractionNear(SEA_ROUTE, [80, 5.6]);

const sailP = (t: number) => {
  if (t < 9.6) return 0.0004;
  if (t < 16.9) return lerp(0.0004, F_ACEH, ramp(t, 9.6, 16.3));
  return lerp(F_ACEH, F_KAMARAN, ramp(t, 16.9, 23.6));
};

const Dots: React.FC<{t: number}> = ({t}) => (
  <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: 18}}>
    {Array.from({length: 10}, (_, i) => {
      const p = easeOut(ramp(t, 38.9 + i * 0.12, 39.3 + i * 0.12));
      const lost = i >= 8;
      const fade = lost ? ramp(t, 40.6 + (i - 8) * 0.5, 41.3 + (i - 8) * 0.5) : 0;
      return (
        <div key={i} style={{opacity: p * (1 - fade * 0.65), transform: `translateY(${fade * 14}px)`}}>
          <LineIcon name="person" size={60} color={lost && fade > 0.1 ? T.danger : T.ink} />
        </div>
      );
    })}
  </div>
);

const Bars: React.FC<{t: number; a: number}> = ({t, a}) => {
  const row = (label: string, value: string, w: number, color: string, d: number) => {
    const p = easeOut(ramp(t, 86 + d, 88 + d));
    return (
      <div style={{marginBottom: 16}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.ink}}>
          <span>{label}</span>
          <span style={{color}}>{value}</span>
        </div>
        <div style={{height: 18, marginTop: 8, background: 'rgba(74,50,32,0.12)', border: `1px solid ${T.panelBorder}`}}>
          <div style={{width: `${w * p * 100}%`, height: '100%', background: color}} />
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', top: 470, left: 90, right: 90, opacity: a, padding: '24px 30px 10px', background: T.panel, border: `2px solid ${T.panelBorder}`}}>
      {row('Kapal layar', 'berbulan-bulan', 1, T.inkSoft, 0)}
      {row('Kapal uap Kongsi Tiga', '3–4 minggu', 0.26, T.accent, 1.2)}
    </div>
  );
};

const Scholar: React.FC<{a: number; name: string; origin: string; note: string}> = ({a, name, origin, note}) => (
  <div style={{opacity: a, transform: `translateX(${(1 - a) * -30}px)`, display: 'flex', alignItems: 'center', gap: 18, padding: '16px 24px', width: 860, background: T.panel, border: `2px solid ${T.panelBorder}`}}>
    <LineIcon name="book" size={64} color={T.accent} progress={a} />
    <div>
      <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 36, color: T.ink}}>{name}</div>
      <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, color: T.accent, marginTop: 2}}>{origin}</div>
      <div style={{fontFamily: F.body, fontWeight: 500, fontSize: 22, color: T.inkSoft}}>{note}</div>
    </div>
  </div>
);

export const FaktaSejarah: React.FC = () => {
  const t = useT();
  const frame = Math.round(t * 30);

  let cam = cameraAt(t, CAM);
  const ship = routePoint(SEA_ROUTE, sailP(t));
  const followSail = win(t, 17.6, 23.2, 1.6, 1.4);
  const retP = ramp(t, 50.2, 57.2);
  const retPt = routePoint(RETURN_ROUTE, retP);
  const followRet = win(t, 51.6, 56.8, 1.4, 1.2);
  const deckP = lerp(F_MID - 0.04, F_MID + 0.04, ramp(t, 92, FS_SEC, (x) => x));
  const deckPt = routePoint(SEA_ROUTE, deckP);
  const followDeck = win(t, 92.6, FS_SEC + 2, 1.2, 0.1);
  cam = {
    lon: lerp(lerp(lerp(cam.lon, ship[0] - 2, followSail), retPt[0], followRet), deckPt[0], followDeck),
    lat: lerp(lerp(lerp(cam.lat, ship[1] + 1, followSail), retPt[1], followRet), deckPt[1] + 0.6, followDeck),
    span: cam.span,
  };

  const steamP = ramp(t, 85.6, 91.4);

  const highlights = {
    '360': 0.9 * win(t, 0.5, 16.6, 1, 1) + 0.8 * win(t, 32.5, 37.5, 1, 1) + 0.7 * win(t, 76, 84.8, 1, 1),
    '887': 0.9 * win(t, 23.5, 30, 1, 1),
    '682': 0.8 * win(t, 28.8, 32, 0.8, 0.8) + 0.7 * win(t, 66.6, 84.8, 1, 1),
    '458': 0.9 * win(t, 56.8, 66, 1, 1),
    '702': 0.9 * win(t, 56.8, 66, 1, 1),
  };

  const ll = (p: [number, number]) => ({lon: p[0], lat: p[1]});
  const markers: Marker[] = [
    {...ll(PL.minang), label: 'Minangkabau', sub: 'Rendang hitam', a: win(t, 2.3, 16.5, 0.6, 0.8), side: 'right'},
    {...ll(PL.aceh), label: 'Aceh', sub: 'Ikan kayu', a: win(t, 4.6, 16.5, 0.6, 0.8), side: 'right'},
    {...ll(PL.kamaran), label: 'Pulau Kamaran', sub: 'Lepas pantai Yaman', a: win(t, 22.6, 32, 0.6, 0.8), side: 'left'},
    {...ll(PL.jeddah), label: 'Jeddah', a: win(t, 18, 32, 0.6, 0.8), side: 'left', pulse: false},
    {...ll(PL.makkah), label: 'Makkah', sub: 'Tanah Suci', a: win(t, 28.8, 32, 0.6, 0.8), side: 'right'},
    {...ll(PL.batavia), label: 'Batavia', sub: 'Dermaga', a: win(t, 33.0, 38.5, 0.6, 0.8), side: 'down'},
    {...ll(PL.singapura), label: 'Singapura', a: win(t, 57.2, 66, 0.6, 0.8), side: 'down'},
    {...ll(PL.johor), label: 'Johor', a: win(t, 57.6, 66, 0.6, 0.8), side: 'up'},
    {...ll(PL.makkah), label: 'Makkah', sub: 'Masjidil Haram', a: win(t, 66.8, 84.8, 0.6, 0.8), side: 'right', size: 1},
    {...ll(PL.banten), label: 'Banten', a: win(t, 76.6, 84.8, 0.6, 0.8), side: 'down', size: 0.8},
    {...ll(PL.minang), label: 'Minangkabau', a: win(t, 77.4, 84.8, 0.6, 0.8), side: 'left', size: 0.8},
  ];

  const labels = [
    {lon: 113, lat: 2.5, text: 'NUSANTARA', a: win(t, 0.4, 3, 0.8, 0.8), size: 54, spacing: 16},
    {lon: 74, lat: -2, text: 'SAMUDRA HINDIA', a: win(t, 18.5, 23, 1, 1) + win(t, 39.5, 49.4, 1, 1) + win(t, 85.4, 92, 1, 1), size: 50, spacing: 14},
    {lon: 46.5, lat: 16.2, text: 'YAMAN', a: win(t, 24, 31.8, 1, 1), size: 34, spacing: 12},
    {lon: 38.6, lat: 17.4, text: 'LAUT MERAH', a: win(t, 28.6, 31.8, 0.8, 0.8), size: 30, spacing: 10},
    {lon: 101.6, lat: 4.3, text: 'TANAH MELAYU', a: win(t, 57.5, 65.5, 1, 1), size: 30, spacing: 10},
    {lon: 103.2, lat: -0.9, text: 'SUMATRA', a: win(t, 58, 65, 1, 1), size: 30, spacing: 10},
  ];

  const routes: RouteDraw[] = [];
  if (t < 32.2) routes.push({route: SEA_ROUTE, progress: sailP(t), vehicle: 'sail', ghost: t > 16.8, vehicleScale: 0.9, dashed: true});
  if (t > 39.0 && t < 49.6) routes.push({route: SEA_ROUTE, progress: 1, ghost: false, dashed: true, opacity: win(t, 39.0, 49.6, 1, 0.6)});
  if (t > 49.6 && t < 66.2) {
    routes.push({route: RETURN_ROUTE, progress: Math.max(0.0004, retP), vehicle: t < 63.2 ? 'sail' : null, vehicleScale: 0.85, dashed: true});
    if (t > 63) routes.push({route: HOME_ROUTE, progress: Math.max(0.0004, ramp(t, 63.4, 65.8)), vehicle: 'sail', vehicleScale: 0.7, dashed: true, color: T.ink, width: 4});
  }
  if (t > 76 && t < 85) {
    const o = win(t, 76, 85, 0.4, 0.6);
    routes.push({route: ARC_BANTEN, progress: ramp(t, 76.4, 79), dashed: true, width: 4, opacity: o});
    routes.push({route: ARC_MINANG, progress: ramp(t, 77.2, 79.8), dashed: true, width: 4, opacity: o});
  }
  if (t > 85.2 && t < 92.4) routes.push({route: SEA_ROUTE, progress: Math.max(0.0004, steamP), vehicle: 'steamer', vehicleScale: 1.0, ghost: true, opacity: win(t, 85.2, 92.4, 0.3, 0.6)});
  if (t > 91.8) routes.push({route: SEA_ROUTE, progress: deckP, vehicle: 'steamer', vehicleScale: 2.6, ghost: true, opacity: ramp(t, 91.8, 92.6)});

  const chIdx = CH.reduce((b, c, i) => (t >= c.t ? i : b), 0);
  const chA = ramp(t, CH[chIdx].t, CH[chIdx].t + 0.6) * (1 - ramp(t, 102.8, 103.4));

  const kmNow = sailP(t) * SEA_ROUTE.km;
  const sunA = win(t, 98.0, 100.3, 0.6, 0.5);
  const nightA = ramp(t, 100.3, 101.2) * (1 - ramp(t, 103.0, 104));
  const endA = ramp(t, 103.0, 103.8);
  const fadeOut = ramp(t, 104.8, FS_SEC);

  return (
    <AbsoluteFill style={{background: T.seaBottom}}>
      <GeoMap
        cam={cam}
        theme={T}
        highlights={highlights}
        routes={routes}
        markers={markers}
        labels={labels}
        extra={(project, fr) => (
          <>
            {t > 32.4 && t < 38.6 &&
              [0, 1, 2, 3].map((k) => {
                const [x, y] = project(PL.batavia);
                const ph = ((fr / 50 + k / 4) % 1 + 1) % 1;
                return <circle key={k} cx={x} cy={y} r={30 + ph * 320} fill="none" stroke={T.accent} strokeWidth={3} opacity={(1 - ph) * 0.6 * win(t, 32.4, 38.6, 0.6, 0.8)} />;
              })}
            {/* tirai karantina melindungi Tanah Suci */}
            {t > 28.4 && t < 32.2 && (() => {
              const a = project([41.6, 17.0]);
              const b = project([40.2, 16.0]);
              const o = win(t, 28.6, 32.2, 0.5, 0.5);
              return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={T.danger} strokeWidth={6} strokeDasharray="14 10" opacity={o} />;
            })()}
          </>
        )}
      />

      <Atmos theme={T} tint={nightA > sunA ? '#0c1c33' : '#e08a2c'} tintOpacity={Math.max(sunA * 0.3, nightA * 0.55)} />

      <HUD theme={T} cam={cam} a={win(t, 1.5, 103, 1, 0.8)} />
      <div style={{position: 'absolute', left: 76, top: 410, opacity: win(t, 17.2, 31.8, 0.8, 0.8), fontFamily: F.mono, color: T.ink}}>
        <div style={{fontSize: 20, letterSpacing: 4, color: T.inkSoft}}>JARAK TEMPUH</div>
        <div style={{fontSize: 46, fontWeight: 500, color: T.accent}}>≈ {fmtKm(kmNow)} km</div>
      </div>

      <Header theme={T} series="Fakta Sejarah Haji Nusantara" chapter={CH[chIdx].title} chapterKey={CH[chIdx].key} chapterA={chA} />

      {/* Fakta 01 */}
      <Emphasis theme={T} text="Tahukah kamu?" a={win(t, 0.1, 2.0, 0.3, 0.5)} top={560} size={88} color={T.accent} />
      <ChipRow top={1180}>
        <Chip theme={T} icon="pot" text="Rendang hitam" sub="Minangkabau" a={win(t, 2.6, 7.3, 0.5, 0.5)} />
        <Chip theme={T} icon="fish" text="Ikan kayu" sub="Aceh" a={win(t, 4.8, 7.3, 0.5, 0.5)} />
      </ChipRow>
      <ChipRow top={540}>
        <Chip theme={T} icon="snow" text="Kapal belum punya pendingin" a={win(t, 7.6, 10.2, 0.4, 0.4)} />
      </ChipRow>
      <BigStat theme={T} top={490} a={win(t, 11.6, 16.6, 0.5, 0.5)} kicker="lauk berempah bertahan" value={`± ${Math.max(1, Math.round(6 * ramp(t, 11.6, 13.6)))} bulan`} label="di lembapnya lautan" size={120} />

      {/* Fakta 02 */}
      <ChipRow top={540}>
        <Chip theme={T} icon="clock" text="Singgah berminggu-minggu" sub="sebelum merapat ke Jeddah" a={win(t, 21.2, 24.6, 0.5, 0.5)} />
      </ChipRow>
      <Stamp text="KARANTINA" sub="MEDIS KETAT" color={T.danger} a={win(t, 25.2, 28.4, 0.35, 0.4)} x={540} y={600} />
      <ChipRow top={540}>
        <Chip theme={T} icon="virus" text="Kolera" a={win(t, 29.0, 32.1, 0.4, 0.4)} iconColor={T.danger} />
        <Chip theme={T} icon="virus" text="Pes" a={win(t, 29.5, 32.1, 0.4, 0.4)} iconColor={T.danger} />
      </ChipRow>

      {/* Fakta 03 */}
      <ChipRow top={540}>
        <Chip theme={T} icon="minaret" text="Adzan pelepasan" sub="bukan sekadar seremoni" a={win(t, 33.0, 37.3, 0.5, 0.5)} />
      </ChipRow>
      <div style={{position: 'absolute', top: 470, left: 60, right: 60, opacity: win(t, 37.5, 43.5, 0.5, 0.5), padding: '24px 0', background: T.panel, border: `2px solid ${T.panelBorder}`, textAlign: 'center'}}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 7, color: T.inkSoft}}>ABAD KE-19 · ANGKA KEMATIAN DI PERJALANAN</div>
        <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 130, lineHeight: 1.1, color: T.danger}}>
          {Math.round(10 * ramp(t, 39.6, 40.8))}–{Math.round(20 * ramp(t, 39.6, 41.6))}%
        </div>
        <Dots t={t} />
      </div>
      <Emphasis theme={T} text="Doa tolak bala" a={win(t, 44.0, 49.3, 0.5, 0.5)} top={500} size={90} color={T.accent} />
      <div style={{position: 'absolute', top: 620, left: 0, right: 0, textAlign: 'center', opacity: win(t, 46.6, 49.3, 0.5, 0.5), fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 48, color: T.ink}}>
        pelepas rindu yang mungkin tak lagi bertemu
      </div>

      {/* Fakta 04 */}
      <ChipRow top={540} column gap={14}>
        <Chip theme={T} icon="coin" text="Kehabisan bekal" a={win(t, 52.6, 56.6, 0.5, 0.5)} />
        <Chip theme={T} icon="deed" text="Terjerat utang perantara" a={win(t, 54.4, 56.6, 0.5, 0.5)} />
      </ChipRow>
      <ChipRow top={1180}>
        <Chip theme={T} icon="palm" text="Buruh perkebunan" a={win(t, 61.6, 66.0, 0.5, 0.5)} />
        <Chip theme={T} icon="clock" text="Bertahun-tahun" a={win(t, 62.3, 66.0, 0.5, 0.5)} />
      </ChipRow>

      {/* Fakta 05 */}
      <ChipRow top={540}>
        <Chip theme={T} icon="kaaba" text="Mukimin" sub="menetap bertahun-tahun di Makkah" a={win(t, 70.3, 74.2, 0.5, 0.5)} />
      </ChipRow>
      <ChipRow top={520} column gap={16}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 7, color: T.inkSoft, opacity: win(t, 74.4, 84.8, 0.5, 0.5)}}>IMAM & PENGAJAR DI MASJIDIL HARAM</div>
        <Scholar a={win(t, 80.6, 84.8, 0.5, 0.5)} name="Syekh Nawawi al-Bantani" origin="Tanara, Banten" note="1813 – 1897 · wafat di Makkah" />
        <Scholar a={win(t, 82.0, 84.8, 0.5, 0.5)} name="Syekh Ahmad Khatib al-Minangkabawi" origin="Agam, Minangkabau" note="1860 – 1916 · imam & khatib Masjidil Haram" />
      </ChipRow>

      {/* Fakta 06 */}
      <Bars t={t} a={win(t, 85.6, 92.0, 0.5, 0.5)} />
      <ChipRow top={540}>
        <Chip theme={T} icon="person" text="Jamaah kelas dek" sub="tidur beralas tikar di ruang terbuka" a={win(t, 92.3, 98.0, 0.5, 0.4)} />
      </ChipRow>
      <ChipRow top={540}>
        <Chip theme={T} icon="sun" text="Terik matahari" a={sunA} iconColor="#c0661f" />
      </ChipRow>
      <ChipRow top={540}>
        <Chip theme={T} icon="moon" text="Angin malam" a={win(t, 100.5, 103.0, 0.5, 0.5)} iconColor="#25426b" />
      </ChipRow>

      <BigStat theme={T} top={560} a={endA * (1 - fadeOut)} kicker="Fakta Sejarah" value="Perjalanan Haji" label="Nusantara" color={T.ink} size={96} />

      <IGHandle theme={T} handle="@muhammadariqhaekal" />
      <Captions theme={T} phrases={FS_PHRASES} bottom={290} />
      <AbsoluteFill style={{background: '#1a120a', opacity: fadeOut}} />
      <Audio src={staticFile('audio/fakta_sejarah.mp3')} />
    </AbsoluteFill>
  );
};
