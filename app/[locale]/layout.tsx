import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { SiteLoader } from "@/components/site-loader";
import { CrosshairCursor } from "@/components/crosshair-cursor";
import { site } from "@/content/site";
import { routing, type Locale } from "@/i18n/routing";
import "../globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");
  const base = locale === "es" ? "/es" : "/en";
  const ogImage = {
    url: "/images/agustin-sandoval/og-cover.jpg",
    width: 1200,
    height: 630,
    alt:
      locale === "es"
        ? "Agustín Sandoval, desarrollador full-stack: retrato y monograma"
        : "Agustín Sandoval, full-stack developer: portrait and monogram",
  };

  return {
    metadataBase: new URL(site.url),
    title: {
      default: title,
      template: "%s — Agustín Sandoval",
    },
    description,
    applicationName: "Agustín Sandoval",
    authors: [{ name: "Agustín Sandoval", url: site.url }],
    creator: "Agustín Sandoval",
    keywords: [
      "Agustín Sandoval",
      "full-stack developer",
      "desarrollador full-stack",
      "Next.js",
      "React",
      "TypeScript",
      "Mendoza",
      "Argentina",
    ],
    alternates: {
      canonical: base,
      languages: {
        es: "/es",
        en: "/en",
        "x-default": "/es",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
      alternateLocale: [locale === "es" ? "en_US" : "es_AR"],
      url: `${site.url}${base}`,
      siteName: "Agustín Sandoval",
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
  modal,
  params,
}: {
  children: ReactNode;
  modal: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale as Locale);
  const messages = await getMessages({ locale });
  const t = await getTranslations({ locale });

  return (
    <html
      lang={locale === "es" ? "es-AR" : "en-US"}
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
    >
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
        <a className="skip-link" href="#contenido">
          {t("skip")}
        </a>
        <SiteLoader />
        <noscript>
          <style>{`
            .reveal{opacity:1!important;transform:none!important}
            .nav-links{opacity:1!important;visibility:visible!important;pointer-events:auto!important;transform:none!important}
            .hero-stage{height:auto!important;overflow:visible!important}
            .hero-scene{position:relative!important;opacity:1!important;min-height:auto!important}
            .hero-scene--timeline,.hero-scene--about{pointer-events:auto!important}
            .contact-chapter{height:auto!important}
            .contact-chapter__stage{position:relative!important;height:auto!important;overflow:visible!important}
            .contact-chapter__scene{position:relative!important;inset:auto!important;display:block!important}
            .contact-chapter__preview{min-height:100svh!important;padding:88px 0!important;pointer-events:auto!important}
            .contact-chapter__terminal{padding:0 0 96px!important}
            .contact-chapter__footer{position:relative!important;inset:auto!important;transform:none!important;opacity:1!important}
            .contact-preview__title{opacity:1!important;transform:none!important}
            [data-terminal]{position:relative!important;visibility:visible!important;clip-path:none!important;pointer-events:auto!important}
            [data-terminal] [data-terminal-content]{opacity:1!important;transform:none!important}
            [data-stroke-text] svg{visibility:visible!important}
            [data-stroke-text] text{stroke-dasharray:none!important;mask:none!important;clip-path:none!important}
            .timeline-track{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important}
            .timeline-rail,.timeline-node__square{display:none!important}
            .timeline-node{position:relative!important;left:auto!important;top:auto!important;width:100%!important;height:auto!important;margin-bottom:32px}
            .timeline-milestones{position:relative!important;left:auto!important;bottom:auto!important;width:100%!important;opacity:1!important;transform:none!important;pointer-events:auto!important}
            .site-loader{display:none!important}
            .hero-scene--hero,.hero-scene--hero *{animation-play-state:running!important}
            .hero-title-line--scramble{visibility:visible!important}
            .brand,.nav-contact,.nav-toggle{opacity:1!important}
            [data-language-switch]{display:none!important}
          `}</style>
        </noscript>
        {children}
        {modal}
        <CrosshairCursor />
        <Analytics />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
