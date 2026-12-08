"use client";

import { useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord } from "@/hooks/useGameRecord";
import { scorePercent, formatWon } from "@/lib/scoring";
import { getGameById, GAMES } from "@/data/games";
import moneyItems from "@/data/questions/money-items.json";
import type { Difficulty, GameStatus } from "@/lib/types";

interface MoneyItem {
  id: string;
  name: string;
  price: number;
  emoji: string;
}

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "1만 원 이하" },
  { value: "normal", label: "보통", helper: "5만 원 이하" },
  { value: "hard", label: "어려움", helper: "10만 원 이하" },
];

const PAY_UNITS: Record<Difficulty, number[]> = {
  easy: [5000, 10000],
  normal: [10000, 50000],
  hard: [50000, 100000],
};

const QUIZ_LENGTH = 5;

interface Problem {
  item: MoneyItem;
  paid: number;
  change: number;
}

function buildProblems(difficulty: Difficulty, count: number): Problem[] {
  const items = moneyItems as MoneyItem[];
  const units = PAY_UNITS[difficulty];
  const problems: Problem[] = [];
  for (let i = 0; i < count; i++) {
    const item = items[Math.floor(Math.random() * items.length)];
    const paid = units[Math.floor(Math.random() * units.length)];
    if (paid <= item.price) continue;
    problems.push({ item, paid, change: paid - item.price });
  }
  // 부족하면 다시 채움(가격보다 큰 금액이 나올 때까지)
  while (problems.length < count) {
    const item = items[Math.floor(Math.random() * items.length)];
    const paid = Math.max(...units);
    if (paid > item.price) {
      problems.push({ item, paid, change: paid - item.price });
    } else {
      break;
    }
  }
  return problems;
}

export default function MoneyGame() {
  const game = getGameById("money-game")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { bestScore, recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [problems, setProblems] = useState<Problem[]>([]);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<"correct" | "incorrect" | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const startedAt = useRef<number>(0);

  function startGame() {
    resetSaved();
    setProblems(buildProblems(difficulty, QUIZ_LENGTH));
    setIndex(0);
    setValue("");
    setChecked(null);
    setCorrectCount(0);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  const current = problems[index];

  function submit() {
    if (checked || !current) return;
    const numeric = Number(value.replace(/[^0-9]/g, ""));
    const isCorrect = numeric === current.change;
    setChecked(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (index + 1 >= problems.length) {
      const duration = Math.round((Date.now() - startedAt.current) / 1000);
      const score = scorePercent(correctCount, problems.length);
      recordResult({
        score,
        maxScore: 100,
        difficulty,
        duration,
        success: correctCount >= Math.ceil(problems.length / 2),
      });
      setFinalDuration(duration);
      setStatus("RESULT");
    } else {
      setIndex((i) => i + 1);
      setValue("");
      setChecked(null);
    }
  }


  return (
    <div>
      {status === "READY" && (
        <div>
          <DifficultySelector options={DIFFICULTY_OPTIONS} value={difficulty} onChange={setDifficulty} />
          <Button onClick={startGame}>게임 시작</Button>
        </div>
      )}

      {status === "PLAYING" && current && (
        <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8">
          <p className="mb-2 text-base font-bold text-brand-600">
            {index + 1} / {problems.length} 문제
          </p>
          <div className="rounded-xl bg-sand p-5 text-center">
            <p className="text-3xl">{current.item.emoji}</p>
            <p className="mt-2 text-xl font-bold text-ink-900">
              {current.item.name}은 {formatWon(current.item.price)}입니다.
            </p>
            <p className="mt-1 text-xl text-ink-700">
              {formatWon(current.paid)}을 냈다면 거스름돈은 얼마일까요?
            </p>
          </div>

          <input
            type="text"
            inputMode="numeric"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            disabled={!!checked}
            placeholder="거스름돈을 숫자로 입력하세요"
            className="mt-5 w-full rounded-xl border-2 border-brand-200 px-4 py-3 text-xl text-ink-900 focus:border-brand-500 focus:outline-none disabled:bg-sand"
          />

          {checked && (
            <div
              className={`mt-4 rounded-xl p-4 ${
                checked === "correct" ? "bg-correct/10 text-correct" : "bg-incorrect/10 text-incorrect"
              }`}
            >
              <p className="font-bold">
                {checked === "correct"
                  ? "정답입니다! ⭕"
                  : `아쉬워요. 정답은 ${formatWon(current.change)} 입니다. ❌`}
              </p>
            </div>
          )}

          <div className="mt-5 flex gap-3">
            {!checked ? (
              <Button onClick={submit} disabled={value.trim().length === 0}>
                정답 확인
              </Button>
            ) : (
              <Button onClick={next}>{index + 1 >= problems.length ? "결과 보기" : "다음 문제"}</Button>
            )}
          </div>
        </div>
      )}

      {status === "RESULT" && (
        <GameResultCard
          score={scorePercent(correctCount, problems.length)}
          maxScore={100}
          bestScore={bestScore}
          duration={finalDuration}
          success={correctCount >= Math.ceil(problems.length / 2)}
          message={`${problems.length}문제 중 ${correctCount}문제를 맞히셨어요.`}
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
