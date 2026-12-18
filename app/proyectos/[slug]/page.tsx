import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CaseView } from "@/components/case-view";
import { caseSlugs, getCaseStudy } from "@/content/cases";
import { routing, type Locale } from "@/i18n/routing";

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
  return {
    title: study.title,
    description: study.tagline,
    alternates: {
      canonical:
        locale === "es"
          ? `/es/proyectos/${study.slug}`
          : `/en/projects/${study.slug}`,
      languages: {
        es: `/es/proyectos/${study.slug}`,
        en: `/en/projects/${study.slug}`,
        "x-default": `/es/proyectos/${study.slug}`,
      },
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale as Locale);
  const study = getCaseStudy(slug, locale as Locale);
  if (!study) notFound();
  return <CaseView study={study} />;
}
