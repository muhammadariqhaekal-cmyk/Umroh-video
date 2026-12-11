/**
 * ===== TABEL SINKRONISASI "UMROH MANDIRI BERAPA?" =====
 * `start` = detik ke-berapa voice over adegan itu mulai.
 * Sudah disinkronkan dengan VO suara Haekal (ElevenLabs, 54 detik).
 * Setelah VO dari ElevenLabs ditaruh di public/audio/berapa-vo.mp3,
 * cocokkan angka `start` dengan jeda di suara, lalu render ulang.
 */
export const FPS = 30;
export const VO_FILE = 'audio/berapa-vo.mp3';

export const SCENE_STARTS = {
  hook: 0,
  noPackage: 4.5,
  ticket: 11.4,
  hotel: 16.6,
  season: 24.0,
  others: 31.3,
  helper: 37.9,
  cta: 47.2,
} as const;

export const END_SECONDS = 56.5; // akhir video (beri jeda ±2 detik setelah VO selesai)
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
