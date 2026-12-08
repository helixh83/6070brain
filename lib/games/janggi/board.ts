export type JanggiColor = "red" | "blue";
export type PieceType = "general" | "guard" | "horse" | "elephant" | "chariot" | "cannon" | "soldier";

export interface Piece {
  type: PieceType;
  color: JanggiColor;
}

export type Square = Piece | null;
export type JanggiBoard = Square[][];

export const ROWS = 10;
export const COLS = 9;

export interface Pos {
  row: number;
  col: number;
}

export function inBounds(row: number, col: number): boolean {
  return row >= 0 && row < ROWS && col >= 0 && col < COLS;
}

export function otherColor(color: JanggiColor): JanggiColor {
  return color === "red" ? "blue" : "red";
}

/** red(위)는 아래로(+row), blue(아래)는 위로(-row) 전진한다. */
export function forwardDir(color: JanggiColor): number {
  return color === "red" ? 1 : -1;
}

function palaceRows(color: JanggiColor): [number, number, number] {
  return color === "red" ? [0, 1, 2] : [7, 8, 9];
}

export function isPalace(color: JanggiColor, row: number, col: number): boolean {
  const [top, , bottom] = palaceRows(color);
  return row >= top && row <= bottom && col >= 3 && col <= 5;
}

export function isAnyPalace(row: number, col: number): JanggiColor | null {
  if (isPalace("red", row, col)) return "red";
  if (isPalace("blue", row, col)) return "blue";
  return null;
}

/** 궁(General)·사(Guard)가 궁성 안에서 대각선으로 한 칸 이동할 수 있는 간선(모서리<->중앙). */
function palaceDiagonalEdges(color: JanggiColor): [Pos, Pos][] {
  const [top, mid, bottom] = palaceRows(color);
  const center: Pos = { row: mid, col: 4 };
  return [
    [{ row: top, col: 3 }, center],
    [{ row: top, col: 5 }, center],
    [{ row: bottom, col: 3 }, center],
    [{ row: bottom, col: 5 }, center],
  ];
}

function allPalaceDiagonalEdges(): [Pos, Pos][] {
  return [...palaceDiagonalEdges("red"), ...palaceDiagonalEdges("blue")];
}

/** 궁성 대각선 인접 칸(한 칸짜리 이동 대상) 목록. */
function palaceDiagonalNeighbors(row: number, col: number): Pos[] {
  const neighbors: Pos[] = [];
  for (const [a, b] of allPalaceDiagonalEdges()) {
    if (a.row === row && a.col === col) neighbors.push(b);
    else if (b.row === row && b.col === col) neighbors.push(a);
  }
  return neighbors;
}

/** 차(Chariot)가 궁성을 가로질러 미끄러질 수 있는 3칸짜리 대각선 직선들. */
function palaceDiagonalLines(): Pos[][] {
  const lines: Pos[][] = [];
  for (const color of ["red", "blue"] as const) {
    const [top, mid, bottom] = palaceRows(color);
    lines.push([{ row: top, col: 3 }, { row: mid, col: 4 }, { row: bottom, col: 5 }]);
    lines.push([{ row: top, col: 5 }, { row: mid, col: 4 }, { row: bottom, col: 3 }]);
  }
  return lines;
}

export function createInitialBoard(): JanggiBoard {
  const board: JanggiBoard = Array.from({ length: ROWS }, () => Array<Square>(COLS).fill(null));

  const place = (row: number, col: number, type: PieceType, color: JanggiColor) => {
    board[row][col] = { type, color };
  };

  for (const [backRow, generalRow, cannonRow, soldierRow, color] of [
    [0, 1, 2, 3, "red"],
    [9, 8, 7, 6, "blue"],
  ] as [number, number, number, number, JanggiColor][]) {
    place(backRow, 0, "chariot", color);
    place(backRow, 1, "horse", color);
    place(backRow, 2, "elephant", color);
    place(backRow, 3, "guard", color);
    place(backRow, 5, "guard", color);
    place(backRow, 6, "elephant", color);
    place(backRow, 7, "horse", color);
    place(backRow, 8, "chariot", color);
    place(generalRow, 4, "general", color);
    place(cannonRow, 1, "cannon", color);
    place(cannonRow, 7, "cannon", color);
    for (const col of [0, 2, 4, 6, 8]) {
      place(soldierRow, col, "soldier", color);
    }
  }

  return board;
}

