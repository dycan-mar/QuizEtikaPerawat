import React from 'react';
import { Award, Map, RotateCcw, Stethoscope, Volume2, VolumeX } from 'lucide-react';

export function TopHud({
  totalScore,
  completedCount,
  totalQuestions,
  badgesCount,
  isMuted = false,
  onToggleMute,
  onGoToMap,
  onResetGame,
  showMapButton = true,
}) {
  const progressPct = Math.round((completedCount / totalQuestions) * 100);

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-[#E8ECE9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#39A879] text-white flex items-center justify-center">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <p className="font-display font-bold text-[#263E4A] text-sm sm:text-base leading-tight">
              JEJAK ETIKA
            </p>
            <p className="text-[11px] text-[#236B50] font-medium">
              Misi Keputusan Perawat
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex-1 min-w-[160px] max-w-xs">
          <div className="flex justify-between text-xs font-semibold text-[#263E4A] mb-1">
            <span>Progres Misi</span>
            <span className="text-[#236B50]">
              {completedCount}/{totalQuestions} Tantangan ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-2 bg-[#E8ECE9] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#39A879] rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Stats & Navigation */}
        <div className="flex items-center gap-2">
          <div className="px-3 py-1.5 rounded-lg bg-[#F6F3EA] border border-[#E8ECE9] text-xs font-bold text-[#263E4A]">
            {totalScore} Poin
          </div>

          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF7E7] border border-[#E9B949]/50 text-xs font-bold text-[#263E4A]">
            <Award className="w-3.5 h-3.5 text-[#E9B949]" />
            <span>{badgesCount}/5 Lencana</span>
          </div>

          {showMapButton && (
            <button
              onClick={onGoToMap}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E8F3EE] hover:bg-[#D9ECE8] text-[#236B50] border border-[#39A879]/30 text-xs font-semibold transition cursor-pointer"
              title="Kembali ke Peta Rumah Sakit"
            >
              <Map className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Peta Rumah Sakit</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleMute}
            className={`p-2 rounded-lg transition cursor-pointer ${
              isMuted
                ? 'text-[#263E4A]/50 bg-[#E8ECE9] hover:bg-[#D4DDD7]'
                : 'text-[#236B50] hover:bg-[#E8F3EE]'
            }`}
            title={isMuted ? 'Aktifkan Efek Suara' : 'Matikan Efek Suara'}
            aria-label={isMuted ? 'Aktifkan Efek Suara' : 'Matikan Efek Suara'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onResetGame}
            className="p-2 rounded-lg text-[#263E4A]/60 hover:text-[#C94A4A] hover:bg-[#FDF2F2] transition cursor-pointer"
            title="Mulai Ulang Permainan"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
