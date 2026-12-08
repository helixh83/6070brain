import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "두뇌건강 운동",
  description: "걷기, 스트레칭, 앉아서 하는 체조 등 두뇌건강에 도움이 되는 운동 정보를 소개합니다.",
  openGraph: {
    title: "두뇌건강 운동",
    description: "걷기, 스트레칭, 앉아서 하는 체조 등 두뇌건강에 도움이 되는 운동 정보를 소개합니다.",
    url: "/health/brain-exercise",
  },
  alternates: { canonical: "/health/brain-exercise" },
};

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-bold text-brand-600">건강정보</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink-900 sm:text-4xl">두뇌건강 운동</h1>
      <p className="mt-3 text-base text-ink-500">작성일 2026-12-08 · 최종 검토일 2026-12-08</p>

      <p className="mt-6 text-lg leading-relaxed text-ink-700">
        꾸준한 신체활동은 혈액순환을 돕고 전반적인 건강 유지에 도움이 될 수 있습니다. 무리하지 않는
        범위에서 즐겁게 움직여보세요.
      </p>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-leaf-100 p-5">
          <h2 className="text-lg font-bold text-leaf-700">걷기</h2>
          <p className="mt-2 text-ink-700">
            하루 20~30분 정도, 편안한 속도로 걷는 것은 대표적인 유산소 운동입니다. 처음에는 짧게
            시작해 천천히 시간을 늘려보세요.
          </p>
        </div>
        <div className="rounded-xl bg-sky-100 p-5">
          <h2 className="text-lg font-bold text-sky-500">가벼운 스트레칭</h2>
          <p className="mt-2 text-ink-700">
            아침이나 자기 전, 목·어깨·다리를 천천히 늘려주는 스트레칭은 몸을 유연하게 유지하는 데
            도움이 됩니다.
          </p>
        </div>
        <div className="rounded-xl bg-brand-50 p-5">
          <h2 className="text-lg font-bold text-brand-700">앉아서 하는 체조</h2>
          <p className="mt-2 text-ink-700">
            의자에 앉아 팔다리를 움직이는 체조는 거동이 불편하신 분도 안전하게 따라 하실 수
            있습니다.
          </p>
        </div>
        <div className="rounded-xl bg-sand p-5">
          <h2 className="text-lg font-bold text-ink-700">일상 속 신체활동</h2>
          <p className="mt-2 text-ink-700">
            집안일, 정원 가꾸기, 계단 이용 등 일상적인 움직임도 꾸준한 신체활동에 도움이 됩니다.
          </p>
        </div>
      </section>

      <section className="mt-6 rounded-xl bg-sky-100 p-5 text-ink-700">
        <p className="font-bold text-sky-500">안내</p>
        <p className="mt-1">
          기존에 건강상 어려움이 있으신 분은 운동을 시작하기 전에 의료 전문가와 상담하시기
          바랍니다.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-bold text-ink-900">참고자료</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-ink-500">
          <li>국민건강보험공단 건강생활 실천 안내</li>
          <li>보건복지부 어르신 건강체조 자료</li>
        </ul>
      </section>
    </article>
  );
}
