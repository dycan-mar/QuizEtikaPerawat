export const LEVELS = [
  {
    id: 1,
    code: 'Tahap 1',
    title: 'Orientasi Etika',
    difficulty: 'Dasar',
    roomId: 'nurse-station',
    roomName: 'Ruang Orientasi Etika',
    roomSubtitle: 'Pos Perawat Utama',
    description:
      'Mulai tugas pertamamu di Pos Perawat. Kuasai prinsip dasar kerahasiaan, kejujuran, privasi, otonomi pasien, dan keadilan sebelum menuju ruang perawatan.',
    focus: ['Kerahasiaan', 'Kejujuran', 'Privasi', 'Otonomi', 'Keadilan'],
    questionIds: [1, 2, 3, 4, 5],
    badge: {
      name: 'Penjaga Etika Dasar',
      subtitle: 'Menyelesaikan Ruang Orientasi Etika',
    },
    unlockClue:
      'Akses menuju Ruang Perawatan telah terbuka. Kerahasiaan dan kejujuran adalah fondasi kepercayaan pasien.',
  },
  {
    id: 2,
    code: 'Tahap 2',
    title: 'Tantangan Ruang Perawatan',
    difficulty: 'Menengah',
    roomId: 'ward-records',
    roomName: 'Ruang Perawatan',
    roomSubtitle: 'Ruang Rawat Inap & Rekam Medis',
    description:
      'Periksa ketepatan dokumentasi rekam medis, tanggapi kecemasan pasien, pastikan persetujuan tindakan, dan hadapi dilema kesalahan pemberian obat.',
    focus: [
      'Ketepatan dokumentasi',
      'Komunikasi dengan pasien',
      'Persetujuan tindakan',
      'Prinsip etik keperawatan',
      'Tanggung jawab kesalahan obat',
    ],
    questionIds: [6, 7, 8, 9, 10],
    badge: {
      name: 'Integritas Klinis',
      subtitle: 'Penjaga Mutu Dokumentasi & Tindakan',
    },
    unlockClue:
      'Pintu Unit Pengambilan Keputusan kini terbuka. Siapkan ketajaman analisismu untuk situasi klinis yang lebih mendesak.',
  },
  {
    id: 3,
    code: 'Tahap 3',
    title: 'Pengambilan Keputusan',
    difficulty: 'Lanjut',
    roomId: 'er-triage',
    roomName: 'Unit Pengambilan Keputusan',
    roomSubtitle: 'Instalasi Gawat Darurat & Triage',
    description:
      'Hadapi prioritas penanganan pasien, konflik keyakinan, jebakan kerahasiaan data, dan instruksi berisiko. Jawabanmu dinilai berdasarkan alasan dan prinsip etik.',
    focus: [
      'Prioritas penanganan pasien',
      'Konflik etik',
      'Kerahasiaan informasi pasien',
      'Instruksi yang berisiko',
      'Identifikasi prinsip etik',
    ],
    questionIds: [11, 12, 13, 14, 15],
    badge: {
      name: 'Pengambil Keputusan Tangguh',
      subtitle: 'Ahli Prioritas & Analisis Etik',
    },
    unlockClue:
      'Akses menuju Ruang Tanggung Jawab Profesional terbuka. Tantangan komite etik menantimu di koridor berikutnya.',
  },
  {
    id: 4,
    code: 'Tahap 4',
    title: 'Tanggung Jawab Profesional',
    difficulty: 'Ahli',
    roomId: 'ethics-corridor',
    roomName: 'Ruang Tanggung Jawab Profesional',
    roomSubtitle: 'Koridor Komite Etik & Pengawasan Mutu',
    description:
      'Hadapi kasus manipulasi dokumentasi, tekanan dari keluarga pasien, keadilan penggunaan fasilitas medis, dan tanggung jawab pelaporan.',
    focus: [
      'Manipulasi dokumentasi',
      'Tekanan keluarga pasien',
      'Keadilan fasilitas medis',
      'Tanggung jawab mahasiswa keperawatan',
    ],
    questionIds: [16, 17, 18, 19],
    badge: {
      name: 'Profesionalisme Keperawatan',
      subtitle: 'Pembela Keselamatan & Hak Pasien',
    },
    unlockClue:
      'Seluruh kunci etik telah terkumpul. Pintu Ruang Tantangan Terakhir kini terbuka untuk penilaian akhir.',
  },
  {
    id: 5,
    code: 'Tahap 5',
    title: 'Tantangan Terakhir',
    difficulty: 'Tantangan Terakhir',
    roomId: 'final-boss',
    roomName: 'Ruang Tantangan Terakhir',
    roomSubtitle: 'Penilaian Etik Terakhir',
    description:
      'Misi puncak! Analisis kasus kompleks yang menggabungkan konflik keluarga, hak pasien, manipulasi dokumentasi, dan keberanian moral.',
    focus: [
      'Identifikasi masalah etik',
      'Pemetaan prinsip kode etik',
      'Tindakan mahasiswa keperawatan',
      'Hak, kejujuran & keselamatan pasien',
      'Keputusan paling etis',
    ],
    questionIds: [20],
    badge: {
      name: 'Penjaga Etika Utama',
      subtitle: 'Menaklukkan Penilaian Etik Terakhir',
    },
    unlockClue:
      'Selamat! Kamu telah membuktikan integritas dan ketajaman keputusan etismu sebagai perawat profesional.',
  },
];
