"use client";

import { useEffect, useState } from "react";
import { loadRecordStore, getTodayActivities, getRecentActivities, getBestTime } from "@/lib/storage";
import { lastNDays, todayKey } from "@/lib/date";
import { formatDuration } from "@/lib/scoring";
import { getGameById } from "@/data/games";
import type { RecordStore } from "@/lib/types";

function isTimeRecordGame(gameId: string): boolean {
  return getGameById(gameId)?.recordType === "time";
}

export default function RecordSummary() {
  const [store, setStore] = useState<RecordStore | null>(null);

  // LocalStorage는 서버에는 없으므로 마운트 후 클라이언트에서만 불러온다.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStore(loadRecordStore());
  }, []);

  if (!store) {
    return (
      <div className="rounded-2xl border border-brand-100 bg-white p-6 text-ink-500">
        기록을 불러오는 중입니다...
      </div>
    );
  }

  const today = todayKey();
  const todayActivities = getTodayActivities(store, today);
  const week = lastNDays(7);
  const weekActivities = getRecentActivities(store, week);
  const todayScoreSum = todayActivities
    .filter((a) => !isTimeRecordGame(a.gameId))
    .reduce((sum, a) => sum + a.score, 0);

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <SummaryTile label="오늘의 활동 수" value={`${todayActivities.length}개`} tone="brand" />
      <SummaryTile label="오늘의 총점" value={`${todayScoreSum}점`} tone="leaf" />
      <SummaryTile label="연속 참여일" value={`${store.streak.current}일`} tone="sky" />

      <div className="col-span-full rounded-2xl border border-brand-100 bg-white p-5 sm:p-6">
        <p className="mb-3 text-lg font-bold text-ink-900">최근 7일 활동</p>
        {weekActivities.length === 0 ? (
          <p className="text-ink-500">
            아직 기록이 없어요. 오늘의 두뇌활동을 시작해보세요!
          </p>
        ) : (
          <ul className="space-y-2">
            {weekActivities.slice(0, 10).map((a, i) => {
              const game = getGameById(a.gameId);
              const isTime = isTimeRecordGame(a.gameId);
              return (
                <li
                  key={`${a.gameId}-${a.playedAt}-${i}`}
                  className="flex items-center justify-between rounded-xl bg-sand px-4 py-3 text-base"
                >
                  <span className="font-semibold text-ink-700">
                    {game?.emoji} {game?.title ?? a.gameId}
                  </span>
                  <span className="text-ink-500">
                    {a.playedAt} · {isTime ? formatDuration(a.duration) : `${a.score}점`}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="col-span-full rounded-2xl border border-brand-100 bg-white p-5 sm:p-6">
        <p className="mb-3 text-lg font-bold text-ink-900">게임별 최고 기록</p>
        {Object.keys(store.bestScores).length === 0 ? (
          <p className="text-ink-500">아직 최고 기록이 없어요.</p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2">
            {Object.entries(store.bestScores).map(([gameId, score]) => {
              const game = getGameById(gameId);
              const isTime = isTimeRecordGame(gameId);
              const bestTime = isTime ? getBestTime(store, gameId) : null;
              return (
                <li
                  key={gameId}
                  className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-3 text-base"
                >
                  <span className="font-semibold text-ink-700">
                    {game?.emoji} {game?.title ?? gameId}
                  </span>
                  <span className="font-bold text-brand-700">
                    {isTime ? `최고 기록 ${formatDuration(bestTime ?? 0)}` : `${score}점`}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="col-span-full text-sm text-ink-500">
        기록은 현재 사용 중인 브라우저에 저장되며, 다른 기기와 자동으로 동기화되지 않습니다. 브라우저
        데이터를 삭제하면 기록도 함께 사라질 수 있습니다.
      </p>
    </div>
  );
}

function SummaryTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "brand" | "leaf" | "sky";
}) {
  const toneClasses = {
    brand: "bg-brand-50 text-brand-700",
    leaf: "bg-leaf-100 text-leaf-700",
    sky: "bg-sky-100 text-sky-500",
  } as const;
  return (
    <div className={`rounded-2xl p-5 ${toneClasses[tone]}`}>
      <p className="text-base font-medium opacity-80">{label}</p>
      <p className="mt-1 text-3xl font-extrabold">{value}</p>
    </div>
  );
}
