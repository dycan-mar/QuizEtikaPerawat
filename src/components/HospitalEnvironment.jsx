import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  ChevronRight,
  Home,
  KeyRound,
  Lock,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import berandaBg from '../../assets/game/backgrounds/beranda-hospital-bg.jpg';
import papanKayu from '../../assets/game/ui/papan-judul-misi.jpg';
import { LEVELS } from '../data/levels';
import { QUESTIONS, getQuestionById } from '../data/questions';
import { InteractiveRoomScene } from './InteractiveRoomScene';
import { SoundManager } from '../utils/SoundManager';

function RoomFloorCard({
  lvl,
  unlocked,
  completed,
  isSelected,
  completedQuestions,
  onSelectRoom,
  onDirectQuestion,
}) {
  const doneCount = lvl.questionIds.filter((qId) =>
    completedQuestions.includes(qId)
  ).length;

  const firstPendingQId = lvl.questionIds.find(
    (qId) => !completedQuestions.includes(qId)
  );

  const cardBg = !unlocked
    ? 'bg-[#e3e7d7] border-[3px] border-[#8f9d88] shadow-[0_5px_0_0_rgba(154,162,139,0.6)]'
    : isSelected
    ? 'bg-[#fff7de] border-[5px] border-[#3d7955] shadow-[0_5px_0_0_rgba(66,107,54,0.6)]'
    : 'bg-[#f6f8e8] border-4 border-[#4d8762] shadow-[0_5px_0_0_rgba(66,107,54,0.45)] hover:bg-[#fff7de]';

  const headerBg = !unlocked ? 'bg-[#8d9e88]' : 'bg-[#2c7353]';

  return (
    <div
      role="button"
      tabIndex={unlocked ? 0 : -1}
      onClick={() => {
        if (!unlocked) return;
        SoundManager.click();
        onSelectRoom(lvl.id);
      }}
      onKeyDown={(e) => {
        if (!unlocked) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          SoundManager.click();
          onSelectRoom(lvl.id);
        }
      }}
      className={`rounded-[16px] sm:rounded-[20px] p-2 sm:p-2.5 flex flex-col justify-between gap-2.5 sm:gap-3 transition-all ${cardBg} ${
        unlocked ? 'cursor-pointer' : 'cursor-not-allowed'
      }`}
    >
      {/* Room Nameplate */}
      <div className={`rounded-[10px] sm:rounded-[11px] px-2.5 sm:px-3 py-2 sm:py-2.5 text-center ${headerBg}`}>
        <p className="font-game font-black text-[#fffbe5] text-[13px] sm:text-[17px] leading-snug">
          {lvl.id}. {lvl.roomName}
        </p>
      </div>

      {/* Illustrated 2D Furniture Interior Footprint (Bed + Desk) */}
      <div className="px-1.5 sm:px-2 py-0.5 sm:py-1 flex items-center justify-between gap-2.5 sm:gap-3">
        {/* Patient Bed Top-Down Illustration */}
        <div
          className={`w-[44%] h-[46px] sm:h-[58px] rounded-[7px] border-2 p-1 sm:p-1.5 flex items-center gap-1 sm:gap-1.5 ${
            !unlocked
              ? 'bg-[#f9f8e8] border-[#9ca995]'
              : 'bg-[#f9f8e8] border-[#607d5e]'
          }`}
        >
          <div
            className={`w-6 h-full rounded-[5px] ${
              !unlocked ? 'bg-[#b7c6b2]' : 'bg-[#aad4bc]'
            }`}
          />
          <div
            className={`flex-1 h-full rounded-[5px] ${
              !unlocked ? 'bg-[#b7c6b2]' : 'bg-[#aad4bc]'
            }`}
          />
        </div>

        {/* Desk / Counter Illustration */}
        <div
          className={`w-[48%] h-[36px] sm:h-[44px] rounded-[8px] border-2 flex items-center justify-center ${
            !unlocked
              ? 'bg-[#b7c6b2] border-[#8b9d7e]'
              : 'bg-[#aad4bc] border-[#8b9d7e]'
          }`}
        >
          {lvl.id === 3 && (
            <span
              className={`font-game font-black text-base ${
                !unlocked ? 'text-[#4c6e51]' : 'text-[#24593d]'
              }`}
            >
              IGD
            </span>
          )}
        </div>
      </div>

      {lvl.id === 5 && (
        <p
          className={`font-game font-black text-xs text-center tracking-wide -mt-1 ${
            !unlocked ? 'text-[#60775a]' : 'text-[#31593d]'
          }`}
        >
          PENILAIAN ETIK TERAKHIR
        </p>
      )}

      {/* Question Number Markers + Room Status Pill */}
      <div className="px-1 sm:px-1.5 pb-1 flex items-center justify-between gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
          {lvl.questionIds.map((qId, idx) => {
            const qDone = completedQuestions.includes(qId);
            const isNextOpen = unlocked && qId === firstPendingQId;
            const prevQId = idx > 0 ? lvl.questionIds[idx - 1] : null;
            const canOpen =
              unlocked && (!prevQId || completedQuestions.includes(prevQId) || qDone);

            let circleStyle =
              'bg-[#d2dbcd] border-[#9eae97] text-[#73836d] cursor-not-allowed';
            if (unlocked) {
              if (qDone) {
                circleStyle =
                  'bg-[#2c7353] border-[#114835] text-[#fff5d4] hover:scale-105 cursor-pointer';
              } else if (isNextOpen) {
                circleStyle =
                  'bg-[#ffd35c] border-[#8a6537] text-[#604221] hover:scale-105 cursor-pointer';
              } else if (canOpen) {
                circleStyle =
                  'bg-[#fffdf0] border-[#8a6537] text-[#604221] hover:scale-105 cursor-pointer';
              } else {
                circleStyle =
                  'bg-[#fffdf0] border-[#8a6537]/60 text-[#604221]/60 cursor-not-allowed';
              }
            }

            return (
              <button
                key={qId}
                type="button"
                disabled={!canOpen}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!canOpen) return;
                  SoundManager.click();
                  onSelectRoom(lvl.id);
                  onDirectQuestion(qId);
                }}
                title={
                  !unlocked
                    ? 'Ruangan masih terkunci'
                    : qDone
                    ? `Ulangi Tantangan #${qId}`
                    : canOpen
                    ? `Buka Tantangan #${qId}`
                    : 'Selesaikan tantangan sebelumnya'
                }
                className={`w-[30px] h-[30px] sm:w-[34px] sm:h-[34px] rounded-full border-2 font-game font-black text-[12px] sm:text-sm flex items-center justify-center transition ${circleStyle}`}
              >
                {qId}
              </button>
            );
          })}
        </div>

        <span
          className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-[9px] sm:rounded-[10px] font-game font-black text-[11px] sm:text-[13px] shrink-0 ${
            !unlocked
              ? 'bg-[#c3cebd] text-[#60735b]'
              : completed
              ? 'bg-[#2c7353] text-[#fff5d4]'
              : 'bg-[#f6c653] text-[#785124]'
          }`}
        >
          {!unlocked ? 'Terkunci' : completed ? 'Selesai' : `${doneCount}/${lvl.questionIds.length}`}
        </span>
      </div>
    </div>
  );
}

export function HospitalEnvironment({
  unlockedLevel,
  completedQuestions,
  questionScores,
  unlockedBadges,
  collectedClues,
  justUnlockedLevel,
  isMuted = false,
  onToggleMute,
  onResetGame,
  onBackToHome,
  onDismissUnlockBanner,
  onSelectQuestion,
}) {
  const [selectedLevelId, setSelectedLevelId] = useState(unlockedLevel);
  const activeLevel = LEVELS.find((l) => l.id === selectedLevelId) || LEVELS[0];

  useEffect(() => {
    setSelectedLevelId(unlockedLevel);
  }, [unlockedLevel]);

  useEffect(() => {
    if (justUnlockedLevel) {
      SoundManager.unlock();
    }
  }, [justUnlockedLevel]);

  const isLevelCompleted = (lvl) =>
    lvl.questionIds.every((qId) => completedQuestions.includes(qId));

  const nextAvailableQuestionId =
    activeLevel.questionIds.find((qId) => !completedQuestions.includes(qId)) ||
    activeLevel.questionIds[0];

  const handleSelectRoom = (lvlId) => {
    setSelectedLevelId(lvlId);
  };

  const topRooms = LEVELS.slice(0, 3);
  const bottomRooms = LEVELS.slice(3, 5);

  const bottomHint =
    completedQuestions.length === 0
      ? 'Mulai dari Ruang Orientasi Etika. Ruangan berikutnya terbuka secara bertahap.'
      : `Sedang meninjau ${activeLevel.roomName}. Klik objek di bawah atau nomor tantangan untuk memulai.`;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden font-game pb-12">
      {/* Full-bleed Illustrated Hospital Background */}
      <img
        src={berandaBg}
        alt=""
        aria-hidden="true"
        className="fixed inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-[#1e5234]/20 pointer-events-none"
      />

      <div className="relative z-10 max-w-[1380px] mx-auto px-3 sm:px-6 pt-3.5 sm:pt-7 space-y-4 sm:space-y-6 animate-fade-slide">
        {/* Top Bar matching Figma 03 · Peta Rumah Sakit Sejahtera (Clean 2-row on mobile, 3-zone on md+) */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center justify-between gap-2 md:contents">
            <button
              type="button"
              onClick={onBackToHome}
              className="md:order-1 relative inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#eaf8da] hover:bg-[#f2fce6] active:translate-y-[2px] active:shadow-[0_4px_0_0_rgba(52,106,80,0.6)] border-[3px] sm:border-4 border-[#32634c] rounded-[14px] sm:rounded-[18px] shadow-[0_5px_0_0_rgba(52,106,80,0.6)] sm:shadow-[0_7px_0_0_rgba(52,106,80,0.6)] px-3.5 sm:px-7 py-2 sm:py-2.5 transition cursor-pointer overflow-hidden shrink-0"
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

            {/* Right Status Cluster: X / 20 SELESAI + Mute + Reset */}
            <div className="md:order-3 flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="bg-[#27715b] border-[3px] sm:border-4 border-[#114835] rounded-[13px] sm:rounded-[16px] shadow-[0_4px_0_0_rgba(21,63,44,0.6)] sm:shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-3 sm:px-6 py-1.5 sm:py-2">
                <p className="font-game font-black text-[#fff5d4] text-[12px] sm:text-[20px] whitespace-nowrap">
                  {completedQuestions.length} / {QUESTIONS.length} SELESAI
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

              {onResetGame && (
                <button
                  type="button"
                  onClick={onResetGame}
                  className="p-2 sm:p-2.5 rounded-[12px] sm:rounded-[14px] bg-[#fff3ce] hover:bg-[#ffe9aa] border-[3px] border-[#c58d43] shadow-[0_3px_0_0_rgba(155,108,44,0.5)] sm:shadow-[0_4px_0_0_rgba(155,108,44,0.5)] text-[#744014] transition cursor-pointer"
                  title="Mulai Ulang Permainan"
                  aria-label="Mulai Ulang Permainan"
                >
                  <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Wooden Title Banner: PETA RUMAH SAKIT */}
          <div className="md:order-2 relative w-full md:flex-1 md:max-w-[680px] mx-auto rounded-[18px] sm:rounded-[26px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_5px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_7px_0_0_rgba(105,67,29,0.6)] overflow-hidden py-2 sm:py-3.5 px-4 sm:px-6 text-center">
            <img
              src={papanKayu}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <h1 className="relative z-10 font-game font-black text-[#fff4d8] text-[18px] sm:text-3xl lg:text-[36px] tracking-wide drop-shadow-[0_2px_2px_rgba(72,35,12,0.75)]">
              PETA RUMAH SAKIT
            </h1>
          </div>
        </header>

        {/* Unlock Notification Banner */}
        {justUnlockedLevel && (
          <div className="bg-[#fff3ce] border-4 border-[#c58d43] rounded-[20px] shadow-[0_5px_0_0_rgba(155,108,44,0.5)] p-4 flex items-center justify-between gap-4 animate-unlock-scale">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#ffd35c] border-2 border-[#a76020] text-[#744014] flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider text-[#785124]">
                  Ruangan Baru Terbuka
                </p>
                <p className="font-game font-black text-[#31543a] text-base sm:text-lg">
                  {LEVELS.find((l) => l.id === justUnlockedLevel)?.roomName} kini dapat dimasuki!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                SoundManager.click();
                onDismissUnlockBanner();
              }}
              className="text-xs font-black px-4 py-2 rounded-xl bg-[#eaf8da] border-2 border-[#32634c] text-[#27553f] hover:bg-white transition cursor-pointer shrink-0"
            >
              TUTUP
            </button>
          </div>
        )}

        {/* Wooden-Framed 5-Room Hospital Floor Map */}
        <section className="relative rounded-[20px] sm:rounded-[28px] border-4 sm:border-[6px] border-[#78401d] shadow-[0_6px_0_0_rgba(105,67,29,0.6)] sm:shadow-[0_7px_0_0_rgba(105,67,29,0.6)] p-2 sm:p-3.5 overflow-hidden">
          <img
            src={papanKayu}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />

          <div className="relative z-10 bg-[#fff2cc] rounded-[14px] sm:rounded-[19px] p-2.5 sm:p-6 space-y-3 sm:space-y-4">
            {/* Top 3 Rooms: Levels 1, 2, 3 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
              {topRooms.map((lvl) => {
                const unlocked = lvl.id <= unlockedLevel;
                const completed = isLevelCompleted(lvl);
                return (
                  <div key={lvl.id} className="flex flex-col items-center">
                    <div className="w-full">
                      <RoomFloorCard
                        lvl={lvl}
                        unlocked={unlocked}
                        completed={completed}
                        isSelected={lvl.id === activeLevel.id}
                        completedQuestions={completedQuestions}
                        onSelectRoom={handleSelectRoom}
                        onDirectQuestion={onSelectQuestion}
                      />
                    </div>
                    {/* Door + Corridor Connector (visible on md+) */}
                    <div className="hidden md:flex flex-col items-center mt-1.5">
                      <div
                        className={`w-[52px] h-[16px] rounded-[5px] border-2 border-[#64815d] ${
                          unlocked ? 'bg-[#f9cc61]' : 'bg-[#aab99d]'
                        }`}
                      />
                      <div className="w-[6px] h-3 bg-[#8dad7c]" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Central Corridor */}
            <div className="relative bg-[#d8e5c4] border-[3px] border-[#8fa67c] rounded-[13px] py-2.5 px-4 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-5 right-5 top-1/2 -translate-y-1/2 h-[6px] rounded-[3px] bg-[#b4c799]"
              />
              <div className="relative z-10 bg-[#27715b] border-4 border-[#114835] rounded-[16px] shadow-[0_5px_0_0_rgba(21,63,44,0.6)] px-8 sm:px-14 py-1.5">
                <p className="font-game font-black text-[#fff5d4] text-sm sm:text-[21px] tracking-wide text-center">
                  KORIDOR UTAMA
                </p>
              </div>
            </div>

            {/* Bottom 2 Rooms: Levels 4 & 5 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-5 w-full max-w-[940px] mx-auto">
              {bottomRooms.map((lvl) => {
                const unlocked = lvl.id <= unlockedLevel;
                const completed = isLevelCompleted(lvl);
                return (
                  <div key={lvl.id} className="flex flex-col items-center">
                    {/* Corridor Connector + Door (visible on md+) */}
                    <div className="hidden md:flex flex-col items-center mb-1.5">
                      <div className="w-[6px] h-3 bg-[#8dad7c]" />
                      <div
                        className={`w-[52px] h-[16px] rounded-[5px] border-2 border-[#64815d] ${
                          unlocked ? 'bg-[#f9cc61]' : 'bg-[#aab99d]'
                        }`}
                      />
                    </div>
                    <div className="w-full">
                      <RoomFloorCard
                        lvl={lvl}
                        unlocked={unlocked}
                        completed={completed}
                        isSelected={lvl.id === activeLevel.id}
                        completedQuestions={completedQuestions}
                        onSelectRoom={handleSelectRoom}
                        onDirectQuestion={onSelectQuestion}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom Map Hint Pill (matches Figma 10:165) */}
        <div className="flex justify-center">
          <div className="w-full max-w-[1012px] bg-[#fff1c8] border-[3px] border-[#926333] rounded-[14px] sm:rounded-[18px] px-4 sm:px-6 py-2.5 sm:py-3 text-center">
            <p className="font-game font-bold text-[#62472b] text-[13px] sm:text-[19px] leading-snug">
              {bottomHint}
            </p>
          </div>
        </div>

        {/* Selected Room Detail, Interactive Objects & Challenges Panel */}
        <section
          className="bg-[#fff8e4] rounded-[20px] sm:rounded-[24px] border-[3px] sm:border-4 border-[#3d7955] shadow-[0_5px_0_0_rgba(52,106,80,0.45)] sm:shadow-[0_6px_0_0_rgba(52,106,80,0.45)] overflow-hidden"
        >
          <div className="p-4 sm:p-6 bg-[#fff2ce] border-b-2 border-[#c58d43]/40 flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] sm:text-xs font-black px-2.5 sm:px-3 py-1 rounded-lg bg-[#27715b] text-[#fff5d4]">
                  {activeLevel.code} • Tingkat {activeLevel.difficulty}
                </span>
                {isLevelCompleted(activeLevel) && (
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-black px-2.5 sm:px-3 py-1 rounded-lg bg-[#ffd35c] text-[#744014] border-2 border-[#a76020]">
                    <Award className="w-3.5 h-3.5" />
                    Lencana: {activeLevel.badge.name}
                  </span>
                )}
              </div>
              <h2 className="font-game text-xl sm:text-2xl font-black text-[#27553f]">
                {activeLevel.roomName}
              </h2>
              <p className="text-[13px] sm:text-sm font-bold text-[#5c4027] max-w-2xl leading-relaxed">
                {activeLevel.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectQuestion(nextAvailableQuestionId)}
              className="relative w-full md:w-auto shrink-0 flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-[15px] sm:rounded-[18px] bg-[#ffd35c] hover:bg-[#ffda73] active:translate-y-[2px] border-[3px] sm:border-4 border-[#a76020] shadow-[0_5px_0_0_rgba(155,89,30,0.6)] sm:shadow-[0_6px_0_0_rgba(155,89,30,0.6)] text-[#744014] font-game font-black text-[14px] sm:text-base transition cursor-pointer overflow-hidden"
            >
              <span
                aria-hidden="true"
                className="block absolute top-[3px] left-[8px] right-[8px] h-[4px] rounded-[2px] bg-[#ffeaa0]"
              />
              <Play className="relative w-4 h-4 fill-current" />
              <span className="relative">
                {isLevelCompleted(activeLevel)
                  ? 'ULANGI TANTANGAN'
                  : `BUKA TANTANGAN #${nextAvailableQuestionId}`}
              </span>
            </button>
          </div>

          <div className="p-3.5 sm:p-6 space-y-4 sm:space-y-5">
            {/* Interactive Room Objects Scene */}
            <InteractiveRoomScene
              roomId={activeLevel.roomId}
              questionIds={activeLevel.questionIds}
              completedQuestions={completedQuestions}
              onSelectQuestion={onSelectQuestion}
            />

            {/* Challenge List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {activeLevel.questionIds.map((qId, idx) => {
                const q = getQuestionById(qId);
                const done = completedQuestions.includes(qId);
                const score = questionScores[qId] || 0;
                const prevQId = idx > 0 ? activeLevel.questionIds[idx - 1] : null;
                const canOpen = !prevQId || completedQuestions.includes(prevQId) || done;

                return (
                  <button
                    key={qId}
                    type="button"
                    onClick={() => canOpen && onSelectQuestion(qId)}
                    disabled={!canOpen}
                    className={`text-left p-4 rounded-xl border-2 transition flex items-start justify-between gap-3 ${
                      done
                        ? 'bg-[#eaf8da] border-[#3d7955] hover:bg-[#e1f4cb] cursor-pointer'
                        : canOpen
                        ? 'bg-white border-[#c58d43] hover:border-[#3d7955] cursor-pointer'
                        : 'bg-[#e3e7d7]/70 border-[#9eae97] opacity-65 cursor-not-allowed'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[#fff5d4] bg-[#27715b] px-2 py-0.5 rounded">
                          Tantangan #{q.id}
                        </span>
                        <span className="text-[11px] font-bold text-[#5c4027]/75">
                          {q.mechanicLabel}
                        </span>
                      </div>
                      <p className="font-game font-black text-[#27553f] text-base">{q.title}</p>
                      <p className="text-xs font-bold text-[#5c4027]/80">
                        {done ? `Selesai • ${score}/${q.points} poin` : `Maksimal ${q.points} poin`}
                      </p>
                    </div>

                    <div className="shrink-0 mt-1">
                      {done ? (
                        <span className="w-6 h-6 rounded-full bg-[#2c7353] text-white flex items-center justify-center">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : canOpen ? (
                        <ChevronRight className="w-5 h-5 text-[#2c7353]" />
                      ) : (
                        <Lock className="w-4 h-4 text-[#73836d]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Collected Clues & Badges */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#fff8e4] rounded-[20px] border-3 border-[#c58d43] p-5 space-y-3">
            <div className="flex items-center gap-2 font-game font-black text-[#27553f]">
              <KeyRound className="w-4 h-4 text-[#a76020]" />
              <span>Catatan Petunjuk Terkumpul ({collectedClues.length})</span>
            </div>
            {collectedClues.length === 0 ? (
              <p className="text-xs font-bold text-[#5c4027]/75">
                Belum ada petunjuk. Selesaikan tantangan pertamamu di Ruang Orientasi Etika.
              </p>
            ) : (
              <ul className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {collectedClues.map((clue, i) => (
                  <li
                    key={i}
                    onClick={() => SoundManager.clueCollect()}
                    className="text-xs font-bold text-[#573e26] bg-[#fff2ce] border border-[#c58d43]/60 hover:border-[#a76020] rounded-lg px-3 py-2 cursor-pointer transition"
                    title="Klik untuk meninjau petunjuk"
                  >
                    {clue}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-[#fff8e4] rounded-[20px] border-3 border-[#3d7955] p-5 space-y-3">
            <div className="flex items-center gap-2 font-game font-black text-[#27553f]">
              <Award className="w-4 h-4 text-[#2c7353]" />
              <span>Lencana Keberhasilan ({unlockedBadges.length}/5)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {LEVELS.map((lvl) => {
                const earned = unlockedBadges.includes(lvl.id);
                return (
                  <div
                    key={lvl.id}
                    className={`rounded-xl border-2 px-3 py-2 flex items-center gap-2.5 ${
                      earned
                        ? 'bg-[#fff2ce] border-[#c58d43] text-[#573e26]'
                        : 'bg-[#e3e7d7]/70 border-[#9eae97] text-[#60735b]'
                    }`}
                  >
                    <Award
                      className={`w-4 h-4 shrink-0 ${earned ? 'text-[#a76020]' : 'text-[#8d9e88]'}`}
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-black truncate">{lvl.badge.name}</p>
                      <p className="text-[10px] font-bold truncate">{lvl.code}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
