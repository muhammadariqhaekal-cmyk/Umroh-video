/**
 * ===== TABEL SINKRONISASI "MAKKAH DULU ATAU MADINAH DULU?" =====
 * Waktu = detik dari timestamp kata ElevenLabs (suara Haekal, eleven_v4, 60,1 detik).
 */
export const FPS = 30;
export const VO_FILE = 'audio/urutan-vo.mp3';

export const SCENE_STARTS = {
  hook: 0,
  madinah: 9.0,
  makkah: 19.4,
  khilaf: 30.3,
  rule: 45.0,
  plan: 51.25,
} as const;

/** Kata kunci VO (detik absolut) untuk memunculkan elemen. */
export const T = {
  makkah0: 2.2,
  madinah0: 3.68,
  ihram0: 6.48,
  birAli: 13.84,
  santai: 16.48,
  miqat2: 26.68,
  niatUdara: 25.04,
  melewati: 26.68,
  kru: 27.76,
  mayoritas: 33.28,
  mui: 38.48,
  tenang: 42.64,
  selera: 49.72,
  petakan: 53.6,
  konsultasi: 56.53,
  link: 57.5,
};

export const END_SECONDS = 62.0;
export const TOTAL_FRAMES = Math.ceil(END_SECONDS * FPS);

export type SceneId = keyof typeof SCENE_STARTS;

export const layout = () => {
  const ids = Object.keys(SCENE_STARTS) as SceneId[];
  return ids.map((id, i) => {
    const from = Math.round(SCENE_STARTS[id] * FPS);
    const next = i < ids.length - 1 ? Math.round(SCENE_STARTS[ids[i + 1]] * FPS) : TOTAL_FRAMES;
    return {id, from, dur: next - from};
  });
};

/** detik absolut VO -> frame lokal di dalam adegan */
export const at = (scene: SceneId, absSec: number) => Math.max(0, Math.round((absSec - SCENE_STARTS[scene]) * FPS));
