import Link from "next/link";
import Button from "@/components/common/Button";
import { formatDuration } from "@/lib/scoring";
import type { GameMeta } from "@/lib/types";

function resolveTitle({
  success,
  isNewBestTime,
  isFirstBestTime,
  isNewBestScore,
}: {
  success: boolean;
  isNewBestTime: boolean;
  isFirstBestTime: boolean;
  isNewBestScore: boolean;
}): string {
  if (!success) return "조금 더 연습해볼까요? 💪";
  if (isNewBestTime) return "🏆 축하합니다! 역대 최고 기록이에요!";
  if (isFirstBestTime) return "✨ 멋져요! 첫 기록을 세우셨어요!";
  if (isNewBestScore) return "🎉 최고 점수를 새로 세우셨어요!";
  return "참 잘하셨어요! 🎉";
}

export default function GameResultCard({
  score,
  maxScore,
  bestScore,
  duration,
  success,
  message,
  recordType = "score",
  bestTime = null,
  isNewBestScore = false,
  isNewBestTime = false,
  isFirstBestTime = false,
  onRetry,
  relatedGames,
}: {
  score: number;
  maxScore: number;
  bestScore: number;
  duration: number;
  success: boolean;
  message?: string;
  recordType?: "score" | "time";
  bestTime?: number | null;
  isNewBestScore?: boolean;
  isNewBestTime?: boolean;
  isFirstBestTime?: boolean;
  onRetry: () => void;
  relatedGames: GameMeta[];
}) {
  const celebrate = success && (isNewBestTime || isFirstBestTime || isNewBestScore);
  const title = resolveTitle({ success, isNewBestTime, isFirstBestTime, isNewBestScore });
  const displayBestTime = bestTime ?? duration;
  const displayBestScore = Math.max(bestScore, score);

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
      {celebrate && (
        <div className="mb-4 animate-bounce rounded-xl bg-gradient-to-r from-amber-400 to-brand-600 px-4 py-3 text-center text-lg font-extrabold text-white shadow-md">
          {isNewBestTime
            ? `이전 기록보다 빨라졌어요! ${formatDuration(duration)} 🚀`
            : isFirstBestTime
              ? "앞으로 더 빨리 끝내는 재미를 느껴보세요!"
              : "꾸준히 하시니 실력이 쌓이고 있어요!"}
        </div>
      )}

      <p className="text-sm font-bold uppercase tracking-wide text-brand-600">결과</p>
      <h2 className="mt-1 text-2xl font-extrabold text-ink-900">{title}</h2>
      {message && <p className="mt-2 text-lg text-ink-700">{message}</p>}

      {recordType === "time" ? (
        <dl className="mt-5 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-sky-100 p-4">
            <dt className="text-sm text-ink-500">이번 기록</dt>
            <dd className="text-2xl font-bold text-sky-500">{formatDuration(duration)}</dd>
          </div>
          <div className="rounded-xl bg-leaf-100 p-4">
            <dt className="text-sm text-ink-500">최고 기록</dt>
            <dd className="text-2xl font-bold text-leaf-700">{formatDuration(displayBestTime)}</dd>
          </div>
        </dl>
      ) : (
        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-brand-50 p-4">
            <dt className="text-sm text-ink-500">이번 점수</dt>
            <dd className="text-2xl font-bold text-brand-700">
              {score}
              <span className="text-base font-normal text-ink-500"> / {maxScore}</span>
            </dd>
          </div>
          <div className="rounded-xl bg-leaf-100 p-4">
            <dt className="text-sm text-ink-500">최고 점수</dt>
            <dd className="text-2xl font-bold text-leaf-700">{displayBestScore}</dd>
          </div>
          <div className="rounded-xl bg-sky-100 p-4">
            <dt className="text-sm text-ink-500">걸린 시간</dt>
            <dd className="text-2xl font-bold text-sky-500">{formatDuration(duration)}</dd>
          </div>
        </dl>
      )}

      <p className="mt-4 text-sm text-ink-500">
        게임 점수는 이용 기록을 보여주는 수치이며, 인지능력이나 치매 위험도를 판단하는 지표가
        아닙니다.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={onRetry}>다시 하기</Button>
        <Link href="/">
          <Button variant="secondary">홈으로 이동</Button>
        </Link>
        <Link href="/record">
          <Button variant="ghost">나의 기록 보기</Button>
        </Link>
      </div>

      {relatedGames.length > 0 && (
        <div className="mt-8 border-t border-sand pt-6">
          <p className="mb-3 text-lg font-bold text-ink-900">다른 게임도 해보세요</p>
          <div className="flex flex-wrap gap-3">
            {relatedGames.map((g) => (
              <Link
                key={g.id}
                href={g.href}
                className="flex items-center gap-2 rounded-xl bg-sand px-4 py-3 text-base font-semibold text-ink-700 hover:bg-brand-100"
              >
                <span aria-hidden="true">{g.emoji}</span>
                {g.title}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
