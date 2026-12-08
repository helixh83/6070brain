import { BOARD_SIZE, DIRECTIONS, inBounds, otherColor, type Cell, type Stone } from "./board";
import type { Difficulty } from "@/lib/types";

const WIN_SCORE = 10_000_000;

function lineScore(count: number, openEnds: number): number {
  if (count >= 5) return WIN_SCORE;
  if (count === 4) return openEnds === 2 ? 1_000_000 : openEnds === 1 ? 100_000 : 0;
  if (count === 3) return openEnds === 2 ? 8_000 : openEnds === 1 ? 800 : 0;
  if (count === 2) return openEnds === 2 ? 300 : openEnds === 1 ? 60 : 0;
  return openEnds === 2 ? 15 : 5;
}

/** row, col에 color 돌을 두었다고 가정하고 네 방향으로 만들어지는 줄의 위협도를 합산한다. */
function evaluateCellFor(board: Cell[][], row: number, col: number, color: Stone): number {
  let total = 0;
  for (const [dr, dc] of DIRECTIONS) {
    let count = 1;
    let openEnds = 0;

    let r = row + dr;
    let c = col + dc;
    while (inBounds(r, c) && board[r][c] === color) {
      count++;
      r += dr;
      c += dc;
    }
    if (inBounds(r, c) && board[r][c] === null) openEnds++;

    r = row - dr;
    c = col - dc;
    while (inBounds(r, c) && board[r][c] === color) {
      count++;
      r -= dr;
      c -= dc;
    }
    if (inBounds(r, c) && board[r][c] === null) openEnds++;

    total += lineScore(count, openEnds);
  }
  return total;
}

/** 기존 돌에서 두 칸 이내의 빈 칸만 후보로 삼아 탐색 범위를 줄인다. */
function candidateCells(board: Cell[][]): Array<{ row: number; col: number }> {
  const hasStone = board.some((row) => row.some((cell) => cell !== null));
  if (!hasStone) {
    const mid = Math.floor(BOARD_SIZE / 2);
    return [{ row: mid, col: mid }];
  }

  const candidates = new Map<string, { row: number; col: number }>();
  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      if (board[r][c] === null) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (inBounds(nr, nc) && board[nr][nc] === null) {
            candidates.set(`${nr},${nc}`, { row: nr, col: nc });
          }
        }
      }
    }
  }
  return [...candidates.values()];
}

const DEFENSE_WEIGHT: Record<Difficulty, number> = { easy: 0.55, normal: 1.0, hard: 1.3 };
const RANDOMNESS: Record<Difficulty, number> = { easy: 1500, normal: 300, hard: 40 };
const BLOCK_CHANCE: Record<Difficulty, number> = { easy: 0.55, normal: 0.95, hard: 1 };

/**
 * 컴퓨터의 다음 수를 고른다. 즉시 이길 수 있으면 두고, 그렇지 않으면 상대의 승리를
 * (난이도별 확률로) 막은 뒤, 공격·수비 위협도를 합산한 점수가 가장 높은 칸 중 하나를 고른다.
 */
export function pickAiMove(
  board: Cell[][],
  aiColor: Stone,
  difficulty: Difficulty,
  random: () => number = Math.random
): { row: number; col: number } | null {
  const humanColor = otherColor(aiColor);
  const candidates = candidateCells(board);
  if (candidates.length === 0) return null;

  for (const { row, col } of candidates) {
    if (evaluateCellFor(board, row, col, aiColor) >= WIN_SCORE) {
      return { row, col };
    }
  }

  if (random() < BLOCK_CHANCE[difficulty]) {
    for (const { row, col } of candidates) {
      if (evaluateCellFor(board, row, col, humanColor) >= WIN_SCORE) {
        return { row, col };
      }
    }
  }

  let bestScore = -Infinity;
  let bestCells: Array<{ row: number; col: number }> = [];
  for (const { row, col } of candidates) {
    const offense = evaluateCellFor(board, row, col, aiColor);
    const defense = evaluateCellFor(board, row, col, humanColor);
    const score = offense + DEFENSE_WEIGHT[difficulty] * defense + random() * RANDOMNESS[difficulty];
    if (score > bestScore) {
      bestScore = score;
      bestCells = [{ row, col }];
    } else if (score === bestScore) {
      bestCells.push({ row, col });
    }
  }
  return bestCells[Math.floor(random() * bestCells.length)];
}
