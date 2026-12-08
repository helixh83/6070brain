"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord, type RecordResultOutcome } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import {
  applyMoveToBoard,
  COLS,
  createInitialBoard,
  generateLegalMoves,
  isInCheck,
  PIECE_LABELS,
  ROWS,
  type JanggiBoard,
  type JanggiColor,
  type LegalMove,
  type PieceType,
  type Pos,
} from "@/lib/games/janggi/board";
import { pickAiMove } from "@/lib/games/janggi/ai";
import Disc3D from "@/components/game/Disc3D";
import type { Difficulty, GameStatus } from "@/lib/types";

const DIFFICULTY_OPTIONS: DifficultyOption[] = [
  { value: "easy", label: "쉬움", helper: "컴퓨터가 여유있게 둬요" },
  { value: "normal", label: "보통", helper: "컴퓨터가 적당히 막아요" },
  { value: "hard", label: "어려움", helper: "컴퓨터가 빈틈없이 막아요" },
];

/**
 * 실제 장기 알은 궁(한/초)이 가장 크고, 차·포·마·상이 중간, 사·병(졸)이 가장 작은
 * 3단계 크기로 만들어진다. 말의 격에 따라 알 크기와 글자 크기를 함께 줄인다.
 */
const PIECE_SIZE: Record<PieceType, { disc: string; font: string }> = {
  general: { disc: "h-full w-full", font: "text-3xl sm:text-4xl" },
  chariot: { disc: "h-[92%] w-[92%]", font: "text-2xl sm:text-3xl" },
  cannon: { disc: "h-[92%] w-[92%]", font: "text-2xl sm:text-3xl" },
  horse: { disc: "h-[92%] w-[92%]", font: "text-2xl sm:text-3xl" },
  elephant: { disc: "h-[92%] w-[92%]", font: "text-2xl sm:text-3xl" },
  guard: { disc: "h-[76%] w-[76%]", font: "text-lg sm:text-xl" },
  soldier: { disc: "h-[76%] w-[76%]", font: "text-lg sm:text-xl" },
};

const HUMAN: JanggiColor = "blue";
const AI: JanggiColor = "red";

type Result = "human" | "ai";

interface HistoryEntry {
  move: LegalMove;
  color: JanggiColor;
}

function rebuildBoard(history: HistoryEntry[]): JanggiBoard {
  let board = createInitialBoard();
  for (const { move } of history) {
    board = applyMoveToBoard(board, move.from, move.to);
  }
  return board;
}

