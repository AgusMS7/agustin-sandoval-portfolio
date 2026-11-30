import Link from "next/link";
import { principles, projects, site } from "@/content/site";

const milestones = [
  "01 · Header",
  "02 · Hero",
  "03 · Proof strip",
  "04 · Proyectos",
  "05 · Experiencia y formación",
  "06 · Sobre mí",
  "07 · Contacto",
  "08 · Footer",
];

const proof = [
  { value: "01", label: "clienta real · en producción" },
  { value: "01", label: "turnero hospitalario · en producción" },
  { value: "291", label: "tests automatizados · Groasis" },
];

const experience = [
  {
    year: "2026",
    title: "Groasis · Producto propio",
    description: "Multi-tenant, RLS y 291 tests. En desarrollo.",
    meta: "Next.js · Prisma · PostgreSQL",
  },
  {
    year: "2025–2026",
    title: "RST / Full Salud · Pasantía frontend",
    description: "Turnero en producción y landing. Equipo de 8.",
    meta: "Next.js · NextAuth · Redux",
  },
  {
    year: "2022",
    title: "Bonafide · Atención al público",
    description: "Mozo, barista y caja. Seis meses de trato directo.",
    meta: "Trabajo · Operaciones",
  },
];

const education = [
  {
    year: "2025",
    title: "TUP · UTN Mendoza",
    description: "Egreso de la Tecnicatura Universitaria en Programación.",
    meta: "Formación",
  },
  {
    year: "2021",
    title: "Ingeniería en Sistemas · UTN",
    description: "Primer año completo.",
    meta: "Formación",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="border-b border-dashed border-line bg-paper-2 px-6 py-2 font-mono text-xs text-muted">
        Esqueleto Fase 2 · sin diseño · referencia visual:{" "}
        <Link className="text-accent underline" href="/preview">
          /preview
        </Link>
      </div>

      <header className="border-b border-dashed border-line">
        <div className="mx-auto max-w-6xl px-6 py-2 font-mono text-xs uppercase tracking-widest text-muted">
          01 · Header
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="font-mono text-xs text-muted">
            [Marca] Agustín Sandoval
          </div>
          <nav
            aria-label="Navegación principal"
            className="flex flex-wrap gap-3 font-mono text-xs text-muted"
          >
            <a href="#proyectos">Proyectos</a>
            <a href="#experiencia">Experiencia</a>
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#contacto">Contacto</a>
            <a className="text-accent" href="#contacto">
              Hablemos
            </a>
          </nav>
        </div>
      </header>

      <main id="contenido" className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <section className="border border-dashed border-line p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Mapa de hitos · solo para diseño
          </p>
          <ol className="mt-3 grid gap-2 font-mono text-xs text-muted sm:grid-cols-2">
            {milestones.map((milestone) => (
              <li key={milestone}>[ ] {milestone}</li>
            ))}
          </ol>
          <p className="mt-3 font-mono text-xs text-muted">
            Orden de diseño: 01 + 02 juntos (primera pantalla), después 03 → 08.
            Este bloque se elimina al terminar la Fase 2.
          </p>
        </section>

        <section
          aria-labelledby="hero-title"
          className="border border-dashed border-line p-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            02 · Hero
          </p>
          <div className="mt-4 grid gap-8 md:grid-cols-[1.12fr_0.88fr]">
            <div className="space-y-4">
              <p className="font-mono text-xs text-accent">
                [Eyebrow] Full-stack · Mendoza, AR · Disponible
              </p>
              <h1
                id="hero-title"
                className="max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl"
              >
                [H1] Construyo sistemas completos para negocios reales.
              </h1>
              <p className="max-w-xl text-muted">
                [Subline] Del problema al deploy: producto, datos y código como
                un mismo sistema. Vengo de atención al público; hoy construyo
                sistemas para negocios reales.
              </p>
              <p className="font-mono text-xs text-muted">
                [Stack] Next.js · Spring Boot · NestJS · PostgreSQL
              </p>
              <a
                className="inline-block border border-accent px-4 py-2 font-mono text-xs text-accent"
                href="#proyectos"
              >
                [CTA] Ver proyectos
              </a>
            </div>
            <div className="flex min-h-48 items-center justify-center border border-dashed border-line font-mono text-xs text-muted">
              [Blueprint / visual]
            </div>
          </div>
        </section>

        <section
          aria-labelledby="proof-title"
          className="border border-dashed border-line p-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            03 · Proof strip
          </p>
          <h2 id="proof-title" className="sr-only">
            Pruebas
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {proof.map((item) => (
              <div
                key={item.label}
                className="border border-dashed border-line p-4"
              >
                <div className="font-mono text-2xl text-accent">
                  {item.value}
                </div>
                <div className="mt-1 font-mono text-xs text-muted">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="proyectos"
          aria-labelledby="projects-title"
          className="border border-dashed border-line p-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            04 · Proyectos
          </p>
          <h2 id="projects-title" className="mt-2 text-2xl font-semibold">
            [Título] Cuatro proyectos, cuatro contextos.
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            [Descripción] Producto propio, clienta real, demo full-stack y
            trabajo en equipo.
          </p>
          <div className="mt-6 space-y-4">
            {projects.slice(0, 4).map((project) => (
              <article
                key={project.index}
                className="border border-dashed border-line p-4"
              >
                <div className="flex flex-wrap items-baseline gap-2 font-mono text-xs text-muted">
                  <span className="text-accent">{project.index}</span>
                  <h3 className="font-semibold text-ink">{project.title}</h3>
                  <span>· {project.context}</span>
                  <span>· {project.year}</span>
                  <span>· {project.statusLabel}</span>
                </div>
                <p className="mt-2">{project.description}</p>
                <p className="mt-2 font-mono text-xs text-muted">
                  {project.stack.join(" · ")}
                </p>
                <p className="mt-2 font-mono text-xs text-accent">
                  [Caso: Fase 3]
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experiencia"
          aria-labelledby="experience-title"
          className="border border-dashed border-line p-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            05 · Experiencia y formación
          </p>
          <h2 id="experience-title" className="mt-2 text-2xl font-semibold">
            [Título] Lo que fui armando.
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                Experiencia
              </h3>
              <ol className="mt-4 space-y-4">
                {experience.map((item) => (
                  <li
                    key={`${item.year}-${item.title}`}
                    className="border-l border-dashed border-line pl-4"
                  >
                    <div className="font-mono text-xs text-muted">
                      {item.year}
                    </div>
                    <h4 className="mt-1 font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm text-muted">
                      {item.description}
                    </p>
                    <div className="mt-1 font-mono text-xs text-muted">
                      {item.meta}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                Formación
              </h3>
              <ol className="mt-4 space-y-4">
                {education.map((item) => (
                  <li
                    key={`${item.year}-${item.title}`}
                    className="border-l border-dashed border-line pl-4"
                  >
                    <div className="font-mono text-xs text-muted">
                      {item.year}
                    </div>
                    <h4 className="mt-1 font-semibold">{item.title}</h4>
                    <p className="mt-1 text-sm text-muted">
                      {item.description}
                    </p>
                    <div className="mt-1 font-mono text-xs text-muted">
                      {item.meta}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section
          id="sobre-mi"
          aria-labelledby="about-title"
          className="border border-dashed border-line p-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            06 · Sobre mí
          </p>
          <h2 id="about-title" className="mt-2 text-2xl font-semibold">
            [Título] Código, negocio y trato directo.
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            [Párrafo] Soy Agustín Sandoval, full-stack en Mendoza. Vengo de
            atención al público; hoy construyo sistemas para negocios reales.
            Pasé por el turnero de un hospital y hoy desarrollo Groasis.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {principles.map((principle) => (
              <div
                key={principle.index}
                className="border border-dashed border-line p-4"
              >
                <div className="font-mono text-xs text-accent">
                  {principle.index}
                </div>
                <h3 className="mt-2 font-semibold">{principle.title}</h3>
                <p className="mt-1 text-sm text-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 font-mono text-xs text-muted">
            [Link] Ver trayectoria completa (Fase 4)
          </p>
        </section>

        <section
          id="contacto"
          aria-labelledby="contact-title"
          className="border border-dashed border-line p-6"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            07 · Contacto
          </p>
          <h2 id="contact-title" className="mt-2 text-2xl font-semibold">
            [Título] ¿Armamos algo real?
          </h2>
          <div className="mt-4 space-y-2">
            <p className="font-mono text-sm text-accent">{site.email}</p>
            <p className="text-muted">{site.availability}</p>
            <p className="font-mono text-xs text-muted">
              <a href={site.github} target="_blank" rel="noreferrer noopener">
                GitHub ↗
              </a>
              {" · "}
              <a href={site.linkedin} target="_blank" rel="noreferrer noopener">
                LinkedIn ↗
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-dashed border-line">
        <div className="mx-auto max-w-6xl px-6 py-2 font-mono text-xs uppercase tracking-widest text-muted">
          08 · Footer
        </div>
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-6 font-mono text-xs text-muted">
          <span>Agustín Sandoval · 2026</span>
          <span>
            Esqueleto Fase 2 · Referencia:{" "}
            <Link className="text-accent underline" href="/preview">
              /preview
            </Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
