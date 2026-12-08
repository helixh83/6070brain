"use client";

import { useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "3×3 칸" },
  { value: "normal", label: "보통", helper: "5×5 칸" },
  { value: "hard", label: "어려움", helper: "7×7 칸" },
];

const GRID_SIZE: Record<Difficulty, number> = { easy: 3, normal: 5, hard: 7 };
const LETTER_PAIRS: [string, string][] = [
  ["오", "요"],
  ["나", "너"],
  ["소", "속"],
  ["강", "장"],
  ["밤", "반"],
  ["둘", "들"],
];

export default function DifferentLetterGame() {
  const game = getGameById("different-letter")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [letters, setLetters] = useState<{ base: string; diff: string } | null>(null);
  const [targetIndex, setTargetIndex] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [finalDuration, setFinalDuration] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [outcome, setOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);

  const size = GRID_SIZE[difficulty];
  const total = size * size;

  function startGame() {
    resetSaved();
    const [base, diff] = LETTER_PAIRS[Math.floor(Math.random() * LETTER_PAIRS.length)];
    setLetters({ base, diff });
    setTargetIndex(Math.floor(Math.random() * total));
    setAttempts(0);
    setWrong(null);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  function handlePick(index: number) {
    setAttempts((a) => a + 1);
    if (index === targetIndex) {
      // handlePick은 클릭 이벤트 핸들러에서만 호출되며 렌더링 중에는 호출되지 않는다.
      // eslint-disable-next-line react-hooks/purity
      const duration = Math.round((Date.now() - startedAt.current) / 100) / 10;
      const score = attempts === 0 ? 100 : Math.max(50, 100 - attempts * 15);
      setOutcome(recordResult({ score, maxScore: 100, difficulty, duration, success: true }));
      setFinalDuration(duration);
      setFinalScore(score);
      setStatus("RESULT");
    } else {
      setWrong(index);
      setTimeout(() => setWrong(null), 500);
    }
  }

  return (
    <div>
      {status === "READY" && (
        <div>
          <Button
            onClick={startGame}
            className="min-h-20 w-full text-2xl shadow-lg shadow-brand-600/30 sm:w-auto sm:min-w-72"
          >
            게임 시작
          </Button>
          <div className="mt-6">
            <DifficultySelector options={DIFFICULTY_OPTIONS} value={difficulty} onChange={setDifficulty} />
          </div>
        </div>
      )}

      {status === "PLAYING" && letters && (
        <div className="rounded-2xl border border-brand-100 bg-white p-4 sm:p-6">
          <p className="mb-4 text-lg font-bold text-ink-700">
            글자들 사이에서 다른 글자를 찾아 눌러보세요. (시도 {attempts}회)
          </p>
          <div
            className="mx-auto grid max-w-md gap-2"
            style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: total }).map((_, i) => {
              const isTarget = i === targetIndex;
              return (
                <button
                  key={i}
                  onClick={() => handlePick(i)}
                  className={`flex aspect-square items-center justify-center rounded-xl text-2xl font-bold transition sm:text-3xl ${
                    wrong === i ? "bg-incorrect/20 text-incorrect" : "bg-sand text-ink-900 hover:bg-brand-100"
                  }`}
                >
                  {isTarget ? letters.diff : letters.base}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {status === "RESULT" && outcome && (
        <GameResultCard
          score={finalScore}
          maxScore={100}
          bestScore={0}
          duration={finalDuration}
          success={true}
          recordType="time"
          bestTime={outcome.bestTime}
          isNewBestTime={outcome.isNewBestTime}
          isFirstBestTime={outcome.isFirstBestTime}
          message={`${attempts + 1}번째 시도에서 다른 글자를 찾으셨어요.`}
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
