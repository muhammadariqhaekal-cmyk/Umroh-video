import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {GeoMap, Marker} from '../geo/GeoMap';
import {Atmos, BigStat, Captions, Chip, ChipRow, Emphasis, HUD, Header, Phrase, Stamp, useT} from '../geo/Overlays';
import {F, NIGHT} from '../geo/theme';
import {LineIcon} from '../geo/LineIcon';
import {FLIGHT, PL, SEA_ROUTE} from '../geo/places';
import {CamKey, cameraAt, easeOut, fmtKm, fractionNear, lerp, ramp, routePoint, win} from '../geo/util';

export const JS_AUDIO_SEC = 58.83;
export const JS_SEC = 61.5;

const T = NIGHT;

// Waktu tiap frasa diambil dari jeda napas di jalan_sunyi.mp3
export const JS_PHRASES: Phrase[] = [
  {s: 0.05, e: 4.19, text: 'Dulu... berhaji dari Nusantara bukan sekadar perjalanan.'},
  {s: 4.83, e: 6.74, text: 'Ia adalah pertaruhan nyawa.'},
  {s: 7.39, e: 12.99, text: 'Tanah dan perhiasan dijual... lalu keluarga melepas di dermaga dengan kumandang adzan—'},
  {s: 13.42, e: 15.01, text: 'seolah mengantar ke liang lahat.'},
  {s: 15.61, e: 19.17, text: 'Berbulan-bulan mereka terombang-ambing membelah Samudra Hindia.'},
  {s: 19.66, e: 23.52, text: 'Berdesakan di palka yang pengap... menyantap rendang hitam kering,'},
  {s: 23.83, e: 26.69, text: 'ikan asin, serta air tawar yang dijatah ketat.'},
  {s: 27.22, e: 29.55, text: 'Melewati karantina ketat di Pulau Kamaran...'},
  {s: 29.88, e: 32.8, text: 'wabah kolera dan kelelahan kerap merenggut nyawa.'},
  {s: 33.29, e: 36.55, text: 'Tanpa jalan pulang, jenazah disalatkan di atas dek...'},
  {s: 37.05, e: 38.81, text: 'lalu ditenggelamkan ke dasar laut.'},
  {s: 39.3, e: 41.7, text: 'Saat garis pantai Jeddah akhirnya terlihat,'},
  {s: 42.13, e: 43.32, text: 'sujud syukur pecah.'},
  {s: 43.76, e: 45.49, text: 'Namun banyak yang tak pernah pulang—'},
  {s: 45.93, e: 47.21, text: 'wafat di Tanah Suci,'},
  {s: 47.57, e: 49.47, text: 'atau memilih menetap sebagai mukimin.'},
  {s: 49.87, e: 52.89, text: 'Kini, jarak itu hanya sembilan jam di atas awan.'},
  {s: 53.47, e: 55.26, text: 'Masihkah kita menunda panggilan-Nya...'},
  {s: 55.63, e: 58.8, text: 'saat dulu ia ditebus dengan air mata dan nyawa?'},
];

const CAM: CamKey[] = [
  {t: 0, lon: 92, lat: 6, span: 80},
  {t: 3.8, lon: 111, lat: -3, span: 30},
  {t: 7.2, lon: 110, lat: -3.5, span: 27},
  {t: 10.8, lon: 106.9, lat: -5.4, span: 8},
  {t: 15.2, lon: 106.9, lat: -5.4, span: 7},
  {t: 18.5, lon: 100, lat: 2, span: 30},
  {t: 24, lon: 70, lat: 8, span: 40},
  {t: 27.0, lon: 50, lat: 13, span: 26},
  {t: 29.2, lon: 42.9, lat: 15.1, span: 8},
  {t: 32.8, lon: 42.8, lat: 15.3, span: 7},
  {t: 34.5, lon: 41.9, lat: 16.6, span: 9},
  {t: 39.0, lon: 41.5, lat: 17.4, span: 10},
  {t: 42.2, lon: 39.7, lat: 21.2, span: 6.5},
  {t: 49.4, lon: 39.6, lat: 21.45, span: 4.2},
  {t: 52.6, lon: 74, lat: 8, span: 86},
  {t: 61.5, lon: 74, lat: 8, span: 92},
];

