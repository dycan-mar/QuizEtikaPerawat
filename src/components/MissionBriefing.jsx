import React from 'react';
import { Home } from 'lucide-react';
import pengarahanBg from '../../assets/game/backgrounds/pengarahan-misi-bg.jpg';
import papanKayu from '../../assets/game/ui/papan-judul-misi.jpg';
import { NurseMascot } from './NurseMascot';

const BRIEFING_STEPS = [
  {
    num: 1,
    title: 'Baca situasinya',
    desc: 'Pahami cerita dan dilema perawat.',
  },
  {
    num: 2,
    title: 'Tentukan sikapmu',
    desc: 'Pilih satu tindakan terbaik.',
  },
  {
    num: 3,
    title: 'Pelajari dampaknya',
    desc: 'Baca umpan balik dari pemandu.',
  },
];

export function MissionBriefing({ onStartMission, onBackToHome }) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between font-game">
      {/* Full-bleed Illustrated Hospital Interior Background */}
      <img
        src={pengarahanBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {/* Subtle Forest Green Atmospheric Overlay (matches Figma 10:22) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#254d34]/24 pointer-events-none"
      />

      {/* Top Navigation & Title Header */}
      <header className="relative z-10 pt-3.5 sm:pt-7 px-3.5 sm:px-8">
        <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          {onBackToHome ? (
            <button
              type="button"
              onClick={onBackToHome}
              className="relative inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[2px] active:shadow-[0_4px_0_0_rgba(52,106,80,0.6)] border-[3px] sm:border-4 border-[#32634c] rounded-[14px] sm:rounded-[18px] shadow-[0_5px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_7px_0_0_rgba(52,106,80,0.6)] px-3.5 sm:px-7 py-2 sm:py-2.5 transition cursor-pointer overflow-hidden shrink-0"
            >
              <span
                aria-hidden="true"
                className="block absolute top-[3px] left-[6px] sm:left-[8px] right-[6px] sm:right-[8px] h-[3px] sm:h-[4px] rounded-[2px] bg-[#fcfff4]"
              />
              <Home className="relative w-4 h-4 sm:w-5 sm:h-5 text-[#27553f] stroke-[2.6]" />
              <span className="relative font-game font-black text-[#27553f] text-[13px] sm:text-[21px] tracking-wide">
                BERANDA
              </span>
            </button>
          ) : (
            <div className="hidden lg:block w-[180px]" />
          )}

          <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[14px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-3.5 sm:px-12 py-1.5 sm:py-2">
            <p className="font-game font-black text-[#fff5d4] text-[12px] sm:text-[22px] tracking-wide text-center leading-tight">
              HARI PERTAMA BERTUGAS
            </p>
          </div>

          <div className="hidden lg:block w-[180px]" />
        </div>
      </header>

      {/* Main Briefing Composition */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-3.5 sm:px-8 py-4 sm:py-6">
        <div className="max-w-[1360px] w-full grid lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-end animate-fade-slide">
          {/* Left Column: Perawat Raka Mascot + Nameplate (Compact horizontal header on phone, tall sidebar on desktop) */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col items-center lg:items-center justify-center lg:justify-end gap-3 lg:gap-0 bg-[#fff2ce]/90 lg:bg-transparent border-[3px] border-[#c4883b] lg:border-0 rounded-[20px] lg:rounded-none px-4 py-2.5 lg:p-0 order-1">
            <NurseMascot
              variant="man"
              className="h-24 sm:h-36 lg:h-[460px] xl:h-[520px] w-auto shrink-0 drop-shadow-[0_8px_10px_rgba(20,46,26,0.28)]"
            />

            <div className="flex-1 lg:flex-none w-full max-w-[300px] lg:-mt-3 space-y-1.5 sm:space-y-2 relative z-10">
              <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[12px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] py-1.5 sm:py-2.5 px-3 sm:px-5 text-center">
                <p className="font-game font-black text-[#fff5d4] text-[15px] sm:text-[22px] leading-tight">
                  PERAWAT RAKA
                </p>
              </div>
              <div className="bg-[#275d43] border-2 border-[#173f2e] rounded-[10px] sm:rounded-[12px] py-1 sm:py-1.5 px-3 sm:px-4 text-center">
                <p className="font-game font-extrabold text-[#fff5d9] text-[12px] sm:text-[18px] leading-tight">
                  Pembimbing lapangan
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Wooden Frame & Parchment Briefing Sheet */}
          <div className="lg:col-span-8 order-2">
            <div className="relative rounded-[22px] sm:rounded-[28px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_6px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_7px_0_0_rgba(105,67,29,0.6)] p-2.5 sm:p-5 overflow-hidden">
              {/* Wood Texture Frame */}
              <img
                src={papanKayu}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Parchment Sheet */}
              <div className="relative z-10 bg-[#fff2ce] border-[3px] border-[#c4883b] rounded-[16px] sm:rounded-[20px] px-4 sm:px-9 py-5 sm:py-8 space-y-4 sm:space-y-6">
                <h1 className="font-game font-black text-[#326044] text-[22px] sm:text-3xl xl:text-[38px] text-center leading-[1.2]">
                  Selamat datang di
                  <br />
                  Rumah Sakit Sejahtera!
                </h1>

                <div className="space-y-2.5 sm:space-y-3.5 text-[#5c4027] font-game font-bold text-[14px] sm:text-lg xl:text-[21px] leading-[1.42]">
                  <p>
                    Hari ini kamu akan menghadapi berbagai situasi yang membutuhkan pemahaman etika
                    keperawatan.
                  </p>
                  <p>
                    Setiap keputusan memiliki dampak terhadap pasien. Selesaikan seluruh tantangan
                    dan buktikan bahwa kamu mampu menjalankan tanggung jawab sebagai perawat
                    profesional.
                  </p>
                </div>

                {/* 3 Briefing Step Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 pt-0.5 sm:pt-1">
                  {BRIEFING_STEPS.map((step) => (
                    <div
                      key={step.num}
                      className="bg-[#e8efcb] border-2 border-[#a8b980] rounded-[14px] sm:rounded-[16px] px-3.5 py-2.5 sm:px-4 sm:py-3.5 flex flex-row sm:flex-col items-center text-left sm:text-center gap-3 sm:gap-2"
                    >
                      <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[12px] sm:rounded-[16px] shadow-[0_3px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-3.5 sm:px-5 py-0.5 shrink-0">
                        <span className="font-game font-black text-[#fff5d4] text-[15px] sm:text-[21px]">
                          {step.num}
                        </span>
                      </div>
                      <div className="space-y-0.5 sm:space-y-1">
                        <h2 className="font-game font-black text-[#31543a] text-[15px] sm:text-[20px] leading-tight sm:pt-1">
                          {step.title}
                        </h2>
                        <p className="font-game font-bold text-[#52704d] text-[12px] sm:text-[15px] leading-snug">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Primary CTA + Note */}
                <div className="flex flex-col items-center space-y-2.5 sm:space-y-3 pt-1">
                  <button
                    type="button"
                    onClick={onStartMission}
                    className="relative w-full max-w-[462px] bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[3px] active:shadow-[0_4px_0_0_rgba(155,89,30,0.6)] border-[3px] sm:border-4 border-[#a76020] rounded-[16px] sm:rounded-[18px] shadow-[0_6px_0_0_rgba(155,89,30,0.6)] sm:shadow-[0_7px_0_0_rgba(155,89,30,0.6)] py-3 sm:py-4 px-5 sm:px-6 transition cursor-pointer overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
                    />
                    <span className="relative font-game font-black text-[#744014] text-[16px] sm:text-[22px] tracking-wide">
                      SIAP, MULAI MISI!
                    </span>
                  </button>

                  <p className="font-game font-bold text-[#74603e] text-[12px] sm:text-[15px] text-center">
                    Belajar sesuai ritmemu. Tidak ada batas waktu.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
