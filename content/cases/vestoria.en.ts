import type { CaseBlock, CaseFigure, CaseStudy } from "../cases";

const p = (text: string): CaseBlock => ({ type: "paragraph", text });
const figure = (figure: CaseFigure): CaseBlock => ({ type: "figure", figure });

export const vestoriaEn: CaseStudy = {
  slug: "vestoria",
  title: "Vestoria",
  tagline: "A personal library of chosen memories.",
  image: "/images/vestoria/hero-home.webp",
  imageAlt: "Vestoria library with shelves by category, albums and covers",
  demo: "https://vestoria-demo.vercel.app",
  repo: "https://github.com/AgusMS7/vestoria-biblioteca-digital",
  sections: [
    {
      id: "la-biblioteca-que-ya-existia",
      number: "01",
      title: "The library that already existed",
      blocks: [
        p(
          "The photos were already on Google Drive. The client had organized them in folders by category and by year, with a logic she understood and did not want to abandon. The problem was showing them. You had to go into Drive, find the folder and open the files one by one. In a family gathering that does not work.",
        ),
        p(
          "The constraint was concrete. Zero friction for her and no infrastructure to maintain. She wanted to see and show her photos on the computer, the phone or the TV, without learning another system or paying for a server. Vestoria targets older people and families.",
        ),
        figure({
          caption:
            "The shelves by category turn Drive folders into a library: each album shows its cover and how many media items it has. The data is fictional.",
          image: "/images/vestoria/hero-home.webp",
          alt: "Vestoria library with shelves by category, albums and covers",
          width: 1440,
          height: 900,
        }),
      ],
    },
    {
      id: "la-apuesta",
      number: "02",
      title: "The bet: chosen memories",
      blocks: [
        p(
          "Vestoria starts from a simple idea: the memories that matter are chosen and organized; afterwards they are shown. The well-known photo systems —Google Photos, iCloud Photos, OneDrive— work like a drawer. They store everything that comes out of the phone, including screenshots, memes and videos. They serve to lose nothing. Vestoria makes the passage from drawer to shelf: it turns a selection into a library of chosen memories. The person decides what goes in and the app gives it a place. What is chosen becomes special.",
        ),
        p(
          "The design was inspired by her way of organizing: she liked making albums. From there come the shelf, the bound albums and the polaroids. The interface is rustic and classic, with large letters and few controls. It feels personal and familiar, and it works without a manual. Once the memories are organized, you open the link on the computer, the phone or the TV and look at them in that warm environment.",
        ),
        p(
          "Each client receives their deploy, their Drive folder and their name on the library. The folder structure remains theirs; they can organize without asking for a panel or depending on me. The library stays in their hands.",
        ),
      ],
    },
    {
      id: "decisiones-producto-diseno",
      number: "03",
      title: "Product and design decisions",
      blocks: [],
      subsections: [
        {
          id: "drive-como-almacenamiento",
          number: "03.1",
          title: "Drive as storage and model",
          blocks: [
            p(
              "The photos were already on Drive. I could have built my own database with an upload panel. I discarded it because it added maintenance, forced duplicating the photos and took away her management of her folders. **I chose Drive**: storage adds no new cost and the organization stays in her hands. The cost is depending on Drive's limits and API; the folder structure is the model, with no database. The proof is the demo with 6 albums and 54 media items (November 29, 2026) and the real catalog, which has more volume than the demo.",
            ),
          ],
        },
        {
          id: "sin-login-por-diseno",
          number: "03.2",
          title: "No login by design",
          blocks: [
            p(
              "I could have created an account per person. I discarded it because the client wanted to send the link and have it just open. The library lives in its own, low-exposure environment: there are no accounts, it is not indexed and it is shared by link. Basic Auth is optional. I accepted that privacy depends on those decisions. The proof is the demo, which opens without credentials, carries `noindex` and allows embedding it on another page; the client's deploy keeps `X-Frame-Options: DENY` (November 25, 2026).",
            ),
          ],
        },
        {
          id: "orden-por-fecha",
          number: "03.3",
          title: "Order by date, with the file name first",
          blocks: [
            p(
              "The file name rules. If there is no date, the image EXIF is read; as a last resort, the modification date. I could have let EXIF decide; I preferred the name to rule so a photo can be assigned to a moment even if its metadata says otherwise. I accepted that re-uploading a photo may move it between groups. The proof is in the date-extraction tests and in the demo albums, grouped by month and year (November 20 and 29, 2026).",
            ),
            figure({
              caption:
                "The album groups by month and year and orders by date: the file name rules and EXIF comes in as backup. The data is fictional.",
              image: "/images/vestoria/figure-album.webp",
              alt: "Vestoria album with polaroids grouped by month and year",
              width: 1440,
              height: 900,
            }),
          ],
        },
        {
          id: "diseno-calido",
          number: "03.4",
          title: "Warm design, with simulated textures",
          blocks: [
            p(
              "I could have used a minimalist template and saved time. I chose an interface of shelves, bound albums and polaroids, inspired by her way of making albums, because the experience had to feel close for an older person. It costs more visual weight and more detail work. The proof is that the same product was tested on computer, phone and TV (confirmed by the user, November 25, 2026). The first textures were real images of wood, plastic and metal; they made loading slow. I simulated them with CSS and SVG. That detour stayed as a lesson and appears in “What I would do differently”.",
            ),
          ],
        },
      ],
    },
    {
      id: "como-esta-armada",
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
              "The app is a Next.js 16 monolith with App Router and React 19; TypeScript and Tailwind 4. The home page resolves categories and albums on the server; search, ordering and the viewer run on the client. The API runs on Node and the data lives on Drive.",
            ),
            {
              type: "list",
              items: [
                {
                  label: "UI",
                  value:
                    "Next.js 16, React 19, Tailwind 4. Home on the server; interaction on the client.",
                },
                {
                  label: "API",
                  value:
                    "five `GET` routes on Node. They validate IDs, MIME, `Range` and per-IP limit.",
                },
                {
                  label: "Data",
                  value:
                    "Google Drive API v3 with a read-only service account. The folder structure is the model.",
                },
                {
                  label: "Infra",
                  value:
                    "Vercel and Google Cloud. Two deploys on the same repo: the public demo and the client's.",
                },
              ],
            },
          ],
        },
        {
          id: "limite-video",
          number: "04.2",
          title: "The limit visible in the video",
          blocks: [
            p(
              "The viewer plays video with seek because the media endpoint supports `Range` (206/416). The response is built in memory and Vercel limits it to 4.5 MB; that is why the demo videos stay below that size. The alternative is real streaming, which remained pending. The proof is the verified contract on the demo: 200, 206/416, 400, 404, 415 and 503 (November 19, 2026).",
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
          id: "estado",
          number: "05.1",
          title: "Status",
          blocks: [
            {
              type: "table",
              head: ["Done", "In progress", "Next"],
              rows: [
                [
                  "Library by categories, search, ordering, albums by month and year, viewer with zoom and rotation, slideshow, video with seek and thumbnails. Public demo with fictional data and the client's deploy.",
                  "—",
                  "Video streaming and lighter textures; no date.",
                ],
              ],
            },
            p(
              "The project is delivered: the demo and the client's deploy use the same product. The public proof is the demo with fictional data.",
            ),
          ],
        },
        {
          id: "verificacion",
          number: "05.2",
          title: "Verification",
          blocks: [
            p(
              "Verification ran on November 20, 2026: `npm test` passed 49 tests in 10 files; `npm run build` finished without errors; `npm run lint` gave 0 errors and 5 pre-existing warnings. CI runs lint, build and tests; the phase 1 PR went green (November 20, 2026). The demo was verified on November 29, 2026: 6 albums and 54 media items (48 photos and 6 videos).",
            ),
            {
              type: "callout",
              value: "54",
              unit: "media items in **6 albums** · public demo with **fictional data**, November 29, 2026",
            },
          ],
        },
        {
          id: "alcance-de-la-prueba",
          number: "05.3",
          title: "Scope of the test",
          blocks: [
            p(
              "Verification proves the product compiles, passes tests and responds on the demo. It also proves the Drive integration works with a real catalog larger than the demo. It does not prove simultaneous use, load or failure recovery. There is no observability or backup. The screens were tested on computer, phone and TV (confirmed by the user, November 25, 2026). The scale of the real catalog is not published, just like its link.",
            ),
            figure({
              caption:
                "The full-screen viewer works with zoom, rotation and keyboard; the same product is viewed on computer, phone and TV. The data is fictional.",
              image: "/images/vestoria/figure-viewer.webp",
              alt: "Vestoria full-screen viewer with a photo and zoom and rotation controls",
              width: 1440,
              height: 900,
            }),
          ],
        },
      ],
    },
    {
      id: "resultado-y-limites",
      number: "06",
      title: "Result and limits",
      blocks: [
        p(
          "The client uses the library with her photos, in a catalog larger than the demo; the public demo shows the same product with fictional data.",
        ),
        p(
          "The folder structure is the model. There is no database or admin panel. There is no mandatory login, backup or observability. Videos depend on Vercel's 4.5 MB limit. The cache lives in memory and on Vercel it is lost between instances. The catalog depends on the Drive API.",
        ),
        p(
          "The project was also a practice in client relationship: gathering needs, explaining the technical side without jargon and supporting after delivery. That part is not seen in the demo, but it was part of the work.",
        ),
      ],
    },
    {
      id: "que-haria-distinto",
      number: "07",
      title: "What I would do differently",
      blocks: [
        p(
          "I would change the media response to real streaming to not depend on Vercel's 4.5 MB limit and to be able to serve larger videos. And I would not start with heavy textures. The real ones of wood, plastic and metal made loading slow; simulating them with CSS and SVG from the start would have saved that detour.",
        ),
        p(
          "The rest I would do the same way: Drive as storage and model, no mandatory login, with ordering by date and an interface that feels like a library.",
        ),
      ],
    },
  ],
};
