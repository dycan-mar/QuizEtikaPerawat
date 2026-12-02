import React, { useEffect } from 'react';
import { ArrowRight, Award, KeyRound } from 'lucide-react';
import { NurseMascot } from './NurseMascot';
import { EffectsOverlay } from './EffectsOverlay';
import { LEVELS } from '../data/levels';
import { SoundManager } from '../utils/SoundManager';

export function LevelCompletion({ completedLevel, onContinue }) {
  const nextLevel = LEVELS.find((l) => l.id === completedLevel.id + 1);

  useEffect(() => {
    SoundManager.levelComplete();
    const timer = setTimeout(() => SoundManager.badge(), 500);
    return () => clearTimeout(timer);
  }, [completedLevel.id]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-8">
      <EffectsOverlay active={true} />
      <div className="max-w-2xl w-full bg-white rounded-2xl border border-[#D4DDD7] shadow-sm overflow-hidden animate-unlock-scale">
        <div className="bg-[#236B50] px-6 py-5 text-white text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#E9B949]">
            {completedLevel.code} • Tantangan Selesai
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-1">
            {completedLevel.roomName}
          </h2>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Celebration Composition with Official Mascots */}
          <div className="bg-[#F6F3EA] border border-[#E8ECE9] rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex items-end justify-center gap-2 shrink-0">
              <NurseMascot variant="man" className="h-44 w-auto" />
              <NurseMascot variant="girl" className="h-44 w-auto" />
            </div>

            <div className="space-y-3 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FDF7E7] border border-[#E9B949] text-xs font-bold text-[#263E4A]">
                <Award className="w-4 h-4 text-[#E9B949]" />
                <span>Lencana Penghargaan Diraih</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#263E4A]">
                {completedLevel.badge.name}
              </h3>
              <p className="text-sm text-[#263E4A]/80">{completedLevel.badge.subtitle}</p>
            </div>
          </div>

          {/* Unlock Clue */}
          <div className="bg-[#E8F3EE] border border-[#39A879]/40 rounded-xl p-4 flex items-start gap-3">
            <KeyRound className="w-5 h-5 text-[#236B50] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#263E4A]">
              <p className="font-bold text-[#236B50]">Akses Ruangan Baru Terbuka:</p>
              <p className="mt-0.5">{completedLevel.unlockClue}</p>
            </div>
          </div>

          <button
            onClick={onContinue}
            className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#39A879] hover:bg-[#236B50] text-white font-display font-bold text-base transition cursor-pointer"
          >
            <span>
              {nextLevel
                ? `MASUK KE ${nextLevel.roomName.toUpperCase()}`
                : 'LIHAT HASIL AKHIR PERJALANAN'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
