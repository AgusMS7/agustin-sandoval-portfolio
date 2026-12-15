import type { Metadata } from "next";
import Link from "next/link";
import { Blueprint } from "@/components/blueprint";
import { ProjectRow } from "@/components/project-row";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { principles, projects, site, timeline } from "@/content/site";

export const metadata: Metadata = {
  title: "Preview — referencia visual",
  description: "Referencia visual del sistema Q. No es la home definitiva.",
  alternates: { canonical: "/preview" },
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return (
    <>
      <div className="fixed bottom-4 right-4 z-50 border border-line bg-paper-2 px-3 py-2 font-mono text-xs text-muted">
        Referencia visual · no es la home ·{" "}
        <Link className="text-accent underline" href="/">
          Ir al esqueleto
        </Link>
      </div>

      <SiteHeader />

      <main id="contenido">
        <div className="wrap">
          <section className="hero" aria-labelledby="hero-title">
            <Reveal>
              <p className="eyebrow mono-label accent">
                Portfolio 2026 · Mendoza, AR
              </p>
              <h1 className="hero-title" id="hero-title">
                Construyo sistemas completos para <em>negocios reales.</em>
              </h1>
              <p className="hero-sub">
                Del problema a la interfaz, el backend y el deploy.{" "}
                <strong>
                  Diseño la experiencia, el modelo de datos y la API como un
                  mismo sistema.
                </strong>
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#sistemas">
                  Ver sistemas <span aria-hidden="true">↓</span>
                </a>
                <a className="btn btn-ghost" href="#contacto">
                  Contacto <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>

            <Reveal>
              <Blueprint />
            </Reveal>
          </section>

          <Reveal className="proof">
            <div className="stat">
              <b>01</b>
              <span>
                sistemas
                <br />
                en producción
              </span>
            </div>
            <div className="stat">
              <b>01</b>
              <span>
                cliente
                <br />
                real
              </span>
            </div>
            <div className="stat">
              <b>02</b>
              <span>
                demos
                <br />
                full-stack
              </span>
            </div>
            <div className="stat">
              <b>01</b>
              <span>
                producto
                <br />
                en construcción
              </span>
            </div>
          </Reveal>

          <section className="section" id="sistemas">
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="Sistemas"
                title={
                  <>
                    Cinco proyectos,
                    <br />
                    cinco contextos.
                  </>
                }
                description="Producto propio, cliente real, demo full-stack, trabajo en equipo y pasantía. Cada uno con su estado real."
              />
            </Reveal>

            <Reveal className="projects">
              {projects.map((project) => (
                <ProjectRow key={project.index} project={project} />
              ))}
            </Reveal>
          </section>

          <section className="section" id="trayectoria">
            <Reveal>
              <SectionHeading
                index="02"
                eyebrow="Trayectoria"
                title="Lo que fui armando."
                description="No es una línea recta. Es código, negocio, equipo y formación, en ese orden."
              />
            </Reveal>

            <Reveal className="timeline">
              {timeline.map((item) => (
                <div className="t-item" key={`${item.year}-${item.title}`}>
                  <div className="t-year">{item.year}</div>
                  <div className="t-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="mono-label">{item.meta}</span>
                  </div>
                </div>
              ))}
            </Reveal>
          </section>

          <section className="section" id="sobre-mi">
            <Reveal>
              <SectionHeading
                index="03"
                eyebrow="Sobre mí"
                title="Código, negocio y trato directo."
                description="Soy Agustín Sandoval, full-stack en Mendoza. Vengo de atención al público; hoy construyo sistemas para negocios reales. Pasé por el turnero de un hospital y hoy desarrollo Groasis."
              />
            </Reveal>

            <Reveal className="principles">
              {principles.map((principle) => (
                <div className="principle" key={principle.index}>
                  <span className="mono-label">{principle.index}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              ))}
            </Reveal>
          </section>

          <section className="contact" id="contacto">
            <Reveal className="contact-grid">
              <div>
                <div className="mono-label accent section-kicker">
                  04 / Contacto
                </div>
                <h2>
                  ¿Armamos
                  <br />
                  <em>algo real?</em>
                </h2>
                <a className="email" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <div className="contact-side">
                <p>{site.availability}</p>
                <p>
                  <a href={site.github} target="_blank" rel="noreferrer noopener">
                    GitHub ↗
                  </a>
                </p>
                <p>
                  <a href={site.linkedin} target="_blank" rel="noreferrer noopener">
                    LinkedIn ↗
                  </a>
                </p>
              </div>
            </Reveal>
          </section>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
