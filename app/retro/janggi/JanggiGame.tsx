"use client";

import { useRef, useState } from "react";
import Button from "@/components/common/Button";
import DifficultySelector, { DifficultyOption } from "@/components/game/DifficultySelector";
import GameResultCard from "@/components/game/GameResultCard";
import { useGameRecord } from "@/hooks/useGameRecord";
import { getGameById, GAMES } from "@/data/games";
import {
  applyMoveToBoard,
  COLS,
  createInitialBoard,
  generateLegalMoves,
  isInCheck,
  isPalace,
  PIECE_LABELS,
  ROWS,
  type JanggiBoard,
  type JanggiColor,
  type LegalMove,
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
  const { bestScore, recordResult, resetSaved } = useGameRecord(game.id);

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
  const startedAt = useRef<number>(0);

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
    recordResult({ score, maxScore: 100, difficulty, duration, success: outcome === "human" });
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
        <div className="rounded-2xl border border-brand-100 bg-white p-4 sm:p-6">
          <div className="mb-3 min-h-[3rem]" aria-live="polite">
            <p className="text-lg font-bold text-ink-700">
              {thinking
                ? "컴퓨터가 생각 중이에요..."
                : turn === HUMAN
                  ? "당신 차례예요 (파란 말)"
                  : "컴퓨터 차례예요 (빨간 말)"}
              {checkedColor && (
                <span className="ml-2 rounded-lg bg-incorrect/10 px-2 py-1 text-base font-extrabold text-incorrect">
                  장군!
                </span>
              )}
            </p>
          </div>

          <div
            className="board-wood mx-auto w-full max-w-[34rem] rounded-xl border border-[#8b5e34]/50 p-3"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, 1fr)`,
              gridTemplateRows: `repeat(${ROWS}, 1fr)`,
              gap: "2px",
              aspectRatio: `${COLS} / ${ROWS}`,
            }}
          >
            {board.flatMap((rowCells, row) =>
              rowCells.map((cell, col) => {
                const isSelected = selected?.row === row && selected?.col === col;
                const isTarget = legalFromSelected.some((p) => p.row === row && p.col === col);
                const isLastFrom = lastMove?.from.row === row && lastMove?.from.col === col;
                const isLastTo = lastMove?.to.row === row && lastMove?.to.col === col;
                const inPalace = isPalace("red", row, col) || isPalace("blue", row, col);
                const label = cell ? PIECE_LABELS[cell.type][cell.color] : null;
                return (
                  <button
                    key={`${row}-${col}`}
                    onClick={() => handleCellClick(row, col)}
                    className={`relative flex items-center justify-center rounded-md border border-[#8b5e34]/25 transition ${
                      inPalace ? "bg-brand-100/40" : ""
                    } ${isTarget ? "ring-2 ring-correct" : ""} ${isSelected ? "ring-2 ring-brand-600" : ""}`}
                    aria-label={
                      cell
                        ? `${row + 1}행 ${col + 1}열, ${cell.color === "blue" ? "파란" : "빨간"} ${label}`
                        : `${row + 1}행 ${col + 1}열${isTarget ? " (이동 가능)" : ""}`
                    }
                  >
                    {cell && (
                      <Disc3D
                        className="h-[82%] w-[82%]"
                        shape="hex"
                        depth={7}
                        tilt={3}
                        edgeColor={cell.color === "blue" ? "#062a40" : "#4c0a0a"}
                        faceBackground={
                          cell.color === "blue"
                            ? "radial-gradient(circle at 32% 26%, #7dd3fc, #0c4a6e 78%)"
                            : "radial-gradient(circle at 32% 26%, #fda4af, #7f1d1d 78%)"
                        }
                        faceBoxShadow="inset 0 -4px 5px rgba(0,0,0,0.4), inset 0 2px 2px rgba(255,255,255,0.5)"
                        faceClassName="font-brush-hanja text-xl text-white sm:text-2xl"
                        glow={isLastFrom || isLastTo ? "var(--color-correct)" : undefined}
                      >
                        {label}
                      </Disc3D>
                    )}
                    {!cell && isTarget && <span className="block h-3 w-3 rounded-full bg-correct/70" />}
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
          score={result === "human" ? Math.max(60, 100 - undosUsed * 5) : 20}
          maxScore={100}
          bestScore={bestScore}
          duration={finalDuration}
          success={result === "human"}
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
