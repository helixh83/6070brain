"use client";

import { useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { scorePercent } from "@/lib/scoring";
import { getGameById, GAMES } from "@/data/games";
import proverbs from "@/data/questions/proverbs.json";
import type { Difficulty, GameStatus } from "@/lib/types";

interface Proverb {
  id: string;
  prefix: string;
  suffix: string;
  answer: string;
  choices: string[];
  explanation: string;
  difficulty: Difficulty;
  category: string;
}

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "익숙한 속담" },
  { value: "normal", label: "보통", helper: "조금 더 다양한 속담" },
  { value: "hard", label: "어려움", helper: "모든 속담" },
];

const QUIZ_LENGTH = 5;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickQuestions(difficulty: Difficulty): Proverb[] {
  const pool = (proverbs as Proverb[]).filter((p) => {
    if (difficulty === "easy") return p.difficulty === "easy";
    if (difficulty === "normal") return p.difficulty !== "hard";
    return true;
  });
  const shuffled = shuffleArray(pool);
  // 선택지 데이터에서 정답이 항상 1번(배열의 첫 항목)이므로, 매 문제마다 선택지 순서를 섞는다.
  return shuffled.slice(0, Math.min(QUIZ_LENGTH, shuffled.length)).map((p) => ({
    ...p,
    choices: shuffleArray(p.choices),
  }));
}

export default function ProverbQuizGame() {
  const game = getGameById("proverb-quiz")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [questions, setQuestions] = useState<Proverb[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const [outcome, setOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);

  function startGame() {
    resetSaved();
    setQuestions(pickQuestions(difficulty));
    setIndex(0);
    setSelected(null);
    setCorrectCount(0);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  const current = questions[index];

  function choose(choice: string) {
    if (selected) return;
    setSelected(choice);
    if (choice === current.answer) setCorrectCount((c) => c + 1);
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
      setSelected(null);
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
          <p className="text-2xl font-bold leading-relaxed text-ink-900">
            {current.prefix}{" "}
            <span className="inline-block min-w-16 rounded-lg bg-sand px-3 py-1 text-brand-700">
              {selected ? selected : "＿＿＿"}
            </span>{" "}
            {current.suffix}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {current.choices.map((choice) => {
              const isAnswer = choice === current.answer;
              const isSelected = choice === selected;
              let style = "bg-white ring-2 ring-brand-200 text-ink-900 hover:bg-brand-50";
              if (selected) {
                if (isAnswer) style = "bg-correct/15 ring-2 ring-correct text-correct";
                else if (isSelected) style = "bg-incorrect/15 ring-2 ring-incorrect text-incorrect";
                else style = "bg-white ring-2 ring-sand text-ink-500";
              }
              return (
                <button
                  key={choice}
                  onClick={() => choose(choice)}
                  disabled={!!selected}
                  className={`min-h-14 rounded-xl px-4 text-lg font-bold transition ${style}`}
                >
                  {choice}
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="mt-5 rounded-xl bg-sky-100 p-4 text-ink-700">
              <p className="font-bold">
                {selected === current.answer ? "정답입니다! ⭕" : `아쉬워요. 정답은 "${current.answer}" 입니다. ❌`}
              </p>
              <p className="mt-1">{current.explanation}</p>
            </div>
          )}

          <div className="mt-5">
            <Button onClick={next} disabled={!selected}>
              {index + 1 >= questions.length ? "결과 보기" : "다음 문제"}
            </Button>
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
