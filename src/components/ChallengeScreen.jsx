import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckSquare,
  Crown,
  HelpCircle,
  Home,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import pengarahanBg from '../../assets/game/backgrounds/pengarahan-misi-bg.jpg';
import papanKayu from '../../assets/game/ui/papan-judul-misi.jpg';
import { LEVELS } from '../data/levels';
import { NurseMascot } from './NurseMascot';
import { SoundManager } from '../utils/SoundManager';

function getBottomHint(question) {
  switch (question.mechanic) {
    case 'secret_word':
      return 'Ketik atau pilih kata kunci etika yang tepat untuk membuka petunjuk berikutnya.';
    case 'arrange_letters':
      return 'Susun kepingan huruf secara berurutan menjadi kata kunci etika yang benar.';
    case 'find_mistake':
      return `Temukan ${question.requiredCount} kesalahan yang terjadi pada catatan kasus ini.`;
    case 'matching':
    case 'matching_with_rationale':
      return 'Pasangkan setiap kasus dengan prinsip etika keperawatan yang sesuai.';
    case 'structured_action':
      return 'Pilih alasan kesalahan sekaligus langkah tanggung jawab yang paling tepat.';
    case 'final_boss':
      return 'Penilaian puncak: lengkapi seluruh analisis etik dengan argumen yang menyeluruh.';
    default:
      return question.isAnalysis
        ? 'Analisis kasus secara cermat. Jawabanmu dinilai berdasarkan rubrik prinsip dan tindakan etik.'
        : 'Pilih satu jawaban terbaik. Setiap pilihan adalah kesempatan untuk belajar.';
  }
}

