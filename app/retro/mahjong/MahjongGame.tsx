"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import { formatClock } from "@/lib/scoring";
import {
  boardSize,
  buildLayout,
  blockedReason,
  isFree,
  SHAPE_BY_DIFFICULTY,
  SHAPE_LABELS,
  type TilePosition,
} from "@/lib/games/mahjong/layout";
import { buildSolvableDeal } from "@/lib/games/mahjong/deal";
import { loadBestTimes, saveBestTimeIfBetter } from "@/lib/games/mahjong/bestTime";
import { getTileFace } from "@/lib/games/mahjong/tileFaces";
import MahjongTileFace from "@/components/game/MahjongTileFace";
import { extrudeShadow } from "@/lib/ui/pieceDepth";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_LABELS: Record<Difficulty, string> = { easy: "쉬움", normal: "보통", hard: "어려움" };

const DIFFICULTY_OPTIONS: DifficultyOption[] = (["easy", "normal", "hard"] as const).map((value) => {
  const positions = buildLayout(value);
  const layers = new Set(positions.map((p) => p.layer)).size;
  return {
    value,
    label: DIFFICULTY_LABELS[value],
    helper: `${SHAPE_LABELS[SHAPE_BY_DIFFICULTY[value]]} · 패 ${positions.length}장 · ${layers}층`,
  };
});

function findMatchablePair(
  positions: TilePosition[],
  present: Set<number>,
  symbolById: Map<number, string>
): [number, number] | null {
  const bySymbol = new Map<string, number[]>();
  for (const p of positions) {
    if (!present.has(p.id) || !isFree(positions, p.id, present)) continue;
    const symbol = symbolById.get(p.id);
    if (!symbol) continue;
    const list = bySymbol.get(symbol) ?? [];
    list.push(p.id);
    bySymbol.set(symbol, list);
  }
  for (const ids of bySymbol.values()) {
    if (ids.length >= 2) return [ids[0], ids[1]];
  }
  return null;
}

