import type { CaseBlock, CaseFigure, CaseStudy } from "../cases";

const p = (text: string): CaseBlock => ({ type: "paragraph", text });
const figure = (figure: CaseFigure): CaseBlock => ({ type: "figure", figure });

export const groasisEn: CaseStudy = {
  slug: "groasis",
  title: "Groasis",
  tagline: "The operating system for beauty businesses.",
  image: "/images/groasis/hero-case.webp",
  imageAlt: "Groasis: cover image of the case",
  repo: "https://github.com/AgusMS7/groasis-gestion-negocio",
  sections: [
    {
      id: "el-local",
      number: "01",
      title: "Part of growing the business",
      blocks: [
        p(
          "A beauty professional works with one hand and answers WhatsApp with the other: **the business agenda lives in their head**. Every message is an interruption; every gap, a decision nobody else can make.",
        ),
        p(
          "Groasis wants to move the operation out of there: it is a platform for beauty businesses —barbershops, hair salons, nail salons— that turns the agenda into the business's operating state, with availability, bookings and management in a single system. The client solves it without asking; the professional serves without interrupting the work. The bet is that the business can grow without the owner being in every message.",
        ),
      ],
    },
    {
      id: "problema-y-apuesta",
      number: "02",
      title: "The problem and the bet",
      blocks: [],
      subsections: [
        {
          id: "agenda-sostenida-por-una-persona",
          number: "02.1",
          title: "One person holds up the agenda",
          blocks: [
            p(
              "It is 9:40. A beauty professional has a client in the chair and their hands busy. The phone vibrates: “Do you have a spot tomorrow?”, “At 6?”, “Is Juan working?”, “How much is the service?”. They stop, look at the notebook, calculate, reply. Back to the client. Another message.",
            ),
            p(
              "WhatsApp works. The problem is that one person stands between the client and the agenda. Every booking made by hand is a chance to make a mistake. Every absence is lost money. Every unanswered message is a client who left. The business eats your life. The professional cannot get sick, take an afternoon off or delegate; they are owner, receptionist and accountant at once. And the phone does not respect schedules: on Sunday someone asks if they are open.",
            ),
            p(
              "On the other side, the client only wants to be served. They ask, they wait, sometimes there is no answer, sometimes they arrive and the appointment did not exist. The client wants to be served; the professional wants to serve. Groasis takes care of what happens between those two things.",
            ),
          ],
        },
        {
          id: "la-restriccion",
          number: "02.2",
          title: "The constraint",
          blocks: [
            p(
              "The project is my own and solo. There is no team, no pilot shop and no date; time is the scarce resource. That is why the roadmap is not presented as a product.",
            ),
          ],
        },
        {
          id: "tesis-del-producto",
          number: "02.3",
          title: "The product thesis",
          blocks: [
            p("Groasis is the operating system for beauty businesses."),
            p("**The agenda is the heart**: the operating state. Real availability comes from it. The question is not “is this slot empty?”. It is “does this slot work for this service?”. Schedule, service, duration, bookings, breaks and shop rules."),
            p(
              "The dashboard is the brain: income, occupancy, team and clients come out of the operation. The marketplace is a pillar: it discovers businesses, helps the regular client and shows the best alternative when there is no exact fit.",
            ),
            p(
              "Web, WhatsApp and manual entry feed the same operation. The professional uses a dedicated number and communicates the change with a simple message. The normal gets automated; the extraordinary is shown so the professional decides.",
            ),
            p(
              "Groasis does not process payments or integrate AFIP: it records the appointment and leaves charging where it already is. WhatsApp is already the channel.",
            ),
            p(
              "The next leap is an AI assistant that handles WhatsApp, checks availability and books in natural language. It is one reason I started Groasis; AI would be the interface; the operation would still be Groasis.",
            ),
          ],
        },
        {
          id: "hipotesis-de-negocio",
          number: "02.4",
          title: "The business hypothesis",
          blocks: [
            p(
              "The market is small beauty businesses in Mendoza, with an owner and few professionals, that today run on WhatsApp and a notebook. Barbershops as the entry point; then hair salons, nails and beauty centers.",
            ),
            p(
              "The model is a hypothesis: a subscription per business, with an affordable entry door to gain traction. The price is not defined. The value is also a hypothesis: if Groasis prevents one or two lost bookings a month, it pays for itself. There is no validation in a real shop.",
            ),
            p(
              "The sale is local: start with founding businesses, solve their day to day and grow by recommendation. The moat is the operation: when agenda, clients and bookings live in Groasis, switching tools means migrating the day to day.",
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
          id: "agenda-como-estado-operativo",
          number: "03.1",
          title: "Product: the agenda as operating state",
          blocks: [
            p(
              "I could have built a calendar and derived availability afterwards. I discarded it because a calendar does not know whether a gap works for a service the professional does not offer or that does not fit. **I chose to model the state**: schedule, service, duration, bookings, breaks and shop rules. It costs a more complex model and a slow MVP; the engine is neither implemented nor validated with real use. The structural proof is in 4.3.",
            ),
          ],
        },
        {
          id: "identidad-propia-con-sistema",
          number: "03.2",
          title: "Design: own identity with a system",
          blocks: [
            p(
              "I could have used a template and saved time. **I chose my own system**, Salvia and Ámbar, with documented tokens and components, because the interface is part of the product and I needed to control states and accessibility. The interface hides the complexity: the client books without learning the system; the professional uses it without administering it. It costs time and maintenance. The proof is in the public screen code: `aria-pressed` on favorites, `role=\"status\"` for the total, keyboard handling and `prefers-reduced-motion` (November 28, 2026).",
            ),
            figure({
              caption:
                "The own identity shows in the hierarchy and in the card states: recommended, favorite and focus. The data is fictional.",
              image: "/images/groasis/figure-business-card.webp",
              alt: "Screenshot of the business card in the Groasis public experience",
              width: 658,
              height: 184,
            }),
          ],
        },
      ],
    },
    {
      id: "decisiones-tecnicas",
      number: "04",
      title: "Technical decisions, stack and complexity",
      blocks: [],
      subsections: [
        {
          id: "stack-y-criterio",
          number: "04.1",
          title: "Stack and criterion",
          blocks: [
            p(
              "The UI is a Next.js 16 monolith with App Router and Server Components; React 19 and TypeScript; Prisma 7 on Neon PostgreSQL; Auth.js v5; Tailwind v4; Vitest and GitHub Actions. The stack matters for what it enables: resolving search on the server, keeping a multi-tenant schema and testing the domain without spinning up the UI.",
            ),
            {
              type: "table",
              head: ["Layer", "Piece", "What it enables"],
              rows: [
                [
                  "UI and routes",
                  "Next.js 16 · App Router · React 19",
                  "Resolving search and filters on the server",
                ],
                [
                  "Contracts",
                  "TypeScript · Zod",
                  "Strict schema and input validation",
                ],
                [
                  "Data",
                  "Prisma 7 · Neon PostgreSQL",
                  "Multi-tenant with database-level RLS",
                ],
                [
                  "Authentication",
                  "Auth.js v5",
                  "Email, Google and Facebook",
                ],
                [
                  "Verification",
                  "Vitest · GitHub Actions",
                  "291 tests and CI per PR",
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
              "The home page resolves filters and search on the server; filters travel through the URL. Each business is a tenant: the slug resolves to a `tenantId` and queries go through `withTenant`, which sets `app.tenant_id` for RLS. The runtime uses a role without `BYPASSRLS`.",
            ),
            figure({
              caption:
                "Search is resolved on the server; the runtime queries Neon with a role without BYPASSRLS and migrations use an administrator role.",
              image: "/images/groasis/diagram-c4-containers-en.svg",
              alt: "Containers C4: the client and the professional reach the Next.js app; Auth.js manages the session; the app queries Neon through withTenant, which pins the tenant.",
              width: 1200,
              height: 720,
            }),
          ],
        },
        {
          id: "aislamiento-multitenant",
          number: "04.3",
          title: "Multi-tenant isolation with RLS",
          blocks: [
            p(
              "I could have filtered every query by `tenant` in the application and trusted that no endpoint would forget the `where`. **I chose RLS on 13 tables**, with a symmetric policy and a runtime role without `BYPASSRLS`; migrations use a separate administrator role. It costs more initial work and more delicate migrations.",
            ),
            p(
              "The proof is the schema and the `rls_tenant_isolation` migration: 19 models, 6 migrations, 13 tenant-scoped tables and the runtime with `app_user` (November 28, 2026). Still missing: testing it with another real business.",
            ),
          ],
        },
        {
          id: "complejidad-y-deuda",
          number: "04.4",
          title: "Accepted complexity and pending debt",
          blocks: [
            p(
              "The accepted complexity is the multi-tenant schema and RLS: more initial work, less risk of a leak. The debt is concrete: the design system lives outside the repo and an external clone does not reproduce the UI without vendoring it; `npm audit` leaves debt (11/30/2026), to resolve before presenting it as reusable; CI is configured, not re-run.",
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
              head: ["Done", "In progress", "Next"],
              rows: [
                [
                  "Public experience M0–M3 on mocks; email, Google and Facebook authentication; multi-tenant schema with RLS; CI configured and documentation.",
                  "Fine responsive and loading states (M6), partial.",
                  "M4 map; M5 booking popup; Phases 1–7 (agenda, availability, bookings, portal, real time, WhatsApp, search and dashboard); deploy and pilot.",
                ],
              ],
            },
            p(
              "It is in development: there is no deploy or public demo; no link until license, README and scan. Booking, the map and WhatsApp do not exist; agenda and dashboard are the next phase.",
            ),
          ],
        },
        {
          id: "verificacion",
          number: "05.2",
          title: "Verification",
          blocks: [
            p(
              "Verification ran on 11/30/2026: `npm test` passed 291 tests in 23 files; `npm run build` and `npm run type-check` finished without errors; `npm run lint` gave 0 errors and 1 warning. The schema was reviewed on 11/28/2026 (see 4.3). The UI was not executed.",
            ),
            {
              type: "callout",
              value: "291",
              unit: "tests in **23 files** · npm test, November 30, 2026",
            },
          ],
        },
        {
          id: "alcance-de-la-prueba",
          number: "05.3",
          title: "Scope of the test",
          blocks: [
            p(
              "**Real use was not measured**: there are no users, no pilot shop and no deploy. Verification proves compilation, types and tests; the schema exists and isolation is defined. Additionally, I personally talked with some beauty business owners to understand their problems and tell them the idea; the mini field test was successful. It does not prove a business will use it daily, that availability works with real services or that RLS withstands two real businesses. That is left for the first shop.",
            ),
          ],
        },
      ],
    },
    {
      id: "que-sigue",
      number: "06",
      title: "What comes next",
      blocks: [],
      subsections: [
        {
          id: "proximo-corte",
          number: "06.1",
          title: "The next cut",
          blocks: [
            p(
              "Close the public experience: map (M4), booking popup (M5) and fine responsive (M6). Afterwards, Phases 1 and 2: visual agenda, availability engine and manual bookings.",
            ),
          ],
        },
        {
          id: "primer-local",
          number: "06.2",
          title: "The first shop",
          blocks: [
            p(
              "Leave the repo publishable (license, README and design system), resolve the dependency debt and find the first shop to test the full circuit. There is no date: development is learning and the project will finish.",
            ),
          ],
        },
      ],
    },
  ],
};
