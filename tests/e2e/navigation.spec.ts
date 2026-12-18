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

test("nav activo desktop: al ir a Contacto queda activo en la vista Contame", async ({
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

test("espacio desktop: paradas por bloques de Sobre mí, Contame y terminal, y vuelta", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "chromium", "solo desktop con pin");
  await page.goto("/");
  await page.waitForFunction(() =>
    document.body.classList.contains("app-ready"),
  );
  const contactState = () =>
    page.evaluate(
      () =>
        document.querySelector<HTMLElement>(".contact-chapter")?.dataset
          .contactState ?? null,
    );
  const terminalReady = () =>
    page.evaluate(
      () =>
        document.querySelector<HTMLElement>("[data-terminal]")?.dataset
          .ready ?? null,
    );
  const sobreMi = page.locator('.nav-links a[href="#sobre-mi-preview"]');
  const contacto = page.locator("[data-header-contact]");

  await page.mouse.move(720, 450);
  await page.mouse.wheel(0, 900);
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("intro");
  await sobreMi.click();
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("about");
  // El foco queda en el link: se suelta para que Espacio navegue paradas.
  await page.evaluate(() =>
    (document.activeElement as HTMLElement | null)?.blur(),
  );

  // revealed: sigue Sobre mí; Contacto recién en la vista Contame.
  await page.keyboard.press("Space");
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("revealed");
  await expect(sobreMi).toHaveAttribute("aria-current", "location");
  await expect(contacto).not.toHaveAttribute("aria-current", "location");

  // Posiciones reales de los botones del índice de Sobre mí: Espacio debe
  // parar exactamente en cada una, en orden.
  const rail = page.locator('[data-about-rail] a[href^="#about-"]');
  const buttonYs: number[] = [];
  for (let i = 0; i < (await rail.count()); i++) {
    await rail.nth(i).click();
    await page.waitForTimeout(1900);
    buttonYs.push(await page.evaluate(() => Math.round(window.scrollY)));
  }
  await rail.nth(0).click();
  await page.waitForTimeout(1900);
  await page.evaluate(() =>
    (document.activeElement as HTMLElement | null)?.blur(),
  );
  const scrollY = () => page.evaluate(() => Math.round(window.scrollY));

  for (const expected of buttonYs.slice(1)) {
    await page.keyboard.press("Space");
    await expect.poll(scrollY, { timeout: 20_000 }).toBe(expected);
    await expect(sobreMi).toHaveAttribute("aria-current", "location");
  }

  // Preview («Contame…»): Contacto activo, terminal todavía cerrada.
  await page.keyboard.press("Space");
  await expect.poll(contactState, { timeout: 20_000 }).toBe("contact");
  await expect(contacto).toHaveAttribute("aria-current", "location");
  await expect.poll(terminalReady, { timeout: 20_000 }).toBe("false");

  // Terminal: misma parada activa, terminal operativa.
  await page.keyboard.press("Space");
  await expect.poll(terminalReady, { timeout: 20_000 }).toBe("true");
  await expect(contacto).toHaveAttribute("aria-current", "location");

  // Vuelta con Shift+Espacio por las mismas paradas, hasta la preview.
  await page.keyboard.press("Shift+Space");
  await expect.poll(terminalReady, { timeout: 20_000 }).toBe("false");
  for (const expected of [...buttonYs].reverse()) {
    await page.keyboard.press("Shift+Space");
    await expect.poll(scrollY, { timeout: 20_000 }).toBe(expected);
    await expect(sobreMi).toHaveAttribute("aria-current", "location");
  }
  await page.keyboard.press("Shift+Space");
  await expect
    .poll(() => page.locator(".hero-stage").getAttribute("data-state"), {
      timeout: 20_000,
    })
    .toBe("about");
});

