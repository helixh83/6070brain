# 두뇌청춘 (BRAIN LIFE)

> 오늘도 즐겁게, 두뇌 한 바퀴!

회원가입과 로그인 없이 바로 즐길 수 있는 60~70대 시니어 대상 두뇌활동 웹서비스 MVP입니다.

## 포함된 기능 (MVP 1차)

- 기억력: 숫자 순서 기억하기, 카드 짝 맞추기
- 집중력: 다른 그림 찾기, 다른 글자 찾기
- 언어력: 속담 완성하기, 초성 퀴즈
- 계산력: 돈 계산 게임
- 추억의 놀이터: 옛날 상식 퀴즈
- 오늘의 두뇌활동(날짜별 추천), 나의 두뇌활동 기록(LocalStorage)
- 건강정보 3개 페이지(치매예방 생활수칙 / 두뇌건강 운동 / 두뇌건강 식생활)
- 페이지별 SEO 메타데이터, sitemap.xml, robots.txt

## 기술 스택

Next.js (App Router) · TypeScript · Tailwind CSS · React · LocalStorage

## 개발 시작하기

```bash
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인할 수 있습니다.

## 빌드

```bash
npm run build
npm start
```

## 디렉토리 구조

```text
app/          라우트별 페이지 (App Router)
components/   레이아웃·공통·게임 UI 컴포넌트
data/         게임 레지스트리, 문제은행(JSON)
hooks/        useGameRecord 등 커스텀 훅
lib/          날짜·점수·LocalStorage 유틸리티
```

## 데이터 저장

로그인 없이 운영되는 MVP 특성상 게임 기록은 서버가 아닌 **브라우저 LocalStorage**에만 저장됩니다.
게임 점수는 이용 기록을 보여주는 수치이며, 인지능력이나 치매 위험도를 판단하는 지표가 아닙니다.