const F_KAMARAN = fractionNear(SEA_ROUTE, PL.kamaran);

const shipProgress = (t: number) => {
  if (t < 15.6) return 0.0004;
  if (t < 27.6) return lerp(0.0004, F_KAMARAN, ramp(t, 15.6, 27.6));
  if (t < 39.2) return lerp(F_KAMARAN, F_KAMARAN + (1 - F_KAMARAN) * 0.35, ramp(t, 33.0, 38.5));
  return lerp(F_KAMARAN + (1 - F_KAMARAN) * 0.35, 1, ramp(t, 39.2, 42.4));
};

const Rain: React.FC<{a: number; frame: number}> = ({a, frame}) => (
  <AbsoluteFill
    style={{
      opacity: a * 0.35,
      background: 'repeating-linear-gradient(105deg, rgba(220,230,255,0.0) 0px, rgba(220,230,255,0.0) 26px, rgba(220,230,255,0.55) 27px, rgba(220,230,255,0.0) 29px)',
      backgroundSize: '100% 100%',
      transform: `translate(${(frame * 9) % 60}px, ${(frame * 31) % 140}px) scale(1.2)`,
      filter: 'blur(0.6px)',
    }}
  />
);

const Comparison: React.FC<{a: number; t: number}> = ({a, t}) => {
  const col = (k: string, icon: string, mode: string, time: string, dim: boolean, d: number) => {
    const p = easeOut(ramp(t, 50.2 + d, 50.9 + d));
    return (
      <div style={{flex: 1, textAlign: 'center', opacity: (dim ? 0.6 : 1) * p, transform: `translateY(${(1 - p) * 20}px)`}}>
        <div style={{fontFamily: F.mono, fontSize: 24, letterSpacing: 4, color: T.inkSoft}}>{k}</div>
        <div style={{display: 'flex', justifyContent: 'center', margin: '10px 0'}}>
          <LineIcon name={icon} size={70} color={dim ? T.inkSoft : T.accent} progress={p} />
        </div>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 26, color: T.inkSoft}}>{mode}</div>
        <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 50, color: dim ? T.ink : T.accent, marginTop: 4}}>{time}</div>
      </div>
    );
  };
  return (
    <div
      style={{
        position: 'absolute',
        top: 470,
        left: 90,
        right: 90,
        opacity: a,
        display: 'flex',
        alignItems: 'stretch',
        padding: '24px 10px',
        background: T.panel,
        border: `2px solid ${T.panelBorder}`,
        borderRadius: 8,
      }}
    >
      {col('DULU', 'anchor', 'Kapal laut', 'Berbulan-bulan', true, 0)}
      <div style={{width: 2, background: T.panelBorder, margin: '0 10px'}} />
      {col('KINI', 'clock', 'Pesawat', '± 9 jam', false, 0.6)}
    </div>
  );
};

