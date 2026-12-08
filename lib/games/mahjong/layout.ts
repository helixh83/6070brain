import type { Difficulty } from "@/lib/types";

export interface TilePosition {
  id: number;
  col: number;
  row: number;
  layer: number;
}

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
    { cols: 9, rows: 5 },
    { cols: 6, rows: 3 },
  ],
  hard: [
    { cols: 9, rows: 6 },
    { cols: 6, rows: 3 },
    { cols: 3, rows: 1 },
  ],
};

export function buildLayout(difficulty: Difficulty): TilePosition[] {
  const configs = LAYOUT_CONFIG[difficulty];
  const baseCols = configs[0].cols;
  const baseRows = configs[0].rows;

  const positions: TilePosition[] = [];
  let nextId = 0;

  configs.forEach((config, layer) => {
    const offsetCol = Math.floor((baseCols - config.cols) / 2);
    const offsetRow = Math.floor((baseRows - config.rows) / 2);
    for (let row = 0; row < config.rows; row++) {
      for (let col = 0; col < config.cols; col++) {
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
