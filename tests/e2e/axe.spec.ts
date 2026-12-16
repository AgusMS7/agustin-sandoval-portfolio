import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

// Axe corre con reduced motion: los reveals por scroll quedan en su estado
// final (sin opacidades intermedias), que es el estado que se lee.
test.use({ reducedMotion: "reduce" });

async function expectNoSeriousAxe(page: Page) {
  const results = await new AxeBuilder({ page }).analyze();
  const blocking = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(
    blocking.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} nodo(s)`),
  ).toEqual([]);
}

test("axe home: sin violaciones serias ni críticas", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await expectNoSeriousAxe(page);
});

test("axe caso: sin violaciones serias ni críticas", async ({ page }) => {
  await page.goto("/proyectos/groasis");
  await page.waitForLoadState("networkidle");
  await expectNoSeriousAxe(page);
});
