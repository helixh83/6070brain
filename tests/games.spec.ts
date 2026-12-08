import { test, expect } from "@playwright/test";
import { collectConsoleErrors, startGame } from "./helpers";
import { ATTRACTION_FEATURES, ATTRACTION_IDS } from "../lib/games/find-difference/attractions";

/** 5문제 "정답 입력/선택 후 다음 문제" 패턴 게임(초성 퀴즈, 속담 퀴즈, 잔돈 계산, 추억 퀴즈) 공용 진행 로직. */
async function playTextQuiz(page: import("@playwright/test").Page, rounds: number) {
  for (let i = 0; i < rounds; i++) {
    await page.locator("input[type='text']").fill("123");
    await page.getByRole("button", { name: "정답 확인" }).click();
    const isLast = i === rounds - 1;
    await page
      .getByRole("button", { name: isLast ? "결과 보기" : "다음 문제" })
      .click();
  }
}

/** 보기 중 하나를 고르고 "다음 문제"로 넘어가는 패턴 게임(속담 퀴즈, 추억 퀴즈) 공용 진행 로직. */
async function playChoiceQuiz(page: import("@playwright/test").Page, rounds: number) {
  const choiceGrid = page.locator("div.grid.gap-3.sm\\:grid-cols-2");
  for (let i = 0; i < rounds; i++) {
    await choiceGrid.locator("button").first().waitFor();
    await choiceGrid.locator("button").first().click();
    const isLast = i === rounds - 1;
    await page
      .getByRole("button", { name: isLast ? "결과 보기" : "다음 문제" })
      .click();
  }
}

