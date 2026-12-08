"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "@/components/common/Button";
import { getDailyRecommendations } from "@/data/daily";
import { todayKey, formatKoreanDate } from "@/lib/date";
import { loadRecordStore, getTodayActivities } from "@/lib/storage";
import { getGameById } from "@/data/games";
import type { RecordStore } from "@/lib/types";

function sumScore(activities: { gameId: string; score: number }[]): number {
  return activities
    .filter((a) => getGameById(a.gameId)?.recordType !== "time")
    .reduce((sum, a) => sum + a.score, 0);
}

export default function DailyContent() {
  const [dateKey, setDateKey] = useState<string | null>(null);
  const [store, setStore] = useState<RecordStore | null>(null);

  // 날짜와 LocalStorage 기록은 서버에는 없으므로 마운트 후 클라이언트에서만 읽는다.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDateKey(todayKey());
    setStore(loadRecordStore());
  }, []);

  if (!dateKey || !store) {
    return <p className="text-ink-500">오늘의 추천을 준비하고 있어요...</p>;
  }

  const recommendations = getDailyRecommendations(dateKey, 3);
  const todayActivities = getTodayActivities(store, dateKey);
  const completedIds = new Set(todayActivities.map((a) => a.gameId));

  const yesterday = new Date(dateKey + "T00:00:00");
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = todayKey(yesterday);
  const yesterdayActivities = getTodayActivities(store, yesterdayKey);

  const todayScore = sumScore(todayActivities);
  const yesterdayScore = sumScore(yesterdayActivities);
  const hasYesterdayRecord = yesterdayActivities.length > 0;
  const scoreDiff = todayScore - yesterdayScore;
  const countDiff = todayActivities.length - yesterdayActivities.length;

  return (
    <div>
      <p className="text-lg font-semibold text-brand-600">{formatKoreanDate(dateKey)}</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink-900 sm:text-4xl">오늘의 두뇌활동</h1>
      <p className="mt-2 text-lg text-ink-700">
        매일 추천 게임이 바뀝니다. 오늘 추천하는 3가지 활동을 만나보세요.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-sand p-4">
        <span className="text-lg font-bold text-ink-900">
          오늘 완료: {completedIds.size} / {recommendations.length}
        </span>
        <span className="text-lg text-ink-700">연속 참여일: {store.streak.current}일</span>
      </div>

      {hasYesterdayRecord && (
        <div className="mt-3 rounded-2xl bg-sky-100 p-4 text-base text-ink-700">
          <p className="font-bold text-sky-500">어제와 비교해보세요</p>
          <p className="mt-1">
            어제는 활동 {yesterdayActivities.length}개 · 총점 {yesterdayScore}점이었어요.{" "}
            {countDiff > 0 && `오늘은 활동을 ${countDiff}개 더 하셨네요!`}
            {countDiff === 0 && todayActivities.length > 0 && "오늘도 어제만큼 활동하고 계세요."}
            {countDiff < 0 && "오늘도 조금만 더 해보시면 어제만큼 채울 수 있어요."}
            {scoreDiff > 0 && ` 점수도 어제보다 ${scoreDiff}점 올랐어요. 👏`}
          </p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {recommendations.map((game, i) => {
          const done = completedIds.has(game.id);
          return (
            <Link
              key={game.id}
              href={game.href}
              className={`flex flex-col gap-2 rounded-2xl border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
                done ? "border-leaf-400 bg-leaf-100" : "border-brand-100 bg-white"
              }`}
            >
              <span className="text-sm font-bold text-ink-500">오늘의 활동 {i + 1}</span>
              <span className="text-2xl">{game.emoji}</span>
              <span className="text-xl font-bold text-ink-900">{game.title}</span>
              <span className="text-base text-ink-700">{game.shortDescription}</span>
              <span className={`mt-1 text-base font-semibold ${done ? "text-leaf-700" : "text-brand-600"}`}>
                {done ? "완료했어요 ✅" : "시작하기 →"}
              </span>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/record">
          <Button variant="secondary">나의 기록 보기</Button>
        </Link>
        <Link href="/">
          <Button variant="ghost">전체 게임 보기</Button>
        </Link>
      </div>
    </div>
  );
}
