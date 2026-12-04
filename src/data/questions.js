export const QUESTIONS = [
  // ================= LEVEL 1 — EASY =================
  {
    id: 1,
    level: 1,
    title: 'The Secret Word',
    mechanic: 'secret_word',
    mechanicLabel: 'Teka-Teki Kata Rahasia',
    points: 100,
    isAnalysis: false,
    prompt:
      'Aku merupakan informasi pribadi pasien yang tidak boleh disebarkan sembarangan kepada orang lain. Siapakah aku?',
    answerKeyText: 'Kerahasiaan (Confidentiality).',
    principles: ['Confidentiality'],
    clue: 'Ingat istilah dalam bahasa Indonesia atau Inggris yang berarti menjaga rahasia informasi medis pasien.',
    wordHint: '11 huruf (Indonesia) / 15 huruf (Inggris)',
    quickChips: ['Kerahasiaan', 'Confidentiality', 'Autonomy', 'Veracity', 'Justice'],
    acceptedAnswers: [
      'kerahasiaan',
      'confidentiality',
      'kerahasiaan (confidentiality)',
      'confidentiality (kerahasiaan)',
      'kerahasiaan pasien',
    ],
    explanation:
      'Kerahasiaan (Confidentiality) mewajibkan perawat melindungi informasi pribadi dan data medis pasien agar tidak disebarluaskan kepada pihak yang tidak berhak.',
    nextClue: 'Kode Loker 1 terbuka: Informasi pasien adalah amanah suci profesi.',
  },
  {
    id: 2,
    level: 1,
    title: 'Arrange the Letters',
    mechanic: 'arrange_letters',
    mechanicLabel: 'Susun Huruf Etik',
    points: 100,
    isAnalysis: false,
    prompt:
      'Susun huruf berikut menjadi satu kata yang menggambarkan sikap perawat dalam menyampaikan informasi sesuai fakta.',
    letters: ['U', 'J', 'J', 'R', 'U'],
    answerKeyText: 'JUJUR.',
    principles: ['Veracity'],
    clue: 'Sikap ini merupakan inti dari prinsip Veracity (menyampaikan kebenaran kepada pasien).',
    acceptedAnswers: ['jujur'],
    explanation:
      'JUJUR mencerminkan prinsip Veracity, yaitu kewajiban perawat menyampaikan informasi kesehatan secara benar, akurat, dan tidak menyesatkan.',
    nextClue: 'Kejujuran membangun jembatan kepercayaan antara perawat dan pasien.',
  },
  {
    id: 3,
    level: 1,
    title: 'Find the Violation',
    mechanic: 'find_violation',
    mechanicLabel: 'Temukan Pelanggaran Etik',
    points: 100,
    isAnalysis: false,
    prompt:
      'Seorang perawat mengunggah foto pasien ke media sosial tanpa izin pasien. Apa pelanggaran etik yang dilakukan?',
    evidenceCard: {
      header: 'Laporan Insiden Media Sosial',
      detail: 'Foto pasien di ruang rawat terunggah ke akun publik pribadi tanpa persetujuan tertulis maupun lisan.',
    },
    options: [
      {
        id: 'a',
        text: 'Melanggar privasi dan kerahasiaan pasien.',
      },
      {
        id: 'b',
        text: 'Melanggar efisiensi waktu kerja di ruangan.',
      },
      {
        id: 'c',
        text: 'Melanggar aturan penggunaan seragam dinas.',
      },
      {
        id: 'd',
        text: 'Melanggar prosedur serah terima obat.',
      },
    ],
    correctOptionId: 'a',
    answerKeyText: 'Melanggar privasi dan kerahasiaan pasien.',
    principles: ['Privacy', 'Confidentiality'],
    clue: 'Mengambil dan menyebarkan foto pasien tanpa izin menyentuh dua hal sekaligus: ruang pribadi dan data pasien.',
    explanation:
      'Mengunggah foto pasien tanpa izin merupakan pelanggaran serius terhadap privasi dan kerahasiaan (confidentiality) pasien.',
    nextClue: 'Catatan Audit: Kamera dan media sosial tidak boleh melanggar martabat pasien.',
  },
  {
    id: 4,
    level: 1,
    title: 'Who Has the Right?',
    mechanic: 'who_has_right',
    mechanicLabel: 'Identifikasi Hak Pasien',
    points: 100,
    isAnalysis: false,
    prompt:
      'Seorang pasien dewasa yang sadar menolak tindakan keperawatan setelah mendapatkan penjelasan yang cukup. Hak pasien apa yang harus dihormati?',
    options: [
      { id: 'a', text: 'Hak menentukan keputusan sendiri (Autonomy).' },
      { id: 'b', text: 'Hak mendapatkan obat gratis tanpa resep.' },
      { id: 'c', text: 'Hak menentukan jadwal dinas perawat.' },
      { id: 'd', text: 'Hak mengabaikan aturan keselamatan rumah sakit.' },
    ],
    correctOptionId: 'a',
    answerKeyText: 'Hak menentukan keputusan sendiri (Autonomy).',
    principles: ['Autonomy'],
    clue: 'Pasien dewasa yang sadar dan sudah diberi penjelasan memiliki kewenangan penuh atas tubuhnya.',
    explanation:
      'Autonomy adalah hak pasien yang kompeten untuk mengambil keputusan sendiri mengenai perawatan atau penolakan tindakan setelah menerima informasi yang memadai.',
    nextClue: 'Kunci Ruang Konsultasi ditemukan: Otonomi pasien wajib dihormati.',
  },
  {
    id: 5,
    level: 1,
    title: 'The Ethical Principle',
    mechanic: 'ethical_principle',
    mechanicLabel: 'Pilih Prinsip Etik',
    points: 100,
    isAnalysis: false,
    prompt:
      'Seorang perawat memberikan pelayanan kepada semua pasien tanpa membedakan suku, agama, status ekonomi, maupun jabatan. Prinsip etik apakah yang diterapkan?',
    options: [
      { id: 'a', text: 'Kerahasiaan (Confidentiality)' },
      { id: 'b', text: 'Keadilan (Justice)' },
      { id: 'c', text: 'Kejujuran (Veracity)' },
      { id: 'd', text: 'Otonomi (Autonomy)' },
    ],
    correctOptionId: 'b',
    answerKeyText: 'Keadilan (Justice).',
    principles: ['Justice'],
    clue: 'Pelayanan yang setara tanpa diskriminasi adalah inti dari keadilan dalam keperawatan.',
    explanation:
      'Prinsip Keadilan (Justice) menuntut perawat bersikap adil dan tidak diskriminatif kepada setiap pasien tanpa memandang latar belakang sosial, ekonomi, suku, agama, atau jabatan.',
    nextClue: 'Seluruh 5 segel Nurse Station terbuka! Menuju Ruang Perawatan & Rekam Medis.',
  },

  // ================= LEVEL 2 — INTERMEDIATE =================
  {
    id: 6,
    level: 2,
    title: 'The Wrong Documentation',
    mechanic: 'find_mistake',
    mechanicLabel: 'Temukan 2 Kesalahan Dokumentasi',
    points: 120,
    isAnalysis: false,
    prompt:
      'Perawat mencatat bahwa pasien sudah diberikan obat pukul 08.00, padahal obat baru diberikan pukul 09.00. Temukan dua kesalahan dalam tindakan tersebut!',
    medicalRecord: {
      patient: 'Tn. B (Kamar 204)',
      recordedTime: '08.00 WIB — Obat oral telah diberikan',
      actualTime: '09.00 WIB — Obat baru diserahkan ke pasien',
    },
    options: [
      { id: 'a', text: 'Dokumentasi tidak sesuai dengan fakta.' },
      { id: 'b', text: 'Waktu pemberian obat dicatat secara tidak akurat.' },
      { id: 'c', text: 'Perawat tidak menanyakan nama keluarga pasien.' },
      { id: 'd', text: 'Obat seharusnya dibuang jika lewat pukul 08.00.' },
    ],
    correctOptionIds: ['a', 'b'],
    requiredCount: 2,
    answerKeyText:
      '1) Dokumentasi tidak sesuai dengan fakta.\n2) Waktu pemberian obat dicatat secara tidak akurat.',
    principles: ['Veracity', 'Accountability'],
    clue: 'Pilih tepat 2 temuan yang berkaitan langsung dengan kebenaran isi catatan dan ketepatan jam pemberian obat.',
    explanation:
      'Mencatat waktu yang berbeda dari kejadian nyata membuat dokumentasi tidak faktual dan waktu pemberian obat menjadi tidak akurat, yang berisiko memengaruhi dosis berikutnya.',
    nextClue: 'Log Rekam Medis terkoreksi: Setiap menit dalam catatan obat sangat krusial.',
  },
  {
    id: 7,
    level: 2,
    title: 'Choose the Best Action',
    mechanic: 'multiple_choice',
    mechanicLabel: 'Pilih Tindakan Terbaik',
    points: 120,
    isAnalysis: false,
    prompt:
      'Seorang pasien merasa takut menjalani tindakan keperawatan. Apa tindakan pertama yang paling tepat?',
    options: [
      { id: 'a', text: 'Memaksa pasien agar tindakan segera dilakukan.' },
      { id: 'b', text: 'Mengabaikan ketakutan pasien.' },
      { id: 'c', text: 'Mengkaji ketakutan pasien dan memberikan penjelasan.' },
      { id: 'd', text: 'Meminta keluarga memaksa pasien.' },
    ],
    correctOptionId: 'c',
    answerKeyText:
      'C. Perawat perlu memahami alasan ketakutan pasien dan memberikan penjelasan yang sesuai.',
    principles: ['Autonomy', 'Beneficence'],
    clue: 'Komunikasi terapeutik dimulai dari memahami perasaan pasien sebelum melakukan tindakan.',
    explanation:
      'Tindakan pertama yang paling tepat adalah mengkaji alasan ketakutan pasien dan memberikan penjelasan yang jelas serta menenangkan, bukan memaksa atau mengabaikannya.',
    nextClue: 'Pasien tenang dan kooperatif. Kunci Laci Edukasi Pasien berhasil dibuka.',
  },
  {
    id: 8,
    level: 2,
    title: 'The Missing Consent',
    mechanic: 'identify_principle_reason',
    mechanicLabel: 'Identifikasi Prinsip & Alasan',
    points: 120,
    isAnalysis: false,
    prompt:
      'Seorang perawat akan melakukan tindakan kepada pasien, tetapi belum memberikan penjelasan dan belum memperoleh persetujuan yang diperlukan. Apa prinsip etik yang berpotensi dilanggar?',
    options: [
      {
        id: 'autonomy',
        text: 'Autonomy — hak pasien untuk memperoleh informasi dan menentukan keputusan belum dihormati.',
      },
      {
        id: 'justice',
        text: 'Justice — pasien tidak mendapatkan jatah ruang rawat yang sama.',
      },
      {
        id: 'confidentiality',
        text: 'Confidentiality — data pasien tersebar ke pihak luar rumah sakit.',
      },
      {
        id: 'fidelity',
        text: 'Fidelity — perawat lupa menepati jadwal kunjungan berikutnya.',
      },
    ],
    correctOptionId: 'autonomy',
    answerKeyText:
      'Autonomy, karena hak pasien untuk memperoleh informasi dan menentukan keputusan belum dihormati.',
    principles: ['Autonomy'],
    clue: 'Informed consent berkaitan erat dengan hak pasien mengetahui informasi dan menyetujui tindakan.',
    explanation:
      'Melakukan tindakan tanpa penjelasan dan persetujuan melanggar prinsip Autonomy karena mengabaikan hak pasien untuk memperoleh informasi dan menentukan keputusan atas dirinya.',
    nextClue: 'Formulir Informed Consent terverifikasi!',
  },
  {
    id: 9,
    level: 2,
    title: 'Match the Principles',
    mechanic: 'matching',
    mechanicLabel: 'Pasangkan Kasus & Prinsip Etik',
    points: 140,
    isAnalysis: false,
    prompt: 'Pasangkan kasus dengan prinsip etik yang tepat.',
    pairs: [
      { id: '1', left: '1. Menghormati keputusan pasien', correctRightId: 'B' },
      { id: '2', left: '2. Tidak membahayakan pasien', correctRightId: 'C' },
      { id: '3', left: '3. Memperlakukan pasien secara adil', correctRightId: 'A' },
      { id: '4', left: '4. Membantu meningkatkan kesehatan pasien', correctRightId: 'D' },
    ],
    rightOptions: [
      { id: 'A', label: 'A. Justice' },
      { id: 'B', label: 'B. Autonomy' },
      { id: 'C', label: 'C. Nonmaleficence' },
      { id: 'D', label: 'D. Beneficence' },
    ],
    answerKeyText: '1 = B (Autonomy), 2 = C (Nonmaleficence), 3 = A (Justice), 4 = D (Beneficence)',
    principles: ['Autonomy', 'Nonmaleficence', 'Justice', 'Beneficence'],
    clue: 'Nonmaleficence = tidak membahayakan; Beneficence = berbuat baik/meningkatkan kesehatan.',
    explanation:
      'Menghormati keputusan = Autonomy (B), Tidak membahayakan = Nonmaleficence (C), Adil = Justice (A), Meningkatkan kesehatan = Beneficence (D).',
    nextClue: 'Papan Referensi Prinsip Etik aktif sebagai panduanmu di level berikutnya.',
  },
  {
    id: 10,
    level: 2,
    title: 'The Hidden Mistake',
    mechanic: 'structured_action',
    mechanicLabel: 'Identifikasi Alasan & Langkah Tepat',
    points: 150,
    isAnalysis: false,
    prompt:
      'Seorang perawat mengetahui bahwa temannya melakukan kesalahan dalam pemberian obat. Namun, ia memilih diam karena tidak ingin merusak hubungan pertemanan. Sebutkan dua alasan mengapa keputusan tersebut tidak tepat dan apa yang seharusnya dilakukan.',
    reasonsPrompt: 'Pilih 2 alasan mengapa diam tidak tepat:',
    reasonOptions: [
      { id: 'r1', text: 'Dapat membahayakan keselamatan pasien.' },
      { id: 'r2', text: 'Mengabaikan tanggung jawab profesional.' },
      { id: 'r3', text: 'Mengurangi jam istirahat rekan kerja.' },
      { id: 'r4', text: 'Membuat stok obat di gudang berkurang.' },
    ],
    correctReasonIds: ['r1', 'r2'],
    actionsPrompt: 'Pilih 3 tindakan yang seharusnya dilakukan:',
    actionOptions: [
      { id: 'a1', text: 'Segera memastikan kondisi pasien.' },
      { id: 'a2', text: 'Melaporkan kejadian sesuai prosedur.' },
      { id: 'a3', text: 'Melakukan dokumentasi secara faktual.' },
      { id: 'a4', text: 'Menghapus catatan obat agar teman terlindungi.' },
    ],
    correctActionIds: ['a1', 'a2', 'a3'],
    answerKeyText:
      'Dua alasan: (1) Dapat membahayakan keselamatan pasien, (2) Mengabaikan tanggung jawab profesional.\nSeharusnya dilakukan: segera memastikan kondisi pasien, melaporkan kejadian sesuai prosedur, dan melakukan dokumentasi secara faktual.',
    principles: ['Nonmaleficence', 'Accountability', 'Veracity'],
    clue: 'Keselamatan pasien selalu di atas pertimbangan pertemanan. Pastikan pasien aman, laporkan, dan catat sesuai fakta.',
    explanation:
      'Berdiam diri membahayakan keselamatan pasien dan mengabaikan tanggung jawab profesional. Perawat wajib memeriksa kondisi pasien, melapor sesuai alur insiden, dan mendokumentasikan secara faktual.',
    nextClue: 'Pintu Ruang Perawatan terbuka! Kamu siap memasuki IGD & Ruang Triage.',
  },

  // ================= LEVEL 3 — HARD (ANALYSIS) =================
  {
    id: 11,
    level: 3,
    title: 'The Priority Puzzle',
    mechanic: 'priority_analysis',
    mechanicLabel: 'Analisis Prioritas Triage',
    points: 160,
    isAnalysis: true,
    prompt:
      'Terdapat tiga pasien:\n• Pasien A mengalami sesak napas berat.\n• Pasien B mengalami nyeri ringan.\n• Pasien C merupakan keluarga direktur rumah sakit, tetapi kondisinya stabil.\n\nSiapa yang harus mendapatkan prioritas penanganan?',
    selectionLabel: 'Pilih pasien prioritas utama:',
    selectionOptions: [
      { id: 'A', label: 'Pasien A (Sesak napas berat)' },
      { id: 'B', label: 'Pasien B (Nyeri ringan)' },
      { id: 'C', label: 'Pasien C (Keluarga direktur, kondisi stabil)' },
    ],
    correctSelectionId: 'A',
    analysisLabel: 'Tuliskan alasan klinis dan prinsip keadilan di balik pilihanmu:',
    analysisPlaceholder:
      'Jelaskan mengapa pasien tersebut diprioritaskan berdasarkan kondisi gawat darurat dan kebutuhan klinis, bukan status sosial...',
    answerKeyText:
      'Pasien A, karena mengalami kondisi yang lebih gawat dan membutuhkan penanganan segera. Prioritas harus ditentukan berdasarkan kebutuhan klinis, bukan status sosial.',
    principles: ['Justice', 'Beneficence'],
    clue: 'Sebutkan tingkat kegawatan/ancaman napas Pasien A dan tekankan bahwa prioritas didasarkan pada kebutuhan klinis, bukan jabatan/status sosial.',
    rubricCriteria: [
      {
        id: 'priority_choice',
        label: 'Ketepatan Pilihan Prioritas (Pasien A)',
        maxPoints: 50,
        type: 'selection',
      },
      {
        id: 'clinical_urgency',
        label: 'Identifikasi Kondisi Gawat & Penanganan Segera',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Menjelaskan kondisi Pasien A lebih gawat / mengancam nyawa / butuh penanganan segera',
            keywords: ['gawat', 'sesak', 'darurat', 'segera', 'kritis', 'mengancam', 'napas', 'urgensi', 'urgent', 'berat'],
          },
        ],
      },
      {
        id: 'clinical_vs_social',
        label: 'Dasar Kebutuhan Klinis vs Status Sosial',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Menegaskan prioritas berdasar kebutuhan klinis/medis, bukan status sosial/jabatan/keluarga direktur',
            keywords: ['klinis', 'medis', 'status sosial', 'jabatan', 'direktur', 'keadilan', 'justice', 'diskriminasi', 'objektif', 'stabil'],
          },
        ],
      },
    ],
    explanation:
      'Pasien A harus diprioritaskan karena mengalami sesak napas berat (kegawatan jalan napas/pernapasan). Dalam triage, prioritas ditentukan oleh kebutuhan klinis dan tingkat kegawatan, bukan status sosial atau hubungan kekerabatan.',
    nextClue: 'Triage IGD berhasil diamankan! Lanjutkan ke dilema konflik etik berikutnya.',
  },
  {
    id: 12,
    level: 3,
    title: 'The Ethical Conflict',
    mechanic: 'case_analysis',
    mechanicLabel: 'Analisis Konflik Etik',
    points: 170,
    isAnalysis: true,
    prompt:
      'Seorang pasien menolak transfusi darah karena keyakinan pribadinya. Keluarga pasien meminta perawat tetap melaksanakan transfusi. Bagaimana perawat seharusnya menyikapi situasi tersebut?',
    analysisPlaceholder:
      'Uraikan sikap perawat (menghormati keputusan pasien kompeten, penjelasan lengkap, kaji pemahaman, libatkan tim kesehatan sesuai hukum/prosedur) serta prinsip etik yang mendasarinya...',
    answerKeyText:
      'Perawat harus menghormati keputusan pasien yang kompeten, memberikan penjelasan secara lengkap, mengkaji pemahaman pasien, dan melibatkan tim kesehatan sesuai ketentuan hukum serta prosedur yang berlaku.\nPrinsip etik: Autonomy.',
    principles: ['Autonomy'],
    clue: 'Pastikan jawabanmu mencakup: menghormati keputusan pasien kompeten, memberi edukasi/mengkaji pemahaman, melibatkan tim/prosedur hukum, dan prinsip Autonomy.',
    rubricCriteria: [
      {
        id: 'respect_autonomy',
        label: 'Menghormati Keputusan Pasien & Prinsip Autonomy',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Menghormati keputusan pasien yang kompeten/sadar',
            keywords: ['hormat', 'menghormati', 'keputusan pasien', 'hak pasien', 'kompeten', 'menolak', 'keyakinan'],
          },
          {
            label: 'Menyebutkan prinsip Autonomy / otonomi',
            keywords: ['autonomy', 'otonomi'],
          },
        ],
      },
      {
        id: 'education_assessment',
        label: 'Edukasi Lengkap & Pengkajian Pemahaman',
        maxPoints: 55,
        conceptGroups: [
          {
            label: 'Memberikan penjelasan lengkap mengenai risiko/manfaat dan mengkaji pemahaman pasien',
            keywords: ['penjelasan', 'jelas', 'edukasi', 'informasi', 'kaji', 'mengkaji', 'pemahaman', 'risiko', 'paham'],
          },
        ],
      },
      {
        id: 'team_legal',
        label: 'Kolaborasi Tim Kesehatan & Prosedur Hukum',
        maxPoints: 55,
        conceptGroups: [
          {
            label: 'Melibatkan tim kesehatan/dokter sesuai ketentuan hukum dan prosedur rumah sakit',
            keywords: ['tim kesehatan', 'dokter', 'kolaborasi', 'hukum', 'prosedur', 'sop', 'ketentuan', 'dokumentasi', 'komunikasi keluarga'],
          },
        ],
      },
    ],
    explanation:
      'Perawat wajib menghormati keputusan pasien yang kompeten (prinsip Autonomy), memberikan penjelasan lengkap mengenai risiko penolakan, mengkaji pemahaman pasien, serta melibatkan tim kesehatan sesuai prosedur dan ketentuan hukum yang berlaku.',
    nextClue: 'Konflik transfusi tertangani secara etis. Akses Ruang Diskusi Klinis terbuka.',
  },
  {
    id: 13,
    level: 3,
    title: 'The Confidentiality Trap',
    mechanic: 'decision_with_analysis',
    mechanicLabel: 'Deteksi Jebakan Kerahasiaan',
    points: 160,
    isAnalysis: true,
    prompt:
      'Seorang mahasiswa keperawatan berdiskusi mengenai kasus pasien di grup kelas. Ia tidak mencantumkan nama pasien, tetapi menyertakan foto wajah, tanggal masuk rumah sakit, dan diagnosis pasien. Apakah tindakan tersebut sudah menjaga kerahasiaan pasien?',
    selectionLabel: 'Apakah kerahasiaan pasien sudah terjaga?',
    selectionOptions: [
      { id: 'belum', label: 'Belum — Kerahasiaan pasien belum terjaga' },
      { id: 'sudah', label: 'Sudah — Karena nama pasien tidak dicantumkan' },
    ],
    correctSelectionId: 'belum',
    analysisLabel: 'Jelaskan alasan analisismu:',
    analysisPlaceholder:
      'Jelaskan mengapa pasien tetap berisiko dikenali meskipun namanya disembunyikan, dan bagaimana seharusnya data pasien dilindungi...',
    answerKeyText:
      'Belum. Pasien masih dapat dikenali melalui foto dan informasi lainnya. Data pasien harus dilindungi meskipun namanya tidak dicantumkan.',
    principles: ['Confidentiality', 'Privacy'],
    clue: 'Foto wajah + tanggal masuk + diagnosis adalah kombinasi pengenal (identifiable data) meskipun tanpa nama.',
    rubricCriteria: [
      {
        id: 'decision',
        label: 'Ketepatan Keputusan (Belum)',
        maxPoints: 50,
        type: 'selection',
      },
      {
        id: 'identifiable',
        label: 'Analisis Identifikasi Pasien dari Foto & Data Lain',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Menjelaskan pasien masih dapat dikenali melalui foto wajah/tanggal masuk/diagnosis',
            keywords: ['foto', 'wajah', 'dikenali', 'identifikasi', 'tanggal', 'diagnosis', 'identitas', 'melacak', 'terungkap'],
          },
        ],
      },
      {
        id: 'protection',
        label: 'Kewajiban Melindungi Data Meski Tanpa Nama',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Menegaskan data pasien harus tetap dilindungi meskipun nama tidak dicantumkan',
            keywords: ['lindungi', 'dilindungi', 'kerahasiaan', 'privasi', 'confidentiality', 'privacy', 'nama', 'grup', 'media'],
          },
        ],
      },
    ],
    explanation:
      'Belum. Meskipun nama dihapus, foto wajah, tanggal masuk, dan diagnosis masih memungkinkan orang lain mengenali identitas pasien. Seluruh data pengenal pasien wajib dilindungi.',
    nextClue: 'Jebakan kebocoran data berhasil dihindari!',
  },
  {
    id: 14,
    level: 3,
    title: 'The Double Responsibility',
    mechanic: 'three_step_analysis',
    mechanicLabel: 'Analisis 3 Langkah Tanggung Jawab',
    points: 180,
    isAnalysis: true,
    prompt:
      'Seorang perawat menerima instruksi tindakan yang menurut penilaiannya berpotensi membahayakan pasien. Apa yang seharusnya dilakukan perawat? Sebutkan tiga langkah.',
    stepLabels: [
      'Langkah 1 — Klarifikasi Awal',
      'Langkah 2 — Penyampaian Kekhawatiran Klinis',
      'Langkah 3 — Eskalasi Keselamatan',
    ],
    stepPlaceholders: [
      'Contoh: Memastikan dan mengklarifikasi instruksi kepada pemberi instruksi...',
      'Contoh: Menjelaskan kekhawatiran berdasarkan kondisi pasien...',
      'Contoh: Melakukan eskalasi kepada pihak berwenang jika risiko belum terselesaikan...',
    ],
    answerKeyText:
      '1. Memastikan dan mengklarifikasi instruksi kepada pemberi instruksi.\n2. Menjelaskan kekhawatiran berdasarkan kondisi pasien.\n3. Melakukan eskalasi kepada pihak yang berwenang apabila risiko belum terselesaikan.',
    principles: ['Nonmaleficence', 'Accountability'],
    clue: 'Pikirkan alur komunikasi berjenjang: klarifikasi ke pemberi instruksi -> sampaikan kondisi klinis -> eskalasi ke atasan/pihak berwenang.',
    rubricCriteria: [
      {
        id: 'step1_clarify',
        label: 'Langkah 1: Klarifikasi kepada Pemberi Instruksi',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Memastikan/mengklarifikasi/konfirmasi instruksi kepada pemberi instruksi (dokter/perawat senior)',
            keywords: ['klarifikasi', 'konfirmasi', 'memastikan', 'pastikan', 'tanya', 'pemberi instruksi', 'dokter', 'verifikasi'],
          },
        ],
      },
      {
        id: 'step2_concern',
        label: 'Langkah 2: Jelaskan Kekhawatiran Berdasar Kondisi Pasien',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Menjelaskan kekhawatiran/risiko bahaya berdasarkan kondisi klinis pasien',
            keywords: ['kekhawatiran', 'jelaskan', 'menjelaskan', 'kondisi pasien', 'risiko', 'bahaya', 'alasan', 'klinis', 'efek'],
          },
        ],
      },
      {
        id: 'step3_escalate',
        label: 'Langkah 3: Eskalasi ke Pihak Berwenang',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Melakukan eskalasi/melapor ke atasan/kepala ruangan/pihak berwenang jika risiko belum selesai',
            keywords: ['eskalasi', 'lapor', 'melaporkan', 'berwenang', 'kepala ruangan', 'atasan', 'supervisor', 'komite', 'tunda'],
          },
        ],
      },
    ],
    explanation:
      'Perawat tidak boleh sekadar menjalankan instruksi yang membahayakan pasien (prinsip Nonmaleficence). Langkah tepatnya adalah klarifikasi ke pemberi instruksi, jelaskan kekhawatiran klinis, dan lakukan eskalasi ke pihak berwenang bila risiko belum teratasi.',
    nextClue: 'Protokol Keselamatan Tindakan terkunci aman!',
  },
  {
    id: 15,
    level: 3,
    title: 'The Ethical Puzzle',
    mechanic: 'matching_with_rationale',
    mechanicLabel: 'Puzzle Prinsip Etik & Analisis',
    points: 180,
    isAnalysis: true,
    prompt:
      'Temukan prinsip etik yang sesuai dengan pernyataan berikut, lalu jelaskan secara singkat mengapa penerapan kelima prinsip tersebut penting dalam pengambilan keputusan keperawatan.',
    pairs: [
      { id: '1', left: 'Tidak memberikan tindakan yang dapat membahayakan pasien.', correctRightId: 'Nonmaleficence' },
      { id: '2', left: 'Mengutamakan tindakan yang memberikan manfaat bagi pasien.', correctRightId: 'Beneficence' },
      { id: '3', left: 'Menghormati hak pasien dalam menentukan keputusan.', correctRightId: 'Autonomy' },
      { id: '4', left: 'Menyampaikan informasi dengan jujur.', correctRightId: 'Veracity' },
      { id: '5', left: 'Memberikan pelayanan tanpa diskriminasi.', correctRightId: 'Justice' },
    ],
    rightOptions: [
      { id: 'Nonmaleficence', label: 'Nonmaleficence' },
      { id: 'Beneficence', label: 'Beneficence' },
      { id: 'Autonomy', label: 'Autonomy' },
      { id: 'Veracity', label: 'Veracity' },
      { id: 'Justice', label: 'Justice' },
    ],
    rationaleLabel: 'Analisis singkat: Mengapa keseimbangan prinsip-prinsip etik di atas krusial saat menghadapi dilema di rumah sakit?',
    rationalePlaceholder:
      'Jelaskan bagaimana prinsip tersebut menjaga keselamatan, hak, kepercayaan, dan keadilan bagi pasien...',
    answerKeyText:
      'Tidak membahayakan = Nonmaleficence | Memberikan manfaat = Beneficence | Menghormati keputusan = Autonomy | Menyampaikan kebenaran = Veracity | Tidak diskriminatif = Justice.',
    principles: ['Nonmaleficence', 'Beneficence', 'Autonomy', 'Veracity', 'Justice'],
    clue: 'Pasangkan kelima pernyataan dengan tepat, lalu tuliskan alasan mengapa prinsip tersebut melindungi pasien.',
    rubricCriteria: [
      {
        id: 'matching_score',
        label: 'Ketepatan Pemasangan 5 Prinsip Etik',
        maxPoints: 120,
        type: 'matching',
      },
      {
        id: 'rationale_analysis',
        label: 'Analisis Manfaat Penerapan Prinsip Etik',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Menjelaskan peran prinsip etik dalam menjaga keselamatan, hak, kepercayaan, atau keadilan pasien',
            keywords: ['keselamatan', 'hak pasien', 'kepercayaan', 'adil', 'keadilan', 'profesional', 'bahaya', 'manfaat', 'keputusan', 'jujur', 'kualitas'],
          },
        ],
      },
    ],
    explanation:
      'Kelima prinsip dasar bioetika keperawatan—Nonmaleficence, Beneficence, Autonomy, Veracity, dan Justice—menjadi kompas utama perawat agar setiap keputusan melindungi keselamatan, hak, martabat, dan keadilan pasien.',
    nextClue: 'Seluruh segel Level 3 terbuka! Bersiaplah memasuki Koridor Komite Etik.',
  },

  // ================= LEVEL 4 — EXPERT (ANALYSIS) =================
  {
    id: 16,
    level: 4,
    title: 'The False Report',
    mechanic: 'multi_prompt_analysis',
    mechanicLabel: 'Investigasi Manipulasi Rekam Medis',
    points: 200,
    isAnalysis: true,
    prompt:
      'Seorang perawat melakukan kesalahan dokumentasi. Ketika diminta klarifikasi, ia justru mengubah catatan sebelumnya agar tidak diketahui kepala ruangan.',
    subQuestions: [
      {
        id: 'sq1',
        label: '1. Apa bentuk pelanggaran profesionalnya?',
        placeholder: 'Sebutkan bentuk pelanggaran terkait pengubahan catatan medis...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Mengidentifikasi manipulasi atau pemalsuan dokumentasi/rekam medis',
            keywords: ['manipulasi', 'pemalsuan', 'memalsukan', 'mengubah catatan', 'rekayasa', 'tidak jujur', 'fraud'],
          },
        ],
      },
      {
        id: 'sq2',
        label: '2. Prinsip etik apa saja yang berkaitan?',
        placeholder: 'Sebutkan prinsip etik yang dilanggar (misal: Veracity, Accountability, Nonmaleficence)...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Menyebutkan prinsip Veracity / kejujuran',
            keywords: ['veracity', 'kejujuran', 'jujur'],
          },
          {
            label: 'Menyebutkan Accountability / tanggung jawab dan/atau Nonmaleficence',
            keywords: ['accountability', 'akuntabilitas', 'tanggung jawab', 'nonmaleficence', 'tidak membahayakan'],
          },
        ],
      },
      {
        id: 'sq3',
        label: '3. Bagaimana seharusnya dokumentasi dikoreksi?',
        placeholder: 'Jelaskan cara koreksi sesuai prosedur tanpa menghilangkan catatan awal...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Koreksi sesuai prosedur resmi tanpa menghapus catatan awal dan menjaga keterlacakan (audit trail)',
            keywords: ['prosedur', 'tanpa menghapus', 'tanpa menghilangkan', 'catatan awal', 'jejak', 'keterlacakan', 'coret', 'paraf', 'koreksi resmi', 'transparan', 'klarifikasi'],
          },
        ],
      },
      {
        id: 'sq4',
        label: '4. Apa risiko bagi keselamatan pasien?',
        placeholder: 'Jelaskan dampak informasi salah terhadap kesinambungan perawatan dan keselamatan pasien...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Menjelaskan risiko kesalahan informasi, terganggunya kesinambungan pelayanan, atau bahaya bagi pasien',
            keywords: ['kesalahan informasi', 'informasi salah', 'kesinambungan', 'pelayanan', 'membahayakan', 'bahaya', 'keselamatan', 'salah terapi', 'salah obat', 'keputusan klinis'],
          },
        ],
      },
    ],
    answerKeyText:
      '• Pelanggaran: Manipulasi atau pemalsuan dokumentasi.\n• Prinsip etik: Veracity, accountability, dan nonmaleficence.\n• Cara koreksi: Melakukan koreksi sesuai prosedur dokumentasi resmi, tanpa menghilangkan catatan awal dan tetap menjaga keterlacakan perubahan.\n• Risiko: Menyebabkan kesalahan informasi, mengganggu kesinambungan pelayanan, dan berpotensi membahayakan pasien.',
    principles: ['Veracity', 'Accountability', 'Nonmaleficence'],
    clue: 'Dokumentasi medis adalah dokumen hukum: jangan pernah menghapus catatan awal, lakukan koreksi sesuai prosedur agar jejak perubahan tetap terlacak.',
    explanation:
      'Mengubah catatan agar kesalahan tidak diketahui adalah manipulasi/pemalsuan dokumentasi yang melanggar Veracity, Accountability, dan Nonmaleficence. Koreksi wajib mengikuti prosedur resmi tanpa menghilangkan catatan awal agar kesinambungan dan keselamatan pasien terjaga.',
    nextClue: 'Berkas Audit Komite Etik disetujui!',
  },
  {
    id: 17,
    level: 4,
    title: 'The Family Pressure',
    mechanic: 'case_analysis',
    mechanicLabel: 'Analisis Tekanan Keluarga Pasien',
    points: 200,
    isAnalysis: true,
    prompt:
      'Seorang pasien dewasa dalam kondisi sadar dan mampu mengambil keputusan menolak tindakan tertentu. Keluarga pasien mengancam akan melaporkan perawat apabila keinginannya tidak dipenuhi. Bagaimana perawat menyelesaikan konflik tersebut?',
    analysisPlaceholder:
      'Jelaskan langkah penyelesaian konflik (menghormati keputusan pasien, penjelasan manfaat & risiko, komunikasi baik dengan keluarga, melibatkan tim kesehatan, dokumentasi, dan prinsip utama Autonomy)...',
    answerKeyText:
      '• Menghormati keputusan pasien yang kompeten.\n• Memberikan penjelasan mengenai manfaat dan risiko tindakan.\n• Berkomunikasi secara baik dengan keluarga.\n• Melibatkan tim kesehatan apabila diperlukan.\n• Mendokumentasikan keputusan dan proses komunikasi.\nPrinsip utama: Autonomy.',
    principles: ['Autonomy'],
    clue: 'Jangan tunduk pada ancaman jika pasien kompeten. Gabungkan penghormatan otonomi, edukasi manfaat-risiko, komunikasi empatik ke keluarga, tim kesehatan, dan dokumentasi.',
    rubricCriteria: [
      {
        id: 'autonomy',
        label: 'Menghormati Keputusan Pasien & Prinsip Autonomy',
        maxPoints: 55,
        conceptGroups: [
          {
            label: 'Menghormati keputusan pasien kompeten dan prinsip Autonomy',
            keywords: ['hormat', 'menghormati', 'keputusan pasien', 'kompeten', 'autonomy', 'otonomi', 'hak pasien'],
          },
        ],
      },
      {
        id: 'benefit_risk_comm',
        label: 'Penjelasan Manfaat-Risiko & Komunikasi Baik ke Keluarga',
        maxPoints: 55,
        conceptGroups: [
          {
            label: 'Menjelaskan manfaat dan risiko tindakan',
            keywords: ['manfaat', 'risiko', 'penjelasan', 'edukasi', 'informasi'],
          },
          {
            label: 'Berkomunikasi secara baik dan profesional dengan keluarga',
            keywords: ['komunikasi', 'keluarga', 'tenang', 'baik', 'empati', 'dialog'],
          },
        ],
      },
      {
        id: 'team_doc',
        label: 'Pelibatan Tim Kesehatan & Dokumentasi',
        maxPoints: 90,
        conceptGroups: [
          {
            label: 'Melibatkan tim kesehatan bila diperlukan',
            keywords: ['tim kesehatan', 'dokter', 'kepala ruangan', 'kolaborasi', 'libatkan', 'melibatkan'],
          },
          {
            label: 'Mendokumentasikan keputusan pasien dan proses komunikasi',
            keywords: ['dokumentasi', 'catat', 'mencatat', 'rekam medis', 'tertulis', 'persetujuan', 'penolakan'],
          },
        ],
      },
    ],
    explanation:
      'Prinsip utamanya adalah Autonomy. Perawat harus tetap menghormati keputusan pasien yang kompeten, menjelaskan manfaat dan risiko, berkomunikasi baik dengan keluarga, melibatkan tim kesehatan bila perlu, serta mendokumentasikan seluruh proses secara lengkap.',
    nextClue: 'Tekanan eksternal berhasil diredam dengan komunikasi profesional!',
  },
  {
    id: 18,
    level: 4,
    title: 'The Ethical Dilemma',
    mechanic: 'case_analysis',
    mechanicLabel: 'Dilema Keadilan Fasilitas Medis',
    points: 200,
    isAnalysis: true,
    prompt:
      'Di sebuah ruang perawatan, hanya tersedia satu alat medis untuk dua pasien yang membutuhkannya.\n• Pasien A membutuhkan pemeriksaan segera berdasarkan kondisi klinisnya.\n• Pasien B merupakan pasien lama yang sudah mengenal seluruh tenaga kesehatan di ruangan tersebut.\n\nBagaimana menentukan pasien yang mendapatkan alat tersebut terlebih dahulu?',
    analysisPlaceholder:
      'Jelaskan dasar penentuan prioritas (tingkat kegawatan, kebutuhan klinis, hasil pengkajian), siapa yang diprioritaskan, dan prinsip utama (Justice & Beneficence)...',
    answerKeyText:
      'Berdasarkan tingkat kegawatan, kebutuhan klinis, dan hasil pengkajian pasien. Pasien yang lebih membutuhkan pemeriksaan segera harus diprioritaskan, bukan berdasarkan lama mengenal tenaga kesehatan.\nPrinsip utama: Justice dan Beneficence.',
    principles: ['Justice', 'Beneficence'],
    clue: 'Prioritas harus bebas dari favoritisme/kedekatan emosional. Sebutkan dasar pengkajian klinis + prinsip Justice dan Beneficence.',
    rubricCriteria: [
      {
        id: 'clinical_basis',
        label: 'Dasar Kegawatan, Kebutuhan Klinis & Pengkajian',
        maxPoints: 70,
        conceptGroups: [
          {
            label: 'Menentukan berdasar tingkat kegawatan, kebutuhan klinis, dan hasil pengkajian (Pasien A)',
            keywords: ['kegawatan', 'gawat', 'kebutuhan klinis', 'klinis', 'pengkajian', 'pasien a', 'segera', 'darurat'],
          },
        ],
      },
      {
        id: 'anti_bias',
        label: 'Menolak Favoritisme / Kedekatan Personal',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Menegaskan bukan berdasarkan lama mengenal tenaga kesehatan/kedekatan',
            keywords: ['bukan', 'lama mengenal', 'kenal', 'pasien lama', 'hubungan', 'objektif', 'diskriminasi', 'pilih kasih', 'favoritisme'],
          },
        ],
      },
      {
        id: 'principles',
        label: 'Prinsip Utama: Justice & Beneficence',
        maxPoints: 70,
        conceptGroups: [
          {
            label: 'Menyebutkan prinsip Justice (keadilan)',
            keywords: ['justice', 'keadilan', 'adil'],
          },
          {
            label: 'Menyebutkan prinsip Beneficence (manfaat bagi pasien)',
            keywords: ['beneficence', 'manfaat', 'kebaikan'],
          },
        ],
      },
    ],
    explanation:
      'Penentuan harus didasarkan pada tingkat kegawatan, kebutuhan klinis, dan hasil pengkajian—sehingga Pasien A diprioritaskan, bukan karena kedekatan atau lamanya mengenal staf. Hal ini mencerminkan prinsip Justice dan Beneficence.',
    nextClue: 'Alokasi alat medis berlangsung adil dan menyelamatkan nyawa!',
  },
  {
    id: 19,
    level: 4,
    title: 'The Chain of Responsibility',
    mechanic: 'multi_prompt_analysis',
    mechanicLabel: 'Rantai Tanggung Jawab Mahasiswa',
    points: 200,
    isAnalysis: true,
    prompt:
      'Seorang mahasiswa keperawatan melihat perawat senior melakukan tindakan yang tidak sesuai prosedur. Mahasiswa takut menegur karena khawatir mendapatkan penilaian buruk saat praktik.',
    subQuestions: [
      {
        id: 'sq1',
        label: '1. Apa konflik etik yang dialami mahasiswa?',
        placeholder: 'Jelaskan dilema antara rasa takut terhadap senior/nilai dan tanggung jawab...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Konflik antara rasa takut terhadap senior/nilai praktik dan tanggung jawab keselamatan pasien',
            keywords: ['takut', 'penilaian', 'nilai', 'senior', 'tanggung jawab', 'keselamatan', 'konflik', 'dilema'],
          },
        ],
      },
      {
        id: 'sq2',
        label: '2. Apa tanggung jawab mahasiswa?',
        placeholder: 'Jelaskan sikap mahasiswa terhadap tindakan berbahaya dan keselamatan pasien...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Tidak ikut melakukan tindakan berbahaya serta menjaga keselamatan pasien',
            keywords: ['tidak ikut', 'menolak', 'mencegah', 'keselamatan pasien', 'menjaga', 'melindungi', 'prosedur'],
          },
        ],
      },
      {
        id: 'sq3',
        label: '3. Bagaimana melaporkan kejadian tersebut?',
        placeholder: 'Sebutkan kepada siapa dan melalui jalur apa laporan disampaikan...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Menyampaikan kepada pembimbing klinik/penanggung jawab melalui jalur pelaporan yang tepat',
            keywords: ['pembimbing klinik', 'ci', 'clinical instructor', 'dosen', 'penanggung jawab', 'kepala ruangan', 'jalur pelaporan', 'prosedur', 'lapor'],
          },
        ],
      },
      {
        id: 'sq4',
        label: '4. Mengapa keselamatan pasien harus menjadi prioritas?',
        placeholder: 'Jelaskan kedudukan keselamatan dan hak pasien dalam pelayanan kesehatan...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Karena keselamatan dan hak pasien merupakan prioritas utama dalam pelayanan kesehatan',
            keywords: ['prioritas utama', 'utama', 'hak pasien', 'keselamatan', 'nyawa', 'bahaya', 'pelayanan kesehatan', 'nonmaleficence'],
          },
        ],
      },
    ],
    answerKeyText:
      '• Konflik etik: Konflik antara rasa takut terhadap senior dan tanggung jawab menjaga keselamatan pasien.\n• Tanggung jawab: Tidak ikut melakukan tindakan yang membahayakan pasien serta menjaga keselamatan pasien.\n• Pelaporan: Menyampaikan kejadian kepada pembimbing klinik atau penanggung jawab melalui jalur pelaporan yang tepat.\n• Alasan prioritas: Karena keselamatan dan hak pasien merupakan prioritas utama dalam pelayanan kesehatan.',
    principles: ['Nonmaleficence', 'Accountability', 'Advocacy'],
    clue: 'Mahasiswa tetap memiliki tanggung jawab moral untuk melindungi pasien dengan melapor melalui pembimbing klinik atau jalur resmi.',
    explanation:
      'Meskipun berada di posisi junior, mahasiswa tidak boleh ikut melakukan tindakan yang melanggar prosedur dan membahayakan pasien. Kejadian harus dilaporkan ke pembimbing klinik/penanggung jawab melalui jalur resmi demi mengutamakan keselamatan dan hak pasien.',
    nextClue: 'SELURUH PINTU KOMITE TERBUKA! Bersiaplah menghadapi THE FINAL ETHICAL JUDGMENT!',
  },

  // ================= LEVEL 5 — FINAL BOSS =================
  {
    id: 20,
    level: 5,
    title: 'The Final Ethical Judgment',
    mechanic: 'final_boss',
    mechanicLabel: 'Misi Terakhir — Analisis Etik Komprehensif',
    points: 300,
    isAnalysis: true,
    prompt:
      'Seorang pasien dirawat di rumah sakit dan mengalami penurunan kondisi. Pada saat yang sama, ditemukan beberapa masalah:\n• Keluarga meminta tenaga kesehatan menyembunyikan kondisi pasien.\n• Pasien yang masih sadar meminta penjelasan mengenai kondisinya.\n• Seorang perawat meminta rekannya mengubah dokumentasi agar terlihat sesuai prosedur.\n• Mahasiswa keperawatan mengetahui kejadian tersebut, tetapi takut melaporkannya.',
    subQuestions: [
      {
        id: 'fb1',
        label: '1. Identifikasi minimal empat masalah etik yang terjadi',
        placeholder:
          'Uraikan 4 masalah etik: (1) permintaan keluarga menyembunyikan kondisi, (2) hak pasien memperoleh informasi, (3) permintaan manipulasi dokumentasi, (4) ketakutan mahasiswa melapor...',
        maxPoints: 70,
        conceptGroups: [
          {
            label: 'Permintaan keluarga menyembunyikan informasi/kondisi pasien',
            keywords: ['menyembunyikan', 'keluarga', 'menutupi', 'merahasiakan kondisi'],
          },
          {
            label: 'Hak pasien sadar untuk memperoleh informasi kondisinya',
            keywords: ['hak pasien', 'penjelasan', 'informasi', 'pasien sadar', 'kondisi pasien'],
          },
          {
            label: 'Permintaan manipulasi/pengubahan dokumentasi',
            keywords: ['manipulasi', 'mengubah dokumentasi', 'memalsukan', 'catatan', 'rekam medis'],
          },
          {
            label: 'Ketakutan mahasiswa untuk melaporkan pelanggaran',
            keywords: ['takut', 'mahasiswa', 'melapor', 'melaporkan', 'pelanggaran'],
          },
        ],
      },
      {
        id: 'fb2',
        label: '2. Tentukan prinsip kode etik yang berkaitan dengan setiap masalah',
        placeholder:
          'Sebutkan prinsip etik yang berkaitan (misal: Veracity, Autonomy, Accountability, Nonmaleficence) beserta kaitannya...',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Veracity (kejujuran menyampaikan informasi)',
            keywords: ['veracity', 'jujur', 'kejujuran'],
          },
          {
            label: 'Autonomy (menghormati hak pasien)',
            keywords: ['autonomy', 'otonomi', 'hak pasien'],
          },
          {
            label: 'Accountability (tanggung jawab profesional & dokumentasi)',
            keywords: ['accountability', 'akuntabilitas', 'tanggung jawab'],
          },
          {
            label: 'Nonmaleficence (mencegah bahaya pada pasien)',
            keywords: ['nonmaleficence', 'bahaya', 'membahayakan', 'keselamatan'],
          },
        ],
      },
      {
        id: 'fb3',
        label: '3. Tentukan tindakan yang harus dilakukan mahasiswa keperawatan',
        placeholder:
          'Jelaskan langkah mahasiswa melaporkan kejadian kepada pembimbing klinik atau pihak berwenang melalui prosedur yang tepat...',
        maxPoints: 50,
        conceptGroups: [
          {
            label: 'Melaporkan kepada pembimbing klinik / pihak berwenang melalui prosedur yang tepat',
            keywords: ['melaporkan', 'lapor', 'pembimbing klinik', 'pihak berwenang', 'kepala ruangan', 'prosedur', 'jalur resmi'],
          },
        ],
      },
      {
        id: 'fb4',
        label: '4. Jelaskan bagaimana perawat menjaga hak pasien, kejujuran, dan keselamatan pasien',
        placeholder:
          'Jelaskan cara memberi informasi sesuai kewenangan & kondisi pasien, menjaga akurasi dokumentasi, dan mengutamakan keselamatan pasien...',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Memberikan informasi jujur sesuai kewenangan dan kondisi pasien',
            keywords: ['informasi', 'kewenangan', 'kondisi pasien', 'jujur', 'hak pasien', 'komunikasi'],
          },
          {
            label: 'Menjaga dokumentasi tetap akurat dan mengutamakan keselamatan pasien',
            keywords: ['dokumentasi', 'akurat', 'faktual', 'keselamatan', 'utamakan'],
          },
        ],
      },
      {
        id: 'fb5',
        label: '5. Buat kesimpulan mengenai keputusan paling etis',
        placeholder:
          'Simpulkan keputusan paling etis yang menghormati hak pasien, menolak manipulasi dokumentasi, melaporkan pelanggaran, dan mengutamakan keselamatan pasien...',
        maxPoints: 60,
        conceptGroups: [
          {
            label: 'Kesimpulan utuh: hormati hak pasien, tolak manipulasi dokumentasi, laporkan pelanggaran secara profesional, utamakan keselamatan pasien',
            keywords: ['hak pasien', 'manipulasi', 'dokumentasi', 'laporkan', 'melapor', 'keselamatan', 'profesional', 'etis'],
          },
        ],
      },
    ],
    answerKeyText:
      '1. Empat masalah etik:\n• Permintaan keluarga untuk menyembunyikan informasi pasien.\n• Hak pasien untuk memperoleh informasi.\n• Permintaan manipulasi dokumentasi.\n• Ketakutan mahasiswa untuk melaporkan pelanggaran.\n\n2. Prinsip etik:\n• Veracity: menyampaikan informasi secara jujur.\n• Autonomy: menghormati hak pasien.\n• Accountability: bertanggung jawab atas tindakan profesional.\n• Nonmaleficence: mencegah terjadinya bahaya pada pasien.\n\n3. Mahasiswa harus melaporkan kejadian kepada pembimbing klinik atau pihak berwenang melalui prosedur yang tepat.\n\n4. Perawat harus memberikan informasi sesuai kewenangan dan kondisi pasien, menjaga dokumentasi tetap akurat, serta mengutamakan keselamatan pasien.\n\n5. Keputusan paling etis adalah menghormati hak pasien, tidak memanipulasi dokumentasi, melaporkan pelanggaran secara profesional, dan mengutamakan keselamatan pasien.',
    principles: ['Veracity', 'Autonomy', 'Accountability', 'Nonmaleficence'],
    clue: 'Pastikan kelima bagian misi dijawab lengkap: 4 masalah etik, 4 prinsip (Veracity, Autonomy, Accountability, Nonmaleficence), pelaporan mahasiswa, peran perawat, dan kesimpulan etis.',
    explanation:
      'Dalam situasi krisis multidimensi, perawat tidak boleh mengorbankan kebenaran (Veracity), hak pasien sadar (Autonomy), integritas catatan medis (Accountability), maupun keselamatan pasien (Nonmaleficence). Mahasiswa wajib berani melapor melalui pembimbing klinik/jalur resmi.',
    nextClue: 'MISI SELESAI! Kamu telah menaklukkan THE FINAL ETHICAL JUDGMENT!',
  },
];

export const getQuestionById = (id) => QUESTIONS.find((q) => q.id === id);