export function cloneBoard(board: JanggiBoard): JanggiBoard {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function applyMoveToBoard(board: JanggiBoard, from: Pos, to: Pos): JanggiBoard {
  const next = cloneBoard(board);
  next[to.row][to.col] = next[from.row][from.col];
  next[from.row][from.col] = null;
  return next;
}

function slide(board: JanggiBoard, row: number, col: number, color: JanggiColor, dr: number, dc: number): Pos[] {
  const moves: Pos[] = [];
  let r = row + dr;
  let c = col + dc;
  while (inBounds(r, c)) {
    const occ = board[r][c];
    if (!occ) {
      moves.push({ row: r, col: c });
    } else {
      if (occ.color !== color) moves.push({ row: r, col: c });
      break;
    }
    r += dr;
    c += dc;
  }
  return moves;
}

function chariotMoves(board: JanggiBoard, row: number, col: number, color: JanggiColor): Pos[] {
  const moves = [
    ...slide(board, row, col, color, -1, 0),
    ...slide(board, row, col, color, 1, 0),
    ...slide(board, row, col, color, 0, -1),
    ...slide(board, row, col, color, 0, 1),
  ];

  for (const line of palaceDiagonalLines()) {
    const idx = line.findIndex((p) => p.row === row && p.col === col);
    if (idx === -1) continue;
    for (const dir of [-1, 1]) {
      let i = idx + dir;
      while (i >= 0 && i < line.length) {
        const { row: r, col: c } = line[i];
        const occ = board[r][c];
        if (!occ) {
          moves.push({ row: r, col: c });
        } else {
          if (occ.color !== color) moves.push({ row: r, col: c });
          break;
        }
        i += dir;
      }
    }
  }
  return moves;
}

function cannonMoves(board: JanggiBoard, row: number, col: number, color: JanggiColor): Pos[] {
  const moves: Pos[] = [];

  const scan = (cells: Pos[]) => {
    let screenIdx = -1;
    for (let i = 0; i < cells.length; i++) {
      if (board[cells[i].row][cells[i].col]) {
        screenIdx = i;
        break;
      }
    }
    if (screenIdx === -1) return;
    const screen = board[cells[screenIdx].row][cells[screenIdx].col];
    if (!screen || screen.type === "cannon") return;

    for (let i = screenIdx + 1; i < cells.length; i++) {
      const occ = board[cells[i].row][cells[i].col];
      if (!occ) {
        moves.push(cells[i]);
      } else {
        if (occ.color !== color && occ.type !== "cannon") moves.push(cells[i]);
        break;
      }
    }
  };

  const toEdge = (dr: number, dc: number): Pos[] => {
    const cells: Pos[] = [];
    let r = row + dr;
    let c = col + dc;
    while (inBounds(r, c)) {
      cells.push({ row: r, col: c });
      r += dr;
      c += dc;
    }
    return cells;
  };

  scan(toEdge(-1, 0));
  scan(toEdge(1, 0));
  scan(toEdge(0, -1));
  scan(toEdge(0, 1));

  for (const line of palaceDiagonalLines()) {
    const idx = line.findIndex((p) => p.row === row && p.col === col);
    if (idx !== 0 && idx !== line.length - 1) continue;
    const cells = idx === 0 ? [line[1], line[2]] : [line[1], line[0]];
    scan(cells);
  }

  return moves;
}

function generalGuardMoves(board: JanggiBoard, row: number, col: number, color: JanggiColor): Pos[] {
  const moves: Pos[] = [];
  const candidates: Pos[] = [
    { row: row - 1, col },
    { row: row + 1, col },
    { row, col: col - 1 },
    { row, col: col + 1 },
    ...palaceDiagonalNeighbors(row, col),
  ];
  for (const p of candidates) {
    if (!isPalace(color, p.row, p.col)) continue;
    const occ = board[p.row][p.col];
    if (!occ || occ.color !== color) moves.push(p);
  }
  return moves;
}

function horseMoves(board: JanggiBoard, row: number, col: number, color: JanggiColor): Pos[] {
  const moves: Pos[] = [];
  const steps: [number, number, number, number][] = [
    [-1, 0, -2, -1],
    [-1, 0, -2, 1],
    [1, 0, 2, -1],
    [1, 0, 2, 1],
    [0, -1, -1, -2],
    [0, 1, -1, 2],
    [0, -1, 1, -2],
    [0, 1, 1, 2],
  ];
  for (const [legDr, legDc, dr, dc] of steps) {
    const legRow = row + legDr;
    const legCol = col + legDc;
    if (!inBounds(legRow, legCol) || board[legRow][legCol]) continue;
    const r = row + dr;
    const c = col + dc;
    if (!inBounds(r, c)) continue;
    const occ = board[r][c];
    if (!occ || occ.color !== color) moves.push({ row: r, col: c });
  }
  return moves;
}

function elephantMoves(board: JanggiBoard, row: number, col: number, color: JanggiColor): Pos[] {
  const moves: Pos[] = [];
  const dirs: [number, number][] = [
    [-3, -2],
    [-3, 2],
    [3, -2],
    [3, 2],
    [-2, -3],
    [-2, 3],
    [2, -3],
    [2, 3],
  ];
  for (const [dr, dc] of dirs) {
    const vertFirst = Math.abs(dr) === 3;
    const sr = Math.sign(dr);
    const sc = Math.sign(dc);
    const leg1 = vertFirst ? { row: row + sr, col } : { row, col: col + sc };
    const leg2 = vertFirst ? { row: row + sr * 2, col: col + sc } : { row: row + sr, col: col + sc * 2 };
    if (!inBounds(leg1.row, leg1.col) || board[leg1.row][leg1.col]) continue;
    if (!inBounds(leg2.row, leg2.col) || board[leg2.row][leg2.col]) continue;
    const r = row + dr;
    const c = col + dc;
    if (!inBounds(r, c)) continue;
    const occ = board[r][c];
    if (!occ || occ.color !== color) moves.push({ row: r, col: c });
  }
  return moves;
}

function soldierMoves(board: JanggiBoard, row: number, col: number, color: JanggiColor): Pos[] {
  const moves: Pos[] = [];
  const fwd = forwardDir(color);
  const candidates: Pos[] = [
    { row: row + fwd, col },
    { row, col: col - 1 },
    { row, col: col + 1 },
  ];
  for (const p of candidates) {
    if (!inBounds(p.row, p.col)) continue;
    const occ = board[p.row][p.col];
    if (!occ || occ.color !== color) moves.push(p);
  }
  for (const p of palaceDiagonalNeighbors(row, col)) {
    if (Math.sign(p.row - row) !== fwd) continue;
    const occ = board[p.row][p.col];
    if (!occ || occ.color !== color) moves.push(p);
  }
  return moves;
}

/** 자리 이동 규칙만 따르는 의사-합법수(자신의 궁이 장군에 몰리는지는 확인하지 않음). */
export function pseudoMoves(board: JanggiBoard, row: number, col: number): Pos[] {
  const piece = board[row][col];
  if (!piece) return [];
  switch (piece.type) {
    case "chariot":
      return chariotMoves(board, row, col, piece.color);
    case "cannon":
      return cannonMoves(board, row, col, piece.color);
    case "general":
    case "guard":
      return generalGuardMoves(board, row, col, piece.color);
    case "horse":
      return horseMoves(board, row, col, piece.color);
    case "elephant":
      return elephantMoves(board, row, col, piece.color);
    case "soldier":
      return soldierMoves(board, row, col, piece.color);
    default:
      return [];
  }
}

export function findGeneral(board: JanggiBoard, color: JanggiColor): Pos | null {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = board[r][c];
      if (p && p.color === color && p.type === "general") return { row: r, col: c };
    }
  }
  return null;
}

