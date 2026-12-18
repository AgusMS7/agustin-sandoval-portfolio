import { describe, expect, it } from "vitest";
import { getCaseStudy } from "@/content/cases";
import { site } from "@/content/site";
import {
  articleSchema,
  personSchema,
  serializeJsonLd,
  websiteSchema,
} from "@/lib/structured-data";

const origin = new URL(site.url).origin;

describe("personSchema", () => {
  it("escribe Person con url por locale, jobTitle y sameAs desde site", () => {
    const es = personSchema("es");
    expect(es["@type"]).toBe("Person");
    expect(es.name).toBe(site.name);
    expect(es.url).toBe(`${origin}/es`);
    expect(es.jobTitle).toBe(site.role);
    expect(es.sameAs).toEqual([site.github, site.linkedin]);
    expect(es).not.toHaveProperty("email");

    const en = personSchema("en");
    expect(en.url).toBe(`${origin}/en`);
  });
});

describe("websiteSchema", () => {
  it("escribe WebSite con url e inLanguage por locale", () => {
    const es = websiteSchema("es");
    expect(es["@type"]).toBe("WebSite");
    expect(es.name).toBe(site.name);
    expect(es.url).toBe(`${origin}/es`);
    expect(es.inLanguage).toBe("es-AR");

    const en = websiteSchema("en");
    expect(en.url).toBe(`${origin}/en`);
    expect(en.inLanguage).toBe("en-US");
  });
});

describe("articleSchema", () => {
  const study = getCaseStudy("groasis", "es");
  if (!study) throw new Error("falta el estudio groasis");

  it("escribe Article con imagen absoluta, autor Person y canónica", () => {
    const article = articleSchema(study, "es", "/es/proyectos/groasis");
    expect(article["@context"]).toBe("https://schema.org");
    expect(article["@type"]).toBe("Article");
    expect(article.headline).toBe(study.title);
    expect(article.description).toBe(study.tagline);
    expect(article.image).toBe(`${origin}${study.image}`);
    expect(article.author["@type"]).toBe("Person");
    expect(article.author.name).toBe(site.name);
    expect(article.inLanguage).toBe("es-AR");
    expect(article.mainEntityOfPage).toEqual({
      "@type": "WebPage",
      "@id": `${origin}/es/proyectos/groasis`,
    });
    expect(article).not.toHaveProperty("datePublished");
    expect(article).not.toHaveProperty("dateModified");
  });

  it("localiza inLanguage y canónica en inglés", () => {
    const studyEn = getCaseStudy("groasis", "en") ?? study;
    const article = articleSchema(studyEn, "en", "/en/projects/groasis");
    expect(article.inLanguage).toBe("en-US");
    expect(article.mainEntityOfPage["@id"]).toBe(
      `${origin}/en/projects/groasis`,
    );
  });
});

describe("serializeJsonLd", () => {
  it("escapa </script> y el resultado parsea igual al objeto original", () => {
    const study = getCaseStudy("groasis", "es");
    if (!study) throw new Error("falta el estudio groasis");
    const evil = {
      ...study,
      title: "</script><script>alert(1)</script>",
    };
    const article = articleSchema(evil, "es", "/es/proyectos/groasis");
    const serialized = serializeJsonLd(article);

    expect(serialized).not.toContain("</script>");
    expect(serialized).not.toContain("<script>");
    expect(serialized).toContain("\\u003c");
    expect(JSON.parse(serialized)).toEqual(article);
  });

  it("serializa un @graph sin perder los nodos", () => {
    const graph = {
      "@context": "https://schema.org",
      "@graph": [websiteSchema("es"), personSchema("es")],
    };
    expect(JSON.parse(serializeJsonLd(graph))).toEqual(graph);
  });
});