export const JalanSunyi: React.FC = () => {
  const t = useT();
  const frame = Math.round(t * 30);

  // ===== kamera =====
  let cam = cameraAt(t, CAM);
  const ship = routePoint(SEA_ROUTE, shipProgress(t));
  const follow = win(t, 16.2, 27.4, 2.2, 1.6);
  cam = {lon: lerp(cam.lon, ship[0] - 3, follow), lat: lerp(cam.lat, ship[1] + 1, follow), span: cam.span};
  // guncangan badai
  const storm = win(t, 15.6, 27.0, 1.2, 1.5);
  const shake = storm * cam.span * 0.004;
  cam = {...cam, lon: cam.lon + Math.sin(frame * 0.9) * shake, lat: cam.lat + Math.cos(frame * 1.3) * shake};

  const flightP = ramp(t, 50.4, 55.6);

  const highlights = {
    '360': 0.9 * win(t, 0.8, 16, 1.2, 1.5) + 0.6 * win(t, 50.5, JS_SEC, 1, 0.5),
    '887': 0.8 * win(t, 27.4, 34, 1, 1.2),
    '682': 0.9 * win(t, 39.5, JS_SEC, 1.2, 0.5),
  };

  const portA = win(t, 2.5, 11.5, 0.8, 1);
  const markers: Marker[] = [
    {...lonlat(PL.aceh), label: 'Aceh', a: portA, size: 0.7, side: 'left', pulse: false},
    {...lonlat(PL.padang), label: 'Padang', a: portA, size: 0.7, side: 'left', pulse: false},
    {...lonlat(PL.surabaya), label: 'Surabaya', a: portA, size: 0.7, side: 'down', pulse: false},
    {...lonlat(PL.makassar), label: 'Makassar', a: portA, size: 0.7, side: 'up', pulse: false},
    {...lonlat(PL.batavia), label: 'Batavia', sub: 'Dermaga keberangkatan', a: win(t, 2.5, 16.5, 0.8, 1), side: 'down'},
    {...lonlat(PL.kamaran), label: 'Pulau Kamaran', sub: 'Stasiun karantina', a: win(t, 27.3, 34.5, 0.6, 1), side: 'left', color: T.danger},
    {...lonlat(PL.jeddah), label: 'Jeddah', a: win(t, 39.4, JS_SEC, 0.6, 0.5), side: 'left'},
    {...lonlat(PL.makkah), label: 'Makkah', sub: 'Tanah Suci', a: win(t, 42, 49.8, 0.6, 0.8), side: 'right', color: '#fff1c9'},
    {...lonlat(PL.cgk), label: 'Jakarta', a: win(t, 50.3, JS_SEC, 0.6, 0.5), side: 'down', size: 0.85},
  ];

  const labels = [
    {lon: 116, lat: 1.5, text: 'NUSANTARA', a: win(t, 0.8, 5.0, 1, 0.6), size: 56, spacing: 16},
    {lon: 76, lat: -2, text: 'SAMUDRA HINDIA', a: win(t, 16.5, 27, 1.2, 1.2), size: 58, spacing: 14},
    {lon: 38.3, lat: 18.2, text: 'LAUT MERAH', a: win(t, 28.5, 42, 1, 1), size: 34, spacing: 10},
    {lon: 46.5, lat: 16.2, text: 'YAMAN', a: win(t, 28, 34, 1, 1), size: 34, spacing: 12},
    {lon: 44, lat: 23.3, text: 'SEMENANJUNG ARAB', a: win(t, 40, 49.6, 1, 1), size: 34, spacing: 10},
    {lon: 75, lat: -6, text: 'SAMUDRA HINDIA', a: win(t, 52, JS_SEC, 1, 0.5), size: 48, spacing: 14},
  ];

  const routes = [
    {route: SEA_ROUTE, progress: shipProgress(t), vehicle: t < 49.6 ? ('sail' as const) : null, vehicleScale: 0.95, ghost: t > 49.6, opacity: t > 49.6 ? 0.5 : 1},
    {route: FLIGHT, progress: flightP, vehicle: 'plane' as const, dashed: true, width: 4, vehicleScale: 0.8, color: '#ffffff'},
  ].filter((r) => r.route !== FLIGHT || t > 50.2);

  const chapter =
    t < 7.2 ? null : t < 15.4 ? ['I', 'Dermaga Perpisahan'] : t < 27.1 ? ['II', 'Samudra Hindia'] : t < 39.1 ? ['III', 'Pulau Kamaran'] : t < 49.7 ? ['IV', 'Tepian Jeddah'] : ['V', 'Kini'];
  const chStarts = [7.2, 15.4, 27.1, 39.1, 49.7];
  const chA = chapter ? ramp(t, Math.max(...chStarts.filter((s) => s <= t)), Math.max(...chStarts.filter((s) => s <= t)) + 0.6) : 0;

  const kmNow = shipProgress(t) * SEA_ROUTE.km;
  const odoA = win(t, 16, 43.5, 0.8, 1);

  const sink = ramp(t, 36.6, 39.2);
  const dark = win(t, 33, 39.3, 1.2, 1);
  const golden = win(t, 39.4, 49.6, 1.5, 1.2);
  const endA = ramp(t, 59.0, 59.8);
  const fadeBlack = ramp(t, 60.6, 61.5);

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
            {/* gema adzan dari dermaga */}
            {t > 9.5 && t < 16 &&
              [0, 1, 2, 3].map((k) => {
                const [x, y] = project(PL.batavia);
                const ph = ((fr / 50 + k / 4) % 1 + 1) % 1;
                return (
                  <circle key={k} cx={x} cy={y} r={30 + ph * 330} fill="none" stroke={T.accent} strokeWidth={3} opacity={(1 - ph) * 0.55 * win(t, 9.5, 16, 0.6, 1)} />
                );
              })}
            {/* jenazah diturunkan ke laut */}
            {t > 36.4 && t < 40.5 && (() => {
              const [x, y] = project(ship);
              const op = 1 - ramp(t, 38.6, 40.2);
              return (
                <g opacity={op}>
                  <ellipse cx={x - 40} cy={y + 12 + sink * 120} rx={16} ry={8} fill="#f5ecd9" opacity={1 - sink * 0.85} />
                  {[0, 1, 2].map((k) => {
                    const ph = Math.max(0, Math.min(1, (t - 37.2 - k * 0.45) / 1.6));
                    return ph > 0 ? <ellipse key={k} cx={x - 40} cy={y + 14} rx={20 + ph * 110} ry={(20 + ph * 110) * 0.35} fill="none" stroke="#f5ecd9" strokeWidth={2.5} opacity={(1 - ph) * 0.8} /> : null;
                  })}
                </g>
              );
            })()}
          </>
        )}
      />

      <Rain a={storm} frame={frame} />

      <Atmos
        theme={T}
        tint={dark > golden ? '#000000' : '#c8873a'}
        tintOpacity={Math.max(dark * 0.42, golden * 0.16)}
      />

      <HUD theme={T} cam={cam} a={win(t, 7.4, 59, 1, 1)} />

      {/* Odometer jarak */}
      <div style={{position: 'absolute', left: 76, top: 410, opacity: odoA, fontFamily: F.mono, color: T.ink}}>
        <div style={{fontSize: 20, letterSpacing: 4, color: T.inkSoft}}>JARAK TEMPUH</div>
        <div style={{fontSize: 46, fontWeight: 500, color: T.accent}}>≈ {fmtKm(kmNow)} km</div>
      </div>

      <Header theme={T} series="Kisah Haji Nusantara" chapter={chapter?.[1]} chapterKey={chapter?.[0]} chapterA={chA} />

      {/* Judul pembuka */}
      <div style={{position: 'absolute', top: 470, left: 0, right: 0, textAlign: 'center', opacity: win(t, 0.3, 4.6, 0.9, 0.7)}}>
        <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 108, lineHeight: 1.0, color: T.ink, letterSpacing: 10 + (1 - ramp(t, 0.3, 2.5)) * 22, textShadow: '0 10px 50px rgba(0,0,0,0.9)'}}>
          JALAN SUNYI
        </div>
        <div style={{fontFamily: F.serif, fontStyle: 'italic', fontWeight: 600, fontSize: 64, color: T.accent, marginTop: 6}}>menuju Baitullah</div>
      </div>

      <Emphasis theme={T} text="PERTARUHAN NYAWA" a={win(t, 5.3, 7.3, 0.35, 0.4)} top={520} size={92} color={T.danger} />

      <ChipRow top={500}>
        <Chip theme={T} icon="deed" text="Tanah dijual" a={win(t, 7.5, 11.0, 0.5, 0.5)} />
        <Chip theme={T} icon="jewel" text="Perhiasan dijual" a={win(t, 8.4, 11.0, 0.5, 0.5)} />
      </ChipRow>
      <ChipRow top={500}>
        <Chip theme={T} icon="minaret" text="Adzan di dermaga" sub="Seolah mengantar ke liang lahat" a={win(t, 11.2, 15.4, 0.5, 0.5)} />
      </ChipRow>

      {/* Bulan berganti */}
      <div style={{position: 'absolute', top: 520, left: 0, right: 0, textAlign: 'center', opacity: win(t, 16.0, 19.6, 0.6, 0.5)}}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 22}}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{opacity: ramp(t, 16.3 + i * 0.35, 16.7 + i * 0.35)}}>
              <LineIcon name="moon" size={64} color={T.accent} />
            </div>
          ))}
        </div>
        <div style={{fontFamily: F.title, fontWeight: 700, fontSize: 46, color: T.ink, marginTop: 10, letterSpacing: 6}}>BERBULAN-BULAN</div>
      </div>

      {/* Bekal di palka */}
      <ChipRow top={600} column gap={14}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 8, color: T.inkSoft, opacity: win(t, 20.0, 27.0, 0.5, 0.5)}}>BEKAL DI PALKA</div>
        <Chip theme={T} icon="pot" text="Rendang hitam kering" a={win(t, 21.7, 27.0, 0.5, 0.5)} />
        <Chip theme={T} icon="fish" text="Ikan asin" a={win(t, 23.9, 27.0, 0.5, 0.5)} />
        <Chip theme={T} icon="water" text="Air tawar · dijatah ketat" a={win(t, 24.9, 27.0, 0.5, 0.5)} />
      </ChipRow>

      {/* Karantina */}
      <Stamp text="KARANTINA" sub="PULAU KAMARAN" color={T.danger} a={win(t, 27.7, 33.0, 0.35, 0.5)} x={540} y={560} />
      <ChipRow top={1190}>
        <Chip theme={T} icon="virus" text="Wabah kolera" a={win(t, 30.2, 33.1, 0.4, 0.4)} iconColor={T.danger} />
        <Chip theme={T} icon="wind" text="Kelelahan" a={win(t, 31.0, 33.1, 0.4, 0.4)} iconColor={T.danger} />
      </ChipRow>

      {/* Doa untuk yang wafat */}
      <div style={{position: 'absolute', top: 1170, left: 0, right: 0, textAlign: 'center', opacity: win(t, 36.9, 39.4, 0.8, 0.6)}}>
        <div style={{fontFamily: F.arabic, fontSize: 64, color: T.ink, direction: 'rtl'}}>إِنَّا لِلَّٰهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ</div>
        <div style={{fontFamily: F.serif, fontStyle: 'italic', fontSize: 34, color: T.inkSoft, marginTop: 6}}>Innā lillāhi wa innā ilaihi rāji‘ūn</div>
      </div>

      {/* Tiba di Jeddah */}
      <ChipRow top={540}>
        <Chip theme={T} icon="sujud" text="Sujud syukur" a={win(t, 42.1, 43.7, 0.4, 0.4)} />
      </ChipRow>
      <ChipRow top={530} column gap={14}>
        <div style={{fontFamily: F.body, fontWeight: 600, fontSize: 24, letterSpacing: 8, color: T.inkSoft, opacity: win(t, 43.8, 49.7, 0.5, 0.5)}}>YANG TAK PERNAH PULANG</div>
        <Chip theme={T} icon="shroud" text="Wafat di Tanah Suci" a={win(t, 45.9, 49.7, 0.5, 0.5)} />
        <Chip theme={T} icon="book" text="Menetap sebagai mukimin" a={win(t, 47.6, 49.7, 0.5, 0.5)} />
      </ChipRow>

      <Comparison a={win(t, 50.0, 53.3, 0.5, 0.5)} t={t} />

      <Emphasis theme={T} text="Masihkah kita menunda panggilan-Nya?" a={win(t, 53.6, 59.0, 0.6, 0.6)} top={480} size={74} color={T.ink} />

      <BigStat theme={T} top={560} a={endA * (1 - fadeBlack)} value="JALAN SUNYI" label="menuju Baitullah" kicker="Kisah Haji Nusantara" color={T.ink} size={110} />

      <Captions theme={T} phrases={JS_PHRASES} bottom={290} />

      <AbsoluteFill style={{background: '#000', opacity: fadeBlack}} />
      <Audio src={staticFile('audio/jalan_sunyi.mp3')} />
    </AbsoluteFill>
  );
};

function lonlat(p: [number, number]) {
  return {lon: p[0], lat: p[1]};
}
