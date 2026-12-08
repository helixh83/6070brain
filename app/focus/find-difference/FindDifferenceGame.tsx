"use client";

import { useRef, useState, MouseEvent, TouchEvent } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import PhotoScene from "@/components/game/PhotoScene";
import {
  ATTRACTION_FEATURES,
  ATTRACTION_IDS,
  ATTRACTION_META,
  type AttractionId,
} from "@/lib/games/find-difference/attractions";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "다른 점 3개" },
  { value: "normal", label: "보통", helper: "다른 점 4개" },
  { value: "hard", label: "어려움", helper: "다른 점 5개" },
];

const DIFF_COUNT: Record<Difficulty, number> = { easy: 3, normal: 4, hard: 5 };

function pickScene(): AttractionId {
  return ATTRACTION_IDS[Math.floor(Math.random() * ATTRACTION_IDS.length)];
}

function pickDifferences(scene: AttractionId, count: number): Set<string> {
  const ids = ATTRACTION_FEATURES[scene].map((f) => f.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return new Set(ids.slice(0, count));
}

export default function FindDifferenceGame() {
  const game = getGameById("find-difference")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [scene, setScene] = useState<AttractionId>("eiffel");
  const [differentIds, setDifferentIds] = useState<Set<string>>(new Set());
  const [foundIds, setFoundIds] = useState<Set<string>>(new Set());
  const [wrongFlash, setWrongFlash] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const [outcome, setOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);
  const rightRef = useRef<HTMLDivElement>(null);

  function startGame() {
    resetSaved();
    const nextScene = pickScene();
    setScene(nextScene);
    setDifferentIds(pickDifferences(nextScene, DIFF_COUNT[difficulty]));
    setFoundIds(new Set());
    setWrongFlash(0);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  function handleClick(e: MouseEvent<HTMLDivElement> | TouchEvent<HTMLDivElement>) {
    const el = rightRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const point = "touches" in e ? e.touches[0] : e;
    if (!point) return;
    const px = ((point.clientX - rect.left) / rect.width) * 100;
    const py = ((point.clientY - rect.top) / rect.height) * 100;

    let hit: string | null = null;
    for (const f of ATTRACTION_FEATURES[scene]) {
      if (!differentIds.has(f.id) || foundIds.has(f.id)) continue;
      const dx = px - f.x;
      const dy = py - f.y;
      if (Math.sqrt(dx * dx + dy * dy) <= f.r) {
        hit = f.id;
        break;
      }
    }

    if (hit) {
      const next = new Set(foundIds);
      next.add(hit);
      setFoundIds(next);
      if (next.size === differentIds.size) {
        const duration = Math.round((Date.now() - startedAt.current) / 1000);
        setOutcome(recordResult({ score: 100, maxScore: 100, difficulty, duration, success: true }));
        setFinalDuration(duration);
        setStatus("RESULT");
      }
    } else {
      setWrongFlash((n) => n + 1);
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

      {status === "PLAYING" && (
        <div className="rounded-2xl border border-brand-100 bg-white p-4 sm:p-6">
          <p className="mb-1 text-lg font-bold text-ink-700">
            찾은 다른 점: {foundIds.size} / {differentIds.size}
          </p>
          <p className="mb-4 text-base text-ink-500">📍 {ATTRACTION_META[scene].title}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-sand">
              <PhotoScene attraction={scene} differentIds={new Set()} className="block w-full" />
            </div>
            <div
              ref={rightRef}
              onClick={handleClick}
              onTouchStart={handleClick}
              className="relative cursor-pointer overflow-hidden rounded-xl border border-sand"
            >
              <PhotoScene attraction={scene} differentIds={differentIds} className="block w-full" />
              {ATTRACTION_FEATURES[scene]
                .filter((f) => differentIds.has(f.id) && foundIds.has(f.id))
                .map((f) => (
                <span
                  key={f.id}
                  aria-hidden="true"
                  className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-correct"
                  style={{
                    left: `${f.x}%`,
                    top: `${f.y}%`,
                    width: `${f.r * 2}%`,
                    height: `${f.r * 2}%`,
                  }}
                />
              ))}
            </div>
          </div>
          <p className="mt-3 text-base text-ink-500" key={wrongFlash}>
            왼쪽과 오른쪽 그림을 비교하며 오른쪽 그림에서 다른 부분을 눌러보세요.
          </p>
          <p className="mt-2 text-xs text-ink-400">{ATTRACTION_META[scene].credit}</p>
        </div>
      )}

      {status === "RESULT" && outcome && (
        <GameResultCard
          score={100}
          maxScore={100}
          bestScore={0}
          duration={finalDuration}
          success={true}
          recordType="time"
          bestTime={outcome.bestTime}
          isNewBestTime={outcome.isNewBestTime}
          isFirstBestTime={outcome.isFirstBestTime}
          message={`${differentIds.size}개의 다른 점을 모두 찾으셨어요.`}
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
