import React, { useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import berandaBg from '../../assets/game/backgrounds/beranda-hospital-bg.jpg';
import papanJudulMisi from '../../assets/game/ui/papan-judul-misi.jpg';
import { NurseMascot } from './NurseMascot';
import { SoundManager } from '../utils/SoundManager';

export function OpeningScreen({
  hasSavedProgress,
  completedCount,
  totalQuestions,
  onStart,
  onContinue,
}) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between font-game">
      {/* Full-bleed Illustrated Hospital Background */}
      <img
        src={berandaBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      {/* Warm Contrast Wash Layer (matches Figma 10:3) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#e8dca0]/15 pointer-events-none"
      />

      {/* Top Hospital Nameplate */}
      <header className="relative z-10 pt-3.5 sm:pt-7 px-3 sm:px-4 flex justify-center animate-fade-slide">
        <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[14px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.65)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.65)] px-5 sm:px-14 py-1.5 sm:py-2">
          <p className="font-game font-black text-[#fff5d4] text-[13px] sm:text-[21px] tracking-wide text-center leading-tight">
            RUMAH SAKIT SEJAHTERA
          </p>
        </div>
      </header>

      {/* Main Adventure Hero Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-3.5 sm:px-8 lg:px-12 py-4 sm:py-6">
        <div className="max-w-[1320px] w-full grid lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-6 items-center">
          {/* Left Column: Title, Wooden Plaque, Intro Card & Action Buttons */}
          <div className="lg:col-span-7 flex flex-col items-center text-center space-y-3.5 sm:space-y-6 animate-fade-slide">
            {/* Stacked Illustrated Game Title */}
            <h1 className="font-game font-black text-[52px] sm:text-8xl xl:text-[112px] leading-[0.94] tracking-tight jejak-title-stroke select-none">
              <span className="block">JEJAK</span>
              <span className="block">ETIKA</span>
            </h1>

            {/* Wooden Plank Subtitle Banner */}
            <div className="relative w-full max-w-[660px] rounded-[18px] sm:rounded-[24px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_5px_0_0_rgba(105,67,29,0.65)] sm:shadow-[0_7px_0_0_rgba(105,67,29,0.65)] overflow-hidden py-2.5 sm:py-3.5 px-4 sm:px-5">
              <img
                src={papanJudulMisi}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <p className="relative z-10 font-game font-black text-[#fff5d9] text-[16px] sm:text-2xl md:text-[28px] tracking-wide drop-shadow-[0_2px_2px_rgba(72,35,12,0.75)]">
                MISI KEPUTUSAN PERAWAT
              </p>
            </div>

            {/* Warm Cream Intro Paper */}
            <div className="w-full max-w-[640px] bg-[#fff3ce] border-[3px] border-[#c58d43] rounded-[18px] sm:rounded-[22px] px-4 sm:px-8 py-3 sm:py-5 shadow-xs">
              <p className="font-game font-bold text-[#573e26] text-[14px] sm:text-[21px] leading-[1.38]">
                Hadapi dilema etik di rumah sakit. Ambil keputusan
                <br className="hidden sm:inline" /> yang tepat dan lindungi hak pasien.
              </p>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="w-full max-w-[580px] flex flex-col items-center gap-3 sm:gap-4 pt-0.5 sm:pt-1">
              {hasSavedProgress && completedCount > 0 ? (
                <>
                  <button
                    type="button"
                    onClick={onContinue}
                    className="relative w-full bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[3px] active:shadow-[0_4px_0_0_rgba(155,89,30,0.65)] border-[3px] sm:border-4 border-[#a76020] rounded-[16px] sm:rounded-[21px] shadow-[0_6px_0_0_rgba(155,89,30,0.65)] sm:shadow-[0_8px_0_0_rgba(155,89,30,0.65)] py-3 sm:py-4 px-4 sm:px-6 transition cursor-pointer overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] bg-[#ffeaa0]"
                    />
                    <span className="relative font-game font-black text-[#744014] text-[15px] sm:text-[23px] tracking-wide">
                      LANJUTKAN PERJALANAN ({completedCount}/{totalQuestions})
                    </span>
                  </button>

                  <div className="w-full max-w-[476px] grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        SoundManager.click();
                        setShowGuide(true);
                      }}
                      className="sm:col-span-8 relative bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[3px] active:shadow-[0_4px_0_0_rgba(52,106,80,0.65)] border-[3px] sm:border-4 border-[#32634c] rounded-[16px] sm:rounded-[21px] shadow-[0_6px_0_0_rgba(52,106,80,0.65)] sm:shadow-[0_8px_0_0_rgba(52,106,80,0.65)] py-3 sm:py-3.5 px-4 sm:px-5 transition cursor-pointer overflow-hidden"
                    >
                      <span
                        aria-hidden="true"
                        className="block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] bg-[#fcfff4]"
                      />
                      <span className="relative font-game font-black text-[#27553f] text-[15px] sm:text-[20px] tracking-wide">
                        PETUNJUK PERMAINAN
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={onStart}
                      className="sm:col-span-4 relative flex items-center justify-center gap-1.5 bg-[#fff3ce] hover:bg-[#ffe9aa] active:translate-y-[3px] border-[3px] sm:border-4 border-[#c58d43] rounded-[16px] sm:rounded-[21px] shadow-[0_6px_0_0_rgba(155,108,44,0.55)] sm:shadow-[0_8px_0_0_rgba(155,108,44,0.55)] py-3 sm:py-3.5 px-4 transition cursor-pointer"
                      title="Mulai ulang progres dari awal"
                    >
                      <RotateCcw className="w-4 h-4 text-[#744014]" />
                      <span className="font-game font-black text-[#744014] text-[14px] sm:text-base">
                        ULANG
                      </span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onStart}
                    className="relative w-full bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[3px] active:shadow-[0_4px_0_0_rgba(155,89,30,0.65)] border-[3px] sm:border-4 border-[#a76020] rounded-[16px] sm:rounded-[21px] shadow-[0_6px_0_0_rgba(155,89,30,0.65)] sm:shadow-[0_8px_0_0_rgba(155,89,30,0.65)] py-3 sm:py-4 px-5 sm:px-6 transition cursor-pointer overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] bg-[#ffeaa0]"
                    />
                    <span className="relative font-game font-black text-[#744014] text-[17px] sm:text-[25px] tracking-wide">
                      MULAI PERJALANAN
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      SoundManager.click();
                      setShowGuide(true);
                    }}
                    className="relative w-full max-w-[476px] bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[3px] active:shadow-[0_4px_0_0_rgba(52,106,80,0.65)] border-[3px] sm:border-4 border-[#32634c] rounded-[16px] sm:rounded-[21px] shadow-[0_6px_0_0_rgba(52,106,80,0.65)] sm:shadow-[0_8px_0_0_rgba(52,106,80,0.65)] py-3 sm:py-4 px-5 sm:px-6 transition cursor-pointer overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] bg-[#fcfff4]"
                    />
                    <span className="relative font-game font-black text-[#27553f] text-[16px] sm:text-[25px] tracking-wide">
                      PETUNJUK PERMAINAN
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Mascots Greeting, Dual Nurse Mascots & Summary Pill */}
          <div className="lg:col-span-5 flex flex-col items-center justify-end space-y-2 sm:space-y-3 pt-1 lg:pt-0">
            {/* Guide Speech Bubble */}
            <div className="bg-[#fff6d8] border-[3px] sm:border-4 border-[#5f7750] rounded-[18px] sm:rounded-[23px] shadow-[0_4px_0_0_rgba(54,92,64,0.65)] sm:shadow-[0_5px_0_0_rgba(54,92,64,0.65)] px-5 sm:px-8 py-2.5 sm:py-3.5 w-full max-w-[360px] sm:max-w-[450px] text-center animate-fade-slide">
              <p className="font-game font-extrabold text-[#31593d] text-[14px] sm:text-[21px] leading-[1.3]">
                “Kami siap menemanimu!
                <br />
                Ayo mulai bertugas.”
              </p>
            </div>

            {/* Official Nurse Mascots (Full height, uncropped) */}
            <div className="relative flex items-end justify-center pt-0.5 sm:pt-1">
              <NurseMascot
                variant="man"
                className="h-44 sm:h-72 lg:h-[390px] xl:h-[440px] w-auto -mr-2 sm:-mr-5 drop-shadow-[0_8px_8px_rgba(20,46,26,0.28)] animate-gentle-float"
              />
              <NurseMascot
                variant="girl"
                className="h-40 sm:h-64 lg:h-[350px] xl:h-[395px] w-auto drop-shadow-[0_8px_8px_rgba(20,46,26,0.28)]"
              />
            </div>

            {/* Bottom-right Badge: 5 RUANGAN • 20 SOAL */}
            <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[14px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.65)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.65)] px-5 sm:px-9 py-1.5 sm:py-2">
              <p className="font-game font-black text-[#fff5d4] text-[13px] sm:text-[20px] tracking-wide text-center">
                5 RUANGAN &nbsp;•&nbsp; {totalQuestions} SOAL
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Tagline Ribbon */}
      <footer className="relative z-10 pb-3.5 sm:pb-6 px-3.5 sm:px-4 flex justify-center">
        <div className="w-full max-w-[1160px] bg-[#275d43] border-2 border-[#173f2e] rounded-[12px] px-3.5 sm:px-4 py-2 text-center">
          <p className="font-game font-extrabold text-[#fffbe9] text-[13px] sm:text-[20px] leading-snug">
            “Setiap keputusan memiliki dampak bagi pasien.”
          </p>
        </div>
      </footer>

      {/* Game Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-50 bg-[#152d22]/60 flex items-center justify-center p-3.5 sm:p-4">
          <div className="bg-[#fff8e2] rounded-[20px] sm:rounded-[24px] border-4 border-[#32634c] shadow-[0_8px_0_0_rgba(21,63,44,0.6)] max-w-lg w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-4 animate-unlock-scale">
            <div className="flex items-center justify-between border-b-2 border-[#c58d43]/40 pb-3">
              <h2 className="font-game text-xl sm:text-2xl font-black text-[#27553f]">
                Petunjuk Permainan
              </h2>
              <button
                type="button"
                onClick={() => {
                  SoundManager.click();
                  setShowGuide(false);
                }}
                className="p-1.5 rounded-lg text-[#573e26]/70 hover:bg-[#e8dca0]/40 cursor-pointer"
                aria-label="Tutup petunjuk"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="space-y-2.5 sm:space-y-3 text-[13px] sm:text-base font-bold text-[#573e26] list-decimal list-inside leading-relaxed">
              <li>
                <span className="font-black text-[#27553f]">Jelajahi 5 Area Rumah Sakit:</span>{' '}
                Mulai dari Ruang Orientasi Etika hingga Ruang Tantangan Terakhir.
              </li>
              <li>
                <span className="font-black text-[#27553f]">Selesaikan Beragam Tantangan:</span>{' '}
                Tersedia teka-teki kata, menyusun huruf, mencocokkan prinsip etik, menemukan
                kesalahan dokumentasi, hingga analisis kasus mendalam.
              </li>
              <li>
                <span className="font-black text-[#27553f]">Penilaian Berbasis Rubrik:</span> Pada
                tahap lanjut, jawabanmu dinilai dari ketepatan analisis, prinsip etik, tindakan, dan
                alasan — bukan sekadar menghafal kata.
              </li>
              <li>
                <span className="font-black text-[#27553f]">Buka Area Baru & Raih Lencana:</span>{' '}
                Setiap tahap yang tuntas akan memberikan lencana penghargaan dan membuka ruangan
                berikutnya.
              </li>
            </ol>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  SoundManager.click();
                  setShowGuide(false);
                }}
                className="relative w-full sm:w-auto px-7 py-2.5 rounded-[14px] sm:rounded-[16px] bg-[#ffd35c] hover:bg-[#ffda73] border-4 border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.65)] text-[#744014] font-game font-black text-sm sm:text-base transition cursor-pointer"
              >
                MENGERTI
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
