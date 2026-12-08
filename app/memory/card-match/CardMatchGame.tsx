"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import { getTileFace, TILE_FACES } from "@/lib/games/mahjong/tileFaces";
import MahjongTileFace from "@/components/game/MahjongTileFace";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "카드 6장" },
  { value: "normal", label: "보통", helper: "카드 12장" },
  { value: "hard", label: "어려움", helper: "카드 16장" },
];

const CARD_COUNT: Record<Difficulty, number> = { easy: 6, normal: 12, hard: 16 };
const SYMBOL_POOL = TILE_FACES.map((face) => face.id);

interface Card {
  key: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
}

function buildDeck(count: number): Card[] {
  const pairCount = count / 2;
  const symbols = SYMBOL_POOL.slice(0, pairCount);
  const pairs = [...symbols, ...symbols];
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((symbol, key) => ({ key, symbol, flipped: false, matched: false }));
}

export default function CardMatchGame() {
  const game = getGameById("card-match")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [cards, setCards] = useState<Card[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const [finalDuration, setFinalDuration] = useState(0);
  const [outcome, setOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);

  function startGame() {
    resetSaved();
    setCards(buildDeck(CARD_COUNT[difficulty]));
    setSelected([]);
    setAttempts(0);
    setLocked(false);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  function flipCard(key: number) {
    if (locked) return;
    const card = cards.find((c) => c.key === key);
    if (!card || card.flipped || card.matched) return;
    if (selected.length === 2) return;

    const newCards = cards.map((c) => (c.key === key ? { ...c, flipped: true } : c));
    const newSelected = [...selected, key];
    setCards(newCards);
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setLocked(true);
      setAttempts((a) => a + 1);
      const [a, b] = newSelected;
      const cardA = newCards.find((c) => c.key === a)!;
      const cardB = newCards.find((c) => c.key === b)!;

      if (cardA.symbol === cardB.symbol) {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.key === a || c.key === b ? { ...c, matched: true } : c))
          );
          setSelected([]);
          setLocked(false);
        }, 500);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) => (c.key === a || c.key === b ? { ...c, flipped: false } : c))
          );
          setSelected([]);
          setLocked(false);
        }, 800);
      }
    }
  }

  const allMatched = cards.length > 0 && cards.every((c) => c.matched);
  const idealAttempts = cards.length / 2 || 1;
  const finalScore = Math.max(0, Math.min(100, Math.round((idealAttempts / Math.max(attempts, 1)) * 100)));

  useEffect(() => {
    if (status === "PLAYING" && allMatched) {
      const duration = Math.round((Date.now() - startedAt.current) / 1000);
      setOutcome(recordResult({ score: finalScore, maxScore: 100, difficulty, duration, success: true }));
      setFinalDuration(duration);
      setStatus("RESULT");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, allMatched]);

  const gridCols = cards.length <= 6 ? "grid-cols-3" : cards.length <= 12 ? "grid-cols-4" : "grid-cols-4 sm:grid-cols-4";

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

      {status === "PLAYING" && (
        <div className="rounded-2xl border border-brand-100 bg-white p-6 sm:p-8">
          <p className="mb-4 text-lg font-bold text-ink-700">시도 횟수: {attempts}</p>
          <div className={`grid ${gridCols} gap-3`}>
            {cards.map((card) => (
              <button
                key={card.key}
                onClick={() => flipCard(card.key)}
                disabled={card.matched}
                className={`flex aspect-square min-h-16 items-center justify-center rounded-xl p-1 transition ${
                  card.flipped || card.matched
                    ? "bg-brand-100"
                    : "bg-ink-300 hover:bg-ink-300/80"
                } ${card.matched ? "opacity-60" : ""}`}
                aria-label={card.flipped || card.matched ? getTileFace(card.symbol).label : "카드"}
              >
                {card.flipped || card.matched ? (
                  <MahjongTileFace faceId={card.symbol} className="h-full w-full" />
                ) : (
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">
                    ❔
                  </span>
                )}
              </button>
            ))}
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
          message={`총 ${attempts}번 시도해서 모든 카드를 맞추셨어요.`}
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
