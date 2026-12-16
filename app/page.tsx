import type { CSSProperties } from "react";
import Image from "next/image";
import AboutStory from "@/components/about-story";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroScroll } from "@/components/hero-scroll";
import ParticleShip from "@/components/particle-ship";
import { IntroHeading } from "@/components/intro-heading";
import { Icon } from "@/components/icon";
import { ProofStats } from "@/components/proof-band";
import { Reveal } from "@/components/reveal";
import { ScrambleText } from "@/components/scramble-text";
import { ContactChapter } from "@/components/contact-chapter";
import { ContactPreviewTitle } from "@/components/contact-preview-title";
import { ContactTerminalPanel } from "@/components/contact-terminal";
import AcidSquares from "@/components/ui/acid-squares";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  aboutBlocks,
  projects,
  timelineMilestones,
} from "@/content/site";

const count = (value: number) => String(value).padStart(2, "0");

const groasis = projects.find(
  (project) => project.href === "/proyectos/groasis",
);

const proof = [
  { value: count(projects.length), label: "proyectos en el portfolio" },
  {
    value: count(projects.filter((project) => project.status === "live").length),
    label: "sistemas en producción",
  },
  {
    value: count(projects.filter((project) => project.status === "wip").length),
    label: "producto en desarrollo",
  },
  {
    value:
      groasis?.evidence?.find((item) => item.label === "tests")?.value ?? "0",
    label: "tests en Groasis",
  },
];

export default function Home() {
  return (
    <div className="page-shell">
      <SiteHeader />

      <main id="contenido" className="page-main">
        <HeroScroll
          hero={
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
                      <span
                        className="hero-word"
                        style={{ animationDelay: "0ms" }}
                      >
                        Que
                      </span>{" "}
                      <span
                        className="hero-word"
                        style={{ animationDelay: "70ms" }}
                      >
                        parezca
                      </span>{" "}
                      <span
                        className="hero-word"
                        style={{ animationDelay: "140ms" }}
                      >
                        simple.
                      </span>
                    </span>
                    <span
                      className="hero-title-line hero-title-line--scramble"
                      data-hero-text
                    >
                      <em>
                        <ScrambleText text="Que funcione en serio." />
                      </em>
                    </span>
                  </h1>
                  <p className="hero-sub hero-sub--lead" data-hero-text>
                    <strong className="hero-lead-inner">
                      ¿Una idea de negocio por desarrollar, un sistema por mejorar
                      o un problema por resolver?
                    </strong>
                  </p>
                  <p className="hero-sub hero-sub--body" data-hero-text>
                    Desde los cimientos hasta la fachada, desde la lógica que
                    sostiene cada proyecto hasta la experiencia de quienes lo
                    usan. Todo forma parte de una misma solución.
                  </p>
                  <div className="hero-actions">
                    <a
                      className="project-cta cta-wipe"
                      href="#proyectos"
                      data-hero-cta
                    >
                      <span className="cta-wipe__fill" aria-hidden="true" />
                      <span className="cta-wipe__content">
                        <span className="text">Mis proyectos</span>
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
              <h2 className="intro-heading">
                <IntroHeading />
              </h2>
              <ProofStats items={proof} />
            </div>
          }
          historyIntro={
            <div className="wrap history-intro">
              <h2 className="history-intro__title" id="history-title">
                Un recorrido por mi <em>experiencia y formación.</em>
              </h2>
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
                              {milestone.linkLabel ?? "Ver más"}
                              <ArrowUpRight size={14} aria-hidden="true" />
                            </a>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          }
          aboutIntro={
            <div className="wrap about-intro about-preview-scene">
              <div className="about-intro__portrait">
                <Image
                  alt="Retrato de Agustín Sandoval"
                  height={920}
                  sizes="(max-width: 720px) 78vw, 38vw"
                  src="/images/agustin-sandoval/portrait.webp"
                  width={920}
                />
              </div>
              <h2 className="about-title" id="about-title">
                Un poco más <em>sobre mí.</em>
              </h2>
            </div>
          }
        />

        <AboutStory blocks={aboutBlocks} />

        <ContactChapter
          terminal={
            <>
              <ContactTerminalPanel />
              <div className="contact-chapter__footer" data-footer-scene>
                <SiteFooter />
              </div>
            </>
          }
        >
          <div className="wrap">
            <ContactPreviewTitle />
          </div>
        </ContactChapter>
      </main>
    </div>
  );
}
