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

# Video "Umroh Mandiri Berapa?" (animasi flat 2D, 9:16, 56 detik, VO suara Haekal)

Kode ada di `src/berapa/`. Font memakai file lokal di `public/fonts/` (Poppins & Playfair Display, lisensi OFL).

- Preview: `npm run dev:berapa`
- Render: `npm run render:berapa` → hasil di `out/umroh-mandiri-berapa.mp4`

## Menambahkan voice over
1. Buat VO di ElevenLabs dari naskah, simpan sebagai `public/audio/berapa-vo.mp3`.
2. Video otomatis memakai file itu kalau ada (tanpa file, video dirender tanpa suara).
3. Cocokkan waktu tiap adegan di `src/berapa/data.ts` (`SCENE_STARTS`, dalam detik) dan `END_SECONDS`.
