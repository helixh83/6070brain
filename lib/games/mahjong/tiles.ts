import { TILE_FACES } from "./tileFaces";

/** 전통 마작 패 34종의 id 목록. 실제 마작처럼 같은 패가 여러 짝으로 반복돼도 무방하므로 필요 시 순환해서 사용한다. */
export const SYMBOL_POOL: string[] = TILE_FACES.map((face) => face.id);
