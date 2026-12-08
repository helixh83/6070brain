import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const SITE_URL = "https://brainlife.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "두뇌청춘 - 로그인 없이 매일 즐기는 시니어 두뇌활동",
    template: "%s | 두뇌청춘",
  },
  description:
    "회원가입 없이 바로 시작하는 무료 두뇌게임과 추억 콘텐츠. 기억력, 집중력, 언어력, 계산력 게임을 매일 즐겨보세요.",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "두뇌청춘",
    title: "두뇌청춘 - 오늘도 즐겁게, 두뇌 한 바퀴!",
    description:
      "회원가입 없이 바로 시작하는 무료 두뇌게임과 추억 콘텐츠. 매일 5분, 즐거운 두뇌활동을 시작하세요.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link
          rel="preload"
          href="/fonts/PretendardVariable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-full flex-col bg-cream text-ink-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
