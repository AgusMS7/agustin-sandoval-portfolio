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

test("nav activo mobile: al cruzar #proyectos se activa Proyectos y al fondo, Contacto", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === "chromium", "solo viewport mobile");
  await page.goto("/");
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );

  // Sin pin, la zona manda por línea de lectura (header + 24px): se scrollea
  // #proyectos hasta cruzar esa línea.
  await page.evaluate(() => {
    const el = document.querySelector("#proyectos");
    el?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    window.scrollBy(0, 24);
  });
  await expect(
    page.locator('.nav-panel-link[href="#proyectos"]'),
  ).toHaveAttribute("aria-current", "location");

  // Cada botón del índice activa su zona en la posición a la que lleva.
  for (const [href, current] of [
    ["#experiencia", ".nav-panel-link[href=\"#experiencia\"]"],
    ["#sobre-mi-preview", ".nav-panel-link[href=\"#sobre-mi-preview\"]"],
    ["#contacto", ".nav-panel-contact[href=\"#contacto\"]"],
  ] as const) {
    await page.locator("button.nav-toggle").click();
    await page.locator(
      `.nav-panel-link[href="${href}"], .nav-panel-contact[href="${href}"]`,
    ).click();
    await expect(page.locator(current)).toHaveAttribute(
      "aria-current",
      "location",
    );
  }

  // Contacto activado en mobile: todo el botón en accent, texto visible.
  await page.locator("button.nav-toggle").click();
  const contactoActivo = page.locator(
    '.nav-panel-contact[href="#contacto"]',
  );
  await expect(contactoActivo).toHaveCSS(
    "background-color",
    "rgb(126, 231, 255)",
  );
  await expect(
    contactoActivo.locator(".nav-panel-contact-label"),
  ).toBeVisible();
  await expect(
    contactoActivo.locator(".nav-panel-contact-label"),
  ).toHaveCSS("opacity", "1");

  await page.evaluate(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant" as ScrollBehavior,
    });
  });
  await expect(
    page.locator('.nav-panel-contact[href="#contacto"]'),
  ).toHaveAttribute("aria-current", "location");
});

test("nav activo desktop: tras el pin (revealed) queda Contacto", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "solo desktop con pin");
  await page.goto("/");
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );

  await page.locator("[data-header-contact]").click();
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("revealed");
  await expect(page.locator("[data-header-contact]")).toHaveAttribute(
    "aria-current",
    "location",
  );
  await expect(page.locator("[data-header-contact]")).toHaveClass(
    /is-active/,
  );
});

test("nav desktop: los links principales están visibles", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "solo desktop");
  await page.goto("/");
  const links = page.locator(".nav-links a");
  await expect(links).toHaveCount(3);
  // En el estado hero los links del nav están ocultos por diseño; aparecen
  // al entrar en intro. La rueda espera al loader: antes de app-ready el
  // scroll está bloqueado y el gesto se pierde.
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );
  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("intro");
  await expect(links.first()).toBeVisible();
});
