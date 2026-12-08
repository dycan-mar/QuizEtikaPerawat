import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Home,
  KeyRound,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import pengarahanBg from '../../assets/game/backgrounds/pengarahan-misi-bg.jpg';
import papanKayu from '../../assets/game/ui/papan-judul-misi.jpg';
import { NurseMascot } from './NurseMascot';
import { EffectsOverlay } from './EffectsOverlay';
import { LEVELS } from '../data/levels';
import { SoundManager } from '../utils/SoundManager';

export function LevelCompletion({
  completedLevel,
  totalScore = 0,
  isMuted = false,
  onToggleMute,
  onContinue,
  onBackToMap,
  onBackToHome,
}) {
  const nextLevel = LEVELS.find((l) => l.id === completedLevel.id + 1);

  useEffect(() => {
    SoundManager.levelComplete();
    const timer = setTimeout(() => SoundManager.badge(), 650);
    return () => clearTimeout(timer);
  }, [completedLevel.id]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-game pb-6 sm:pb-8 flex flex-col justify-between">
      <EffectsOverlay active={true} />

      {/* Full-bleed Illustrated Hospital Interior Background */}
      <img
        src={pengarahanBg}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-[#183d2a]/20 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1160px] w-full mx-auto px-3 sm:px-6 pt-3.5 sm:pt-7 space-y-5 flex-1 flex flex-col justify-between animate-fade-slide">
        {/* Top Bar matching unified Figma adventure header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center justify-between gap-2 md:contents">
            <div className="md:order-1 flex items-center gap-1.5 sm:gap-2">
              {onBackToHome && (
                <button
                  type="button"
                  onClick={onBackToHome}
                  className="relative inline-flex items-center justify-center gap-1.5 bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[2px] border-[3px] sm:border-4 border-[#32634c] rounded-[14px] sm:rounded-[18px] shadow-[0_4px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_6px_0_0_rgba(52,106,80,0.6)] px-3 sm:px-6 py-1.5 sm:py-2 transition cursor-pointer overflow-hidden"
                  title="Kembali ke Beranda"
                >
                  <span
                    aria-hidden="true"
                    className="block absolute top-[2px] sm:top-[3px] left-[6px] sm:left-[8px] right-[6px] sm:right-[8px] h-[3px] sm:h-[4px] rounded-[2px] bg-[#fcfff4]"
                  />
                  <Home className="relative w-4 h-4 sm:w-5 sm:h-5 text-[#27553f] stroke-[2.6]" />
                  <span className="relative font-game font-black text-[#27553f] text-[12px] sm:text-[19px]">
                    BERANDA
                  </span>
                </button>
              )}

              {onBackToMap && (
                <button
                  type="button"
                  onClick={onBackToMap}
                  className="relative inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-[#fff3ce] hover:bg-[#ffe9aa] active:translate-y-[2px] border-[3px] sm:border-4 border-[#a36b2d] rounded-[14px] sm:rounded-[18px] shadow-[0_4px_0_0_rgba(115,71,29,0.55)] sm:shadow-[0_6px_0_0_rgba(115,71,29,0.55)] px-3 sm:px-5 py-1.5 sm:py-2 transition cursor-pointer overflow-hidden"
                  title="Kembali ke Peta Rumah Sakit"
                >
                  <span
                    aria-hidden="true"
                    className="block absolute top-[2px] sm:top-[3px] left-[6px] sm:left-[8px] right-[6px] sm:right-[8px] h-[3px] sm:h-[4px] rounded-[2px] bg-[#fffbe9]"
                  />
                  <ArrowLeft className="relative w-4 h-4 text-[#654729] stroke-[2.8]" />
                  <span className="relative font-game font-black text-[#654729] text-[12px] sm:text-[18px]">
                    PETA
                  </span>
                </button>
              )}
            </div>

            <div className="md:order-3 flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[13px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-3 sm:px-6 py-1.5 sm:py-2">
                <p className="font-game font-black text-[#fff5d4] text-[12px] sm:text-[20px] whitespace-nowrap">
                  {totalScore} XP
                </p>
              </div>

              {onToggleMute && (
                <button
                  type="button"
                  onClick={onToggleMute}
                  className="p-2 sm:p-2.5 rounded-[12px] sm:rounded-[14px] bg-[#eaf8da] hover:bg-[#f2fce6] border-[3px] border-[#32634c] shadow-[0_3px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_4px_0_0_rgba(52,106,80,0.6)] text-[#27553f] transition cursor-pointer"
                  title={isMuted ? 'Aktifkan Efek Suara' : 'Matikan Efek Suara'}
                  aria-label={isMuted ? 'Aktifkan Efek Suara' : 'Matikan Efek Suara'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4 sm:w-5 sm:h-5" /> : <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />}
                </button>
              )}
            </div>
          </div>

          <div className="md:order-2 w-full md:flex-1 md:max-w-[540px] mx-auto bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[14px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-4 sm:px-5 py-1.5 sm:py-2 text-center">
            <p className="font-game font-black text-[#ffd35c] text-[13px] sm:text-[20px] tracking-wide leading-snug">
              {completedLevel.code.toUpperCase()} • TANTANGAN SELESAI
            </p>
          </div>
        </header>

        {/* Main Celebration Board */}
        <main className="flex-1 flex items-center justify-center py-2">
          <div className="w-full max-w-[820px] relative pt-5 sm:pt-7 animate-unlock-scale">
            {/* Overlapping Forest-Green Room Banner */}
            <div className="relative z-20 flex justify-center -mb-5 sm:-mb-7 px-3">
              <div className="inline-flex items-center justify-center gap-2 max-w-[92%] sm:min-w-[420px] rounded-[14px] sm:rounded-[16px] border-[3px] sm:border-4 border-[#114835] bg-[#27715b] text-[#fff5d4] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-5 sm:px-8 py-2 sm:py-3">
                <Sparkles className="w-5 h-5 text-[#ffd35c] shrink-0" />
                <h1 className="font-game font-black text-[15px] sm:text-[24px] tracking-wide text-center uppercase leading-snug">
                  {completedLevel.roomName}
                </h1>
              </div>
            </div>

            {/* Wooden Frame Container */}
            <div className="relative rounded-[22px] sm:rounded-[28px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_6px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_8px_0_0_rgba(105,67,29,0.6)] p-2.5 sm:p-4 overflow-hidden animate-correct-pulse">
              <img
                src={papanKayu}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Parchment Interior */}
              <div className="relative z-10 bg-[#fff1cc] border-[3px] border-[#b47b36] rounded-[16px] sm:rounded-[21px] px-4 sm:px-8 pt-8 sm:pt-11 pb-5 sm:pb-7 space-y-4 sm:space-y-6">
                {/* Celebration Composition with Both Official Mascots */}
                <div className="bg-[#fff8e4] border-2 border-[#c58d43]/70 rounded-[16px] sm:rounded-[20px] p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-4 sm:gap-7">
                  <div className="flex items-end justify-center gap-1 sm:gap-2 shrink-0">
                    <NurseMascot
                      variant="man"
                      className="h-32 sm:h-48 w-auto drop-shadow-[0_6px_8px_rgba(20,46,26,0.24)] animate-gentle-float"
                    />
                    <NurseMascot
                      variant="girl"
                      className="h-30 sm:h-44 w-auto drop-shadow-[0_6px_8px_rgba(20,46,26,0.24)]"
                    />
                  </div>

                  <div className="space-y-2 sm:space-y-3 text-center sm:text-left">
                    <div className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-xl bg-[#ffd35c] border-2 border-[#a76020] text-[12px] sm:text-xs font-black text-[#744014]">
                      <Award className="w-4 h-4 shrink-0" />
                      <span>Lencana Penghargaan Diraih</span>
                    </div>
                    <h2 className="font-game text-2xl sm:text-3xl font-black text-[#2f6d48] leading-tight">
                      {completedLevel.badge.name}
                    </h2>
                    <p className="font-game text-[14px] sm:text-lg font-bold text-[#6b4c2c]">
                      {completedLevel.badge.subtitle}
                    </p>
                  </div>
                </div>

                {/* Unlock Clue Box */}
                <div className="bg-[#e3ebc6] border-2 border-[#a6ba7f] rounded-[14px] sm:rounded-[17px] p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3">
                  <KeyRound className="w-5 h-5 text-[#35613d] shrink-0 mt-0.5" />
                  <div className="text-[13px] sm:text-base text-[#5b4628] font-bold">
                    <p className="font-black text-[#35613d] text-xs sm:text-sm uppercase tracking-wider">
                      Akses Ruangan Baru Terbuka:
                    </p>
                    <p className="mt-0.5 leading-relaxed">{completedLevel.unlockClue}</p>
                  </div>
                </div>

                {/* Primary 3D Gold Button */}
                <button
                  type="button"
                  onClick={onContinue}
                  className="relative w-full flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-[16px] sm:rounded-[18px] bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[2px] border-[3px] sm:border-4 border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.65)] sm:shadow-[0_7px_0_0_rgba(155,89,30,0.65)] text-[#744014] font-game font-black text-[15px] sm:text-[21px] tracking-wide transition cursor-pointer overflow-hidden text-center"
                >
                  <span
                    aria-hidden="true"
                    className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
                  />
                  <span className="relative">
                    {nextLevel
                      ? `MASUK KE ${nextLevel.roomName.toUpperCase()}`
                      : 'LIHAT HASIL AKHIR PERJALANAN'}
                  </span>
                  <ArrowRight className="relative w-5 h-5 stroke-[2.8] shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Encouragement Ribbon */}
        <footer className="bg-[#275d43] border-2 border-[#173f2e] rounded-[12px] px-3.5 sm:px-4 py-2 text-center">
          <p className="font-game font-extrabold text-[#fff9e8] text-[12px] sm:text-[18px] leading-snug">
            Luar biasa! Satu area rumah sakit berhasil kamu kuasai dengan keputusan etis.
          </p>
        </footer>
      </div>
    </div>
  );
}
