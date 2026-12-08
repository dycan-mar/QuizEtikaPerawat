import React from 'react';
import { Check, Lock, Sparkles } from 'lucide-react';
import { MedicalIcon } from './MedicalIcon';
import { SoundManager } from '../utils/SoundManager';
import { getQuestionById } from '../data/questions';

const ROOM_OBJECTS = {
  'nurse-station': [
    {
      qId: 1,
      icon: 'data-security',
      label: 'Komputer Rekam Pasien',
      hint: 'Periksa privasi informasi pasien',
    },
    {
      qId: 2,
      icon: 'document-accepted',
      label: 'Papan Catatan Harian',
      hint: 'Susun nilai kejujuran perawat',
    },
    {
      qId: 3,
      icon: 'outpatient',
      label: 'Perangkat Media Sosial',
      hint: 'Temukan pelanggaran etika foto',
    },
    {
      qId: 4,
      icon: 'referral',
      label: 'Berkas Penolakan Tindakan',
      hint: 'Tentukan hak otonomi pasien',
    },
    {
      qId: 5,
      icon: 'nurse-icon',
      label: 'Meja Pelayanan Adil',
      hint: 'Identifikasi prinsip keadilan',
    },
  ],
  'ward-records': [
    {
      qId: 6,
      icon: 'medical-folder',
      label: 'Map Catatan Obat',
      hint: 'Audit ketepatan jam dokumentasi',
    },
    {
      qId: 7,
      icon: 'hospital-bed',
      label: 'Tempat Tidur Pasien',
      hint: 'Tenangkan pasien yang cemas',
    },
    {
      qId: 8,
      icon: 'document-denied',
      label: 'Formulir Persetujuan',
      hint: 'Cek kelengkapan informed consent',
    },
    {
      qId: 9,
      icon: 'heart-cardiogram',
      label: 'Papan Prinsip Etika',
      hint: 'Pasangkan kasus & prinsip etik',
    },
    {
      qId: 10,
      icon: 'medicines',
      label: 'Lemari Obat Ruangan',
      hint: 'Tangani kesalahan pemberian obat',
    },
  ],
  'er-triage': [
    {
      qId: 11,
      icon: 'inpatient',
      label: 'Tiga Tempat Tidur Triage',
      hint: 'Tentukan prioritas gawat darurat',
    },
    {
      qId: 12,
      icon: 'patient-man',
      label: 'Bilik Penolakan Terapi',
      hint: 'Hadapi konflik keyakinan pasien',
    },
    {
      qId: 13,
      icon: 'data-security',
      label: 'Layar Data Kasus Unik',
      hint: 'Waspadai jebakan kerahasiaan',
    },
    {
      qId: 14,
      icon: 'doctor',
      label: 'Meja Instruksi Dokter',
      hint: 'Verifikasi instruksi obat berisiko',
    },
    {
      qId: 15,
      icon: 'ambulance',
      label: 'Bagan Kasus IGD',
      hint: 'Analisis & pasangkan prinsip etik',
    },
  ],
  'ethics-corridor': [
    {
      qId: 16,
      icon: 'document-denied',
      label: 'Berkas Rekam Dimanipulasi',
      hint: 'Investigasi laporan tidak jujur',
    },
    {
      qId: 17,
      icon: 'family-folder',
      label: 'Ruang Pertemuan Keluarga',
      hint: 'Hadapi tekanan keluarga pasien',
    },
    {
      qId: 18,
      icon: 'blood-pressure',
      label: 'Monitor Fasilitas Terbatas',
      hint: 'Ambil keputusan alokasi yang adil',
    },
    {
      qId: 19,
      icon: 'stethoscope',
      label: 'Area Supervisi Prosedur',
      hint: 'Tentukan tanggung jawab pelaporan',
    },
  ],
  'final-boss': [
    {
      qId: 20,
      icon: 'hospital-building',
      label: 'Dossier Sidang Etik Utama',
      hint: 'Analisis kasus puncak keperawatan',
    },
  ],
};

const ROOM_ATMOSPHERE = {
  'nurse-station': {
    bg: 'bg-[#E8F3EE]',
    border: 'border-[#39A879]/30',
    badge: 'Pos Perawat • Area Interaktif',
    subtitle: 'Klik objek peralatan di pos perawat untuk memeriksa tantangan etik.',
  },
  'ward-records': {
    bg: 'bg-[#E8F3EE]',
    border: 'border-[#39A879]/30',
    badge: 'Ruang Rawat Inap • Area Interaktif',
    subtitle: 'Periksa rekam medis, tempat tidur pasien, dan lemari obat.',
  },
  'er-triage': {
    bg: 'bg-[#F6F3EA]',
    border: 'border-[#C94A4A]/25',
    badge: 'Unit Gawat Darurat • Area Interaktif',
    subtitle: 'Evaluasi pasien, instruksi dokter, dan situasi klinis mendesak.',
  },
  'ethics-corridor': {
    bg: 'bg-[#E8ECE9]',
    border: 'border-[#263E4A]/25',
    badge: 'Koridor Komite Etik • Area Interaktif',
    subtitle: 'Selidiki dokumen, ruang keluarga, dan area pengawasan mutu.',
  },
  'final-boss': {
    bg: 'bg-[#263E4A]',
    border: 'border-[#E9B949]',
    badge: 'Ruang Sidang Etik Utama • Misi Terakhir',
    subtitle: 'Buka dossier komite etik untuk menyelesaikan penilaian puncak.',
    dark: true,
  },
};

