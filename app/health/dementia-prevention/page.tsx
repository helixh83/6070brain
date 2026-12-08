import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "치매예방 생활수칙",
  description: "국내 치매예방수칙 3·3·3과 일상에서 실천할 수 있는 활동을 소개합니다.",
  openGraph: {
    title: "치매예방 생활수칙",
    description: "국내 치매예방수칙 3·3·3과 일상에서 실천할 수 있는 활동을 소개합니다.",
    url: "/health/dementia-prevention",
  },
  alternates: { canonical: "/health/dementia-prevention" },
};

export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
      <p className="text-sm font-bold text-brand-600">건강정보</p>
      <h1 className="mt-1 text-3xl font-extrabold text-ink-900 sm:text-4xl">치매예방 생활수칙</h1>
      <p className="mt-3 text-base text-ink-500">작성일 2026-12-08 · 최종 검토일 2026-12-08</p>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-ink-900">치매와 인지건강</h2>
        <p className="mt-2 text-lg leading-relaxed text-ink-700">
          치매는 노화 과정에서 흔히 나타날 수 있는 인지기능 저하와 관련된 질환입니다. 정확한 진단과
          치료는 반드시 의료 전문가를 통해 이루어져야 하며, 이 페이지의 정보는 일상 속 생활습관
          개선을 돕기 위한 참고 자료입니다.
        </p>
      </section>

      <section className="mt-6 rounded-2xl bg-brand-50 p-6">
        <h2 className="text-xl font-bold text-brand-700">치매예방수칙 3·3·3</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-4">
            <p className="font-bold text-ink-900">즐길 것 3가지</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-700">
              <li>운동 (일주일에 3번 이상 걷기)</li>
              <li>식사 (균형 잡힌 식사)</li>
              <li>독서 (책, 신문 읽기)</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white p-4">
            <p className="font-bold text-ink-900">참을 것 3가지</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-700">
              <li>절주 (술은 적게)</li>
              <li>금연 (담배는 끊기)</li>
              <li>뇌 손상 예방 (머리 다치지 않기)</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white p-4">
            <p className="font-bold text-ink-900">챙길 것 3가지</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-700">
              <li>혈압, 혈당, 혈중 콜레스테롤 체크</li>
              <li>가족력 확인</li>
              <li>치매 조기 검진</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="text-xl font-bold text-ink-900">일상에서 실천할 수 있는 활동</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-lg text-ink-700">
          <li>매일 가벼운 산책이나 스트레칭을 해보세요.</li>
          <li>가족, 친구와 대화하는 시간을 꾸준히 가져보세요.</li>
          <li>두뇌청춘의 기억력·언어력 게임을 매일 짧게 즐겨보세요.</li>
          <li>충분한 수면과 규칙적인 생활 습관을 유지해보세요.</li>
        </ul>
      </section>

      <section className="mt-6 rounded-xl bg-sky-100 p-5 text-ink-700">
        <p className="font-bold text-sky-500">안내</p>
        <p className="mt-1">
          두뇌청춘의 게임은 즐거운 두뇌활동을 위한 콘텐츠이며, 치매를 예방하거나 치료한다고
          보장하지 않습니다. 질병의 진단이나 위험도 평가는 의료 전문가와 상담하시기 바랍니다.
        </p>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-bold text-ink-900">참고자료</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-base text-ink-500">
          <li>중앙치매센터 치매예방수칙 3·3·3</li>
          <li>보건복지부 치매 관련 공공 안내자료</li>
        </ul>
      </section>
    </article>
  );
}
