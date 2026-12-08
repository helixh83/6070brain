import type { Difficulty } from "@/lib/types";

export interface TilePosition {
  id: number;
  col: number;
  row: number;
  layer: number;
}

export type BoardShape = "square" | "diamond" | "hexagon";

export const SHAPE_LABELS: Record<BoardShape, string> = {
  square: "사각형",
  diamond: "마름모",
  hexagon: "육각형",
};

/** 난이도마다 패를 늘어놓는 전체 윤곽 모양을 다르게 해서 같은 난이도라도 다른 느낌을 준다. */
export const SHAPE_BY_DIFFICULTY: Record<Difficulty, BoardShape> = {
  easy: "square",
  normal: "diamond",
  hard: "hexagon",
};

/**
 * 계단식 피라미드 레이아웃. 위층으로 갈수록 가로·세로가 줄어들며 중앙에 정렬된다.
 * 전체 패 개수는 36~72장 범위를 기준으로 하되, 짝을 맞출 수 있도록 항상 짝수로 보정한다.
 */
const LAYOUT_CONFIG: Record<Difficulty, { cols: number; rows: number }[]> = {
  easy: [
    { cols: 8, rows: 4 },
    { cols: 4, rows: 2 },
  ],
  normal: [
    { cols: 11, rows: 7 },
    { cols: 7, rows: 4 },
  ],
  hard: [
    { cols: 10, rows: 6 },
    { cols: 6, rows: 4 },
    { cols: 3, rows: 2 },
  ],
};

/**
 * cols x rows 사각 영역 안에서 어떤 칸을 실제로 채울지 나타내는 마스크를 만든다.
 * "square"는 전부 채우고, "diamond"는 중심에서 맨해튼 거리가 가까운 칸만, "hexagon"은
 * 위/아래 가장자리 줄의 양 끝을 점점 더 깎아내 육각형 윤곽을 만든다.
 */
function shapeMask(shape: BoardShape, cols: number, rows: number): boolean[][] {
  const mask: boolean[][] = Array.from({ length: rows }, () => Array<boolean>(cols).fill(true));
  if (shape === "square" || cols < 3 || rows < 3) return mask;

  if (shape === "diamond") {
    const cx = (cols - 1) / 2;
    const cy = (rows - 1) / 2;
    const halfW = cols / 2;
    const halfH = rows / 2;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const nx = Math.abs(col - cx) / halfW;
        const ny = Math.abs(row - cy) / halfH;
        mask[row][col] = nx + ny <= 1.08;
      }
    }
    return mask;
  }

  // hexagon: 위/아래 테두리 쪽 줄일수록 양 끝 칸을 더 많이 깎아 육각형 윤곽을 만든다.
  const cutRows = Math.max(1, Math.floor(rows / 3));
  const maxTrim = Math.max(1, Math.floor(cols / 4));
  for (let row = 0; row < rows; row++) {
    let trim = 0;
    if (row < cutRows) {
      trim = Math.round(((cutRows - row) / cutRows) * maxTrim);
    } else if (row >= rows - cutRows) {
      const distFromEdge = row - (rows - cutRows) + 1;
      trim = Math.round((distFromEdge / cutRows) * maxTrim);
    }
    for (let col = 0; col < cols; col++) {
      mask[row][col] = col >= trim && col <= cols - 1 - trim;
    }
  }
  return mask;
}

export function buildLayout(difficulty: Difficulty): TilePosition[] {
  const configs = LAYOUT_CONFIG[difficulty];
  const shape = SHAPE_BY_DIFFICULTY[difficulty];
  const baseCols = configs[0].cols;
  const baseRows = configs[0].rows;

  const positions: TilePosition[] = [];
  let nextId = 0;

  configs.forEach((config, layer) => {
    const offsetCol = Math.floor((baseCols - config.cols) / 2);
    const offsetRow = Math.floor((baseRows - config.rows) / 2);
    const mask = shapeMask(shape, config.cols, config.rows);
    for (let row = 0; row < config.rows; row++) {
      for (let col = 0; col < config.cols; col++) {
        if (!mask[row][col]) continue;
        positions.push({ id: nextId++, col: offsetCol + col, row: offsetRow + row, layer });
      }
    }
  });

  if (positions.length % 2 !== 0) {
    positions.pop();
  }

  return positions;
}

export function boardSize(positions: TilePosition[]): { cols: number; rows: number } {
  const cols = Math.max(...positions.map((p) => p.col)) + 1;
  const rows = Math.max(...positions.map((p) => p.row)) + 1;
  return { cols, rows };
}

/**
 * 패 하나가 "자유 패"인지 판정한다.
 * 조건: (1) 바로 위층 같은 자리에 패가 없고, (2) 같은 층에서 좌/우 중 한쪽이 비어 있어야 한다.
 */
export function isFree(positions: TilePosition[], id: number, present: Set<number>): boolean {
  const tile = positions.find((p) => p.id === id);
  if (!tile) return false;

  const covered = positions.some(
    (p) => p.id !== id && present.has(p.id) && p.layer === tile.layer + 1 && p.col === tile.col && p.row === tile.row
  );
  if (covered) return false;

  const leftBlocked = positions.some(
    (p) => p.id !== id && present.has(p.id) && p.layer === tile.layer && p.row === tile.row && p.col === tile.col - 1
  );
  const rightBlocked = positions.some(
    (p) => p.id !== id && present.has(p.id) && p.layer === tile.layer && p.row === tile.row && p.col === tile.col + 1
  );

  return !leftBlocked || !rightBlocked;
}

/** 선택할 수 없는 패를 눌렀을 때 보여줄 이유. */
export function blockedReason(positions: TilePosition[], id: number, present: Set<number>): "covered" | "blocked" {
  const tile = positions.find((p) => p.id === id)!;
  const covered = positions.some(
    (p) => p.id !== id && present.has(p.id) && p.layer === tile.layer + 1 && p.col === tile.col && p.row === tile.row
  );
  return covered ? "covered" : "blocked";
}
