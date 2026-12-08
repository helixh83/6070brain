import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-brand-100 bg-sand">
      <div className="mx-auto max-w-5xl px-4 py-8 text-base text-ink-500 sm:px-6">
        <div className="mb-4 flex flex-wrap gap-4">
          <Link href="/health/dementia-prevention" className="hover:text-brand-600">
            치매예방 생활수칙
          </Link>
          <Link href="/health/brain-exercise" className="hover:text-brand-600">
            두뇌건강 운동
          </Link>
          <Link href="/health/healthy-food" className="hover:text-brand-600">
            두뇌건강 식생활
          </Link>
        </div>
        <p className="mb-2">
          두뇌청춘의 게임 점수는 이용 기록을 보여주는 수치이며, 인지능력이나 치매 위험도를 판단하는
          지표가 아닙니다.
        </p>
        <p>© {new Date().getFullYear()} 두뇌청춘 (BRAIN LIFE). 오늘도 즐겁게, 두뇌 한 바퀴!</p>
      </div>
    </footer>
  );
}
