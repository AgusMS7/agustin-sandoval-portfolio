import type { CaseBlock, CaseFigure, CaseStudy } from "../cases";

const p = (text: string): CaseBlock => ({ type: "paragraph", text });
const figure = (figure: CaseFigure): CaseBlock => ({ type: "figure", figure });

export const symphoniacEn: CaseStudy = {
  slug: "symphoniac",
  title: "Symphoniac",
  tagline: "From a university project to a working demo.",
  image: "/images/symphoniac/hero-products.webp",
  imageAlt:
    "Symphoniac catalog with filters, search and a grid of musical instruments",
  repo: "https://github.com/AgusMS7/symphoniac",
  demo: "https://symphoniac-demo.vercel.app",
  api: "https://symphoniac-api.onrender.com/",
  sections: [
    {
      id: "de-simple-proyecto-a-demo",
      number: "01",
      title: "From a simple project to a working demo",
      blocks: [
        p(
          "Symphoniac was born as a project for Laboratorio de Computación 4 (UTN FRM, 2025). The assignment asked for an instrument catalog with images and a minimal API. Today it is a demo you can browse: catalog with search, filters and pagination, detail with gallery, cart, admin panel, its own backend and publication on free services.",
        ),
        p(
          "The question that organizes the case is how you go from a delivery that compiles to a system that can be used. It is not enough that it compiles: you have to redesign the interface, build the backend, integrate what already existed and put it online without it falling down.",
        ),
      ],
    },
    {
      id: "punto-de-partida",
      number: "02",
      title: "The starting point and the constraint",
      blocks: [],
      subsections: [
        {
          id: "la-consigna",
          number: "02.1",
          title: "The assignment",
          blocks: [
            p(
              "The original version had a simple design, typical of a college delivery: catalog, images and an API with two queries. The assignment did not ask for login, payments or real operation, and the delivery was approved with a 10. The frontend already consumed categories, images and orders that that minimal API did not cover.",
            ),
          ],
        },
        {
          id: "la-restriccion",
          number: "02.2",
          title: "The constraint",
          blocks: [
            p(
              "The project is individual and academic. There is no client, users or budget. The scarce resource is time, and the goal is for the demo to be shown and browsed without prior explanation. Nor can it be sold as a real store: there is no checkout or payments.",
            ),
          ],
        },
        {
          id: "demo-funcional",
          number: "02.3",
          title: "What “working demo” means",
          blocks: [
            p(
              "A working demo is the complete cycle. It has to spin up the same on any machine, answer from its own API, show data in an interface with its own identity and let you try the panel without registering. The demo is public and read-only: you browse the catalog, you try the panel, but changes stay in the browser.",
            ),
          ],
        },
      ],
    },
    {
      id: "decisiones-producto-diseno",
      number: "03",
      title: "Product and design decisions",
      blocks: [],
      subsections: [
        {
          id: "rehacer-backend",
          number: "03.1",
          title: "Rebuilding the backend on top of what existed",
          blocks: [
            p(
              "The original API had two queries and did not cover categories, images or orders. I could have stretched it with patches or rebuilt the backend on top of the frontend that already existed. **I chose the second**: Spring Boot, a relational database and a complete REST contract. I assembled a monorepo with the original commits. It costs more work and leaves the Express backend out for being incomplete. It is backed by the 24 endpoints, the 5 tables and more than 100 tests.",
            ),
          ],
        },
        {
          id: "demo-solo-lectura",
          number: "03.2",
          title: "A read-only demo",
          blocks: [
            p(
              "The demo is public and has no login. If the backend accepted writes, anyone could alter or delete data. I could have added authentication, left the backend open or published a read-only demo. **I chose the latter**: the server rejects changes with 405, the browser stores cart, favorites and panel editing in `localStorage`, and if the free server does not wake up the site shows a static copy. It costs that writes do not persist and that the panel is a demo panel. It is proven by the `POST` that answers 405 and the checkout stopped with “Not available for demo”.",
            ),
            figure({
              caption:
                "The cart calculates subtotal and shipping, but stops the purchase: the demo limit is in plain sight and not disguised.",
              image: "/images/symphoniac/figure-cart.webp",
              alt: "Symphoniac cart with the purchase summary and the notice that checkout is not available in the demo",
              width: 1440,
              height: 900,
            }),
          ],
        },
        {
          id: "rediseno-sistema-propio",
          number: "03.3",
          title: "A redesign with its own system",
          blocks: [
            p(
              "The original interface was simple and had no system of its own. I could have kept it, used a template or rebuilt it with its own system. **I chose the “Stage” direction**: night background, orange as the only action light, Bricolage Grotesque for display, IBM Plex Mono for metadata and Inter for body text; subtle motion with `prefers-reduced-motion` and accessible forms. It costs time and maintenance. It is backed by `docs/design-system.md`, with tokens in `index.css`, 24 shadcn primitives and form errors with `aria-describedby` and `role=\"alert\"`.",
            ),
          ],
        },
      ],
    },
    {
      id: "como-esta-armado",
      number: "04",
      title: "How it is built",
      blocks: [],
      subsections: [
        {
          id: "stack-y-criterio",
          number: "04.1",
          title: "Stack and criterion",
          blocks: [
            p(
              "The criterion was the complete cycle: test and publish the interface, the API, the database and the environment without depending on my own machine or a paid service. The table orders which piece covers each part.",
            ),
            {
              type: "table",
              head: ["Layer", "Piece", "What it solves"],
              rows: [
                [
                  "UI",
                  "React 19 · TypeScript · Vite 7 · Tailwind v4 · shadcn/ui",
                  "Typed interface, accessible components and fast build.",
                ],
                [
                  "API",
                  "Spring Boot 4.2 · JPA · Bean Validation",
                  "REST contract, persistence and centralized errors.",
                ],
                [
                  "Data",
                  "PostgreSQL 17",
                  "Reproducible schema and seed, also for tests.",
                ],
                [
                  "Quality",
                  "Vitest · JUnit · Playwright · GitHub Actions",
                  "Three layers of tests and CI on every change.",
                ],
                [
                  "Environment",
                  "Docker Compose",
                  "The three services spin up the same on any machine.",
                ],
                [
                  "Publication",
                  "Vercel · Render · Neon",
                  "Public demo at zero cost.",
                ],
              ],
            },
          ],
        },
        {
          id: "arquitectura-en-una-vista",
          number: "04.2",
          title: "Architecture at a glance",
          blocks: [
            p(
              "The browser enters through Nginx, which serves the SPA and proxies `/api` and `/images` to the backend on port 3001. The backend talks to PostgreSQL through JPA. Locally, `docker compose up -d --build` spins up the database, the API and the frontend. In production, Vercel serves the frontend, Render the API and Neon the database.",
            ),
            figure({
              caption:
                "Nginx resolves the SPA and proxies the API and the images; the backend queries PostgreSQL. The three services run on Docker and are published separately.",
              image: "/images/symphoniac/diagram-c4-containers-en.svg",
              alt: "Containers C4: the browser enters through Nginx, which serves the SPA and proxies the API and images to the Spring Boot backend; the backend queries PostgreSQL through JPA. In production: Vercel, Render and Neon.",
              width: 1200,
              height: 720,
            }),
          ],
        },
        {
          id: "publicacion-gratuita",
          number: "04.3",
          title: "Zero-cost publication with cold start",
          blocks: [
            p(
              "Publishing the demo meant paying for hosting or accepting the free plan. **I chose Vercel, Render and Neon on their free plans**. It costs the cold start: Render sleeps after 15 minutes and the first load can take a while. The frontend waits 8 seconds and, if the backend does not answer, shows a static snapshot; when it wakes up, it replaces it on its own. It is backed by the online demo, the API with 30 instruments and 5 categories, the 405 on `POST` and the three healthy services on Docker.",
            ),
          ],
        },
        {
          id: "complejidad-y-deuda",
          number: "04.4",
          title: "Accepted complexity and debt",
          blocks: [
            p(
              "The monorepo was assembled with `git subtree` from three repos to preserve 14 commits and their dates. The Express backend was left out for being incomplete. The debt that persists is concrete: the `instrumento` table keeps duplicated columns (`cantidadVendida` and `cantidadVendidaAlt`) and a legacy `imagen` field that coexists with `product_images`; the repo documentation still describes the deploy as planned. `npm audit` gave 0 vulnerabilities on 2026-11-27, as a snapshot of that day, not as a guarantee.",
            ),
          ],
        },
      ],
    },
    {
      id: "existe-y-probado",
      number: "05",
      title: "What exists and what is tested",
      blocks: [],
      subsections: [
        {
          id: "estado-del-proyecto",
          number: "05.1",
          title: "Project status",
          blocks: [
            {
              type: "table",
              label: "Table 2",
              caption:
                "The demo is finished and published; the demo status is not presented as production.",
              head: ["Done", "In progress", "Next"],
              rows: [
                [
                  "Complete redesign, Spring Boot backend with 24 endpoints, 5 tables, Docker, 129 tests, 3-job CI and a public read-only demo.",
                  "—",
                  "No committed work: the project stays as a working demo and is maintained on free plans.",
                ],
              ],
            },
          ],
        },
        {
          id: "verificacion",
          number: "05.2",
          title: "Verification",
          blocks: [
            p(
              "Verification on 2026-11-28 left CI green on `main` (`8ed91f6`): 129 tests in three layers (22 backend, 98 frontend, 9 E2E). The demo answered 200 on 2026-11-30; the API returned 30 instruments and 5 categories, and rejected `POST` with 405. Docker spun up the three services healthy on 2026-11-26.",
            ),
            {
              type: "callout",
              value: "129",
              unit: "tests in three layers: 22 backend, 98 frontend and 9 E2E; CI on `main`, November 28, 2026.",
            },
          ],
        },
        {
          id: "alcance-de-la-prueba",
          number: "05.3",
          title: "Scope of the test",
          blocks: [
            p(
              "Verification proves the project compiles, types, passes tests against a real PostgreSQL and gets published. It does not prove real use: there are no users, no login, no checkout, no orders. The data is fictional and the photos are licensed stock. The cold start is part of the demo's limit, declared from the beginning.",
            ),
          ],
        },
      ],
    },
    {
      id: "que-me-llevo",
      number: "06",
      title: "What I take away and what I would do differently",
      blocks: [
        p(
          "The redesign is the part I like most: comparing the original version with the current one shows how much my criterion changed. I also learned to integrate pieces that already existed, to design a database from scratch and to sustain the project with tests and publication.",
        ),
        p(
          "If I did it again, I would integrate Docker from the beginning. I added it to expand the toolset; the effect is that the project spins up the same on any machine, and that benefit is worth having from the start. I would also plan the database structure better: the duplicated columns and the legacy `imagen` field come from dragging an old schema along.",
        ),
        p(
          "Today Symphoniac remains as a working demo: it can be browsed, the panel can be tried and the code can be read.",
        ),
      ],
    },
  ],
};
