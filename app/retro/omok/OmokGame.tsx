"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import {
  BOARD_SIZE,
  checkWin,
  createEmptyBoard,
  isBoardFull,
  type Cell,
  type Stone,
} from "@/lib/games/omok/board";
import { pickAiMove } from "@/lib/games/omok/ai";
import Disc3D from "@/components/game/Disc3D";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "컴퓨터가 여유있게 둬요" },
  { value: "normal", label: "보통", helper: "컴퓨터가 적당히 막아요" },
  { value: "hard", label: "어려움", helper: "컴퓨터가 빈틈없이 막아요" },
];

const HUMAN: Stone = "black";
const AI: Stone = "white";

type Result = "human" | "ai" | "draw";
interface Move {
  row: number;
  col: number;
  color: Stone;
}

function applyMove(board: Cell[][], row: number, col: number, color: Stone): Cell[][] {
  const next = board.map((r) => [...r]);
  next[row][col] = color;
  return next;
}

function rebuildBoard(history: Move[]): Cell[][] {
  const board = createEmptyBoard();
  for (const move of history) {
    board[move.row][move.col] = move.color;
  }
  return board;
}

export default function OmokGame() {
  const game = getGameById("omok")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { bestScore, recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [board, setBoard] = useState<Cell[][]>(createEmptyBoard());
  const [history, setHistory] = useState<Move[]>([]);
  const [turn, setTurn] = useState<"human" | "ai">("human");
  const [thinking, setThinking] = useState(false);
  const [lastMove, setLastMove] = useState<{ row: number; col: number } | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [undosUsed, setUndosUsed] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const startedAt = useRef<number>(0);
  const panelRef = useRef<HTMLDivElement>(null);

  // 게임을 시작하면 큰 보드가 화면 아래로 잘려 보이지 않도록 보드 영역으로 스크롤해준다.
  useEffect(() => {
    if (status === "PLAYING") panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [status]);

  function startGame() {
    resetSaved();
    setBoard(createEmptyBoard());
    setHistory([]);
    setTurn("human");
    setThinking(false);
    setLastMove(null);
    setResult(null);
    setUndosUsed(0);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  function finishGame(outcome: Result) {
    // 돌을 놓는 클릭 핸들러와 그 안의 지연 호출에서만 실행되며 렌더링 중에는 호출되지 않는다.
    // eslint-disable-next-line react-hooks/purity
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    const score = outcome === "human" ? Math.max(60, 100 - undosUsed * 5) : outcome === "draw" ? 50 : 20;
    recordResult({ score, maxScore: 100, difficulty, duration, success: outcome === "human" });
    setResult(outcome);
    setFinalDuration(duration);
    setStatus("RESULT");
  }

  function handleCellClick(row: number, col: number) {
    if (status !== "PLAYING" || turn !== "human" || thinking || board[row][col] !== null) return;

    const afterHuman = applyMove(board, row, col, HUMAN);
    const historyAfterHuman = [...history, { row, col, color: HUMAN }];
    setBoard(afterHuman);
    setHistory(historyAfterHuman);
    setLastMove({ row, col });

    if (checkWin(afterHuman, row, col, HUMAN)) {
      finishGame("human");
      return;
    }
    if (isBoardFull(afterHuman)) {
      finishGame("draw");
      return;
    }

    setTurn("ai");
    setThinking(true);
    setTimeout(() => {
      const move = pickAiMove(afterHuman, AI, difficulty);
      if (!move) {
        finishGame("draw");
        return;
      }
      const afterAi = applyMove(afterHuman, move.row, move.col, AI);
      setBoard(afterAi);
      setHistory([...historyAfterHuman, { row: move.row, col: move.col, color: AI }]);
      setLastMove(move);
      setThinking(false);

      if (checkWin(afterAi, move.row, move.col, AI)) {
        finishGame("ai");
        return;
      }
      if (isBoardFull(afterAi)) {
        finishGame("draw");
        return;
      }
      setTurn("human");
    }, 500);
  }

  function undo() {
    if (status !== "PLAYING" || thinking || history.length < 2) return;
    const newHistory = history.slice(0, -2);
    setHistory(newHistory);
    setBoard(rebuildBoard(newHistory));
    setLastMove(newHistory.length > 0 ? newHistory[newHistory.length - 1] : null);
    setUndosUsed((u) => u + 1);
  }

  function resign() {
    if (status !== "PLAYING" || thinking) return;
    finishGame("ai");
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
        <div ref={panelRef} className="scroll-mt-6 rounded-2xl border border-brand-100 bg-white p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-lg font-bold text-ink-700" aria-live="polite">
              {thinking ? "컴퓨터가 생각 중이에요..." : turn === "human" ? "당신 차례예요 (검은 돌)" : "컴퓨터 차례예요"}
            </p>
          </div>

          <div
            className="board-wood relative mx-auto aspect-square w-full max-w-[52rem] rounded-xl border border-[#8b5e34]/50"
            style={{ padding: "4.5%", maxHeight: "80vh" }}
          >
            {/* 바둑판처럼 선과 선이 만나는 교차점에 돌을 올려놓으므로, 칸이 아니라 눈금선을 그린다. */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {Array.from({ length: BOARD_SIZE }, (_, i) => {
                const pos = (i / (BOARD_SIZE - 1)) * 100;
                return (
                  <g key={i}>
                    <line x1={pos} y1={0} x2={pos} y2={100} stroke="#5c3d1f" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
                    <line x1={0} y1={pos} x2={100} y2={pos} stroke="#5c3d1f" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
                  </g>
                );
              })}
            </svg>

            {board.flatMap((rowCells, row) =>
              rowCells.map((cell, col) => {
                const isLast = lastMove?.row === row && lastMove?.col === col;
                const left = (col / (BOARD_SIZE - 1)) * 100;
                const top = (row / (BOARD_SIZE - 1)) * 100;
                return (
                  <button
                    key={`${row}-${col}`}
                    onClick={() => handleCellClick(row, col)}
                    disabled={turn !== "human" || thinking || cell !== null}
                    className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center disabled:cursor-default"
                    style={{ left: `${left}%`, top: `${top}%`, width: "clamp(1rem, 6%, 2.2rem)", height: "clamp(1rem, 6%, 2.2rem)" }}
                    aria-label={cell ? `${row + 1}행 ${col + 1}열, ${cell === "black" ? "검은 돌" : "흰 돌"}` : `${row + 1}행 ${col + 1}열에 돌 놓기`}
                  >
                    {cell && (
                      <Disc3D
                        className="h-[88%] w-[88%]"
                        depth={6}
                        tilt={3}
                        edgeColor={cell === "black" ? "#05060a" : "#aab0ba"}
                        faceBackground={cell === "black" ? "#111317" : "#f5f5f5"}
                        faceBoxShadow={`inset 0 -3px 4px rgba(0,0,0,${cell === "black" ? 0.6 : 0.2}), inset 0 2px 2px rgba(255,255,255,${
                          cell === "black" ? 0.25 : 0.9
                        })`}
                        faceClassName={isLast ? "ring-2 ring-brand-600" : ""}
                      />
                    )}
                  </button>
                );
              })
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="secondary" onClick={undo} disabled={history.length < 2 || thinking}>
              무르기
            </Button>
            <Button variant="ghost" onClick={resign} disabled={thinking}>
              기권하기
            </Button>
          </div>
        </div>
      )}

      {status === "RESULT" && (
        <GameResultCard
          score={result === "human" ? Math.max(60, 100 - undosUsed * 5) : result === "draw" ? 50 : 20}
          maxScore={100}
          bestScore={bestScore}
          duration={finalDuration}
          success={result === "human"}
          message={
            result === "human"
              ? "축하합니다! 오목에서 이기셨어요. 🎉"
              : result === "draw"
                ? "바둑판이 가득 찼어요. 무승부입니다."
                : "아쉽게 졌어요. 다시 도전해보세요."
          }
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
