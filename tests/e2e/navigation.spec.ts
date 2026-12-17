import { expect, test } from "@playwright/test";

test("nav mobile: Escape cierra el panel y devuelve el foco al toggle", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "chromium", "solo viewport mobile");
  await page.goto("/");
  const toggle = page.locator("button.nav-toggle");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#nav-panel")).not.toBeHidden();

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("índice del caso (mobile): Escape cierra y devuelve el foco al toggle", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "chromium", "solo viewport mobile");
  await page.goto("/proyectos/groasis");
  const toggle = page.locator('button[aria-controls="case-mobile-index"]');
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#case-mobile-index")).not.toBeHidden();

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
});

test("nav desktop: los links principales están visibles", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "solo desktop");
  await page.goto("/");
  const links = page.locator(".nav-links a");
  await expect(links).toHaveCount(3);
  // En el estado hero los links del nav están ocultos por diseño; aparecen
  // al entrar en intro.
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("intro");
  await expect(links.first()).toBeVisible();
});