export default function MahjongGame() {
  const game = getGameById("mahjong")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [positions, setPositions] = useState<TilePosition[]>([]);
  const [symbolById, setSymbolById] = useState<Map<number, string>>(new Map());
  const [removedIds, setRemovedIds] = useState<Set<number>>(new Set());
  const [history, setHistory] = useState<[number, number][]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [wrongIds, setWrongIds] = useState<Set<number>>(new Set());
  const [hintIds, setHintIds] = useState<Set<number>>(new Set());
  const [blockedMessage, setBlockedMessage] = useState<string | null>(null);
  const [deadlocked, setDeadlocked] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [undosUsed, setUndosUsed] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const [bestResult, setBestResult] = useState<{ prevBest: number | null; isNewBest: boolean; best: number } | null>(
    null
  );
  const startedAt = useRef<number>(0);
  const panelRef = useRef<HTMLDivElement>(null);

  const [bestTimes, setBestTimes] = useState<Partial<Record<Difficulty, number>>>({});

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBestTimes(loadBestTimes());
  }, [status]);

  // 게임을 시작하면 보드가 화면 아래로 잘려 보이지 않도록 보드 영역으로 스크롤해준다.
  useEffect(() => {
    if (status === "PLAYING") panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [status]);

  useEffect(() => {
    if (status !== "PLAYING") return;
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, [status]);

  const present = useMemo(() => {
    const set = new Set<number>();
    for (const p of positions) {
      if (!removedIds.has(p.id)) set.add(p.id);
    }
    return set;
  }, [positions, removedIds]);

  function startGame() {
    resetSaved();
    const newPositions = buildLayout(difficulty);
    const newSymbols = buildSolvableDeal(newPositions);
    setPositions(newPositions);
    setSymbolById(newSymbols);
    setRemovedIds(new Set());
    setHistory([]);
    setSelectedId(null);
    setWrongIds(new Set());
    setHintIds(new Set());
    setBlockedMessage(null);
    setDeadlocked(false);
    setHintsUsed(0);
    setUndosUsed(0);
    setElapsed(0);
    setBestResult(null);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  function finishGame(nextRemoved: Set<number>) {
    // finishGame은 타일 클릭 이벤트 핸들러에서만 호출되며 렌더링 중에는 호출되지 않는다.
    // eslint-disable-next-line react-hooks/purity
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    const score = Math.max(40, 100 - hintsUsed * 8 - undosUsed * 4);
    const best = saveBestTimeIfBetter(difficulty, duration);
    recordResult({ score, maxScore: 100, difficulty, duration, success: true });
    setFinalDuration(duration);
    setBestResult(best);
    setRemovedIds(nextRemoved);
    setStatus("RESULT");
  }

  function handleTileClick(id: number) {
    if (status !== "PLAYING" || !present.has(id)) return;

    if (!isFree(positions, id, present)) {
      const reason = blockedReason(positions, id, present);
      setBlockedMessage(reason === "covered" ? "다른 패에 가려져 있어요." : "양옆이 모두 막혀 있어요.");
      return;
    }
    setBlockedMessage(null);

    if (selectedId === null) {
      setSelectedId(id);
      return;
    }
    if (selectedId === id) {
      setSelectedId(null);
      return;
    }

    const symbolA = symbolById.get(selectedId);
    const symbolB = symbolById.get(id);

    if (symbolA === symbolB) {
      const nextRemoved = new Set(removedIds);
      nextRemoved.add(selectedId);
      nextRemoved.add(id);
      setHistory((h) => [...h, [selectedId, id]]);
      setSelectedId(null);

      if (nextRemoved.size === positions.length) {
        finishGame(nextRemoved);
        return;
      }

      setRemovedIds(nextRemoved);
      const nextPresent = new Set(present);
      nextPresent.delete(selectedId);
      nextPresent.delete(id);
      setDeadlocked(findMatchablePair(positions, nextPresent, symbolById) === null);
    } else {
      const a = selectedId;
      setWrongIds(new Set([a, id]));
      // 짝이 틀리면 처음부터 다시 고르게 하지 않고, 두 번째로 누른 패를 새 기준으로 삼아 바로 이어서 비교한다.
      setSelectedId(id);
      setTimeout(() => setWrongIds(new Set()), 500);
    }
  }

  function undo() {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setRemovedIds((prev) => {
      const next = new Set(prev);
      next.delete(last[0]);
      next.delete(last[1]);
      return next;
    });
    setUndosUsed((u) => u + 1);
    setBlockedMessage(null);
    setDeadlocked(false);
  }

  function showHint() {
    const pair = findMatchablePair(positions, present, symbolById);
    if (!pair) {
      setBlockedMessage("지금은 바로 맞출 수 있는 짝이 없어요. 다른 패를 먼저 선택해보세요.");
      return;
    }
    setHintsUsed((h) => h + 1);
    setHintIds(new Set(pair));
    setTimeout(() => setHintIds(new Set()), 1500);
  }

  function reshuffle() {
    const remaining = positions.filter((p) => present.has(p.id));
    const newSymbols = buildSolvableDeal(remaining);
    setSymbolById((prev) => {
      const next = new Map(prev);
      for (const [id, symbol] of newSymbols) next.set(id, symbol);
      return next;
    });
    setDeadlocked(false);
    setBlockedMessage(null);
  }

  const { cols, rows } = positions.length > 0 ? boardSize(positions) : { cols: 1, rows: 1 };
  const bestForDifficulty = bestTimes[difficulty] ?? null;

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
            {bestForDifficulty !== null && (
              <p className="mt-4 text-base font-bold text-brand-600">
                이 난이도 최고기록: {formatClock(bestForDifficulty)}
              </p>
            )}
          </div>
        </div>
      )}

      {status === "PLAYING" && (
        <div ref={panelRef} className="scroll-mt-6 rounded-2xl border border-brand-100 bg-white p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-2xl font-extrabold text-brand-700" aria-live="polite">
              ⏱ {formatClock(elapsed)}
            </p>
            <p className="text-lg font-bold text-ink-700">
              남은 패: {present.size}장
            </p>
          </div>

          <div className="mb-3 min-h-[3rem]" aria-live="polite">
            {blockedMessage && (
              <p className="rounded-xl bg-sand p-3 text-base font-bold text-ink-700">{blockedMessage}</p>
            )}
          </div>
          {deadlocked && (
            <div className="mb-3 rounded-xl bg-incorrect/10 p-3 text-base font-bold text-incorrect">
              선택할 수 있는 짝이 없어요! 패를 다시 섞어볼까요?
              <Button variant="secondary" onClick={reshuffle} className="ml-3 !px-4 !py-1 text-base">
                패 다시 섞기
              </Button>
            </div>
          )}

          <div
            className="relative mx-auto"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${cols}, minmax(2.6rem, 1fr))`,
              gridTemplateRows: `repeat(${rows}, minmax(3.7rem, 1fr))`,
              gap: "3px",
              maxWidth: `${cols * 3.4}rem`,
            }}
          >
            {positions
              .filter((p) => present.has(p.id))
              .map((p) => {
                const free = isFree(positions, p.id, present);
                const selected = selectedId === p.id;
                const wrong = wrongIds.has(p.id);
                const hinted = hintIds.has(p.id);
                const faceId = symbolById.get(p.id);
                const edgeColor = wrong
                  ? "#7f1d1d"
                  : hinted
                    ? "#14532d"
                    : selected
                      ? "#3730a3"
                      : free
                        ? "#cbbfa0"
                        : "#52525b";
                const insetHighlight = wrong
                  ? "inset 0 1.5px 0 rgba(255,255,255,0.85), inset 0 -3px 3px rgba(185,28,28,0.25)"
                  : hinted
                    ? "inset 0 1.5px 0 rgba(255,255,255,0.85), inset 0 -3px 3px rgba(21,128,61,0.25)"
                    : selected
                      ? "inset 0 1.5px 0 rgba(255,255,255,0.9), inset 0 -3px 3px rgba(67,56,202,0.25)"
                      : free
                        ? "inset 0 1.5px 0 rgba(255,255,255,0.95), inset 0 -3px 3px rgba(0,0,0,0.06)"
                        : "inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -2px 2px rgba(0,0,0,0.2)";
                const tileShadow = `${insetHighlight}, ${extrudeShadow(edgeColor, { steps: 6, stepSize: 1.3 })}`;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleTileClick(p.id)}
                    style={{
                      gridColumnStart: p.col + 1,
                      gridRowStart: p.row + 1,
                      zIndex: p.layer + 1,
                      transform: `translate(${p.layer * 5}px, ${-p.layer * 5 - 3}px)`,
                      boxShadow: tileShadow,
                    }}
                    className={`flex aspect-[3/4] items-center justify-center rounded-xl border p-0.5 transition-transform duration-150 active:translate-y-0.5 ${
                      wrong
                        ? "border-incorrect/60 bg-gradient-to-b from-white to-incorrect/10 cursor-pointer"
                        : hinted
                          ? "border-correct/60 bg-gradient-to-b from-white to-correct/10 cursor-pointer"
                          : selected
                            ? "border-brand-500 bg-gradient-to-b from-white to-brand-100 cursor-pointer"
                            : free
                              ? "border-brand-200/70 bg-gradient-to-b from-white to-[#f3ead9] hover:to-brand-50 cursor-pointer"
                              : "border-ink-400/50 bg-gradient-to-b from-ink-200 to-ink-400/60 cursor-not-allowed"
                    }`}
                    aria-label={`${faceId ? getTileFace(faceId).label : "패"}${free ? "" : " (선택할 수 없음)"}`}
                    aria-disabled={!free}
                    data-free={free}
                  >
                    {faceId && (
                      <MahjongTileFace
                        faceId={faceId}
                        className="h-full w-full"
                        style={free ? undefined : { filter: "grayscale(0.6) brightness(0.65)" }}
                      />
                    )}
                  </button>
                );
              })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="secondary" onClick={showHint}>
              힌트
            </Button>
            <Button variant="secondary" onClick={undo} disabled={history.length === 0}>
              되돌리기
            </Button>
            <Button variant="ghost" onClick={reshuffle}>
              패 다시 섞기
            </Button>
          </div>
        </div>
      )}

      {status === "RESULT" && (
        <>
          <GameResultCard
            score={Math.max(40, 100 - hintsUsed * 8 - undosUsed * 4)}
            maxScore={100}
            bestScore={0}
            duration={finalDuration}
            success={true}
            message={`${positions.length / 2}쌍을 모두 맞추셨어요. 기록 ${formatClock(finalDuration)}`}
            onRetry={() => setStatus("READY")}
            relatedGames={related}
          />
          {bestResult && (
            <div className="mt-4 rounded-2xl bg-sky-100 p-4 text-lg text-ink-700">
              {bestResult.isNewBest ? (
                bestResult.prevBest === null ? (
                  <p className="font-bold text-sky-500">
                    첫 기록이 저장되었어요! {formatClock(bestResult.best)} 🎉
                  </p>
                ) : (
                  <p className="font-bold text-sky-500">
                    이전 최고기록 {formatClock(bestResult.prevBest)} → 이번 {formatClock(finalDuration)}, 새
                    기록을 세우셨어요! 🎉
                  </p>
                )
              ) : (
                <p>
                  이번 기록 {formatClock(finalDuration)} (최고기록 {formatClock(bestResult.best)})
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
