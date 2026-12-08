import {
  applyMoveToBoard,
  generateLegalMoves,
  otherColor,
  pseudoMoves,
  ROWS,
  COLS,
  type JanggiBoard,
  type JanggiColor,
  type LegalMove,
} from "./board";
import type { Difficulty } from "@/lib/types";

const PIECE_VALUE: Record<string, number> = {
  general: 0,
  guard: 30,
  elephant: 30,
  horse: 50,
  cannon: 70,
  soldier: 20,
  chariot: 130,
};

function materialScore(board: JanggiBoard, color: JanggiColor): number {
  let score = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = board[r][c];
      if (!p) continue;
      const value = PIECE_VALUE[p.type] ?? 0;
      score += p.color === color ? value : -value;
    }
  }
  return score;
}

/** 이동 후 상대가 노려볼 수 있는 가장 비싼 기물(의사-합법수 기준, 간이 전술 평가)을 찾는다. */
function biggestHangingLoss(board: JanggiBoard, mover: JanggiColor): number {
  const opponent = otherColor(mover);
  let worst = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = board[r][c];
      if (!p || p.color !== opponent) continue;
      for (const to of pseudoMoves(board, r, c)) {
        const target = board[to.row][to.col];
        if (target && target.color === mover) {
          worst = Math.max(worst, PIECE_VALUE[target.type] ?? 0);
        }
      }
    }
  }
  return worst;
}

const DEFENSE_WEIGHT: Record<Difficulty, number> = { easy: 0.4, normal: 0.85, hard: 1.1 };
const RANDOMNESS: Record<Difficulty, number> = { easy: 60, normal: 20, hard: 4 };

export function pickAiMove(
  board: JanggiBoard,
  aiColor: JanggiColor,
  difficulty: Difficulty,
  random: () => number = Math.random
): LegalMove | null {
  const humanColor = otherColor(aiColor);
  const moves = generateLegalMoves(board, aiColor);
  if (moves.length === 0) return null;

  for (const move of moves) {
    const next = applyMoveToBoard(board, move.from, move.to);
    if (generateLegalMoves(next, humanColor).length === 0) {
      return move;
    }
  }

  let bestScore = -Infinity;
  let bestMoves: LegalMove[] = [];
  for (const move of moves) {
    const next = applyMoveToBoard(board, move.from, move.to);
    const captured = board[move.to.row][move.to.col];
    const captureBonus = captured ? PIECE_VALUE[captured.type] ?? 0 : 0;
    const hangingLoss = biggestHangingLoss(next, aiColor);
    const score =
      materialScore(next, aiColor) + captureBonus - DEFENSE_WEIGHT[difficulty] * hangingLoss + random() * RANDOMNESS[difficulty];
    if (score > bestScore) {
      bestScore = score;
      bestMoves = [move];
    } else if (score === bestScore) {
      bestMoves.push(move);
    }
  }
  return bestMoves[Math.floor(random() * bestMoves.length)];
}
