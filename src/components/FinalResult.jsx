import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Award,
  Home,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import berandaBg from '../../assets/game/backgrounds/beranda-hospital-bg.jpg';
import papanKayu from '../../assets/game/ui/papan-judul-misi.jpg';
import { LEVELS } from '../data/levels';
import { QUESTIONS } from '../data/questions';
import { NurseMascot } from './NurseMascot';
import { EffectsOverlay } from './EffectsOverlay';
import { SoundManager } from '../utils/SoundManager';

export function FinalResult({
  totalScore,
  unlockedBadges,
  completedQuestions,
  isMuted = false,
  onToggleMute,
  onReplay,
  onGoHome,
  onBackToMap,
}) {
  useEffect(() => {
    SoundManager.victoryFanfare();
    const timer = setTimeout(() => SoundManager.badge(), 700);
    return () => clearTimeout(timer);
  }, []);

  const maxPossibleScore = QUESTIONS.reduce((sum, q) => sum + q.points, 0);
  const percentage = Math.round((totalScore / maxPossibleScore) * 100);

  let awardTitle = 'Perawat Muda Berintegritas';
  if (percentage >= 90) awardTitle = 'Duta Etika Keperawatan Utama';
  else if (percentage >= 75) awardTitle = 'Perawat Profesional Memahami Etika Profesi';

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-game pb-6 sm:pb-8 flex flex-col justify-between">
      <EffectsOverlay active={true} />

      {/* Full-bleed Illustrated Hospital Background */}
      <img
        src={berandaBg}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-[#183d2a]/22 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-3 sm:px-6 pt-3.5 sm:pt-7 space-y-5 animate-fade-slide">
        {/* Top Navigation Bar */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center justify-between gap-2 md:contents">
            <div className="md:order-1 flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={onGoHome}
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

          <div className="md:order-2 w-full md:flex-1 md:max-w-[580px] mx-auto bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[14px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-4 sm:px-5 py-1.5 sm:py-2 text-center">
            <p className="font-game font-black text-[#fff5d4] text-[13px] sm:text-[20px] tracking-wide leading-snug">
              MISI KEPUTUSAN PERAWAT • SELESAI
            </p>
          </div>
        </header>

        {/* Main Wooden-Framed Victory Board */}
        <div className="relative pt-5 sm:pt-7">
          {/* Overlapping Gold Victory Banner */}
          <div className="relative z-20 flex justify-center -mb-5 sm:-mb-7 px-3">
            <div className="inline-flex items-center justify-center gap-2 max-w-[92%] sm:min-w-[440px] rounded-[14px] sm:rounded-[16px] border-[3px] sm:border-4 border-[#a76020] bg-[#ffd35c] text-[#744014] shadow-[0_4px_0_0_rgba(155,89,30,0.65)] sm:shadow-[0_5px_0_0_rgba(155,89,30,0.65)] px-5 sm:px-8 py-2 sm:py-3">
              <Trophy className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
              <span className="font-game font-black text-[15px] sm:text-[23px] tracking-wide uppercase">
                PERJALANAN SELESAI!
              </span>
            </div>
          </div>

          <div className="relative rounded-[22px] sm:rounded-[28px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_6px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_8px_0_0_rgba(105,67,29,0.6)] p-2.5 sm:p-4 overflow-hidden animate-correct-pulse">
            <img
              src={papanKayu}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Cream Parchment Sheet */}
            <div className="relative z-10 bg-[#fff1cc] border-[3px] border-[#b47b36] rounded-[16px] sm:rounded-[21px] px-4 sm:px-8 pt-8 sm:pt-11 pb-5 sm:pb-7 space-y-5 sm:space-y-6">
              {/* Hero Celebration Scene */}
              <div className="bg-[#fff8e4] border-2 border-[#c58d43]/70 rounded-[16px] sm:rounded-[20px] p-4 sm:p-6 grid md:grid-cols-12 items-center gap-4">
                <div className="md:col-span-7 space-y-2 text-center md:text-left">
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#27715b] text-[#fff5d4] text-[11px] sm:text-xs font-black uppercase tracking-wider">
                    Rumah Sakit Sejahtera
                  </span>
                  <h1 className="font-game text-2xl sm:text-4xl font-black text-[#2f6d48] leading-tight">
                    Selamat, Perawat Profesional!
                  </h1>
                  <p className="font-game text-[13px] sm:text-lg font-bold text-[#6b4c2c] leading-relaxed">
                    Kamu telah menyelesaikan seluruh tantangan etika di Rumah Sakit Sejahtera dan
                    membuktikan komitmenmu menjaga keselamatan serta hak pasien.
                  </p>
                </div>

                <div className="md:col-span-5 flex items-end justify-center gap-1 sm:gap-2">
                  <NurseMascot
                    variant="man"
                    className="h-32 sm:h-48 w-auto drop-shadow-[0_6px_8px_rgba(20,46,26,0.24)] animate-gentle-float"
                  />
                  <NurseMascot
                    variant="girl"
                    className="h-30 sm:h-44 w-auto drop-shadow-[0_6px_8px_rgba(20,46,26,0.24)]"
                  />
                </div>
              </div>

              {/* Achievement Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
                <div className="bg-[#fff8e4] border-2 border-[#c58d43] rounded-2xl p-3 sm:p-4 text-center">
                  <p className="text-[11px] sm:text-xs font-black text-[#785124] uppercase">Total Skor</p>
                  <p className="font-game text-xl sm:text-3xl font-black text-[#2f6d48] mt-1">
                    {totalScore}
                  </p>
                  <p className="text-[11px] font-bold text-[#6b4c2c]/75">dari {maxPossibleScore}</p>
                </div>

                <div className="bg-[#fff8e4] border-2 border-[#c58d43] rounded-2xl p-3 sm:p-4 text-center">
                  <p className="text-[11px] sm:text-xs font-black text-[#785124] uppercase">Tantangan Selesai</p>
                  <p className="font-game text-xl sm:text-3xl font-black text-[#573e26] mt-1">
                    {completedQuestions.length}/20
                  </p>
                  <p className="text-[11px] font-bold text-[#6b4c2c]/75">Kasus Etika</p>
                </div>

                <div className="bg-[#fff8e4] border-2 border-[#c58d43] rounded-2xl p-3 sm:p-4 text-center">
                  <p className="text-[11px] sm:text-xs font-black text-[#785124] uppercase">Jawaban Benar</p>
                  <p className="font-game text-xl sm:text-3xl font-black text-[#27715b] mt-1">
                    {completedQuestions.length}
                  </p>
                  <p className="text-[11px] font-bold text-[#6b4c2c]/75">Terselesaikan</p>
                </div>

                <div className="bg-[#fff8e4] border-2 border-[#c58d43] rounded-2xl p-3 sm:p-4 text-center">
                  <p className="text-[11px] sm:text-xs font-black text-[#785124] uppercase">Keberhasilan</p>
                  <p className="font-game text-xl sm:text-3xl font-black text-[#2f6d48] mt-1">
                    {percentage}%
                  </p>
                  <p className="text-[11px] font-bold text-[#6b4c2c]/75">Tingkat Akurasi</p>
                </div>
              </div>

              {/* Award Banner */}
              <div className="bg-[#fff6d8] border-[3px] border-[#c88b32] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
                <div className="w-12 h-12 rounded-xl bg-[#ffd35c] border-2 border-[#a76020] text-[#744014] flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#785124]">
                    Penghargaan Etika Profesi Keperawatan
                  </p>
                  <h2 className="font-game text-lg sm:text-2xl font-black text-[#2f6d48]">
                    {awardTitle}
                  </h2>
                </div>
              </div>

              {/* Badges Earned (5th badge spans full row on 2-col mobile so no gap) */}
              <div>
                <h3 className="font-game font-black text-[#35613d] text-xs sm:text-sm uppercase tracking-wider mb-2.5 sm:mb-3">
                  Lencana yang Diraih ({unlockedBadges.length}/5)
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {LEVELS.map((lvl, idx) => {
                    const earned = unlockedBadges.includes(lvl.id);
                    const isLastOdd = idx === LEVELS.length - 1;
                    return (
                      <div
                        key={lvl.id}
                        className={`rounded-xl border-2 p-3 text-center space-y-1 ${
                          isLastOdd ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          earned
                            ? 'bg-[#e3ebc6] border-[#a6ba7f] text-[#31543a]'
                            : 'bg-[#e3e7d7]/70 border-[#9eae97] text-[#60735b]'
                        }`}
                      >
                        <Award
                          className={`w-6 h-6 mx-auto ${earned ? 'text-[#a76020]' : 'text-[#8d9e88]'}`}
                        />
                        <p className="font-black text-xs leading-snug">{lvl.badge.name}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                <button
                  type="button"
                  onClick={onReplay}
                  className="relative flex items-center justify-center gap-2 px-6 py-3.5 rounded-[16px] sm:rounded-[18px] bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[2px] border-[3px] sm:border-4 border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.65)] sm:shadow-[0_7px_0_0_rgba(155,89,30,0.65)] text-[#744014] font-game font-black text-[15px] sm:text-[20px] transition cursor-pointer overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
                  />
                  <RotateCcw className="relative w-5 h-5 stroke-[2.6]" />
                  <span className="relative">MAIN KEMBALI</span>
                </button>

                <button
                  type="button"
                  onClick={onGoHome}
                  className="relative flex items-center justify-center gap-2 px-6 py-3.5 rounded-[16px] sm:rounded-[18px] bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[2px] border-[3px] sm:border-4 border-[#32634c] shadow-[0_5px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_7px_0_0_rgba(52,106,80,0.6)] text-[#27553f] font-game font-black text-[15px] sm:text-[20px] transition cursor-pointer overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#fcfff4]"
                  />
                  <Home className="relative w-5 h-5 stroke-[2.6]" />
                  <span className="relative">KEMBALI KE BERANDA</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Encouragement Ribbon */}
        <footer className="bg-[#275d43] border-2 border-[#173f2e] rounded-[12px] px-3.5 sm:px-4 py-2 text-center">
          <p className="font-game font-extrabold text-[#fff9e8] text-[12px] sm:text-[18px] leading-snug">
            “Setiap keputusan memiliki dampak bagi pasien.” — Terima kasih telah mengabdi dengan integritas!
          </p>
        </footer>
      </div>
    </div>
  );
}