export function ChallengeScreen({
  question,
  totalScore = 0,
  completedQuestions = [],
  isMuted = false,
  onToggleMute,
  onSubmit,
  onBackToMap,
  onBackToHome,
}) {
  const levelInfo = LEVELS.find((l) => l.id === question.level);
  const isFinalBoss = question.mechanic === 'final_boss';
  const levelQuestionIds = levelInfo?.questionIds || [question.id];

  const [showClue, setShowClue] = useState(false);

  // State for various mechanics
  const [textInput, setTextInput] = useState('');
  const [selectedId, setSelectedId] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [reasonIds, setReasonIds] = useState([]);
  const [actionIds, setActionIds] = useState([]);
  const [matches, setMatches] = useState({});
  const [steps, setSteps] = useState(['', '', '']);
  const [subAnswers, setSubAnswers] = useState({});
  const [placedIndices, setPlacedIndices] = useState([]);

  useEffect(() => {
    setShowClue(false);
    setTextInput('');
    setSelectedId('');
    setSelectedIds([]);
    setReasonIds([]);
    setActionIds([]);
    setMatches({});
    setSteps(['', '', '']);
    setSubAnswers({});
    setPlacedIndices([]);
  }, [question.id]);

  const toggleMulti = (list, setList, id, maxLimit) => {
    if (list.includes(id)) {
      SoundManager.select();
      setList(list.filter((item) => item !== id));
    } else if (!maxLimit || list.length < maxLimit) {
      SoundManager.select();
      setList([...list, id]);
    }
  };

  const canSubmit = () => {
    switch (question.mechanic) {
      case 'secret_word':
        return textInput.trim().length > 0;
      case 'arrange_letters':
        return placedIndices.length === (question.letters?.length || 0);
      case 'find_violation':
      case 'who_has_right':
      case 'ethical_principle':
      case 'multiple_choice':
      case 'identify_principle_reason':
        return Boolean(selectedId);
      case 'find_mistake':
        return selectedIds.length > 0;
      case 'matching':
        return Object.keys(matches).length === question.pairs.length;
      case 'structured_action':
        return reasonIds.length > 0 && actionIds.length > 0;
      case 'priority_analysis':
      case 'decision_with_analysis':
        return Boolean(selectedId) && textInput.trim().length > 0;
      case 'case_analysis':
        return textInput.trim().length > 0;
      case 'three_step_analysis':
        return steps.some((s) => s.trim().length > 0);
      case 'matching_with_rationale':
        return Object.keys(matches).length === question.pairs.length && textInput.trim().length > 0;
      case 'multi_prompt_analysis':
      case 'final_boss':
        return question.subQuestions.every((sq) => (subAnswers[sq.id] || '').trim().length > 0);
      default:
        return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canSubmit()) return;
    SoundManager.click();

    onSubmit({
      text: textInput,
      selectedId,
      selectedIds,
      reasonIds,
      actionIds,
      matches,
      steps,
      subAnswers,
      word: placedIndices.map((idx) => question.letters[idx]).join(''),
    });
  };

  const isSingleChoice = [
    'find_violation',
    'who_has_right',
    'ethical_principle',
    'multiple_choice',
    'identify_principle_reason',
  ].includes(question.mechanic);

  const companionBubble = (
    <>
      {showClue ? (
        <div className="space-y-1 animate-fade-slide">
          <p className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#27715b]">
            Petunjuk Perawat Nadia
          </p>
          <p className="font-game font-extrabold text-[#365a3c] text-[13px] sm:text-base leading-snug">
            {question.clue}
          </p>
        </div>
      ) : (
        <p className="font-game font-extrabold text-[#365a3c] text-[13px] sm:text-[18px] leading-[1.32]">
          {question.isAnalysis
            ? '“Analisis alasan dan prinsip etik dengan cermat, ya!”'
            : '“Jangan terburu-buru. Pikirkan hak pasien sebelum memilih, ya!”'}
        </p>
      )}

      <button
        type="button"
        onClick={() => {
          const nextShow = !showClue;
          if (nextShow) SoundManager.clueCollect();
          else SoundManager.click();
          setShowClue(nextShow);
        }}
        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#ffd35c] hover:bg-[#ffda73] border-2 border-[#a76020] text-[#744014] font-game font-black text-xs transition cursor-pointer"
      >
        <Lightbulb className="w-3.5 h-3.5" />
        <span>{showClue ? 'Tutup Petunjuk' : 'Buka Petunjuk'}</span>
      </button>
    </>
  );

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-game pb-6 sm:pb-8">
      {/* Full-bleed Illustrated Hospital Interior Background */}
      <img
        src={pengarahanBg}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none ${
          isFinalBoss ? 'bg-[#12261e]/55' : 'bg-[#183d2a]/20'
        }`}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-3 sm:px-6 pt-3.5 sm:pt-7 space-y-3.5 sm:space-y-5 animate-fade-slide">
        {/* Top Bar matching Figma 04 · Tantangan etika (2-row on mobile, 3-zone on md+) */}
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
            </div>

            {/* XP Score + Mute Toggle */}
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

          {/* Room Title Pill */}
          <div
            className={`md:order-2 w-full md:flex-1 md:max-w-[620px] mx-auto rounded-[14px] sm:rounded-[16px] border-[3px] sm:border-4 px-4 sm:px-5 py-1.5 sm:py-2 text-center shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] ${
              isFinalBoss
                ? 'bg-[#1D303A] border-[#E9B949]'
                : 'bg-[#27715b] border-[#114835]'
            }`}
          >
            <p
              className={`font-game font-black text-[13px] sm:text-[21px] tracking-wide leading-snug ${
                isFinalBoss ? 'text-[#ffd35c]' : 'text-[#fff5d4]'
              }`}
            >
              {levelInfo?.roomName?.toUpperCase() || 'TANTANGAN ETIKA'}
            </p>
          </div>
        </header>

        {/* Wooden Question Progress Bar (SOAL 1 2 3 4 5) */}
        <div className="flex justify-center">
          <div className="relative inline-flex items-center justify-center gap-2.5 sm:gap-5 rounded-[22px] sm:rounded-[28px] border-4 sm:border-[5px] border-[#78401d] shadow-[0_5px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_6px_0_0_rgba(105,67,29,0.6)] px-4 sm:px-7 py-1.5 sm:py-2 overflow-hidden max-w-full">
            <img
              src={papanKayu}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <span className="relative z-10 font-game font-black text-[#fff4d8] text-[12px] sm:text-[17px] tracking-wide">
              SOAL
            </span>
            <div className="relative z-10 flex items-center gap-1.5 sm:gap-3">
              {levelQuestionIds.map((qId) => {
                const isCurrent = qId === question.id;
                const isDone = completedQuestions.includes(qId);
                return (
                  <div
                    key={qId}
                    className={`w-[30px] h-[30px] sm:w-[39px] sm:h-[39px] rounded-full border-2 sm:border-[3px] font-game font-black text-[12px] sm:text-[18px] flex items-center justify-center transition ${
                      isCurrent
                        ? 'bg-[#ffd35c] border-[#8b592c] text-[#6b4527] scale-110 shadow-xs'
                        : isDone
                        ? 'bg-[#2c7353] border-[#114835] text-[#fff5d4]'
                        : 'bg-[#fff1cb] border-[#8b592c] text-[#6b4527]'
                    }`}
                  >
                    {qId}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 2-Column Stage: Left Companion Mascot (desktop), Right Case Board + Answers */}
        <form
          onSubmit={handleSubmit}
          className="grid lg:grid-cols-12 gap-4 sm:gap-6 items-start"
        >
          {/* Desktop Left Column: Companion Bubble, Mascot & Badge */}
          <aside className="hidden lg:flex lg:col-span-3 flex-col items-center space-y-3">
            <div className="w-full max-w-[320px] bg-[#fff3d1] border-4 border-[#587d4f] rounded-[24px] shadow-[0_5px_0_0_rgba(55,99,66,0.6)] p-4 sm:p-5 text-center space-y-3">
              {companionBubble}
            </div>

            <div className="flex flex-col items-center">
              <NurseMascot
                variant="girl"
                className="h-[360px] xl:h-[410px] w-auto drop-shadow-[0_10px_12px_rgba(20,46,26,0.28)]"
              />
              <div className="-mt-2 bg-[#27715b] border-4 border-[#114835] rounded-[16px] shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-6 py-2">
                <p className="font-game font-black text-[#fff5d4] text-[18px] tracking-wide text-center">
                  PENDAMPING MISIMU
                </p>
              </div>
            </div>
          </aside>

          {/* Right Column: Wooden Case Prompt Board + Mobile Companion Strip + Answer Mechanics */}
          <section className="lg:col-span-9 space-y-3.5 sm:space-y-5">
            {/* Wooden Prompt Frame */}
            <div className="relative rounded-[20px] sm:rounded-[28px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_5px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_7px_0_0_rgba(105,67,29,0.6)] p-2 sm:p-3 overflow-hidden">
              <img
                src={papanKayu}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Inner Dark Wood Panel */}
              <div
                className={`relative z-10 rounded-[14px] sm:rounded-[20px] border-[3px] px-3.5 sm:px-9 py-4 sm:py-7 overflow-hidden ${
                  isFinalBoss ? 'border-[#E9B949]' : 'border-[#a45c29]'
                }`}
              >
                <img
                  src={papanKayu}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 pointer-events-none ${
                    isFinalBoss ? 'bg-[#182932]/88' : 'bg-[rgba(110,53,27,0.68)]'
                  }`}
                />

                <div className="relative z-10 space-y-3 sm:space-y-4 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                    {isFinalBoss && <Crown className="w-4 h-4 text-[#ffdd86]" />}
                    <span className="font-game font-black text-[#ffdd86] text-[11px] sm:text-[16px] uppercase tracking-wider leading-snug">
                      {isFinalBoss
                        ? 'PENILAIAN ETIK TERAKHIR • NOMOR 20'
                        : `${question.title} • ${question.mechanicLabel} • ${question.points} POIN`}
                    </span>
                  </div>

                  <div className="font-game font-bold text-[#fff4d7] text-[15px] sm:text-xl lg:text-[23px] leading-[1.45] whitespace-pre-line max-w-4xl mx-auto">
                    {question.prompt}
                  </div>

                  {/* Evidence Card (#3) */}
                  {question.evidenceCard && (
                    <div className="max-w-2xl mx-auto text-left bg-[#fdf2f2] border-2 border-[#c94a4a] rounded-xl p-3 sm:p-3.5 flex items-start gap-2.5 sm:gap-3">
                      <ShieldAlert className="w-5 h-5 text-[#c94a4a] shrink-0 mt-0.5" />
                      <div className="text-[12px] sm:text-sm text-[#573e26] font-bold">
                        <p className="font-black text-[#c94a4a]">{question.evidenceCard.header}</p>
                        <p className="mt-0.5">{question.evidenceCard.detail}</p>
                      </div>
                    </div>
                  )}

                  {/* Medical Record Card (#6) */}
                  {question.medicalRecord && (
                    <div className="max-w-2xl mx-auto text-left bg-[#fff3ce] border-2 border-[#c58d43] rounded-xl p-3.5 sm:p-4 space-y-1 text-[12px] sm:text-sm font-bold text-[#573e26]">
                      <p className="font-black text-[#27715b]">
                        Lembar Catatan Obat — {question.medicalRecord.patient}
                      </p>
                      <p>
                        <span className="font-black">Tercatat pada Berkas:</span>{' '}
                        {question.medicalRecord.recordedTime}
                      </p>
                      <p className="text-[#b83232]">
                        <span className="font-black">Kejadian Sebenarnya:</span>{' '}
                        {question.medicalRecord.actualTime}
                      </p>
                    </div>
                  )}

                  {/* Rubric Notice for Analysis Questions (11-20) */}
                  {question.isAnalysis && (
                    <div className="max-w-3xl mx-auto rounded-xl px-3 sm:px-4 py-2 text-[11px] sm:text-sm font-bold flex items-start sm:items-center justify-center gap-2 text-left sm:text-center bg-[#fff3ce]/15 border border-[#ffdd86]/50 text-[#ffe9ad]">
                      <HelpCircle className="w-4 h-4 shrink-0 text-[#ffdd86] mt-0.5 sm:mt-0" />
                      <span>
                        Penilaian menggunakan <strong>Rubrik Kunci Jawaban</strong>: masalah etik,
                        prinsip terkait, tindakan, dan alasan klinis.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Compact Mobile Companion Bar (visible < lg, right above answers so Clue is always 1 tap away) */}
            <div className="lg:hidden bg-[#fff3d1] border-[3px] border-[#587d4f] rounded-[18px] shadow-[0_4px_0_0_rgba(55,99,66,0.55)] p-3 flex items-center gap-3">
              <div className="bg-[#e8efcb] border border-[#a8b980] rounded-xl px-2 pt-1.5 shrink-0 flex items-end justify-center">
                <NurseMascot
                  variant="girl"
                  className="h-24 sm:h-28 w-auto drop-shadow-xs"
                />
              </div>
              <div className="flex-1 min-w-0 text-left space-y-2">
                {companionBubble}
              </div>
            </div>

            {/* ===== MECHANIC INPUTS ===== */}

            {/* Single-Choice Variants (#3, #4, #5, #7, #8) — Matches Figma A/B/C/D Cards */}
            {isSingleChoice && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {question.options.map((opt, idx) => {
                  const active = selectedId === opt.id;
                  const badgeLetter =
                    opt.id.length <= 2 ? opt.id : String.fromCharCode(65 + idx);
                  return (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => {
                        SoundManager.select();
                        setSelectedId(opt.id);
                      }}
                      className={`relative text-left rounded-[16px] sm:rounded-[20px] border-[3px] sm:border-4 p-3.5 sm:p-5 flex items-center gap-3 sm:gap-4 transition cursor-pointer overflow-hidden ${
                        active
                          ? 'bg-[#eaf8da] border-[#2c7353] shadow-[0_5px_0_0_rgba(44,115,83,0.6)] sm:shadow-[0_7px_0_0_rgba(44,115,83,0.6)] -translate-y-0.5'
                          : 'bg-[#fff0c3] hover:bg-[#fff6d6] border-[#a36b2d] shadow-[0_5px_0_0_rgba(115,71,29,0.6)] sm:shadow-[0_7px_0_0_rgba(115,71,29,0.6)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] ${
                          active ? 'bg-[#fcfff4]' : 'bg-[#fffbe9]'
                        }`}
                      />
                      <span
                        className={`w-10 h-10 sm:w-[54px] sm:h-[54px] rounded-full border-[3px] flex items-center justify-center font-game font-black text-lg sm:text-2xl shrink-0 uppercase ${
                          active
                            ? 'bg-[#2c7353] border-[#114835] text-[#fff5d4]'
                            : 'bg-[#ffd367] border-[#c88b32] text-[#794921]'
                        }`}
                      >
                        {badgeLetter}
                      </span>
                      <span
                        className={`font-game font-extrabold text-[14px] sm:text-[18px] leading-[1.35] min-w-0 ${
                          active ? 'text-[#27553f]' : 'text-[#654729]'
                        }`}
                      >
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* #1 Secret Word */}
            {question.mechanic === 'secret_word' && (
              <div className="relative bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.6)] sm:shadow-[0_7px_0_0_rgba(115,71,29,0.6)] p-4 sm:p-6 space-y-3.5 sm:space-y-4 overflow-hidden">
                <span
                  aria-hidden="true"
                  className="block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] bg-[#fffbe9]"
                />
                <label className="block font-game font-black text-[#654729] text-[14px] sm:text-base">
                  Masukkan kata kunci jawabanmu ({question.wordHint}):
                </label>
                <input
                  type="text"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Ketik jawaban di sini..."
                  className="w-full rounded-xl border-[3px] border-[#c88b32] focus:border-[#2c7353] focus:outline-none px-3.5 sm:px-4 py-2.5 sm:py-3 text-base sm:text-lg font-extrabold text-[#573e26] bg-[#fffbe9]"
                />
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span className="text-xs font-black text-[#794921]">Pilihan cepat:</span>
                  {question.quickChips.map((chip) => {
                    const isChipActive = textInput.toLowerCase() === chip.toLowerCase();
                    return (
                      <button
                        type="button"
                        key={chip}
                        onClick={() => {
                          SoundManager.select();
                          setTextInput(chip);
                        }}
                        className={`text-xs sm:text-sm font-black px-3 sm:px-3.5 py-1.5 rounded-xl border-2 cursor-pointer transition ${
                          isChipActive
                            ? 'bg-[#2c7353] border-[#114835] text-[#fff5d4]'
                            : 'bg-[#fffbe9] hover:bg-[#ffd367]/40 text-[#654729] border-[#c88b32]'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* #2 Arrange the Letters */}
            {question.mechanic === 'arrange_letters' && (
              <div className="relative bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.6)] sm:shadow-[0_7px_0_0_rgba(115,71,29,0.6)] p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-hidden">
                <span
                  aria-hidden="true"
                  className="block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] sm:h-[5px] rounded-[3px] bg-[#fffbe9]"
                />
                <div>
                  <p className="font-game font-black text-[#654729] text-[14px] sm:text-base mb-2 text-center">
                    Susunan Kata:
                  </p>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 min-h-[56px] sm:min-h-[64px] p-3 sm:p-3.5 rounded-2xl bg-[#fffbe9] border-[3px] border-dashed border-[#a36b2d] justify-center">
                    {question.letters.map((_, slotIdx) => {
                      const letterIdx = placedIndices[slotIdx];
                      const char = letterIdx !== undefined ? question.letters[letterIdx] : '';
                      return (
                        <button
                          type="button"
                          key={slotIdx}
                          onClick={() => {
                            if (letterIdx !== undefined) {
                              SoundManager.letterRemove();
                              setPlacedIndices(placedIndices.filter((_, i) => i !== slotIdx));
                            }
                          }}
                          className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl font-game font-black text-lg sm:text-2xl flex items-center justify-center transition ${
                            char
                              ? 'bg-[#2c7353] border-[3px] border-[#114835] text-[#fff5d4] shadow-[0_4px_0_0_rgba(17,72,53,0.5)] cursor-pointer hover:bg-[#236B50]'
                              : 'bg-white border-2 border-[#c88b32]/60 text-[#c88b32]/50'
                          }`}
                        >
                          {char || '_'}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <p className="text-xs sm:text-sm font-extrabold text-[#654729]">
                      Pilih kepingan huruf di bawah untuk menyusun kata:
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (placedIndices.length > 0) SoundManager.letterRemove();
                        setPlacedIndices([]);
                      }}
                      className="text-xs sm:text-sm font-black text-[#27715b] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Ulangi Susunan
                    </button>
                  </div>
                  <div className="flex justify-center gap-2 sm:gap-2.5 flex-wrap">
                    {question.letters.map((letter, idx) => {
                      const used = placedIndices.includes(idx);
                      return (
                        <button
                          type="button"
                          key={idx}
                          disabled={used}
                          onClick={() => {
                            SoundManager.letterPlace();
                            setPlacedIndices([...placedIndices, idx]);
                          }}
                          className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl font-game font-black text-lg sm:text-2xl border-[3px] transition ${
                            used
                              ? 'bg-[#e3e7d7] border-[#9eae97] text-[#8d9e88] cursor-not-allowed'
                              : 'bg-[#ffd35c] hover:bg-[#ffda73] border-[#a76020] text-[#744014] shadow-[0_4px_0_0_rgba(155,89,30,0.6)] cursor-pointer'
                          }`}
                        >
                          {letter}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* #6 Find the Mistake */}
            {question.mechanic === 'find_mistake' && (
              <div className="space-y-3">
                <p className="inline-block px-3.5 py-1 rounded-lg bg-[#fff0c3] border-2 border-[#a36b2d] text-xs sm:text-sm font-black text-[#654729] uppercase tracking-wider">
                  Pilih {question.requiredCount} kesalahan ({selectedIds.length}/
                  {question.requiredCount} dipilih):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                  {question.options.map((opt) => {
                    const active = selectedIds.includes(opt.id);
                    return (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() =>
                          toggleMulti(selectedIds, setSelectedIds, opt.id, question.requiredCount)
                        }
                        className={`relative text-left p-3.5 sm:p-4 rounded-[16px] sm:rounded-[20px] border-[3px] sm:border-4 transition flex items-center gap-3 cursor-pointer overflow-hidden ${
                          active
                            ? 'bg-[#eaf8da] border-[#2c7353] shadow-[0_5px_0_0_rgba(44,115,83,0.6)]'
                            : 'bg-[#fff0c3] hover:bg-[#fff6d6] border-[#a36b2d] shadow-[0_5px_0_0_rgba(115,71,29,0.6)]'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`block absolute top-[3px] sm:top-[4px] left-[8px] sm:left-[10px] right-[8px] sm:right-[10px] h-[4px] rounded-[3px] ${
                            active ? 'bg-[#fcfff4]' : 'bg-[#fffbe9]'
                          }`}
                        />
                        {active ? (
                          <CheckSquare className="w-5 h-5 sm:w-6 sm:h-6 text-[#2c7353] shrink-0" />
                        ) : (
                          <Square className="w-5 h-5 sm:w-6 sm:h-6 text-[#a36b2d]/60 shrink-0" />
                        )}
                        <span className="font-game font-extrabold text-[14px] sm:text-base text-[#654729]">
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* #9 & #15 Matching */}
            {(question.mechanic === 'matching' ||
              question.mechanic === 'matching_with_rationale') && (
              <div className="space-y-3.5 sm:space-y-4">
                <div className="space-y-2.5 sm:space-y-3">
                  {question.pairs.map((pair) => (
                    <div
                      key={pair.id}
                      className="relative p-3.5 sm:p-4 rounded-[16px] sm:rounded-[18px] border-[3px] sm:border-4 border-[#a36b2d] bg-[#fff0c3] shadow-[0_4px_0_0_rgba(115,71,29,0.5)] sm:shadow-[0_5px_0_0_rgba(115,71,29,0.5)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3"
                    >
                      <p className="font-game font-extrabold text-[14px] sm:text-base text-[#654729]">
                        {pair.left}
                      </p>
                      <select
                        value={matches[pair.id] || ''}
                        onChange={(e) => {
                          SoundManager.select();
                          setMatches({ ...matches, [pair.id]: e.target.value });
                        }}
                        className="w-full sm:w-60 rounded-xl border-[3px] border-[#32634c] bg-[#eaf8da] px-3 py-2 text-[14px] font-black text-[#27553f] focus:outline-none shrink-0 cursor-pointer"
                      >
                        <option value="">-- Pilih Prinsip Etik --</option>
                        {question.rightOptions.map((ro) => (
                          <option key={ro.id} value={ro.id}>
                            {ro.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                {question.mechanic === 'matching_with_rationale' && (
                  <div className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.55)] p-4 sm:p-5 space-y-2">
                    <label className="block font-game font-black text-[14px] sm:text-base text-[#654729]">
                      {question.rationaleLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      placeholder={question.rationalePlaceholder}
                      className="w-full rounded-xl border-[3px] border-[#c88b32] focus:border-[#2c7353] focus:outline-none p-3 sm:p-3.5 text-[15px] sm:text-base font-bold text-[#573e26] bg-[#fffbe9]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* #10 Structured Action */}
            {question.mechanic === 'structured_action' && (
              <div className="space-y-4 sm:space-y-5">
                <div className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.55)] p-3.5 sm:p-5 space-y-2.5 sm:space-y-3">
                  <p className="font-game font-black text-[14px] sm:text-base text-[#654729]">
                    {question.reasonsPrompt} ({reasonIds.length}/2)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {question.reasonOptions.map((opt) => {
                      const active = reasonIds.includes(opt.id);
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => toggleMulti(reasonIds, setReasonIds, opt.id, 2)}
                          className={`text-left p-3 sm:p-3.5 rounded-xl border-[3px] transition flex items-start gap-2.5 cursor-pointer ${
                            active
                              ? 'bg-[#eaf8da] border-[#2c7353] text-[#27553f]'
                              : 'bg-[#fffbe9] border-[#c88b32] text-[#654729] hover:bg-white'
                          }`}
                        >
                          {active ? (
                            <CheckSquare className="w-4 h-4 text-[#2c7353] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#a36b2d]/60 shrink-0 mt-0.5" />
                          )}
                          <span className="font-game font-extrabold text-[13px] sm:text-sm">
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.55)] p-3.5 sm:p-5 space-y-2.5 sm:space-y-3">
                  <p className="font-game font-black text-[14px] sm:text-base text-[#654729]">
                    {question.actionsPrompt} ({actionIds.length}/3)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {question.actionOptions.map((opt) => {
                      const active = actionIds.includes(opt.id);
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => toggleMulti(actionIds, setActionIds, opt.id, 3)}
                          className={`text-left p-3 sm:p-3.5 rounded-xl border-[3px] transition flex items-start gap-2.5 cursor-pointer ${
                            active
                              ? 'bg-[#eaf8da] border-[#2c7353] text-[#27553f]'
                              : 'bg-[#fffbe9] border-[#c88b32] text-[#654729] hover:bg-white'
                          }`}
                        >
                          {active ? (
                            <CheckSquare className="w-4 h-4 text-[#2c7353] shrink-0 mt-0.5" />
                          ) : (
                            <Square className="w-4 h-4 text-[#a36b2d]/60 shrink-0 mt-0.5" />
                          )}
                          <span className="font-game font-extrabold text-[13px] sm:text-sm">
                            {opt.text}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* #11 & #13 Priority / Decision + Analysis */}
            {(question.mechanic === 'priority_analysis' ||
              question.mechanic === 'decision_with_analysis') && (
              <div className="space-y-3.5 sm:space-y-4">
                <div className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.55)] p-3.5 sm:p-5 space-y-2.5">
                  <p className="font-game font-black text-[14px] sm:text-base text-[#654729]">
                    {question.selectionLabel}
                  </p>
                  <div className="grid gap-2.5">
                    {question.selectionOptions.map((opt) => {
                      const active = selectedId === opt.id;
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => {
                            SoundManager.select();
                            setSelectedId(opt.id);
                          }}
                          className={`text-left p-3 sm:p-3.5 rounded-xl border-[3px] font-game font-extrabold text-[13px] sm:text-sm transition cursor-pointer ${
                            active
                              ? 'bg-[#eaf8da] border-[#2c7353] text-[#27553f]'
                              : 'bg-[#fffbe9] border-[#c88b32] text-[#654729] hover:bg-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.55)] p-3.5 sm:p-5 space-y-2">
                  <label className="block font-game font-black text-[14px] sm:text-base text-[#654729]">
                    {question.analysisLabel}
                  </label>
                  <textarea
                    rows={4}
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder={question.analysisPlaceholder}
                    className="w-full rounded-xl border-[3px] border-[#c88b32] focus:border-[#2c7353] focus:outline-none p-3 sm:p-3.5 text-[15px] sm:text-base font-bold text-[#573e26] bg-[#fffbe9]"
                  />
                </div>
              </div>
            )}

            {/* #12, #17, #18 Case Analysis */}
            {question.mechanic === 'case_analysis' && (
              <div className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[18px] sm:rounded-[20px] shadow-[0_5px_0_0_rgba(115,71,29,0.55)] p-4 sm:p-5 space-y-2">
                <label className="block font-game font-black text-[14px] sm:text-base text-[#654729]">
                  Analisis Keputusan & Prinsip Etik:
                </label>
                <textarea
                  rows={5}
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={question.analysisPlaceholder}
                  className="w-full rounded-xl border-[3px] border-[#c88b32] focus:border-[#2c7353] focus:outline-none p-3.5 sm:p-4 text-[15px] sm:text-base font-bold text-[#573e26] bg-[#fffbe9]"
                />
              </div>
            )}

            {/* #14 Three-Step Analysis */}
            {question.mechanic === 'three_step_analysis' && (
              <div className="space-y-3 sm:space-y-3.5">
                {question.stepLabels.map((lbl, idx) => (
                  <div
                    key={idx}
                    className="bg-[#fff0c3] border-[3px] sm:border-4 border-[#a36b2d] rounded-[16px] sm:rounded-[18px] shadow-[0_4px_0_0_rgba(115,71,29,0.5)] p-3.5 sm:p-4 space-y-2"
                  >
                    <label className="block font-game font-black text-[14px] sm:text-base text-[#654729]">
                      {lbl}
                    </label>
                    <textarea
                      rows={2}
                      value={steps[idx]}
                      onChange={(e) => {
                        const next = [...steps];
                        next[idx] = e.target.value;
                        setSteps(next);
                      }}
                      placeholder={question.stepPlaceholders[idx]}
                      className="w-full rounded-xl border-[3px] border-[#c88b32] focus:border-[#2c7353] focus:outline-none p-3 text-[15px] sm:text-base font-bold text-[#573e26] bg-[#fffbe9]"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* #16, #19 Multi-Prompt & #20 Final Boss */}
            {(question.mechanic === 'multi_prompt_analysis' ||
              question.mechanic === 'final_boss') && (
              <div className="space-y-3 sm:space-y-3.5">
                {question.subQuestions.map((sq) => (
                  <div
                    key={sq.id}
                    className={`rounded-[16px] sm:rounded-[18px] p-3.5 sm:p-4 border-[3px] sm:border-4 space-y-2 ${
                      isFinalBoss
                        ? 'bg-[#1D303A] border-[#E9B949] shadow-[0_4px_0_0_rgba(155,89,30,0.45)]'
                        : 'bg-[#fff0c3] border-[#a36b2d] shadow-[0_4px_0_0_rgba(115,71,29,0.5)]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        className={`font-game text-[14px] sm:text-base font-black ${
                          isFinalBoss ? 'text-[#ffd35c]' : 'text-[#654729]'
                        }`}
                      >
                        {sq.label}
                      </label>
                      <span
                        className={`text-[11px] font-black px-2.5 py-0.5 rounded-lg shrink-0 ${
                          isFinalBoss
                            ? 'bg-[#ffd35c] text-[#744014]'
                            : 'bg-[#27715b] text-[#fff5d4]'
                        }`}
                      >
                        Maks {sq.maxPoints} poin
                      </span>
                    </div>
                    <textarea
                      rows={isFinalBoss ? 3 : 2}
                      value={subAnswers[sq.id] || ''}
                      onChange={(e) =>
                        setSubAnswers({ ...subAnswers, [sq.id]: e.target.value })
                      }
                      placeholder={sq.placeholder}
                      className={`w-full rounded-xl border-[3px] p-3 text-[15px] sm:text-base font-bold focus:outline-none ${
                        isFinalBoss
                          ? 'bg-[#263E4A] border-[#E9B949]/60 text-white placeholder:text-white/45 focus:border-[#ffd35c]'
                          : 'bg-[#fffbe9] border-[#c88b32] text-[#573e26] focus:border-[#2c7353]'
                      }`}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Submit Button & Bottom Encouragement Ribbon (Button first on mobile) */}
            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4 pt-1">
              <div className="w-full sm:flex-1 bg-[#275d43] border-2 border-[#173f2e] rounded-[12px] px-3.5 sm:px-4 py-2 sm:py-2.5 text-center sm:text-left">
                <p className="font-game font-extrabold text-[#fffbe8] text-[12px] sm:text-[16px] leading-snug">
                  {getBottomHint(question)}
                </p>
              </div>

              <button
                type="submit"
                disabled={!canSubmit()}
                className={`relative w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-[16px] sm:rounded-[18px] border-[3px] sm:border-4 font-game font-black text-[15px] sm:text-lg transition overflow-hidden ${
                  !canSubmit()
                    ? 'bg-[#e3e7d7] border-[#9eae97] text-[#73836d] cursor-not-allowed'
                    : 'bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[2px] border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.65)] sm:shadow-[0_7px_0_0_rgba(155,89,30,0.65)] text-[#744014] cursor-pointer'
                }`}
              >
                {canSubmit() && (
                  <span
                    aria-hidden="true"
                    className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
                  />
                )}
                <Check className="relative w-5 h-5 stroke-[2.8]" />
                <span className="relative">KONFIRMASI JAWABAN</span>
              </button>
            </div>
          </section>
        </form>
      </div>
    </div>
  );
}
