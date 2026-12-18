import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaseView } from "@/components/case-view";
import { getCaseStudy } from "@/content/cases";
import { routing, type Locale } from "@/i18n/routing";
import { articleSchema, serializeJsonLd } from "@/lib/structured-data";

type CaseModalPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function CaseModalPage({ params }: CaseModalPageProps) {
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
      <CaseView study={study} overlay />
    </>
  );
}
