import React, { useEffect } from 'react';
import { Award, Home, RotateCcw } from 'lucide-react';
import { LEVELS } from '../data/levels';
import { QUESTIONS } from '../data/questions';
import { HospitalExteriorScene } from './HospitalIllustration';
import { NurseMascot } from './NurseMascot';
import { EffectsOverlay } from './EffectsOverlay';
import { SoundManager } from '../utils/SoundManager';

export function FinalResult({
  totalScore,
  unlockedBadges,
  completedQuestions,
  onReplay,
  onGoHome,
}) {
  useEffect(() => {
    SoundManager.levelComplete();
    const timer = setTimeout(() => SoundManager.badge(), 550);
    return () => clearTimeout(timer);
  }, []);
  const maxPossibleScore = QUESTIONS.reduce((sum, q) => sum + q.points, 0);
  const percentage = Math.round((totalScore / maxPossibleScore) * 100);

  let awardTitle = 'Perawat Muda Berintegritas';
  if (percentage >= 90) awardTitle = 'Duta Etika Keperawatan Utama';
  else if (percentage >= 75) awardTitle = 'Perawat Profesional Memahami Etika Profesi';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 animate-fade-slide">
      <EffectsOverlay active={true} />
      <div className="bg-white rounded-2xl border border-[#D4DDD7] shadow-sm overflow-hidden">
        {/* Hero Celebration Scene */}
        <div className="relative bg-[#E8F3EE] border-b border-[#D4DDD7] overflow-hidden">
          <div className="grid md:grid-cols-12 items-center">
            <div className="md:col-span-7 p-6 sm:p-8 space-y-3">
              <span className="inline-block px-3 py-1 rounded-md bg-[#E9B949] text-[#263E4A] text-xs font-bold uppercase tracking-wider">
                Perjalanan Selesai
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#263E4A]">
                Selamat, Perawat Profesional!
              </h1>
              <p className="text-sm sm:text-base text-[#263E4A]/85 leading-relaxed">
                Kamu telah menyelesaikan seluruh tantangan etika di Rumah Sakit Sejahtera dan
                membuktikan komitmenmu menjaga keselamatan serta hak pasien.
              </p>
            </div>

            <div className="md:col-span-5 relative h-56 sm:h-64 flex items-end justify-center pt-4">
              <HospitalExteriorScene className="absolute inset-0 w-full h-full object-cover opacity-35" />
              <div className="relative z-10 flex items-end justify-center gap-1 h-full pb-2">
                <NurseMascot variant="man" className="h-48 sm:h-56 w-auto" />
                <NurseMascot variant="girl" className="h-48 sm:h-56 w-auto" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Achievement Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-[#F6F3EA] border border-[#E8ECE9] rounded-xl p-4 text-center">
              <p className="text-xs font-semibold text-[#263E4A]/70">Total Skor</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#236B50] mt-1">
                {totalScore}
              </p>
              <p className="text-[11px] text-[#263E4A]/60">dari {maxPossibleScore}</p>
            </div>

            <div className="bg-[#F6F3EA] border border-[#E8ECE9] rounded-xl p-4 text-center">
              <p className="text-xs font-semibold text-[#263E4A]/70">Tantangan Selesai</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#263E4A] mt-1">
                {completedQuestions.length}/20
              </p>
              <p className="text-[11px] text-[#263E4A]/60">Kasus Etika</p>
            </div>

            <div className="bg-[#F6F3EA] border border-[#E8ECE9] rounded-xl p-4 text-center">
              <p className="text-xs font-semibold text-[#263E4A]/70">Jawaban Benar</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#39A879] mt-1">
                {completedQuestions.length}
              </p>
              <p className="text-[11px] text-[#263E4A]/60">Terselesaikan</p>
            </div>

            <div className="bg-[#F6F3EA] border border-[#E8ECE9] rounded-xl p-4 text-center">
              <p className="text-xs font-semibold text-[#263E4A]/70">Keberhasilan</p>
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#236B50] mt-1">
                {percentage}%
              </p>
              <p className="text-[11px] text-[#263E4A]/60">Tingkat Akurasi</p>
            </div>
          </div>

          {/* Award Banner */}
          <div className="bg-[#FDF7E7] border border-[#E9B949] rounded-xl p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-[#E9B949] text-[#263E4A] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#263E4A]/70">
                Penghargaan Etika Profesi Keperawatan
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#263E4A]">
                {awardTitle}
              </h2>
            </div>
          </div>

          {/* Badges Earned */}
          <div>
            <h3 className="font-display font-bold text-[#263E4A] text-sm uppercase tracking-wider mb-3">
              Lencana yang Diraih ({unlockedBadges.length}/5)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {LEVELS.map((lvl) => {
                const earned = unlockedBadges.includes(lvl.id);
                return (
                  <div
                    key={lvl.id}
                    className={`rounded-xl border p-3 text-center space-y-1 ${
                      earned
                        ? 'bg-[#E8F3EE] border-[#39A879]/40 text-[#263E4A]'
                        : 'bg-[#F6F3EA] border-[#E8ECE9] text-[#263E4A]/45'
                    }`}
                  >
                    <Award
                      className={`w-6 h-6 mx-auto ${earned ? 'text-[#E9B949]' : 'text-[#CBD5D0]'}`}
                    />
                    <p className="font-bold text-xs">{lvl.badge.name}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={onGoHome}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#E8ECE9] text-[#263E4A] border border-[#D4DDD7] font-display font-bold text-sm transition cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>KEMBALI KE HALAMAN UTAMA</span>
            </button>
            <button
              onClick={onReplay}
              className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#39A879] hover:bg-[#236B50] text-white font-display font-bold text-sm transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>MAIN KEMBALI</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
