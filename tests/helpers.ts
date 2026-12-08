import type { Page } from "@playwright/test";

/** 콘솔 에러/페이지 에러를 수집한다. 테스트 끝에서 빈 배열인지 확인한다. */
export function collectConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  return errors;
}

export async function startGame(page: Page) {
  await page.getByRole("button", { name: "게임 시작" }).click();
}
