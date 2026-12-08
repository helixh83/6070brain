/** 공통 점수 계산 유틸리티. 정답 수 / 전체 문제 수를 100점 만점으로 환산한다. */
export function scorePercent(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

/** 소수점이 있는 초 단위 기록(예: 0.8초)도 그대로 보여주고, 정수 초는 기존처럼 표시한다. */
export function formatDuration(seconds: number): string {
  const s = Math.max(0, seconds);
  if (s < 60) {
    const rounded = Math.round(s * 10) / 10;
    return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}초`;
  }
  const whole = Math.round(s);
  const m = Math.floor(whole / 60);
  const rest = whole % 60;
  return rest === 0 ? `${m}분` : `${m}분 ${rest}초`;
}

export function formatWon(amount: number): string {
  return `${amount.toLocaleString("ko-KR")}원`;
}

/** 00:00 형식의 시계 표시. 실시간 타이머 등에 사용한다. */
export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}
