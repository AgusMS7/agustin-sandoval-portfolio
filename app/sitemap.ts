import type { MetadataRoute } from "next";
import { caseSlugs, getCaseStudy } from "@/content/cases";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const homes = routing.locales.map((locale) => ({
    url: `${site.url}/${locale}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 1,
  }));
  // Solo slugs con estudio real: `caseSlugs` incluye rutas sin caso publicado.
  const cases = routing.locales.flatMap((locale) =>
    caseSlugs
      .filter((slug) => getCaseStudy(slug, locale))
      .map((slug) => ({
        url:
          locale === "es"
            ? `${site.url}/es/proyectos/${slug}`
            : `${site.url}/en/projects/${slug}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
  );
  return [...homes, ...cases];
}
