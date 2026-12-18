import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaseView } from "@/components/case-view";
import { caseSlugs, getCaseStudy } from "@/content/cases";
import { site } from "@/content/site";
import { routing, type Locale } from "@/i18n/routing";
import { articleSchema, serializeJsonLd } from "@/lib/structured-data";

type CasePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    caseSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: CasePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const study = getCaseStudy(slug, locale as Locale);
  if (!study) return {};
  const canonicalPath =
    locale === "es"
      ? `/es/proyectos/${study.slug}`
      : `/en/projects/${study.slug}`;
  const caseImage = { url: study.image, alt: study.imageAlt };
  return {
    title: study.title,
    description: study.tagline,
    alternates: {
      canonical: canonicalPath,
      languages: {
        es: `/es/proyectos/${study.slug}`,
        en: `/en/projects/${study.slug}`,
        "x-default": `/es/proyectos/${study.slug}`,
      },
    },
    openGraph: {
      type: "article",
      locale: locale === "es" ? "es_AR" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_AR"],
      url: `${site.url}${canonicalPath}`,
      siteName: "Agustín Sandoval",
      title: study.title,
      description: study.tagline,
      images: [caseImage],
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.tagline,
      images: [caseImage],
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale as Locale);
  const study = getCaseStudy(slug, locale as Locale);
  if (!study) notFound();
  const canonicalPath =
    locale === "es"
      ? `/es/proyectos/${study.slug}`
      : `/en/projects/${study.slug}`;
  const jsonLd = serializeJsonLd(
    articleSchema(study, locale as Locale, canonicalPath),
  );
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <CaseView study={study} />
    </>
  );
}
