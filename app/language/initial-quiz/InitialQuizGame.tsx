"use client";

import { useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { scorePercent } from "@/lib/scoring";
import { getGameById, GAMES } from "@/data/games";
import initials from "@/data/questions/initials.json";
import type { Difficulty, GameStatus } from "@/lib/types";

interface InitialQuestion {
  id: string;
  initials: string;
  hint: string;
  answer: string;
  difficulty: Difficulty;
}

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "쉬운 단어" },
  { value: "normal", label: "보통", helper: "조금 더 다양한 단어" },
  { value: "hard", label: "어려움", helper: "모든 단어" },
];

const QUIZ_LENGTH = 5;

function normalize(text: string): string {
  return text.replace(/\s+/g, "").trim();
}

function pickQuestions(difficulty: Difficulty): InitialQuestion[] {
  const pool = (initials as InitialQuestion[]).filter((q) => {
    if (difficulty === "easy") return q.difficulty === "easy";
    if (difficulty === "normal") return q.difficulty !== "hard";
    return true;
  });
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(QUIZ_LENGTH, shuffled.length));
}

export default function InitialQuizGame() {
  const game = getGameById("initial-quiz")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [questions, setQuestions] = useState<InitialQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState<"correct" | "incorrect" | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const [outcome, setOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);

  function startGame() {
    resetSaved();
    setQuestions(pickQuestions(difficulty));
    setIndex(0);
    setValue("");
    setChecked(null);
    setCorrectCount(0);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  const current = questions[index];

  function submit() {
    if (checked) return;
    const isCorrect = normalize(value) === normalize(current.answer);
    setChecked(isCorrect ? "correct" : "incorrect");
    if (isCorrect) setCorrectCount((c) => c + 1);
  }

  function next() {
    if (index + 1 >= questions.length) {
      const duration = Math.round((Date.now() - startedAt.current) / 1000);
      const score = scorePercent(correctCount, questions.length);
      setOutcome(
        recordResult({
          score,
          maxScore: 100,
          difficulty,
          duration,
          success: correctCount >= Math.ceil(questions.length / 2),
        })
      );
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

      {status === "PLAYING" && current && (
        <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8">
          <p className="mb-2 text-base font-bold text-brand-600">
            {index + 1} / {questions.length} 문제
          </p>
          <p className="text-4xl font-extrabold tracking-widest text-brand-700">{current.initials}</p>
          <p className="mt-3 text-lg text-ink-700">힌트: {current.hint}</p>

          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            disabled={!!checked}
            placeholder="정답을 입력하세요"
            className="mt-5 w-full rounded-xl border-2 border-brand-200 px-4 py-3 text-xl text-ink-900 focus:border-brand-500 focus:outline-none disabled:bg-sand"
          />

          {checked && (
            <div
              className={`mt-4 rounded-xl p-4 ${
                checked === "correct" ? "bg-correct/10 text-correct" : "bg-incorrect/10 text-incorrect"
              }`}
            >
              <p className="font-bold">
                {checked === "correct" ? "정답입니다! ⭕" : `아쉬워요. 정답은 "${current.answer}" 입니다. ❌`}
              </p>
            </div>
          )}

          <div className="mt-5 flex gap-3">
            {!checked ? (
              <Button onClick={submit} disabled={value.trim().length === 0}>
                정답 확인
              </Button>
            ) : (
              <Button onClick={next}>{index + 1 >= questions.length ? "결과 보기" : "다음 문제"}</Button>
            )}
          </div>
        </div>
      )}

      {status === "RESULT" && outcome && (
        <GameResultCard
          score={scorePercent(correctCount, questions.length)}
          maxScore={100}
          bestScore={outcome.bestScore}
          duration={finalDuration}
          success={correctCount >= Math.ceil(questions.length / 2)}
          isNewBestScore={outcome.isNewBestScore}
          message={`${questions.length}문제 중 ${correctCount}문제를 맞히셨어요.`}
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
