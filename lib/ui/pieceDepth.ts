/**
 * 마작 패·오목 돌·장기 말에 공통으로 쓰는 "두꺼운 입체 블록" 그림자를 만든다.
 * 같은 색을 비스듬히(아래+옆으로) 여러 겹 쌓아 두께가 있는 직육면체/원통의 옆면처럼 보이게 하고,
 * 마지막에 바닥에 깔리는 부드러운 낙하 그림자를 더한다.
 */
export function extrudeShadow(
  edgeColor: string,
  options?: { steps?: number; stepSize?: number; ambient?: string }
): string {
  const steps = options?.steps ?? 7;
  const stepSize = options?.stepSize ?? 1.3;
  const layers: string[] = [];
  for (let i = 1; i <= steps; i++) {
    layers.push(`${(i * stepSize * 0.3).toFixed(1)}px ${(i * stepSize).toFixed(1)}px 0 ${edgeColor}`);
  }
  layers.push(options?.ambient ?? `${(steps * stepSize * 0.3 + 2).toFixed(1)}px ${(steps * stepSize + 4).toFixed(1)}px 7px rgba(0,0,0,0.4)`);
  return layers.join(", ");
}
