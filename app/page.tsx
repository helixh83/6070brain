import Link from "next/link";
import type { Metadata } from "next";
import Button from "@/components/common/Button";
import GameCard from "@/components/common/GameCard";
import { GAMES, CATEGORY_LABELS, getGamesByCategory } from "@/data/games";
import type { GameCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "두뇌청춘 - 무료 두뇌게임",
  description:
    "회원가입 없이 바로 시작하는 무료 두뇌게임. 기억력, 집중력, 언어력, 계산력 게임과 추억의 퀴즈를 매일 즐겨보세요.",
  alternates: { canonical: "/" },
};

const CATEGORY_ORDER: GameCategory[] = ["memory", "focus", "language", "calculation", "retro"];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8 sm:px-6">
      {/* 메인 카피 */}
      <section className="rounded-3xl bg-gradient-to-br from-brand-50 via-paper to-sky-100 p-6 text-center sm:p-12">
        <p className="text-base font-bold text-brand-600">로그인 없이 바로 시작</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-tight text-ink-900 sm:text-5xl">
          오늘도 즐겁게, 두뇌 한 바퀴!
        </h1>
        <p className="mt-4 text-lg text-ink-700 sm:text-xl">
          매일 5분, 재미있는 게임으로 즐거운 하루를 시작하세요.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/daily">
            <Button>오늘의 두뇌활동 시작하기</Button>
          </Link>
          <Link href="/memory/number-memory">
            <Button variant="secondary">기억력 게임하기</Button>
          </Link>
          <Link href="/retro/retro-quiz">
            <Button variant="secondary">추억의 퀴즈 풀기</Button>
          </Link>
        </div>
      </section>

      {/* 카테고리별 게임 */}
      {CATEGORY_ORDER.map((category) => {
        const games = getGamesByCategory(category);
        if (games.length === 0) return null;
        return (
          <section key={category} className="mt-12">
            <h2 className="mb-4 text-2xl font-bold text-ink-900">{CATEGORY_LABELS[category]}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </section>
        );
      })}

      {/* 건강한 생활습관 */}
      <section className="mt-12 rounded-2xl bg-leaf-100 p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-leaf-700">건강한 생활습관</h2>
        <p className="mt-2 text-lg text-ink-700">
          치매예방 생활수칙과 두뇌건강에 도움이 되는 운동·식생활 정보를 확인해보세요.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/health/dementia-prevention">
            <Button variant="secondary">치매예방 생활수칙</Button>
          </Link>
          <Link href="/health/brain-exercise">
            <Button variant="secondary">두뇌건강 운동</Button>
          </Link>
          <Link href="/health/healthy-food">
            <Button variant="secondary">두뇌건강 식생활</Button>
          </Link>
        </div>
      </section>

      {/* 나의 기록 */}
      <section className="mt-12 rounded-2xl bg-sky-100 p-6 text-center sm:p-8">
        <h2 className="text-2xl font-bold text-sky-500">나의 두뇌활동 기록</h2>
        <p className="mt-2 text-lg text-ink-700">
          오늘의 점수와 최근 7일 활동, 연속 참여일을 확인해보세요.
        </p>
        <Link href="/record" className="mt-4 inline-block">
          <Button>나의 기록 보기</Button>
        </Link>
      </section>

      <p className="mt-10 text-center text-sm text-ink-500">
        총 {GAMES.length}개의 무료 두뇌게임을 회원가입 없이 바로 즐길 수 있습니다.
      </p>
    </div>
  );
}
