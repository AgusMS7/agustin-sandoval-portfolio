import { expect, test } from "@playwright/test";

test("404: página mínima con número, título y link a inicio", async ({ page }) => {
  const response = await page.goto("/pagina-que-no-existe");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /página no encontrada/i }),
  ).toBeVisible();
  await expect(page.getByText("404", { exact: false }).first()).toBeVisible();
  const home = page.getByRole("link", { name: /volver al inicio/i });
  await expect(home).toHaveAttribute("href", "/es");
  await home.click();
  await expect(page).toHaveURL(/\/es\/?$/);
  await expect(page.locator("h1")).toBeVisible();
});

test("caso: carga con hero e imágenes reales", async ({ page }) => {
  await page.goto("/proyectos/groasis");
  await expect(page.locator("h1#case-title")).toBeVisible();
  const heroLoaded = await page.evaluate(() => {
    const img = document.querySelector<HTMLImageElement>(".case__hero-img");
    return Boolean(img && img.complete && img.naturalWidth > 0);
  });
  expect(heroLoaded).toBe(true);

  const broken = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => img.complete && img.naturalWidth === 0)
      .map((img) => img.getAttribute("src")),
  );
  expect(broken).toEqual([]);
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("sin pin: el contenido queda en flujo y visible", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    if (testInfo.project.name === "chromium") {
      const stage = page.locator(".hero-stage");
      await page.mouse.move(720, 450);
      await page.mouse.wheel(0, 900);
      await page.waitForTimeout(800);
      const state = await stage.getAttribute("data-state");
      // Sin motion no corre el snap: el estado no avanza a intro.
      expect(state).not.toBe("intro");
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test("caso con cortina instantánea: el hero se muestra", async ({ page }) => {
    await page.goto("/proyectos/groasis");
    await expect(page.locator("h1#case-title")).toBeVisible();
  });
});
