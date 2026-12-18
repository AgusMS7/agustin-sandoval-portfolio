import type { CaseBlock, CaseFigure, CaseStudy } from "../cases";

const p = (text: string): CaseBlock => ({ type: "paragraph", text });
const figure = (figure: CaseFigure): CaseBlock => ({ type: "figure", figure });

export const sabrosoEn: CaseStudy = {
  slug: "sabroso",
  title: "Sabroso",
  tagline: "Restaurant operations on a single data model.",
  image: "/images/sabroso/hero-catalog.webp",
  imageAlt:
    "Sabroso public catalog with prepared products and supplies, and filters by type, category and price",
  repo: "https://github.com/AgusMS7/sabroso",
  sections: [
    {
      id: "un-restaurante-en-piezas-sueltas",
      number: "01",
      title: "A restaurant operating in loose pieces",
      blocks: [
        p(
          "It is 12:40 and the dining room is full. The register takes an order, the kitchen receives another through a different channel, delivery asks about an address and stock lives in a spreadsheet nobody updated. The promotion was announced over WhatsApp; the invoice is built in another program. Every piece works. The operation remains split.",
        ),
        p(
          "Sabroso brings a multi-branch restaurant's operation together into a single model: orders, kitchen, register, delivery, stock, promotions and invoicing, with operational roles. Each branch keeps its catalog, its stock and its rules. The bet is that the order, the supply and the receipt share the same information.",
        ),
        figure({
          caption:
            "The public catalog brings together prepared products and supplies; filters narrow down by type, category and price. It is the client's entry into the same operation that register, kitchen and management later see.",
          image: "/images/sabroso/hero-catalog.webp",
          alt: "Sabroso public catalog with prepared products and supplies, and filters by type, category and price",
          width: 1440,
          height: 900,
        }),
      ],
    },
    {
      id: "problema-y-apuesta",
      number: "02",
      title: "The problem and the bet",
      blocks: [],
      subsections: [
        {
          id: "la-operacion-separada",
          number: "02.1",
          title: "The split operation",
          blocks: [
            p(
              "The scene repeats every shift. The cashier writes down an order in the register system; the kitchen receives it on another screen or by a message; delivery is coordinated by phone; stock is deducted in a spreadsheet; the promotion is loaded on whichever channel is up. When something goes stale, the decision is made without context: what was not sold gets produced, what there is none of gets promoted, or an order that already changed gets invoiced.",
            ),
            p(
              "The problem is not that a screen is missing: it is that the operation is split into pieces that do not share the same model. The order, the stock, the promotion and the invoice live in different places. Information gets duplicated, promotions do not reach every branch and production is decided without seeing the real stock.",
            ),
            p(
              "On the other side, the client wants to order and receive what they ordered. The restaurant wants to deliver without reconciling spreadsheets. Sabroso takes care of what happens between those two things.",
            ),
          ],
        },
        {
          id: "la-restriccion",
          number: "02.2",
          title: "The constraint",
          blocks: [
            p(
              "Sabroso was born as the final project of the University Degree in Programming (UTN Facultad Regional Mendoza, 2025). The team was three people. The domain was fictional: there was no real client or real data, and the project was not deployed. The assignment asked for a restaurant manager and a marketplace; the product solved both on the same model.",
            ),
            p(
              "The constraint explains the focus: fewer loose screens and more shared business rules. The goal was to cover the operational cycle with a coherent domain model, not to run a real restaurant. The three of us went through all the code at some point: backend, frontend, data model, roles, PDFs and orders. Teamwork was part of the learning: coordinating changes and communicating decisions on the same repository.",
            ),
          ],
        },
        {
          id: "la-tesis",
          number: "02.3",
          title: "The thesis",
          blocks: [
            p(
              "Sabroso is a multi-branch restaurant manager with its own marketplace. The marketplace belongs to the restaurant: catalog, cart and orders of a single business. The thesis is that the order, the stock, the promotion and the invoice share the same model, and that the branch is a real dimension of the domain.",
            ),
            p(
              "The project's strong point is management and the business model; it is backed by the database modeling (25 tables) and the role system (five operational roles).",
            ),
            p(
              "Three decisions hold up the system: the branch as part of the model, the order as a state machine and soft deletion in the catalog. Each one has a discarded alternative, an accepted cost and a proof.",
            ),
          ],
        },
      ],
    },
    {
      id: "decisiones-producto-modelo",
      number: "03",
      title: "Product and model decisions",
      blocks: [],
      subsections: [
        {
          id: "sucursal-como-dimension",
          number: "03.1",
          title: "The branch as a real dimension",
          blocks: [
            p(
              "The branch could have been treated as a filter over a single catalog. It was discarded because the restaurant does not operate the same in every shop: stock, promotions and register context change. It was modeled as part of the entities when the project was already advanced. The cost was more complexity in queries and in the interface; the benefit, that each branch's operation stays truly separate. It is backed by the 25 tables and the branch and company screens (11/28/2026).",
            ),
          ],
        },
        {
          id: "pedido-como-maquina-de-estados",
          number: "03.2",
          title: "The order as a state machine",
          blocks: [
            p(
              "A free status field could have been left. It was discarded because it allowed invalid jumps: charging an order that was not prepared or delivering one that was not paid. States and transitions conditioned by the payment method were defined. The cost is more rules to maintain; the benefit, that the flow does not advance along paths the business does not admit. It is backed by `docs/domain-flows.md` and the orders screen; the video shows the journey.",
            ),
            figure({
              caption:
                "Order management shows client, date, payment method, total and status. Actions change according to the order's rules; the flow does not allow jumps the business does not admit.",
              image: "/images/sabroso/figure-admin-orders.webp",
              alt: "Order management in Sabroso with client, date, payment method, total and status",
              width: 1440,
              height: 810,
            }),
          ],
        },
        {
          id: "borrado-logico-catalogo",
          number: "03.3",
          title: "Soft deletion in the catalog",
          blocks: [
            p(
              "Records could have been permanently deleted. Keeping them with soft deletion and a view to restore them was chosen instead. The cost is filtering in every query; the benefit, not losing history or breaking order and invoice references. It is backed by the deleted-products screen and the catalog management.",
            ),
            figure({
              caption:
                "Deleted products are kept and can be restored. The record is not lost: it leaves the usual view and remains available to bring back.",
              image: "/images/sabroso/figure-admin-deleted-products.webp",
              alt: "Deleted products in Sabroso, kept with the option to restore them",
              width: 1440,
              height: 900,
            }),
          ],
        },
      ],
    },
    {
      id: "roles-y-acceso",
      number: "04",
      title: "Roles and access layers",
      blocks: [
        p(
          "The system defines five operational roles: administrator, cashier, cook, delivery and client. Each role has an access level and a set of functions. Auth0 manages identity and role; the backend validates the token, extracts roles and applies authentication and role guards; the frontend uses that information to build navigation and protect routes. The active branch is validated with its own guard, so access depends on the role and on the shop where you are operating.",
        ),
        p(
          "The administrator sees the whole operation and can access register, kitchen and delivery functions; each operational role keeps its own view. The client accesses the catalog, builds the cart and chooses delivery or pickup; management handles catalog, stock, promotions, users and branches. Permissions are defined per function.",
        ),
        figure({
          caption:
            "The kitchen sees the queue of orders in preparation and the products to prepare. Register and kitchen work with their own view over the same order; the client sees the catalog, builds the cart and follows their orders.",
          image: "/images/sabroso/figure-kitchen.webp",
          alt: "Kitchen screen in Sabroso with the queue of orders in preparation and the products to prepare",
          width: 1440,
          height: 900,
        }),
      ],
    },
    {
      id: "como-esta-armado",
      number: "05",
      title: "How it is built",
      blocks: [
        p("The project is a monorepo; these are the layers:"),
        {
          type: "list",
          items: [
            {
              label: "UI",
              value:
                "React 18 + Vite + TypeScript, with routes and navigation by role.",
            },
            {
              label: "API",
              value:
                "NestJS 11, modules by domain, authentication with Auth0 and operational roles, Swagger.",
            },
            {
              label: "Data",
              value:
                "PostgreSQL + TypeORM; 25 tables; catalog, stock and promotions separated by branch.",
            },
            {
              label: "Integrations",
              value:
                "Auth0 for identity, MercadoPago for checkout, Cloudinary for images and PDFKit/Puppeteer for receipts.",
            },
          ],
        },
        p(
          "The order goes through states conditioned by the payment method; the register deducts stock when confirming, not when creating the cart. The invoice keeps the payment method and the MercadoPago identifier when payment is virtual, and generates the PDF receipt.",
        ),
      ],
    },
    {
      id: "resultado-y-limites",
      number: "06",
      title: "Result and limits",
      blocks: [],
      subsections: [
        {
          id: "que-funciona",
          number: "06.1",
          title: "What works",
          blocks: [
            p(
              "The operational cycle works: catalog and cart, orders with states, kitchen, register, delivery, supply stock, production, promotions, invoicing with PDF, roles and soft deletion.",
            ),
          ],
        },
        {
          id: "verificacion",
          number: "06.2",
          title: "Verification",
          blocks: [
            p(
              "Backend and frontend builds pass; type-checking of both packages gives 0 errors (November 29, 2026). CI runs build, lint and type-check on every push to `main` and on every pull request. There is no automated test suite: the public proof is the video walkthrough and the screenshots. The video and the 24 screenshots use fictional data.",
            ),
          ],
        },
        {
          id: "por-que-no-hay-demo",
          number: "06.3",
          title: "Why there is no demo",
          blocks: [
            p(
              "It is not deployable as a public demo: the business model needs Auth0, MercadoPago, Cloudinary, operational data from several branches and real roles. Setting it up as a demo would mean simulating that operation and exposing integrations that add nothing to a public test. On top of that comes the focus: the value is in the management and the business model; a demo would show screens and leave out the logic holding them up. That is why it is shown with the video, the screenshots and the repo.",
            ),
            {
              type: "video",
              src: "https://www.youtube-nocookie.com/embed/dNgjCC4dHQc",
              title:
                "Sabroso final presentation: walkthrough of the restaurant operation",
              caption:
                "Final presentation of the project. The walkthrough uses fictional data.",
            },
          ],
        },
        {
          id: "fuera-de-alcance",
          number: "06.4",
          title: "Out of scope",
          blocks: [
            p(
              "Out of scope remain a mobile app, the logistics of an independent-seller marketplace and real-time notifications. Auth0 and MercadoPago are scope integrations, not a production service.",
            ),
          ],
        },
      ],
    },
    {
      id: "que-haria-distinto",
      number: "07",
      title: "What I would do differently",
      blocks: [
        p(
          "If I picked it back up, I would change four things: tests from the start, versioned migrations, permissions defined from the beginning and the branch modeled from the start. I would also change the interface design. Late multi-branch integration was the hardest part: the model had to be rearranged with the system running.",
        ),
      ],
    },
  ],
};
