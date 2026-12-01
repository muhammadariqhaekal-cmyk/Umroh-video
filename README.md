# Video Itinerary Umroh (Remotion, 9:16, 1080x1920, 30fps)

## Cara render
1. Install Node.js 18+ lalu jalankan: `npm install`
2. (Opsional tapi disarankan) taruh font di `public/fonts/Galline.otf`
3. Preview: `npm run dev`
4. Render MP4: `npm run render`  → hasil di `out/umroh-itinerary.mp4`

## Sinkronisasi dengan suara
Semua waktu ada di `src/data.ts` pada kolom `start` (detik). Kalau ada hari yang
kurang pas dengan voice over, ubah angkanya, lalu preview ulang.

## Ganti isi teks
Edit `title`, `items`, dll. per hari di `src/data.ts`.

---

# Seri Peta: Sejarah Haji Nusantara (2 video, 9:16)

| Komposisi | Voiceover | Durasi | Gaya |
|---|---|---|---|
| `JalanSunyi` | `public/audio/jalan_sunyi.mp3` | ±61 dtk | "Malam Samudra": navy + emas, emosional |
| `FaktaSejarah` | `public/audio/fakta_sejarah.mp3` | ±105 dtk | "Peta Kuno": perkamen + tinta merah, dokumenter |

Render: `npm run render:jalan-sunyi` dan `npm run render:fakta-sejarah` (hasil di `out/`).

- Peta: Natural Earth 1:50m dari [topojson/world-atlas](https://github.com/topojson/world-atlas), diproyeksikan dengan [d3-geo](https://github.com/d3/d3-geo).
- `src/geo/`: mesin peta (kamera, rute kapal, penanda kota, sorotan negara, HUD koordinat/skala), overlay, ikon.
- `src/stories/`: timeline tiap video. Waktu subtitle ada di `JS_PHRASES` / `FS_PHRASES`, kamera di `CAM`.
- Rute laut di `src/geo/places.ts` hanya perkiraan (Batavia – Selat Malaka – Samudra Hindia – Aden – Kamaran – Jeddah).
