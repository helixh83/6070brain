"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord } from "@/hooks/useGameRecord";
import { scorePercent } from "@/lib/scoring";
import { getGameById, GAMES } from "@/data/games";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "숫자 3개" },
  { value: "normal", label: "보통", helper: "숫자 4개" },
  { value: "hard", label: "어려움", helper: "숫자 5~6개" },
];

const SHOW_MS: Record<Difficulty, number> = { easy: 3000, normal: 3500, hard: 4500 };
const ROUNDS = 3;

/** 어려움 난이도는 라운드마다 5개 또는 6개 중 하나를 무작위로 사용한다. */
function digitCountFor(difficulty: Difficulty): number {
  if (difficulty === "easy") return 3;
  if (difficulty === "normal") return 4;
  return Math.random() < 0.5 ? 5 : 6;
}

function randomDigits(count: number): number[] {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 10));
}

export default function NumberMemoryGame() {
  const game = getGameById("number-memory")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { bestScore, recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"show" | "input">("show");
  const [digits, setDigits] = useState<number[]>([]);
  const [input, setInput] = useState<number[]>([]);
  const [correctCount, setCorrectCount] = useState(0);
  const [lastRoundCorrect, setLastRoundCorrect] = useState<boolean | null>(null);
  const [finalDuration, setFinalDuration] = useState(0);
  const startedAt = useRef<number>(0);

  useEffect(() => {
    if (status === "PLAYING" && phase === "show") {
      const timer = setTimeout(() => setPhase("input"), SHOW_MS[difficulty]);
      return () => clearTimeout(timer);
    }
  }, [status, phase, difficulty]);

  function startGame() {
    resetSaved();
    setDifficulty(difficulty);
    setRound(0);
    setCorrectCount(0);
    setLastRoundCorrect(null);
    startedAt.current = Date.now();
    beginRound();
    setStatus("PLAYING");
  }

  function beginRound() {
    setDigits(randomDigits(digitCountFor(difficulty)));
    setInput([]);
    setPhase("show");
  }

  function pressDigit(d: number) {
    if (input.length >= digits.length) return;
    setInput((prev) => [...prev, d]);
  }

  function clearInput() {
    setInput([]);
  }

  function submitRound() {
    const correct = input.length === digits.length && input.every((v, i) => v === digits[i]);
    setLastRoundCorrect(correct);
    if (correct) setCorrectCount((c) => c + 1);

    const nextRound = round + 1;
    if (nextRound >= ROUNDS) {
      finishGame(correct ? correctCount + 1 : correctCount);
    } else {
      setTimeout(() => {
        setRound(nextRound);
        setLastRoundCorrect(null);
        beginRound();
      }, 900);
    }
  }

  function finishGame(finalCorrect: number) {
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    const score = scorePercent(finalCorrect, ROUNDS);
    recordResult({ score, maxScore: 100, difficulty, duration, success: finalCorrect >= Math.ceil(ROUNDS / 2) });
    setFinalDuration(duration);
    setStatus("RESULT");
  }

  return (
    <div>
      {status === "READY" && (
        <div>
          <DifficultySelector options={DIFFICULTY_OPTIONS} value={difficulty} onChange={setDifficulty} />
          <Button
            onClick={startGame}
            className="mt-6 min-h-20 w-full text-2xl shadow-lg shadow-brand-600/30 sm:w-auto sm:min-w-72"
          >
            게임 시작
          </Button>
        </div>
      )}

      {status === "PLAYING" && (
        <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8">
          <p className="mb-4 text-lg font-bold text-ink-700">
            {round + 1} / {ROUNDS} 라운드
          </p>

          {phase === "show" && (
            <div className="flex flex-wrap justify-center gap-3 py-8">
              {digits.map((d, i) => (
                <span
                  key={i}
                  className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-3xl font-extrabold text-brand-700 sm:h-20 sm:w-20 sm:text-4xl"
                >
                  {d}
                </span>
              ))}
            </div>
          )}

          {phase === "input" && (
            <div>
              <p className="mb-3 text-center text-ink-700">
                숫자를 본 순서대로 아래 버튼을 눌러 입력하세요.
              </p>
              <div className="mb-4 flex min-h-16 flex-wrap justify-center gap-3 rounded-2xl bg-sand p-3">
                {Array.from({ length: digits.length }).map((_, i) => (
                  <span
                    key={i}
                    className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-2xl font-bold text-ink-900"
                  >
                    {input[i] ?? ""}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {Array.from({ length: 10 }).map((_, d) => (
                  <Button
                    key={d}
                    type="button"
                    variant="secondary"
                    className="!px-0 text-xl"
                    onClick={() => pressDigit(d)}
                  >
                    {d}
                  </Button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button variant="ghost" onClick={clearInput}>
                  지우기
                </Button>
                <Button onClick={submitRound} disabled={input.length !== digits.length}>
                  정답 확인
                </Button>
              </div>
              {lastRoundCorrect !== null && (
                <p
                  className={`mt-3 text-lg font-bold ${
                    lastRoundCorrect ? "text-correct" : "text-incorrect"
                  }`}
                >
                  {lastRoundCorrect ? "정답입니다! ⭕" : "다음 라운드에 도전해보세요. ❌"}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {status === "RESULT" && (
        <GameResultCard
          score={scorePercent(correctCount, ROUNDS)}
          maxScore={100}
          bestScore={bestScore}
          duration={finalDuration}
          success={correctCount >= Math.ceil(ROUNDS / 2)}
          message={`${ROUNDS}라운드 중 ${correctCount}번 맞히셨어요.`}
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
