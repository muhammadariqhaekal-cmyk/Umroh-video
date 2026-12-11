/**
 * ===== TABEL SINKRONISASI "UMROH MANDIRI BERAPA?" =====
 * `start` = detik ke-berapa voice over adegan itu mulai.
 * Angka di bawah masih perkiraan dari naskah (belum ada rekaman VO).
 * Setelah VO dari ElevenLabs ditaruh di public/audio/berapa-vo.mp3,
 * cocokkan angka `start` dengan jeda di suara, lalu render ulang.
 */
export const FPS = 30;
export const VO_FILE = 'audio/berapa-vo.mp3';

export const SCENE_STARTS = {
  hook: 0,
  noPackage: 3.6,
  ticket: 9.0,
  hotel: 14.4,
  season: 21.4,
  others: 27.6,
  helper: 33.6,
  cta: 41.0,
} as const;

export const END_SECONDS = 48.0; // akhir video (beri jeda ±2 detik setelah VO selesai)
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
