# CLAUDE.md — Panduan Development: Dampingi.id Promo Video

Project ini adalah video promosi untuk **Dampingi.id** (layanan pendampingan medis profesional di rumah), dibuat dengan [Remotion](https://www.remotion.dev/) v4.

---

## Tech Stack

| Tool | Versi | Kegunaan |
|---|---|---|
| Remotion | 4.0.454 | Core video framework |
| React | 19.2.3 | UI rendering |
| TypeScript | 5.9.3 | Type safety |
| Tailwind CSS | 4.0.0 | Styling utility |
| Poppins (Google Fonts) | via `@remotion/google-fonts` | Tipografi utama |

---

## Spesifikasi Video

| Parameter | Value |
|---|---|
| Resolusi | 1080×1920 (portrait / vertikal) |
| FPS | 30 |
| Total durasi | 1300 frame (~43 detik) |
| Format output | JPEG |
| Audio | `public/background.mp3` (volume 0.4) |

---

## Perintah Development

```bash
npm run dev       # Buka Remotion Studio (preview interaktif)
npm run build     # Bundle video untuk render
npm run lint      # Jalankan ESLint + TypeScript check
npm run upgrade   # Upgrade semua paket Remotion
```

---

## Arsitektur Project

```
src/
├── index.ts              # Entry point — mendaftarkan RemotionRoot
├── Root.tsx              # Mendaftarkan Composition (ID, fps, ukuran, font)
├── Composition.tsx       # Orkestrasi semua scene dengan <Series>
├── index.css             # Global styles (import Tailwind)
├── styles/
│   └── index.ts          # Ekspor colors & fonts (design tokens)
└── scenes/
    ├── Scene1.tsx         # Opening hero
    ├── Scene2.tsx         # Problem: susah cari layanan
    ├── Scene3.tsx         # Pintu darurat tertutup (dark scene)
    ├── Scene4.tsx         # Waktu & tenaga terkuras
    ├── Scene5.tsx         # Brand reveal: Dampingi.id
    ├── Scene6.tsx         # Katalog layanan (browser mockup)
    ├── Scene7.tsx         # Form pemesanan (phone mockup)
    ├── Scene8.tsx         # Proses pembayaran + sukses
    ├── Scene9.tsx         # Penugasan tenaga pendamping
    ├── Scene10.tsx        # Standar kualitas (checklist)
    ├── Scene11.tsx        # Kepuasan pelanggan (review)
    └── Scene12.tsx        # Call-to-action penutup
```

---

## Alur Cerita Video

Video ini menggunakan struktur **problem → solution → trust → CTA**:

1. **Problem Setup** (Scene 1–4): Darurat tiba-tiba, bingung cari layanan, sudah malam, waktu habis
2. **Brand Reveal** (Scene 5): Perkenalan Dampingi.id
3. **Solusi** (Scene 6–8): Katalog lengkap, pesan mudah, bayar aman
4. **Trust Building** (Scene 9–11): Tenaga profesional, standar klinis, review pelanggan
5. **CTA** (Scene 12): "Hubungi Sekarang" + website

---

## Design System

### Warna (`src/styles/index.ts`)

```ts
colors.primary   = '#00A79D'  // Teal — warna brand utama
colors.secondary = '#76D7C4'  // Teal muda — aksen
colors.text      = '#0F172A'  // Slate gelap — teks utama
colors.sub       = '#64748B'  // Slate pudar — teks sekunder
colors.bg        = '#F8FAFC'  // Putih bersih — background default
colors.danger    = '#EF4444'  // Merah — scene masalah/darurat
```

### Tipografi

```ts
fonts.main = 'Poppins, sans-serif'
```

Font weight yang dipakai: 400, 500, 600, 700, 800, 900.

---

## Pola Animasi

### Import yang selalu dipakai

```tsx
import { useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill } from 'remotion';
```

### Spring (untuk entri elemen organik)

```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const scale = spring({
  frame,
  fps,
  config: { damping: 15 },
});
```

### Interpolate (untuk transisi linear/bertahap)

```tsx
const opacity = interpolate(frame, [0, 20], [0, 1], {
  extrapolateRight: 'clamp',
});
```

### Stagger (animasi berurutan antar elemen)

```tsx
// Untuk item ke-i, tunda sebesar i * 10 frame
const itemFrame = Math.max(0, frame - i * 10);
const opacity = interpolate(itemFrame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
```

---

## Cara Menambah Scene Baru

1. Buat file `src/scenes/SceneN.tsx` dengan template:

```tsx
import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { colors, fonts } from '../styles';

const SceneN: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animasi di sini...

  return (
    <AbsoluteFill style={{ backgroundColor: colors.bg, fontFamily: fonts.main }}>
      {/* Konten scene */}
    </AbsoluteFill>
  );
};

export default SceneN;
```

2. Import di `src/Composition.tsx`:

```tsx
import SceneN from './scenes/SceneN';
```

3. Tambah ke dalam `<Series>` dengan durasi yang sesuai:

```tsx
<Series.Sequence durationInFrames={120} offset={transitionOffset}>
  <SceneN />
</Series.Sequence>
```

4. Update `durationInFrames` di `src/Root.tsx` jika total frame bertambah.

> **Penting:** `transitionOffset = -15` artinya tiap scene dimulai 15 frame sebelum scene sebelumnya berakhir. Ini untuk transisi overlap yang mulus. Selalu pakai ini untuk scene baru.

---

## Cara Render Video

```bash
# Render ke file MP4
npx remotion render MyComp out/video.mp4

# Render dengan kualitas tertentu
npx remotion render MyComp out/video.mp4 --codec h264

# Render hanya range frame tertentu (untuk debugging)
npx remotion render MyComp out/video.mp4 --frames 0-90
```

---

## File Aset

| File | Lokasi | Keterangan |
|---|---|---|
| Background music | `public/background.mp3` | Diputar di seluruh video, volume 0.4 |

Untuk menambah aset baru (gambar, audio, video), letakkan di folder `public/` dan akses dengan `staticFile("nama-file.ext")`.

---

## Konvensi Kode

- Setiap scene adalah **komponen React mandiri** — tidak ada shared state antar scene
- Animasi selalu berbasis `frame` (number) bukan waktu real
- Gunakan **inline styles** untuk posisi/layout kustom, Tailwind untuk utilitas umum
- Selalu `extrapolateRight: 'clamp'` pada `interpolate` untuk mencegah nilai melonjak di luar range
- Nama komponen scene: `SceneN` (kapital S, angka di akhir)

---

## Roadmap / Ide Pengembangan

- [ ] Tambah narasi/voiceover per scene
- [ ] Buat variasi landscape (1920×1080) untuk YouTube/desktop
- [ ] Pisahkan `transitionOffset` per-scene untuk transisi yang lebih variatif
- [ ] Tambah `defaultProps` untuk teks dinamis (supaya satu template bisa dipakai banyak produk)
- [ ] Ekspor thumbnail per scene untuk kebutuhan marketing