export function isSquareAttacked(board: JanggiBoard, row: number, col: number, byColor: JanggiColor): boolean {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const p = board[r][c];
      if (!p || p.color !== byColor) continue;
      const moves = pseudoMoves(board, r, c);
      if (moves.some((m) => m.row === row && m.col === col)) return true;
    }
  }
  return false;
}

export function isInCheck(board: JanggiBoard, color: JanggiColor): boolean {
  const general = findGeneral(board, color);
  if (!general) return true;
  return isSquareAttacked(board, general.row, general.col, otherColor(color));
}

export interface LegalMove {
  from: Pos;
  to: Pos;
}

/** color 차례의 합법수를 모두 생성한다(자신의 궁이 장군에 몰리게 되는 수는 제외). */
export function generateLegalMoves(board: JanggiBoard, color: JanggiColor): LegalMove[] {
  const moves: LegalMove[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const piece = board[r][c];
      if (!piece || piece.color !== color) continue;
      for (const to of pseudoMoves(board, r, c)) {
        const next = applyMoveToBoard(board, { row: r, col: c }, to);
        if (!isInCheck(next, color)) {
          moves.push({ from: { row: r, col: c }, to });
        }
      }
    }
  }
  return moves;
}

/** 필기체 폰트(Ma Shan Zheng)의 글리프 범위에 맞춰 車·馬·漢은 간체 자형(车·马·汉)으로 표기한다. */
export const PIECE_LABELS: Record<PieceType, { red: string; blue: string }> = {
  general: { red: "汉", blue: "楚" },
  guard: { red: "士", blue: "士" },
  horse: { red: "马", blue: "马" },
  elephant: { red: "象", blue: "象" },
  chariot: { red: "车", blue: "车" },
  cannon: { red: "包", blue: "包" },
  soldier: { red: "兵", blue: "卒" },
};