test.describe("브레인 게임 스모크 테스트", () => {
  test("기억력: 카드 짝 맞추기 - 쉬움 난이도를 끝까지 완료한다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/memory/card-match");
    await startGame(page);

    const cards = page.locator("button[aria-label]");
    const total = await cards.count();
    const known = new Map<number, string>();
    const matched = new Set<number>();

    while (matched.size < total) {
      let clickedPair = false;
      for (const [idxA, symA] of known) {
        if (matched.has(idxA)) continue;
        for (const [idxB, symB] of known) {
          if (idxB === idxA || matched.has(idxB)) continue;
          if (symA === symB) {
            await cards.nth(idxA).click();
            await cards.nth(idxB).click();
            await page.waitForTimeout(600);
            matched.add(idxA);
            matched.add(idxB);
            clickedPair = true;
            break;
          }
        }
        if (clickedPair) break;
      }
      if (clickedPair) continue;

      let a = -1;
      for (let i = 0; i < total; i++) {
        if (!matched.has(i) && !known.has(i)) {
          a = i;
          break;
        }
      }
      if (a === -1) break;
      await cards.nth(a).click();
      known.set(a, (await cards.nth(a).getAttribute("aria-label")) ?? "");

      let b = -1;
      for (const [idx, sym] of known) {
        if (idx !== a && !matched.has(idx) && sym === known.get(a)) {
          b = idx;
          break;
        }
      }
      if (b === -1) {
        for (let i = 0; i < total; i++) {
          if (i !== a && !matched.has(i) && !known.has(i)) {
            b = i;
            break;
          }
        }
      }
      if (b === -1) break;
      await cards.nth(b).click();
      known.set(b, (await cards.nth(b).getAttribute("aria-label")) ?? "");

      if (known.get(a) === known.get(b)) {
        await page.waitForTimeout(600);
        matched.add(a);
        matched.add(b);
      } else {
        await page.waitForTimeout(900);
      }
    }

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("기억력: 숫자 기억하기 - 자릿수를 높여가다가 틀리면 결과가 나온다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/memory/number-memory");
    await startGame(page);

    async function readDigits(): Promise<number[]> {
      const spans = page.locator("span.bg-brand-100");
      await spans.first().waitFor({ timeout: 10_000 });
      const texts = await spans.allTextContents();
      return texts.map((t) => Number(t));
    }

    async function answer(digits: number[]) {
      await expect(page.getByRole("button", { name: "정답 확인" })).toBeVisible({ timeout: 15_000 });
      for (const d of digits) {
        await page.getByRole("button", { name: String(d), exact: true }).click();
      }
      await page.getByRole("button", { name: "정답 확인" }).click();
    }

    // 두 레벨은 정답을 맞혀 자릿수를 올린다.
    for (let round = 0; round < 2; round++) {
      const digits = await readDigits();
      await answer(digits);
      await page.waitForTimeout(1000);
    }

    // 다음 레벨은 일부러 두 번 틀려 게임을 종료시킨다.
    for (let attempt = 0; attempt < 2; attempt++) {
      const digits = await readDigits();
      const wrong = digits.map((d) => (d + 1) % 10);
      await answer(wrong);
      await page.waitForTimeout(1000);
    }

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("집중력: 다른 글자 찾기 - 다른 글자를 찾아 완료한다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/focus/different-letter");
    await startGame(page);

    const cells = page.locator("div.grid button");
    const texts = await cells.allTextContents();
    const counts = new Map<string, number>();
    for (const t of texts) counts.set(t, (counts.get(t) ?? 0) + 1);
    let majority = "";
    let max = 0;
    for (const [t, c] of counts) {
      if (c > max) {
        max = c;
        majority = t;
      }
    }
    const oddIndex = texts.findIndex((t) => t !== majority);
    expect(oddIndex).toBeGreaterThanOrEqual(0);
    await cells.nth(oddIndex).click();

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("집중력: 다른 그림 찾기 - 모든 다른 점을 찾아 완료한다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/focus/find-difference");
    await startGame(page);

    const rightPanel = page.locator(".relative.cursor-pointer");
    const box = await rightPanel.boundingBox();
    if (!box) throw new Error("오른쪽 그림 영역을 찾을 수 없습니다.");

    const allFeatures = ATTRACTION_IDS.flatMap((id) => ATTRACTION_FEATURES[id]);
    for (const feature of allFeatures) {
      const x = box.x + (feature.x / 100) * box.width;
      const y = box.y + (feature.y / 100) * box.height;
      await page.mouse.click(x, y);
      if (await page.getByText("결과", { exact: true }).isVisible()) break;
    }

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("언어력: 초성 퀴즈 - 5문제를 끝까지 완료한다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/language/initial-quiz");
    await startGame(page);
    await playTextQuiz(page, 5);

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("언어력: 속담 퀴즈 - 5문제를 끝까지 완료한다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/language/proverb-quiz");
    await startGame(page);
    await playChoiceQuiz(page, 5);

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("추억의 놀이터: 마작 - 쉬움 난이도를 끝까지 완료한다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/retro/mahjong");

    await page.getByRole("radio", { name: "쉬움" }).click();
    await startGame(page);

    for (let round = 0; round < 500; round++) {
      if (await page.getByText("결과", { exact: true }).isVisible()) break;

      const freeTiles = page.locator('button[data-free="true"]');
      const labels = await freeTiles.evaluateAll((els) => els.map((el) => el.getAttribute("aria-label")));

      let matchIndexA = -1;
      let matchIndexB = -1;
      outer: for (let i = 0; i < labels.length; i++) {
        for (let j = i + 1; j < labels.length; j++) {
          if (labels[i] === labels[j]) {
            matchIndexA = i;
            matchIndexB = j;
            break outer;
          }
        }
      }

      if (matchIndexA === -1) {
        await page.getByRole("button", { name: "패 다시 섞기" }).first().click();
        continue;
      }

      await freeTiles.nth(matchIndexA).click();
      await freeTiles.nth(matchIndexB).click();
    }

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("추억의 놀이터: 오목 - 돌을 두면 컴퓨터가 응수하고 기권하면 결과가 나온다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/retro/omok");

    await page.getByRole("radio", { name: "쉬움" }).click();
    await startGame(page);

    const stones = page.locator('button[aria-label*="검은 돌"], button[aria-label*="흰 돌"]');
    await page.getByRole("button", { name: "8행 8열에 돌 놓기" }).click();
    await expect(stones).toHaveCount(2, { timeout: 5_000 });

    await page.getByRole("button", { name: "기권하기" }).click();

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("추억의 놀이터: 장기 - 말을 옮기면 컴퓨터가 응수하고 기권하면 결과가 나온다", async ({ page }) => {
    const errors = collectConsoleErrors(page);
    await page.goto("/retro/janggi");

    await page.getByRole("radio", { name: "쉬움" }).click();
    await startGame(page);

    await page.getByRole("button", { name: "10행 2열, 초록 马" }).click();
    await page.getByRole("button", { name: "8행 1열 (이동 가능)" }).click();

    await expect(page.getByRole("button", { name: "8행 1열, 초록 马" })).toBeVisible({ timeout: 5_000 });

    await page.getByRole("button", { name: "기권하기" }).click();

    await expect(page.getByText("결과", { exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });
});
