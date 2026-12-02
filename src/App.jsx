import React, { useEffect, useState } from 'react';
import { LEVELS } from './data/levels';
import { QUESTIONS, getQuestionById } from './data/questions';
import { evaluateAnswer } from './utils/evaluator';
import { TopHud } from './components/TopHud';
import { OpeningScreen } from './components/OpeningScreen';
import { MissionBriefing } from './components/MissionBriefing';
import { HospitalEnvironment } from './components/HospitalEnvironment';
import { ChallengeScreen } from './components/ChallengeScreen';
import { FeedbackScreen } from './components/FeedbackScreen';
import { LevelCompletion } from './components/LevelCompletion';
import { FinalResult } from './components/FinalResult';
import { SoundManager } from './utils/SoundManager';

const STORAGE_KEY = 'jejak_etika_progress_v1';

const INITIAL_PROGRESS = {
  unlockedLevel: 1,
  completedQuestions: [],
  questionScores: {},
  unlockedBadges: [],
  collectedClues: [],
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_PROGRESS,
      ...parsed,
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [screen, setScreen] = useState('opening'); // opening | briefing | map | challenge | feedback | levelComplete | finalResult
  const [activeQuestionId, setActiveQuestionId] = useState(1);
  const [lastResult, setLastResult] = useState(null);
  const [justCompletedLevel, setJustCompletedLevel] = useState(null);
  const [justUnlockedLevel, setJustUnlockedLevel] = useState(null);
  const [isMuted, setIsMuted] = useState(() => SoundManager.isMuted());

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    SoundManager.setMuted(nextMuted);
    setIsMuted(nextMuted);
    if (!nextMuted) {
      SoundManager.resume();
      SoundManager.click();
    }
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const totalScore = Object.values(progress.questionScores).reduce((sum, s) => sum + s, 0);

  const handleStartFresh = () => {
    SoundManager.pageTransition();
    setProgress(INITIAL_PROGRESS);
    setJustCompletedLevel(null);
    setJustUnlockedLevel(null);
    setLastResult(null);
    setScreen('briefing');
  };

  const handleContinueSaved = () => {
    SoundManager.pageTransition();
    if (progress.completedQuestions.length >= QUESTIONS.length) {
      setScreen('finalResult');
    } else {
      setScreen('map');
    }
  };

  const handleResetConfirm = () => {
    SoundManager.click();
    if (window.confirm('Mulai ulang seluruh progres permainan dari Ruang Orientasi Etika?')) {
      handleStartFresh();
    }
  };

  const handleSelectQuestion = (qId) => {
    SoundManager.pageTransition();
    setActiveQuestionId(qId);
    setLastResult(null);
    setScreen('challenge');
  };

  const handleSubmitChallenge = (payload) => {
    const question = getQuestionById(activeQuestionId);
    if (!question) return;

    const result = evaluateAnswer(question, payload);
    setLastResult(result);

    if (result.status === 'correct') {
      setProgress((prev) => {
        const nextCompleted = prev.completedQuestions.includes(question.id)
          ? prev.completedQuestions
          : [...prev.completedQuestions, question.id];

        const prevBest = prev.questionScores[question.id] || 0;
        const nextScores = {
          ...prev.questionScores,
          [question.id]: Math.max(prevBest, result.score),
        };

        const nextClues = prev.collectedClues.includes(question.nextClue)
          ? prev.collectedClues
          : [...prev.collectedClues, question.nextClue];

        return {
          ...prev,
          completedQuestions: nextCompleted,
          questionScores: nextScores,
          collectedClues: nextClues,
        };
      });
    }

    setScreen('feedback');
  };

  const handleContinueAfterFeedback = () => {
    SoundManager.pageTransition();
    const question = getQuestionById(activeQuestionId);
    const currentLevel = LEVELS.find((l) => l.id === question.level);

    const levelDone = currentLevel.questionIds.every((id) =>
      progress.completedQuestions.includes(id)
    );

    if (levelDone && !progress.unlockedBadges.includes(currentLevel.id)) {
      const nextLvlId = currentLevel.id < 5 ? currentLevel.id + 1 : 5;
      setProgress((prev) => ({
        ...prev,
        unlockedBadges: [...prev.unlockedBadges, currentLevel.id],
        unlockedLevel: Math.max(prev.unlockedLevel, nextLvlId),
      }));
      setJustCompletedLevel(currentLevel);
      if (currentLevel.id < 5) {
        setJustUnlockedLevel(nextLvlId);
      }
      setScreen('levelComplete');
      return;
    }

    if (progress.completedQuestions.length >= QUESTIONS.length) {
      setScreen('finalResult');
      return;
    }

    // If there is a next question in the same level that isn't completed yet, go directly or to map
    const nextInLevel = currentLevel.questionIds.find(
      (id) => !progress.completedQuestions.includes(id)
    );
    if (nextInLevel) {
      setActiveQuestionId(nextInLevel);
      setLastResult(null);
      setScreen('challenge');
    } else {
      setScreen('map');
    }
  };

  const handleContinueAfterLevelComplete = () => {
    SoundManager.pageTransition();
    if (justCompletedLevel?.id === 5 || progress.completedQuestions.length >= QUESTIONS.length) {
      setScreen('finalResult');
    } else {
      setScreen('map');
    }
  };

  const activeQuestion = getQuestionById(activeQuestionId);

  return (
    <div
      className="min-h-screen bg-[#F6F3EA]"
      onPointerDown={() => SoundManager.resume()}
    >
      {screen !== 'opening' && screen !== 'briefing' && screen !== 'map' && screen !== 'challenge' && screen !== 'feedback' && (
        <TopHud
          totalScore={totalScore}
          completedCount={progress.completedQuestions.length}
          totalQuestions={QUESTIONS.length}
          badgesCount={progress.unlockedBadges.length}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onGoToMap={() => {
            SoundManager.pageTransition();
            setScreen('map');
          }}
          onResetGame={handleResetConfirm}
          showMapButton={screen !== 'map'}
        />
      )}

      {screen === 'opening' && (
        <OpeningScreen
          hasSavedProgress={progress.completedQuestions.length > 0}
          completedCount={progress.completedQuestions.length}
          totalQuestions={QUESTIONS.length}
          onStart={handleStartFresh}
          onContinue={handleContinueSaved}
        />
      )}

      {screen === 'briefing' && (
        <MissionBriefing
          onStartMission={() => {
            SoundManager.pageTransition();
            setScreen('map');
          }}
          onBackToHome={() => {
            SoundManager.pageTransition();
            setScreen('opening');
          }}
        />
      )}

      {screen === 'map' && (
        <HospitalEnvironment
          unlockedLevel={progress.unlockedLevel}
          completedQuestions={progress.completedQuestions}
          questionScores={progress.questionScores}
          unlockedBadges={progress.unlockedBadges}
          collectedClues={progress.collectedClues}
          justUnlockedLevel={justUnlockedLevel}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onResetGame={handleResetConfirm}
          onBackToHome={() => {
            SoundManager.pageTransition();
            setScreen('opening');
          }}
          onDismissUnlockBanner={() => setJustUnlockedLevel(null)}
          onSelectQuestion={handleSelectQuestion}
        />
      )}

      {screen === 'challenge' && activeQuestion && (
        <ChallengeScreen
          question={activeQuestion}
          totalScore={totalScore}
          completedQuestions={progress.completedQuestions}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onSubmit={handleSubmitChallenge}
          onBackToMap={() => {
            SoundManager.pageTransition();
            setScreen('map');
          }}
          onBackToHome={() => {
            SoundManager.pageTransition();
            setScreen('opening');
          }}
        />
      )}

      {screen === 'feedback' && activeQuestion && lastResult && (
        <FeedbackScreen
          question={activeQuestion}
          result={lastResult}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          onRetry={() => {
            SoundManager.click();
            setScreen('challenge');
          }}
          onContinue={handleContinueAfterFeedback}
          onBackToMap={() => {
            SoundManager.pageTransition();
            setScreen('map');
          }}
          onBackToHome={() => {
            SoundManager.pageTransition();
            setScreen('opening');
          }}
        />
      )}

      {screen === 'levelComplete' && justCompletedLevel && (
        <LevelCompletion
          completedLevel={justCompletedLevel}
          onContinue={handleContinueAfterLevelComplete}
        />
      )}

      {screen === 'finalResult' && (
        <FinalResult
          totalScore={totalScore}
          unlockedBadges={progress.unlockedBadges}
          completedQuestions={progress.completedQuestions}
          onReplay={handleStartFresh}
          onGoHome={() => {
            SoundManager.pageTransition();
            setScreen('opening');
          }}
        />
      )}
    </div>
  );
}
