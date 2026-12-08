import Link from "next/link";

const NAV_ITEMS = [
  { href: "/daily", label: "오늘의 두뇌활동" },
  { href: "/memory/number-memory", label: "기억력" },
  { href: "/focus/find-difference", label: "집중력" },
  { href: "/language/proverb-quiz", label: "언어력" },
  { href: "/calculation/money-game", label: "계산력" },
  { href: "/retro/retro-quiz", label: "추억의 놀이터" },
  { href: "/health/dementia-prevention", label: "건강정보" },
  { href: "/record", label: "나의 기록" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-brand-700 sm:text-2xl"
        >
          <span aria-hidden="true" className="text-2xl sm:text-3xl">
            🧠
          </span>
          두뇌청춘
        </Link>
        <nav aria-label="주요 메뉴" className="flex flex-wrap gap-x-4 gap-y-1 text-base sm:gap-x-5 sm:text-lg">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-1 py-1 font-medium text-ink-700 transition hover:text-brand-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
