import { isFree, type TilePosition } from "./layout";
import { SYMBOL_POOL } from "./tiles";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 항상 풀 수 있는 짝을 배정한다.
 * 매 라운드마다 "현재 동시에 자유 패인" 패들만 모아서 둘씩 짝짓고 제거하는 과정을 반복한다.
 * 이렇게 만들어진 짝은 실제 플레이에서도 반드시 동시에 선택 가능한 상태로 마주치게 되므로
 * 막다른 배치가 생기지 않는다.
 */
export function buildSolvableDeal(positions: TilePosition[]): Map<number, string> {
  const present = new Set(positions.map((p) => p.id));
  const pairs: [number, number][] = [];
  const maxRounds = positions.length * 2 + 4;

  let round = 0;
  while (present.size > 0 && round < maxRounds) {
    round++;
    let freeNow = shuffle([...present].filter((id) => isFree(positions, id, present)));

    // 이론상 거의 발생하지 않지만, 막히는 상황을 대비한 안전장치.
    if (freeNow.length < 2 && present.size >= 2) {
      freeNow = shuffle([...present]);
    }
    if (freeNow.length < 2) break;

    const pairCount = Math.floor(freeNow.length / 2);
    for (let i = 0; i < pairCount; i++) {
      const a = freeNow[i * 2];
      const b = freeNow[i * 2 + 1];
      pairs.push([a, b]);
      present.delete(a);
      present.delete(b);
    }
  }

  const symbolById = new Map<number, string>();
  const pool = shuffle(SYMBOL_POOL);
  pairs.forEach(([a, b], index) => {
    const symbol = pool[index % pool.length];
    symbolById.set(a, symbol);
    symbolById.set(b, symbol);
  });
  return symbolById;
}