export default function JanggiGame() {
  const game = getGameById("janggi")!;
  const related = GAMES.filter((g) => g.id !== game.id).slice(0, 3);
  const { recordResult, resetSaved } = useGameRecord(game.id);

  const [status, setStatus] = useState<GameStatus>("READY");
  const [difficulty, setDifficulty] = useState<Difficulty>("normal");
  const [board, setBoard] = useState<JanggiBoard>(createInitialBoard());
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [turn, setTurn] = useState<JanggiColor>(HUMAN);
  const [thinking, setThinking] = useState(false);
  const [selected, setSelected] = useState<Pos | null>(null);
  const [lastMove, setLastMove] = useState<LegalMove | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [undosUsed, setUndosUsed] = useState(0);
  const [finalDuration, setFinalDuration] = useState(0);
  const [recordOutcome, setRecordOutcome] = useState<RecordResultOutcome | null>(null);
  const startedAt = useRef<number>(0);
  const panelRef = useRef<HTMLDivElement>(null);

  // 게임을 시작하면 큰 보드가 화면 아래로 잘려 보이지 않도록 보드 영역으로 스크롤해준다.
  useEffect(() => {
    if (status === "PLAYING") panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [status]);

  const legalFromSelected: Pos[] =
    selected && status === "PLAYING" && turn === HUMAN
      ? generateLegalMoves(board, HUMAN)
          .filter((m) => m.from.row === selected.row && m.from.col === selected.col)
          .map((m) => m.to)
      : [];

  function startGame() {
    resetSaved();
    setBoard(createInitialBoard());
    setHistory([]);
    setTurn(HUMAN);
    setThinking(false);
    setSelected(null);
    setLastMove(null);
    setResult(null);
    setUndosUsed(0);
    startedAt.current = Date.now();
    setStatus("PLAYING");
  }

  function finishGame(outcome: Result) {
    // 클릭 핸들러와 그 안의 지연 호출에서만 실행되며 렌더링 중에는 호출되지 않는다.
    // eslint-disable-next-line react-hooks/purity
    const duration = Math.round((Date.now() - startedAt.current) / 1000);
    const score = outcome === "human" ? Math.max(60, 100 - undosUsed * 5) : 20;
    setRecordOutcome(recordResult({ score, maxScore: 100, difficulty, duration, success: outcome === "human" }));
    setResult(outcome);
    setFinalDuration(duration);
    setStatus("RESULT");
  }

  function runAiTurn(boardAfterHuman: JanggiBoard, historyAfterHuman: HistoryEntry[]) {
    setTurn(AI);
    setThinking(true);
    setTimeout(() => {
      const move = pickAiMove(boardAfterHuman, AI, difficulty);
      if (!move) {
        finishGame("human");
        return;
      }
      const afterAi = applyMoveToBoard(boardAfterHuman, move.from, move.to);
      setBoard(afterAi);
      setHistory([...historyAfterHuman, { move, color: AI }]);
      setLastMove(move);
      setThinking(false);

      if (generateLegalMoves(afterAi, HUMAN).length === 0) {
        finishGame("ai");
        return;
      }
      setTurn(HUMAN);
    }, 500);
  }

  function handleCellClick(row: number, col: number) {
    if (status !== "PLAYING" || turn !== HUMAN || thinking) return;

    const piece = board[row][col];

    if (selected && legalFromSelected.some((p) => p.row === row && p.col === col)) {
      const move: LegalMove = { from: selected, to: { row, col } };
      const afterHuman = applyMoveToBoard(board, move.from, move.to);
      const historyAfterHuman = [...history, { move, color: HUMAN }];
      setBoard(afterHuman);
      setHistory(historyAfterHuman);
      setLastMove(move);
      setSelected(null);

      if (generateLegalMoves(afterHuman, AI).length === 0) {
        finishGame("human");
        return;
      }
      runAiTurn(afterHuman, historyAfterHuman);
      return;
    }

    if (piece && piece.color === HUMAN) {
      setSelected({ row, col });
    } else {
      setSelected(null);
    }
  }

  function undo() {
    if (status !== "PLAYING" || thinking || history.length < 2) return;
    const newHistory = history.slice(0, -2);
    setHistory(newHistory);
    setBoard(rebuildBoard(newHistory));
    setSelected(null);
    setLastMove(newHistory.length > 0 ? newHistory[newHistory.length - 1].move : null);
    setUndosUsed((u) => u + 1);
  }

  function resign() {
    if (status !== "PLAYING" || thinking) return;
    finishGame("ai");
  }

  const checkedColor: JanggiColor | null =
    status === "PLAYING" ? (isInCheck(board, turn) ? turn : null) : null;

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
          <div className="mb-3 min-h-[3rem]" aria-live="polite">
            <p className="text-lg font-bold text-ink-700">
              {thinking
                ? "컴퓨터가 생각 중이에요..."
                : turn === HUMAN
                  ? "당신 차례예요 (초록 말)"
                  : "컴퓨터 차례예요 (빨간 말)"}
              {checkedColor && (
                <span className="ml-2 rounded-lg bg-incorrect/10 px-2 py-1 text-base font-extrabold text-incorrect">
                  장군!
                </span>
              )}
            </p>
          </div>

          <div
            className="board-wood relative mx-auto w-full max-w-[46rem] rounded-xl border border-[#8b5e34]/50"
            style={{ padding: "6%", aspectRatio: `${COLS} / ${ROWS}`, maxHeight: "80vh" }}
          >
            {/* 장기판도 칸이 아니라 선과 선이 만나는 교차점에 말을 올려놓으므로, 눈금선과 궁성 대각선을 그린다. */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {Array.from({ length: COLS }, (_, c) => {
                const x = (c / (COLS - 1)) * 100;
                return (
                  <line key={`c${c}`} x1={x} y1={0} x2={x} y2={100} stroke="#4a2f17" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                );
              })}
              {Array.from({ length: ROWS }, (_, r) => {
                const y = (r / (ROWS - 1)) * 100;
                return (
                  <line key={`r${r}`} x1={0} y1={y} x2={100} y2={y} stroke="#4a2f17" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                );
              })}
              {([
                [0, 2],
                [7, 9],
              ] as const).map(([top, bottom]) => {
                const x1 = (3 / (COLS - 1)) * 100;
                const x2 = (5 / (COLS - 1)) * 100;
                const yTop = (top / (ROWS - 1)) * 100;
                const yBottom = (bottom / (ROWS - 1)) * 100;
                return (
                  <g key={`palace-${top}`}>
                    <line x1={x1} y1={yTop} x2={x2} y2={yBottom} stroke="#4a2f17" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                    <line x1={x2} y1={yTop} x2={x1} y2={yBottom} stroke="#4a2f17" strokeWidth="0.3" vectorEffect="non-scaling-stroke" />
                  </g>
                );
              })}
            </svg>

            {board.flatMap((rowCells, row) =>
              rowCells.map((cell, col) => {
                const isSelected = selected?.row === row && selected?.col === col;
                const isTarget = legalFromSelected.some((p) => p.row === row && p.col === col);
                const isLastFrom = lastMove?.from.row === row && lastMove?.from.col === col;
                const isLastTo = lastMove?.to.row === row && lastMove?.to.col === col;
                const label = cell ? PIECE_LABELS[cell.type][cell.color] : null;
                const left = (col / (COLS - 1)) * 100;
                const top = (row / (ROWS - 1)) * 100;
                return (
                  <button
                    key={`${row}-${col}`}
                    onClick={() => handleCellClick(row, col)}
                    className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                    style={{
                      left: `${left}%`,
                      top: `${top}%`,
                      width: "clamp(2.2rem, 11%, 3.8rem)",
                      height: "clamp(2.2rem, 11%, 3.8rem)",
                    }}
                    aria-label={
                      cell
                        ? `${row + 1}행 ${col + 1}열, ${cell.color === "blue" ? "초록" : "빨간"} ${label}`
                        : `${row + 1}행 ${col + 1}열${isTarget ? " (이동 가능)" : ""}`
                    }
                  >
                    {cell && (
                      <Disc3D
                        className={PIECE_SIZE[cell.type].disc}
                        shape="hex"
                        depth={7}
                        tilt={3}
                        edgeColor="#d8c9a3"
                        faceBackground="#f8f1dc"
                        faceClassName={`font-brush-hanja ${PIECE_SIZE[cell.type].font} ${
                          cell.color === "blue" ? "text-emerald-700" : "text-red-700"
                        }`}
                        glow={
                          isSelected
                            ? "var(--color-brand-600)"
                            : isLastFrom || isLastTo
                              ? "var(--color-correct)"
                              : undefined
                        }
                      >
                        {label}
                      </Disc3D>
                    )}
                    {!cell && isTarget && (
                      <span className="block h-[35%] w-[35%] rounded-full bg-amber-400/80" />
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

      {status === "RESULT" && recordOutcome && (
        <GameResultCard
          score={result === "human" ? Math.max(60, 100 - undosUsed * 5) : 20}
          maxScore={100}
          bestScore={recordOutcome.bestScore}
          duration={finalDuration}
          success={result === "human"}
          isNewBestScore={recordOutcome.isNewBestScore}
          message={
            result === "human" ? "축하합니다! 장기에서 이기셨어요. 🎉" : "아쉽게 졌어요. 다시 도전해보세요."
          }
          onRetry={() => setStatus("READY")}
          relatedGames={related}
        />
      )}
    </div>
  );
}
