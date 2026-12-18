import type { CaseStudy } from "@/content/cases";
import { site } from "@/content/site";
import type { Locale } from "@/i18n/routing";

/**
 * Builders puros de JSON-LD. `personSchema` y `websiteSchema` son nodos para
 * reutilizar dentro de un `@graph`; `articleSchema` es un documento completo
 * con su propio `@context`. Sin fechas ni datos fuera de `content/site.ts`
 * y del estudio recibido.
 */

function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, site.url).href;
}

function inLanguage(locale: Locale): string {
  return locale === "es" ? "es-AR" : "en-US";
}

export function personSchema(locale: Locale) {
  return {
    "@type": "Person",
    name: site.name,
    url: absoluteUrl(`/${locale}`),
    jobTitle: site.role,
    sameAs: [site.github, site.linkedin],
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl(`/${locale}`),
    inLanguage: inLanguage(locale),
  };
}

export function articleSchema(
  study: CaseStudy,
  locale: Locale,
  canonicalUrl: string,
) {
  const canonical = absoluteUrl(canonicalUrl);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.tagline,
    image: absoluteUrl(study.image),
    author: personSchema(locale),
    inLanguage: inLanguage(locale),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
  };
}

/**
 * Serializa JSON-LD para incrustar en un `<script>`: escapa `<` como
 * `\u003c` para que ningún contenido pueda cerrar el script (`</script>`).
 * El JSON sigue siendo parseable y equivale al objeto original.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
