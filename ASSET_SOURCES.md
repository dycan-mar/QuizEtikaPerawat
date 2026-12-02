# Asset Sources — JEJAK ETIKA: Misi Keputusan Perawat

Dokumen ini mencatat seluruh sumber aset visual, ikon medis, efek suara, tipografi, dan ilustrasi yang digunakan dalam proyek **JEJAK ETIKA: Misi Keputusan Perawat**.

## 1. Ikon Medis & Kesehatan (SVG)

- **Nama Paket**: Health Icons
- **Sumber**: https://healthicons.org/
- **Pembuat**: Resolve to Save Lives / Kontributor Health Icons
- **Lisensi**: CC0 1.0 Universal (Public Domain)
- **Lokasi**: `assets/game/medical/` (18 file SVG aktif pada objek interaktif ruangan)
- **Daftar File**:
  - `ambulance.svg`
  - `blood-pressure.svg`
  - `data-security.svg`
  - `doctor.svg`
  - `document-accepted.svg`
  - `document-denied.svg`
  - `family-folder.svg`
  - `heart-cardiogram.svg`
  - `hospital-bed.svg`
  - `hospital-building.svg`
  - `inpatient.svg`
  - `medical-folder.svg`
  - `medicines.svg`
  - `nurse-icon.svg`
  - `outpatient.svg`
  - `patient-man.svg`
  - `referral.svg`
  - `stethoscope.svg`

## 2. Efek Suara Antarmuka & Umpan Balik (WAV)

- **Nama Paket**: The Essential Retro Video Game Sound Effects Collection [512 sounds]
- **Sumber**: https://opengameart.org/content/512-sound-effects-8-bit-style
- **Pembuat**: Juhani Junkala
- **Lisensi**: CC0 1.0 Universal (Public Domain)
- **Lokasi**: `public/audio/` (13 file WAV, disertai fallback Web Audio API sintetis pada `src/utils/SoundManager.js`)
- **Daftar File**:
  - `public/audio/interaction/click.wav`
  - `public/audio/interaction/clue-collect.wav`
  - `public/audio/interaction/hover.wav`
  - `public/audio/interaction/letter-place.wav`
  - `public/audio/interaction/object-click.wav`
  - `public/audio/interaction/page-transition.wav`
  - `public/audio/interaction/select.wav`
  - `public/audio/interaction/unlock.wav`
  - `public/audio/feedback/badge.wav`
  - `public/audio/feedback/correct.wav`
  - `public/audio/feedback/level-complete.wav`
  - `public/audio/feedback/partial.wav`
  - `public/audio/feedback/wrong.wav`

## 3. Ilustrasi Maskot Resmi

- **File**: `assets/img/man.png` & `assets/img/girl.png`
- **Sumber**: Aset karakter yang disediakan langsung oleh pemilik proyek
- **Penggunaan**: Maskot Perawat Raka dan Perawat Nadia pada layar beranda, pengarahan misi, tantangan, umpan balik, penyelesaian level, dan hasil akhir

## 4. Aset Desain dari Figma

- **Sumber**: File Figma `kuisGame`
- **Aset Aktif**:
  - `assets/game/backgrounds/beranda-hospital-bg.jpg` — Latar ilustrasi eksterior rumah sakit (Node `3:2` & `10:2`)
  - `assets/game/backgrounds/pengarahan-misi-bg.jpg` — Latar ilustrasi interior koridor rumah sakit (Node `3:6`, `3:10`, & `3:14`)
  - `assets/game/ui/papan-judul-misi.jpg` — Tekstur papan kayu judul, bingkai denah, papan soal, dan umpan balik

## 5. Ilustrasi & Efek Visual (Komponen Kustom)

- `src/components/HospitalIllustration.jsx` — Eksterior rumah sakit (`HospitalExteriorScene`) pada layar hasil akhir
- `src/components/HospitalEnvironment.jsx` — Denah lantai interaktif 5 ruangan Rumah Sakit Sejahtera
- `src/components/InteractiveRoomScene.jsx` — Objek interaktif ruangan berbasis Health Icons CC0
- `src/components/EffectsOverlay.jsx` — Efek partikel bintang keberhasilan

## 6. Ikon UI Tambahan & Tipografi

- **Lucide React** (`lucide-react`) — ISC License
- **Google Fonts**: `Nunito`, `Outfit` & `Inter` — SIL Open Font License (OFL)
