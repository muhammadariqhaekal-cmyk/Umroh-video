/**
 * ===== TABEL SINKRONISASI "3 PATOKAN ANTI NYASAR DI MASJIDIL HARAM" =====
 * `start` = detik ke-berapa voice over adegan itu mulai (dari timestamp kata ElevenLabs, suara Haekal, 50,7 detik).
 */
export const FPS = 30;
export const VO_FILE = 'audio/haram-vo.mp3';

export const SCENE_STARTS = {
  hook: 0,
  context: 5.8,
  gate: 14.6,
  meet: 22.5,
  hotel: 32.85,
  calm: 40.4,
} as const;

export const END_SECONDS = 47.6;
/** VO dipotong sebelum ajakan DM (penutup cukup di "fokus beribadah"). */
export const VO_END_SECONDS = 44.9;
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
export const at = (scene: SceneId, absSec: number) => Math.round((absSec - SCENE_STARTS[scene]) * FPS);
