import type { CSSProperties } from "react";

import AboutStory from "@/components/about-story";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroScroll } from "@/components/hero-scroll";
import ParticleShip from "@/components/particle-ship";
import { IntroHeading } from "@/components/intro-heading";
import { Icon } from "@/components/icon";
import { AboutPortrait } from "@/components/about-portrait";
import { FoldTitle } from "@/components/fold-title";
import { ProofStats } from "@/components/proof-band";
import { ProjectStackMobile } from "@/components/project-stack-mobile";
import { Reveal } from "@/components/reveal";
import { ScrambleText } from "@/components/scramble-text";
import { ContactChapter } from "@/components/contact-chapter";
import { ContactPreviewTitle } from "@/components/contact-preview-title";
import { ContactTerminalPanel } from "@/components/contact-terminal";
import AcidSquares from "@/components/ui/acid-squares";
import { SiteFooter } from "@/components/site-footer";
import { TerminalReveal } from "@/components/terminal-reveal";
import { SiteHeader } from "@/components/site-header";
import {
  getAboutBlocks,
  getProjects,
  getTimelineMilestones,
} from "@/content/site";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing, type Locale } from "@/i18n/routing";
import {
  personSchema,
  serializeJsonLd,
  websiteSchema,
} from "@/lib/structured-data";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale as Locale);

  const t = await getTranslations({ locale });
  const heroWords = t.raw("hero.words") as string[];
  const proof = [
    { value: "01", label: t("proof.inDevelopment") },
    { value: "+450", label: t("proof.tests") },
    { value: "04", label: t("proof.projects") },
    { value: "01", label: t("proof.inProduction") },
  ];
  const aboutBlocks = getAboutBlocks(locale as Locale);
  const timelineMilestones = getTimelineMilestones(locale as Locale);
  const jsonLd = serializeJsonLd({
    "@context": "https://schema.org",
    "@graph": [
      websiteSchema(locale as Locale),
      personSchema(locale as Locale),
    ],
  });
  return (
    <div className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <SiteHeader />

      <main id="contenido" className="page-main">
        <HeroScroll projects={getProjects(locale as Locale)} hero={
            <section className="hero" aria-labelledby="hero-title">
              <AcidSquares
                className="hero-acid"
                pauseWhenHidden
                color="#ffffff"
                accentColor="#ffffff"
                secondaryColor="#000000"
                tileSize={0.4}
                gap={0.4}
                roundness={1}
                rotation={-50}
                waves={0.65}
                pulse={0.2}
                lighting="split"
                tilt={0.85}
                grain={0}
                intro={true}
                mouseInteraction={true}
                softness={0.21}
                bulge={0.37}
                gloss={0}
                waveScale={0.8}
                speed={1.1}
                pulseSpeed={0.85}
                pulseSpacing={1.75}
                pulseWidth={1.45}
                brightness={0.3}
                zoom={0.5}
                depth={17.5}
                fade={0.7}
                hoverEffect="lift"
                mouseStrength={1.8}
                mouseRadius={0.44}
                detail="high"
              />
              <div className="wrap hero-inner">
                <Reveal>
                  <h1 className="hero-title" id="hero-title">
                    <span className="hero-title-line" data-hero-text>
                      {heroWords.map((word, index) => (
                        <span key={index}>
                          <span
                            className="hero-word"
                            style={{ animationDelay: `${index * 70}ms` }}
                          >
                            {word}
                          </span>
                          {index < heroWords.length - 1 ? " " : null}
                        </span>
                      ))}
                    </span>
                    <span
                      className="hero-title-line hero-title-line--scramble"
                      data-hero-text
                    >
                      <em>
                        <ScrambleText text={t("hero.scramble")} />
                      </em>
                    </span>
                  </h1>
                  <p className="hero-sub hero-sub--lead" data-hero-text>
                    <strong className="hero-lead-inner">
                      {t("hero.lead")}
                    </strong>
                  </p>
                  <p className="hero-sub hero-sub--body" data-hero-text>
                    {t("hero.body")}
                  </p>
                  <div className="hero-actions">
                    <a
                      className="project-cta cta-wipe"
                      href="#proyectos"
                      data-hero-cta
                    >
                      <span className="cta-wipe__fill" aria-hidden="true" />
                      <span className="cta-wipe__content">
                        <span className="text">{t("hero.cta")}</span>
                        <span className="cta-arrow" aria-hidden="true">
                          <Icon icon={ArrowDown} size={18} strokeWidth={1.5} />
                        </span>
                      </span>
                    </a>
                  </div>
                </Reveal>
              </div>
            </section>
          }
          intro={
            <div className="wrap intro-copy">
              <ProofStats items={proof} />
              <h2 className="intro-heading">
                <IntroHeading />
              </h2>
            </div>
          }
          historyIntro={
            <div className="wrap history-intro">
              <FoldTitle
                prefix={t("history.prefix")}
                accent={t("history.accent")}
                className="history-intro__title"
                id="history-title"
              />
              <ParticleShip className="history-arrow" />
            </div>
          }
          timelineIntro={
            <div className="wrap timeline-scene">
              <p className="sr-only" role="status" data-timeline-status />
              <div className="timeline-track" data-timeline-track>
                <svg className="timeline-rail" aria-hidden="true">
                  <line
                    className="timeline-rail__base"
                    x1="0"
                    y1="1"
                    x2="100%"
                    y2="1"
                    vectorEffect="non-scaling-stroke"
                  />
                  <line
                    className="timeline-rail__progress"
                    x1="0"
                    y1="1"
                    x2="100%"
                    y2="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                {timelineMilestones.map((node) => (
                  <div
                    className="timeline-node"
                    id={`hito-${node.id}`}
                    data-timeline-node
                    data-hito-id={node.id}
                    data-width={node.width}
                    key={node.id}
                    style={
                      { "--milestone-width": `${node.width}px` } as CSSProperties
                    }
                  >
                    <span
                      className="timeline-node__square"
                      aria-hidden="true"
                    />
                    <div className="timeline-milestones">
                      <div className="timeline-milestones__inner">
                      {node.items.map((milestone) => (
                        <article
                          className="timeline-milestone"
                          key={milestone.title}
                        >
                          <span className="timeline-milestone__year mono-label">
                            {milestone.year}
                          </span>
                          <h3 className="timeline-milestone__title">
                            {milestone.title}
                          </h3>
                          <p className="timeline-milestone__description">
                            {milestone.description}
                          </p>
                          <span className="timeline-milestone__meta mono-label">
                            {milestone.meta}
                          </span>
                          {milestone.href && (
                            <a
                              className="timeline-milestone__link"
                              href={milestone.href}
                              target="_blank"
                              rel="noreferrer noopener"
                            >
                              {milestone.linkLabel ?? t("timeline.viewMore")}
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          )}
                        </article>
                      ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
          aboutIntro={
            <div className="wrap about-intro about-preview-scene">
              <AboutPortrait />
              <FoldTitle
                prefix={t("aboutPreview.prefix")}
                accent={t("aboutPreview.accent")}
                className="about-title"
                id="about-title"
              />
            </div>
          }
        />

        <ProjectStackMobile />

        <AboutStory blocks={aboutBlocks} />

        <ContactChapter
          terminal={
            <>
              <TerminalReveal>
                <ContactTerminalPanel />
              </TerminalReveal>
              <div className="contact-chapter__footer" data-footer-scene>
                <SiteFooter />
              </div>
            </>
          }
        >
          <div className="wrap">
            <FoldTitle
              prefix={t("contactPreview.prefix")}
              accent={t("contactPreview.accent")}
              className="contact-preview__title contact-h2-mobile"
            />
            <ContactPreviewTitle />
          </div>
        </ContactChapter>
      </main>
    </div>
  );
}