export function InteractiveRoomScene({
  roomId,
  questionIds,
  completedQuestions,
  onSelectQuestion,
}) {
  const objects = ROOM_OBJECTS[roomId] || [];
  const theme = ROOM_ATMOSPHERE[roomId] || ROOM_ATMOSPHERE['nurse-station'];
  const isDark = Boolean(theme.dark);

  return (
    <div className={`rounded-2xl border p-3.5 sm:p-5 space-y-3.5 sm:space-y-4 ${theme.bg} ${theme.border}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
              isDark
                ? 'bg-[#E9B949] text-[#263E4A]'
                : 'bg-white text-[#236B50] border border-[#D4DDD7]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>{theme.badge}</span>
          </span>
          <p className={`text-xs sm:text-sm mt-1.5 ${isDark ? 'text-[#F6F3EA]/80' : 'text-[#263E4A]/75'}`}>
            {theme.subtitle}
          </p>
        </div>
      </div>

      {/* Interactive Clickable Hospital Objects */}
      <div
        className={`grid gap-2.5 sm:gap-3 ${
          objects.length === 1
            ? 'grid-cols-1'
            : objects.length === 4
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
            : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
        }`}
      >
        {objects.map((obj) => {
          const idxInRoom = questionIds.indexOf(obj.qId);
          const prevQId = idxInRoom > 0 ? questionIds[idxInRoom - 1] : null;
          const done = completedQuestions.includes(obj.qId);
          const canOpen = !prevQId || completedQuestions.includes(prevQId) || done;
          const q = getQuestionById(obj.qId);

          return (
            <button
              key={obj.qId}
              type="button"
              disabled={!canOpen}
              onClick={() => {
                if (!canOpen) return;
                SoundManager.objectClick();
                onSelectQuestion(obj.qId);
              }}
              className={`group relative text-left rounded-xl border p-3 sm:p-3.5 transition-all duration-200 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3 ${
                !canOpen
                  ? isDark
                    ? 'bg-[#1D303A]/60 border-white/10 opacity-50 cursor-not-allowed'
                    : 'bg-white/60 border-[#D4DDD7] opacity-60 cursor-not-allowed'
                  : done
                  ? isDark
                    ? 'bg-[#236B50] border-[#E9B949] text-white cursor-pointer hover:-translate-y-0.5'
                    : 'bg-white border-[#39A879] shadow-xs cursor-pointer hover:-translate-y-0.5 hover:shadow-sm'
                  : isDark
                  ? 'bg-[#1D303A] border-[#E9B949] text-white cursor-pointer hover:-translate-y-0.5 hover:bg-[#236B50]'
                  : 'bg-white border-[#D4DDD7] hover:border-[#39A879] shadow-xs cursor-pointer hover:-translate-y-0.5 hover:shadow-sm'
              }`}
            >
              <div className="flex items-center sm:items-start justify-between gap-2 shrink-0 sm:shrink">
                <div
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-transform duration-200 ${
                    canOpen ? 'group-hover:scale-105' : ''
                  } ${
                    !canOpen
                      ? isDark
                        ? 'bg-white/10 text-white/40'
                        : 'bg-[#E8ECE9] text-[#263E4A]/40'
                      : done
                      ? 'bg-[#E8F3EE] text-[#236B50]'
                      : isDark
                      ? 'bg-[#E9B949]/20 text-[#E9B949]'
                      : 'bg-[#F6F3EA] text-[#236B50] border border-[#E8ECE9]'
                  }`}
                >
                  <MedicalIcon name={obj.icon} className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>

                <div className="hidden sm:block">
                  {done ? (
                    <span className="w-6 h-6 rounded-full bg-[#39A879] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  ) : !canOpen ? (
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                        isDark ? 'bg-white/10 text-white/50' : 'bg-[#E8ECE9] text-[#263E4A]/50'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                        isDark
                          ? 'bg-[#E9B949] text-[#263E4A]'
                          : 'bg-[#FDF7E7] text-[#263E4A] border border-[#E9B949]/60'
                      }`}
                    >
                      #{obj.qId}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex-1 sm:flex-none min-w-0 space-y-0.5">
                <p
                  className={`font-display font-bold text-sm leading-snug ${
                    isDark ? 'text-white' : 'text-[#263E4A]'
                  }`}
                >
                  {obj.label}
                </p>
                <p
                  className={`text-xs sm:text-[11px] leading-snug ${
                    isDark ? 'text-[#F6F3EA]/75' : 'text-[#263E4A]/70'
                  }`}
                >
                  {obj.hint}
                </p>
                {q && (
                  <p
                    className={`text-[11px] sm:text-[10px] font-semibold pt-0.5 sm:pt-1 ${
                      done
                        ? 'text-[#39A879]'
                        : isDark
                        ? 'text-[#E9B949]'
                        : 'text-[#236B50]'
                    }`}
                  >
                    {done ? 'Selesai Diperiksa' : canOpen ? 'Klik untuk Periksa' : 'Selesaikan objek sebelumnya'}
                  </p>
                )}
              </div>

              <div className="sm:hidden shrink-0">
                {done ? (
                  <span className="w-6 h-6 rounded-full bg-[#39A879] text-white flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                ) : !canOpen ? (
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center ${
                      isDark ? 'bg-white/10 text-white/50' : 'bg-[#E8ECE9] text-[#263E4A]/50'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                  </span>
                ) : (
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      isDark
                        ? 'bg-[#E9B949] text-[#263E4A]'
                        : 'bg-[#FDF7E7] text-[#263E4A] border border-[#E9B949]/60'
                    }`}
                  >
                    #{obj.qId}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
