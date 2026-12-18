import { expect, test } from "@playwright/test";

async function jsonLdScripts(page: import("@playwright/test").Page) {
  const scripts = page.locator('script[type="application/ld+json"]');
  const count = await scripts.count();
  const parsed: unknown[] = [];
  for (let i = 0; i < count; i++) {
    const text = await scripts.nth(i).textContent();
    expect(text, "el script ld+json no debe estar vacío").toBeTruthy();
    // JSON.parse lanza si el bloque no es JSON válido.
    parsed.push(JSON.parse(text ?? ""));
  }
  return parsed;
}

test("home: og:image/twitter:image globales y @graph WebSite + Person", async ({
  page,
}) => {
  await page.goto("/");

  const ogImage = page.locator('meta[property="og:image"]');
  await expect(ogImage).toHaveAttribute(
    "content",
    /\/images\/agustin-sandoval\/og-cover\.jpg$/,
  );
  const ogContent = await ogImage.getAttribute("content");
  expect(ogContent).toMatch(/^https?:\/\//);

  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    /\/images\/agustin-sandoval\/og-cover\.jpg$/,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );

  const parsed = await jsonLdScripts(page);
  expect(parsed).toHaveLength(1);
  const graph = parsed[0] as {
    "@context": string;
    "@graph": Array<Record<string, unknown>>;
  };
  expect(graph["@context"]).toBe("https://schema.org");
  expect(graph["@graph"].map((node) => node["@type"])).toEqual([
    "WebSite",
    "Person",
  ]);
  const [webSite, person] = graph["@graph"];
  expect(webSite.inLanguage).toBe("es-AR");
  expect(String(webSite.url)).toMatch(/\/es$/);
  expect(person.name).toBe("Agustín Sandoval");
  expect(person.sameAs).toEqual([
    "https://github.com/AgusMS7",
    "https://www.linkedin.com/in/agustin-sandoval7/",
  ]);
});

test("caso: og:image/twitter:image del estudio y Article parseable", async ({
  page,
}) => {
  await page.goto("/proyectos/groasis");

  const ogImage = page.locator('meta[property="og:image"]');
  await expect(ogImage).toHaveAttribute(
    "content",
    /\/images\/groasis\/hero-case\.webp$/,
  );
  const ogContent = await ogImage.getAttribute("content");
  expect(ogContent).toMatch(/^https?:\/\//);

  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    /\/images\/groasis\/hero-case\.webp$/,
  );

  const parsed = await jsonLdScripts(page);
  expect(parsed).toHaveLength(1);
  const article = parsed[0] as {
    "@type": string;
    headline: string;
    image: string;
    inLanguage: string;
    author: { "@type": string; name: string };
    mainEntityOfPage: { "@type": string; "@id": string };
  };
  expect(article["@type"]).toBe("Article");
  expect(article.headline).toBe("Groasis");
  expect(article.image).toMatch(/\/images\/groasis\/hero-case\.webp$/);
  expect(article.image).toMatch(/^https?:\/\//);
  expect(article.inLanguage).toBe("es-AR");
  expect(article.author["@type"]).toBe("Person");
  expect(article.mainEntityOfPage["@id"]).toMatch(/\/es\/proyectos\/groasis$/);
});
