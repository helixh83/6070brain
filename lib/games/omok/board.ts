export type Stone = "black" | "white";
export type Cell = Stone | null;

export const BOARD_SIZE = 15;

export const DIRECTIONS: [number, number][] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

export function inBounds(row: number, col: number): boolean {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

export function createEmptyBoard(): Cell[][] {
  return Array.from({ length: BOARD_SIZE }, () => Array<Cell>(BOARD_SIZE).fill(null));
}

export function otherColor(color: Stone): Stone {
  return color === "black" ? "white" : "black";
}

/** row, col 위치에 color 돌을 두었다고 가정했을 때 5개 이상이 한 줄로 이어지는지 확인한다. */
export function checkWin(board: Cell[][], row: number, col: number, color: Stone): boolean {
  for (const [dr, dc] of DIRECTIONS) {
    let count = 1;

    let r = row + dr;
    let c = col + dc;
    while (inBounds(r, c) && board[r][c] === color) {
      count++;
      r += dr;
      c += dc;
    }

    r = row - dr;
    c = col - dc;
    while (inBounds(r, c) && board[r][c] === color) {
      count++;
      r -= dr;
      c -= dc;
    }

    if (count >= 5) return true;
  }
  return false;
}

export function isBoardFull(board: Cell[][]): boolean {
  return board.every((row) => row.every((cell) => cell !== null));
}
