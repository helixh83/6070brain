"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/common/Button";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import type { Difficulty, GameStatus } from "@/lib/types";

const START_DIGITS = 6;
const MAX_ATTEMPTS_PER_LEVEL = 2;
const RESULT_MAX_SCORE = 20;

function randomDigits(count: number): number[] {
  return Array.from({ length: count }, () => Math.floor(Math.random() * 10));
}

/** 보여주는 시간은 자릿수가 늘어날수록 함께 늘어난다. */
function showMsFor(count: number): number {
  return 1200 + count * 500;
}

function bucketDifficulty(reached: number): Difficulty {
  if (reached <= 7) return "easy";
  if (reached <= 9) return "normal";
  return "hard";
}

export default function NumberMemoryGame() {
  const game = getGameById("number-memory")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [digitCount, setDigitCount] = useState(START_DIGITS);
  const [attempt, setAttempt] = useState(1);
  const [maxReached, setMaxReached] = useState(0);
  const [phase, setPhase] = useState<"show" | "input">("show");
  const [digits, setDigits] = useState<number[]>([]);
  const [input, setInput] = useState<number[]>([]);
  const [lastResult, setLastResult] = useState<"correct" | "wrong" | null>(null);
  const [finalReached, setFinalReached] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const [outcome, setOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);

  useEffect(() => {
    if (status === "PLAYING" && phase === "show") {
      const timer = setTimeout(() => setPhase("input"), showMsFor(digitCount));
      return () => clearTimeout(timer);
    }
  }, [status, phase, digitCount]);

  function beginRound(count: number) {
    setDigits(randomDigits(count));
    setInput([]);
    setPhase("show");
  }

  function startGame() {
    resetSaved();
    setDigitCount(START_DIGITS);
    setAttempt(1);
    setMaxReached(0);
    setLastResult(null);
    startedAt.current = Date.now();
    beginRound(START_DIGITS);
    setStatus("PLAYING");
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

    if (correct) {
      const newMax = Math.max(maxReached, digitCount);
      setMaxReached(newMax);
      setLastResult("correct");
      setTimeout(() => {
        const nextCount = digitCount + 1;
        setDigitCount(nextCount);
        setAttempt(1);
        setLastResult(null);
        beginRound(nextCount);
      }, 900);
      return;
    }

    setLastResult("wrong");
    if (attempt < MAX_ATTEMPTS_PER_LEVEL) {
      setTimeout(() => {
        setAttempt((a) => a + 1);
        setLastResult(null);
        beginRound(digitCount);
      }, 900);
    } else {
      setTimeout(() => finishGame(maxReached), 900);
    }
  }

  function finishGame(reached: number) {
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    setOutcome(
      recordResult({
        score: reached,
        maxScore: RESULT_MAX_SCORE,
        difficulty: bucketDifficulty(reached),
        duration,
        success: reached >= START_DIGITS,
      })
    );
    setFinalReached(reached);
    setFinalDuration(duration);
    setStatus("RESULT");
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
          <p className="mt-6 text-ink-700">
            {START_DIGITS}자리 숫자부터 시작해서, 맞힐 때마다 한 자리씩 늘어납니다. 한 자릿수당
            두 번의 기회가 있고, 두 번 모두 틀리면 그동안 도달한 자릿수가 기록됩니다.
          </p>
        </div>
      )}

      {status === "PLAYING" && (
        <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8">
          <p className="mb-4 text-lg font-bold text-ink-700">
            {digitCount}자리 숫자 · {attempt} / {MAX_ATTEMPTS_PER_LEVEL}번째 시도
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
              {lastResult !== null && (
                <p
                  className={`mt-3 text-lg font-bold ${
                    lastResult === "correct" ? "text-correct" : "text-incorrect"
                  }`}
                >
                  {lastResult === "correct"
                    ? `정답입니다! 다음은 ${digitCount + 1}자리에 도전해요. ⭕`
                    : attempt < MAX_ATTEMPTS_PER_LEVEL
                      ? "아쉬워요, 같은 자릿수로 한 번 더 도전해보세요. ❌"
                      : "여기까지 도전하셨어요. ❌"}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {status === "RESULT" && outcome && (
        <GameResultCard
          score={finalReached}
          maxScore={RESULT_MAX_SCORE}
          bestScore={outcome.bestScore}
          duration={finalDuration}
          success={finalReached >= START_DIGITS}
          isNewBestScore={outcome.isNewBestScore}
          message={
            finalReached > 0
              ? `틀리지 않고 ${finalReached}자리 숫자까지 기억하셨어요.`
              : `${START_DIGITS}자리 숫자부터 다시 도전해보세요.`
          }
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
