import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { SiteLoader } from "@/components/site-loader";
import { CrosshairCursor } from "@/components/crosshair-cursor";
import { site } from "@/content/site";
import "./globals.css";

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

const title = "Agustín Sandoval — Full-stack";
const description =
  "Full-stack con ojo de producto y criterio de diseño. Sistemas completos para negocios reales.";

export const metadata: Metadata = {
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
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: site.url,
    siteName: "Agustín Sandoval",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0c0e",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <html lang="es-AR" className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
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
          `}</style>
        </noscript>
        {children}
        {modal}
        <CrosshairCursor />
      </body>
    </html>
  );
}
