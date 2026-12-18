import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("título de documento y un solo h1", async ({ page }) => {
  await expect(page).toHaveTitle(/Agustín Sandoval/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toBeVisible();
});

test("skip link: foco visible y salto a #contenido", async ({
  page,
}, testInfo) => {
  // Safari iOS sin Full Keyboard Access no mueve el foco con Tab a los
  // links: el recorrido por teclado se verifica en los proyectos Chromium.
  test.skip(
    testInfo.project.name === "webkit-iphone",
    "WebKit/iOS: Tab no enfoca links sin Full Keyboard Access",
  );
  // El salto efectivo se prueba tras el loader (scroll desbloqueado): antes
  // de app-ready el Tab enfoca el skip link, pero el ancla no puede mover
  // la vista con el scroll bloqueado.
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );
  await page.keyboard.press("Tab");
  const skip = page.locator(".skip-link");
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#contenido$/);
});

test("sin overflow horizontal en la matriz de anchos", async ({ page }) => {
  for (const width of [360, 480, 768, 980, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => {
      const el = document.documentElement;
      return el.scrollWidth - el.clientWidth;
    });
    expect(overflow, `overflow con ancho ${width}`).toBeLessThanOrEqual(1);
  }
});

test("snap de la región A: la rueda asienta en intro y luego en proyectos", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "solo desktop con pin");
  const stage = page.locator(".hero-stage");
  await expect(stage).toHaveAttribute("data-state", "hero");
  // Sin esta espera la rueda cae durante el loader (scroll bloqueado) y se
  // pierde: en producción `load` llega antes de que el loader libere.
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );

  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => stage.getAttribute("data-state"), { timeout: 20_000 })
    .toBe("intro");

  await page.mouse.wheel(0, 900);
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => stage.getAttribute("data-state"), { timeout: 20_000 })
    .toBe("projects");
});

test("en proyectos, los paneles no activos quedan inert", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "solo desktop con pin");
  const stage = page.locator(".hero-stage");
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );
  await page.mouse.move(720, 450);
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 900);
    await page.waitForTimeout(600);
  }
  await expect
    .poll(() => stage.getAttribute("data-state"), { timeout: 20_000 })
    .toBe("projects");

  const inertFlags = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>(".project-panel")).map(
      (el) => el.hasAttribute("inert"),
    ),
  );
  expect(inertFlags.length).toBeGreaterThan(1);
  expect(inertFlags.some(Boolean)).toBe(true);
  expect(inertFlags.some((v) => !v)).toBe(true);
});
