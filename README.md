# JEJAK ETIKA: Misi Keputusan Perawat

> *"Setiap Keputusan Memiliki Dampak bagi Pasien."*

**JEJAK ETIKA: Misi Keputusan Perawat** adalah game edukasi interaktif berbasis web dengan konsep *Educational Escape Room* bertema pengambilan keputusan etik dan legal dalam praktik keperawatan.

Pemain berperan sebagai perawat baru di **Rumah Sakit Sejahtera** yang harus menyelidiki berbagai kasus klinis, menjaga kerahasiaan dan hak pasien, menemukan kesalahan dokumentasi, menghadapi dilema keluarga, serta menyelesaikan penilaian etik puncak.

## Fitur Utama

- **5 Ruangan Rumah Sakit & 20 Kasus Etika Keperawatan**:
  1. **Ruang Orientasi Etika (Tahap 1 — Dasar, Soal 1–5):** Kerahasiaan, kejujuran, privasi, otonomi, dan keadilan.
  2. **Ruang Perawatan (Tahap 2 — Menengah, Soal 6–10):** Ketepatan dokumentasi, komunikasi pasien, *informed consent*, prinsip etik, dan kesalahan pemberian obat.
  3. **Unit Pengambilan Keputusan (Tahap 3 — Lanjut, Soal 11–15):** Prioritas *triage*, konflik etik, jebakan kerahasiaan, instruksi berisiko, dan identifikasi prinsip etik.
  4. **Ruang Tanggung Jawab Profesional (Tahap 4 — Ahli, Soal 16–19):** Manipulasi dokumentasi, tekanan keluarga pasien, keadilan fasilitas medis, dan tanggung jawab pelaporan.
  5. **Ruang Tantangan Terakhir (Tahap 5 — Soal 20):** Penilaian etik komprehensif (*Final Ethical Judgment*).
- **Beragam Mekanik Interaktif:** Teka-teki kata rahasia, susun huruf, pilihan ganda kasus, temukan kesalahan dokumentasi, pencocokan prinsip, tindakan terstruktur, serta analisis kasus berbasis rubrik kunci jawaban (berjalan 100% lokal tanpa API eksternal).
- **Objek Ruangan Interaktif & Audio:** Objek klinis interaktif menggunakan Health Icons (CC0), efek partikel, serta efek suara interaktif dengan tombol *mute* melalui Web Audio API + berkas WAV lokal.
- **Penyimpanan Progres Lokal:** Progres, skor, petunjuk terkumpul, dan lencana tersimpan otomatis di `localStorage` peramban.

## Teknologi yang Digunakan

- **React 19** + **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React**
- **Web Audio API** (`SoundManager`)

## Cara Menjalankan Secara Lokal

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Bangun versi produksi
npm run build
```

## Sumber Aset & Lisensi

Daftar lengkap sumber dan lisensi ikon SVG, efek suara WAV, font, dan aset desain tersedia di [ASSET_SOURCES.md](./ASSET_SOURCES.md).
Ilustrasi maskot resmi (`assets/img/man.png` dan `assets/img/girl.png`) disediakan oleh pemilik proyek.
