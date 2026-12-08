import React, { useEffect } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  KeyRound,
  Lightbulb,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import pengarahanBg from '../../assets/game/backgrounds/pengarahan-misi-bg.jpg';
import papanKayu from '../../assets/game/ui/papan-judul-misi.jpg';
import { LEVELS } from '../data/levels';
import { NurseMascot } from './NurseMascot';
import { EffectsOverlay } from './EffectsOverlay';
import { SoundManager } from '../utils/SoundManager';

export function FeedbackScreen({
  question,
  result,
  isMuted = false,
  onToggleMute,
  onRetry,
  onContinue,
  onBackToMap,
  onBackToHome,
}) {
  const levelInfo = LEVELS.find((l) => l.id === question.level);
  const isCorrect = result.status === 'correct';
  const isPartial = result.status === 'partial';
  const isWrong = result.status === 'wrong';

  useEffect(() => {
    if (isCorrect) {
      SoundManager.correct();
    } else if (isPartial) {
      SoundManager.partial();
    } else {
      SoundManager.wrong();
    }
  }, [question.id, result.status, isCorrect, isPartial]);

  const statusPillClass = isCorrect
    ? 'bg-[#27715b] border-[#114835] text-[#fff5d4]'
    : isPartial
    ? 'bg-[#ffd35c] border-[#a76020] text-[#744014]'
    : 'bg-[#b83b3b] border-[#6e1c1c] text-[#fff5d4]';

  const statusBadgeText = isCorrect
    ? 'KEPUTUSAN TEPAT!'
    : isPartial
    ? 'JAWABAN BELUM LENGKAP'
    : 'JAWABAN BELUM TEPAT';

  const headlineText = isCorrect
    ? 'Hebat! Keputusanmu menjaga hak pasien.'
    : isPartial
    ? 'Hampir tepat! Lengkapi analisismu.'
    : 'Belum tepat, mari tinjau kembali.';

  const headlineColor = isCorrect
    ? 'text-[#2f6d48]'
    : isPartial
    ? 'text-[#8a5418]'
    : 'text-[#9e2f2f]';

  const mascotSpeech = isCorrect
    ? '“Kamu sudah melindungi hak pasien!”'
    : isPartial
    ? '“Sedikit lagi! Perhatikan poin yang masih kurang, ya.”'
    : '“Jangan menyerah! Pelajari pembahasannya lalu coba lagi.”';

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-game pb-6 sm:pb-8">
      <EffectsOverlay active={isCorrect} />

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

      <div className="relative z-10 max-w-[1380px] mx-auto px-3 sm:px-6 pt-3.5 sm:pt-7 space-y-4 sm:space-y-6 animate-fade-slide">
        {/* Top Bar matching Figma 05 · Jawaban tepat (2-row on mobile, 3-zone on md+) */}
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
                  +{result.score} XP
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

          <div className="md:order-2 w-full md:flex-1 md:max-w-[620px] mx-auto bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[14px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-4 sm:px-5 py-1.5 sm:py-2 text-center">
            <p className="font-game font-black text-[#fff5d4] text-[13px] sm:text-[21px] tracking-wide leading-snug">
              {levelInfo?.roomName?.toUpperCase() || 'UMPAN BALIK TANTANGAN'}
            </p>
          </div>
        </header>

        {/* Main 2-Column Feedback Composition */}
        <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 items-end pt-1">
          {/* Desktop Left Column: Mascot Message, Perawat Raka, Nameplate */}
          <aside className="hidden lg:flex lg:col-span-3 flex-col items-center space-y-2">
            <div className="w-full max-w-[312px] bg-[#fff4d7] border-4 border-[#668653] rounded-[24px] shadow-[0_5px_0_0_rgba(62,96,59,0.6)] px-5 py-4 text-center">
              <p className="font-game font-extrabold text-[#3b5d3e] text-[20px] leading-[1.3]">
                {mascotSpeech}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <NurseMascot
                variant="man"
                className="h-[390px] xl:h-[440px] w-auto drop-shadow-[0_10px_12px_rgba(20,46,26,0.28)]"
              />
              <div className="-mt-2 bg-[#27715b] border-4 border-[#114835] rounded-[16px] shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-7 py-2">
                <p className="font-game font-black text-[#fff5d4] text-[20px] tracking-wide text-center">
                  PERAWAT RAKA
                </p>
              </div>
            </div>
          </aside>

          {/* Right Column: Overlapping Status Pill + Wooden Parchment Feedback Board */}
          <section className="lg:col-span-9 space-y-3.5 sm:space-y-4">
            <div className="relative pt-5 sm:pt-7">
              {/* Overlapping Status Banner (KEPUTUSAN TEPAT!) */}
              <div className="relative z-20 flex justify-center -mb-5 sm:-mb-7 px-3">
                <div
                  className={`inline-flex items-center justify-center gap-2 sm:gap-2.5 max-w-[92%] sm:min-w-[420px] rounded-[14px] sm:rounded-[16px] border-[3px] sm:border-4 shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-4 sm:px-7 py-2 sm:py-3 ${statusPillClass}`}
                >
                  {isCorrect && <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />}
                  {isPartial && <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />}
                  {isWrong && <XCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />}
                  <span className="font-game font-black text-[13px] sm:text-[22px] tracking-wide text-center">
                    {statusBadgeText}
                  </span>
                </div>
              </div>

              {/* Wooden Board Container */}
              <div
                className={`relative rounded-[20px] sm:rounded-[28px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_5px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_7px_0_0_rgba(105,67,29,0.6)] p-2 sm:p-4 overflow-hidden ${
                  isCorrect ? 'animate-correct-pulse' : ''
                }`}
              >
                <img
                  src={papanKayu}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />

                {/* Parchment Card */}
                <div className="relative z-10 bg-[#fff1cc] border-[3px] border-[#b47b36] rounded-[15px] sm:rounded-[21px] px-3.5 sm:px-9 pt-8 sm:pt-10 pb-5 sm:pb-7 space-y-4 sm:space-y-5">
                  <div className="text-center space-y-1.5 sm:space-y-2">
                    <p className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#785124]">
                      Pertanyaan {question.id} — {question.title} • +{result.score}/{result.maxScore} Poin
                    </p>
                    <h1
                      className={`font-game font-black text-[22px] sm:text-3xl lg:text-[40px] leading-[1.2] ${headlineColor}`}
                    >
                      {headlineText}
                    </h1>
                    <p className="font-game font-bold text-[#6b4c2c] text-[14px] sm:text-[20px] max-w-3xl mx-auto leading-snug">
                      {result.summaryMessage}
                    </p>
                  </div>

                  {/* Compact Mobile Mascot Feedback Strip */}
                  <div className="lg:hidden bg-[#fff8e4] border-2 border-[#668653] rounded-2xl p-3 flex items-center gap-3">
                    <NurseMascot variant="man" className="h-16 sm:h-20 w-auto shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-black uppercase tracking-wider text-[#27715b]">
                        Perawat Raka
                      </p>
                      <p className="font-game font-extrabold text-[#3b5d3e] text-[13px] sm:text-base leading-snug">
                        {mascotSpeech}
                      </p>
                    </div>
                  </div>

                  {/* Rubric Breakdown (for Analysis Questions 11-20) */}
                  {result.breakdown && result.breakdown.length > 0 && (
                    <div className="space-y-2">
                      <h2 className="font-game font-black text-[#35613d] text-xs sm:text-sm uppercase tracking-wider">
                        Rincian Penilaian Rubrik
                      </h2>
                      <div className="space-y-2">
                        {result.breakdown.map((item, idx) => (
                          <div
                            key={idx}
                            className={`rounded-xl sm:rounded-2xl border-2 p-3 sm:p-3.5 text-xs sm:text-sm ${
                              item.met
                                ? 'bg-[#e3ebc6] border-[#a6ba7f]'
                                : item.earned > 0
                                ? 'bg-[#fff6d8] border-[#c88b32]'
                                : 'bg-[#fdf2f2] border-[#c94a4a]/40'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 font-black text-[#573e26]">
                              <span>{item.label}</span>
                              <span className="shrink-0">
                                {item.earned}/{item.max} poin
                              </span>
                            </div>
                            {!item.met && item.missingConcepts.length > 0 && (
                              <ul className="mt-1.5 space-y-0.5 text-xs font-bold text-[#5b4628]/85 list-disc list-inside">
                                {item.missingConcepts.map((mc, i) => (
                                  <li key={i}>{mc}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Missing Hints for Partial */}
                  {isPartial && result.missingHints && result.missingHints.length > 0 && (
                    <div className="bg-[#fff6d8] border-2 border-[#c88b32] rounded-[14px] sm:rounded-[17px] p-3.5 sm:p-4 space-y-1.5">
                      <div className="flex items-center gap-2 font-black text-[#744014] text-xs sm:text-sm">
                        <Lightbulb className="w-4 h-4 text-[#a76020] shrink-0" />
                        <span>Petunjuk Tambahan untuk Melengkapi:</span>
                      </div>
                      <ul className="text-xs sm:text-sm font-bold text-[#5b4628] list-disc list-inside space-y-1">
                        {result.missingHints.map((hint, i) => (
                          <li key={i}>{hint}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Explanation & Reference Answer Key */}
                  {(isCorrect || isWrong) && (
                    <div className="bg-[#e3ebc6] border-2 border-[#a6ba7f] rounded-[14px] sm:rounded-[17px] p-3.5 sm:p-5 space-y-2.5 sm:space-y-3">
                      <p className="font-game font-black text-[#35613d] text-xs sm:text-[16px] uppercase tracking-wider">
                        {isCorrect
                          ? 'MENGAPA KEPUTUSAN INI TEPAT?'
                          : 'PEMBAHASAN KASUS & KUNCI REFERENSI'}
                      </p>
                      <p className="font-game font-bold text-[#5b4628] text-[13px] sm:text-[19px] leading-[1.42]">
                        {question.explanation}
                      </p>
                      <div className="pt-2 border-t border-[#a6ba7f]/60">
                        <p className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#35613d]">
                          Kunci Jawaban Referensi:
                        </p>
                        <p className="text-[12px] sm:text-sm font-bold text-[#5b4628] whitespace-pre-line leading-relaxed mt-1">
                          {question.answerKeyText}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Unlocked Clue on Correct */}
                  {isCorrect && (
                    <div className="bg-[#fff6d8] border-2 border-[#c88b32] rounded-[14px] sm:rounded-[17px] p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3 animate-unlock-scale">
                      <KeyRound className="w-5 h-5 text-[#a76020] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#785124]">
                          Petunjuk Misi Diperoleh
                        </p>
                        <p className="text-[13px] sm:text-base font-bold text-[#573e26] mt-0.5">
                          {question.nextClue}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Ethical Principles Line */}
                  <p className="font-game font-black text-[#4f6841] text-[11px] sm:text-[16px] text-center tracking-wide uppercase leading-snug">
                    PRINSIP ETIKA &nbsp;/&nbsp; {question.principles.join(' & ')}
                  </p>

                  {/* Action Buttons matching Figma */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-1">
                    {isCorrect ? (
                      <>
                        <button
                          type="button"
                          onClick={onContinue}
                          className="relative flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-[15px] sm:rounded-[18px] bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[2px] border-[3px] sm:border-4 border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.6)] sm:shadow-[0_7px_0_0_rgba(155,89,30,0.6)] text-[#744014] font-game font-black text-[15px] sm:text-[20px] transition cursor-pointer overflow-hidden"
                        >
                          <span
                            aria-hidden="true"
                            className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
                          />
                          <span className="relative">LANJUTKAN MISI</span>
                          <ArrowRight className="relative w-5 h-5 stroke-[2.8]" />
                        </button>

                        <button
                          type="button"
                          onClick={onRetry}
                          className="relative flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-[15px] sm:rounded-[18px] bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[2px] border-[3px] sm:border-4 border-[#32634c] shadow-[0_5px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_7px_0_0_rgba(52,106,80,0.6)] text-[#27553f] font-game font-black text-[15px] sm:text-[20px] transition cursor-pointer overflow-hidden"
                        >
                          <span
                            aria-hidden="true"
                            className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#fcfff4]"
                          />
                          <RotateCcw className="relative w-5 h-5 stroke-[2.6]" />
                          <span className="relative">ULANGI TANTANGAN</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={onRetry}
                          className="relative flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-[15px] sm:rounded-[18px] bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[2px] border-[3px] sm:border-4 border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.6)] sm:shadow-[0_7px_0_0_rgba(155,89,30,0.6)] text-[#744014] font-game font-black text-[15px] sm:text-[20px] transition cursor-pointer overflow-hidden"
                        >
                          <span
                            aria-hidden="true"
                            className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
                          />
                          <RotateCcw className="relative w-5 h-5 stroke-[2.6]" />
                          <span className="relative">COBA KEMBALI</span>
                        </button>

                        {onBackToMap && (
                          <button
                            type="button"
                            onClick={onBackToMap}
                            className="relative flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-[15px] sm:rounded-[18px] bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[2px] border-[3px] sm:border-4 border-[#32634c] shadow-[0_5px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_7px_0_0_rgba(52,106,80,0.6)] text-[#27553f] font-game font-black text-[15px] sm:text-[20px] transition cursor-pointer overflow-hidden"
                          >
                            <span
                              aria-hidden="true"
                              className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#fcfff4]"
                            />
                            <ArrowLeft className="relative w-5 h-5 stroke-[2.6]" />
                            <span className="relative">KEMBALI KE PETA</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Encouragement Ribbon */}
            <div className="bg-[#275d43] border-2 border-[#173f2e] rounded-[12px] px-3.5 sm:px-4 py-2 sm:py-2.5 text-center">
              <p className="font-game font-extrabold text-[#fff9e8] text-[12px] sm:text-[18px] leading-snug">
                {isCorrect
                  ? 'Satu keputusan baik, satu langkah menjadi perawat hebat.'
                  : 'Kesalahan adalah bagian dari belajar. Tinjau prinsip etika lalu coba kembali.'}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
