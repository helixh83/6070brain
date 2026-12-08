import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "두뇌건강 식생활",
  description: "균형 잡힌 식사, 채소와 과일, 단백질, 수분 섭취 등 두뇌건강에 도움이 되는 식생활 정보를 소개합니다.",
  openGraph: {
    title: "두뇌건강 식생활",
    description: "균형 잡힌 식사, 채소와 과일, 단백질, 수분 섭취 등 두뇌건강에 도움이 되는 식생활 정보를 소개합니다.",
    url: "/health/healthy-food",
  },
  alternates: { canonical: "/health/healthy-food" },
};

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-bold text-brand-600">건강정보</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink-900 sm:text-4xl">두뇌건강 식생활</h1>
      <p className="mt-3 text-base text-ink-500">작성일 2026-12-08 · 최종 검토일 2026-12-08</p>

      <p className="mt-6 text-lg leading-relaxed text-ink-700">
        균형 잡힌 식사는 건강을 유지하는 데 중요한 역할을 합니다. 특정 음식이 치매를 예방하거나
        치료한다고 보장할 수는 없지만, 규칙적이고 균형 있는 식생활은 전반적인 건강에 도움이 될 수
        있습니다.
      </p>

      <section className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-leaf-100 p-5">
          <h2 className="text-lg font-bold text-leaf-700">균형 잡힌 식사</h2>
          <p className="mt-2 text-ink-700">
            탄수화물, 단백질, 지방을 골고루 섭취하고 과식을 피하는 것이 좋습니다.
          </p>
        </div>
        <div className="rounded-xl bg-brand-50 p-5">
          <h2 className="text-lg font-bold text-brand-700">채소와 과일</h2>
          <p className="mt-2 text-ink-700">
            다양한 색의 채소와 과일을 매일 섭취하면 여러 영양소를 골고루 보충할 수 있습니다.
          </p>
        </div>
        <div className="rounded-xl bg-sky-100 p-5">
          <h2 className="text-lg font-bold text-sky-500">생선과 단백질</h2>
          <p className="mt-2 text-ink-700">
            생선, 콩, 두부 등 좋은 단백질 식품을 식사에 적절히 포함해보세요.
          </p>
        </div>
        <div className="rounded-xl bg-sand p-5">
          <h2 className="text-lg font-bold text-ink-700">수분 섭취</h2>
          <p className="mt-2 text-ink-700">
            하루 동안 충분한 물을 자주 나누어 마시는 습관이 건강 유지에 도움이 됩니다.
          </p>
        </div>
      </section>

      <section className="mt-6 rounded-xl bg-sky-100 p-5 text-ink-700">
        <p className="font-bold text-sky-500">안내</p>
        <p className="mt-1">
          특정 질환이 있으신 분은 식단 변경 전에 의료 전문가 또는 영양 전문가와 상담하시기
          바랍니다.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-bold text-ink-900">참고자료</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-ink-500">
          <li>보건복지부 한국인 영양소 섭취기준</li>
          <li>농촌진흥청 건강 식생활 정보</li>
        </ul>
      </section>
    </article>
  );
}
