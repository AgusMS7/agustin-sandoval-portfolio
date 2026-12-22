import type { AboutBlock, Project, TimelineMilestone } from "./site";

const hospitalMilitarUrl = "https://hospital-militar.fullsalud.com.ar/";

export const projects: Project[] = [
  {
    index: "01",
    title: "Groasis",
    status: "wip",
    statusLabel: "In development",
    description:
      "My flagship product. Groasis is an all-in-one platform for beauty businesses that combines a smart agenda, booking automation and management tools with a marketplace where clients can discover professionals and find services. A personal project where I design and build a solution that simplifies how these businesses operate and improves their clients' experience.",
    year: "2026",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Auth.js"],
    image: "/images/groasis/panel-hero.webp",
    imageSide: "left",
    evidence: [
      { value: "19", label: "models" },
      { value: "13", label: "tables with RLS" },
      { value: "291", label: "tests" },
    ],
    href: "/projects/groasis",
    external: false,
  },
  {
    index: "02",
    title: "Vestoria",
    status: "demo",
    statusLabel: "Demo",
    description:
      "A personal library of chosen memories. It started as a tailor-made solution for a real client and today every client gets their own deploy, their own Drive folder and their name on the library. It turns photos and videos from Google Drive into albums organized by date, with a warm, intuitive experience you can browse from a computer, a phone or a TV.",
    year: "2026",
    stack: ["Next.js", "Drive API", "Vercel"],
    image: "/images/vestoria/hero-home.webp",
    imageSide: "right",
    href: "/projects/vestoria",
    external: false,
    demo: "https://vestoria-demo.vercel.app",
  },
  {
    index: "03",
    title: "Symphoniac",
    status: "demo",
    statusLabel: "Demo",
    description:
      "What began as a university project became a working demo of a musical instrument store. I redesigned the experience from scratch, added search, filters and an admin panel, and built my own backend with a relational database. I also integrated Docker and deployed everything on free tiers so anyone can explore the catalog and try its features. A solo project that shows my growth as a full-stack developer, with a special focus on backend and code quality.",
    year: "2025–2026",
    stack: ["React", "Spring Boot", "PostgreSQL", "Docker"],
    image: "/images/symphoniac/panel-home.webp",
    imageSide: "left",
    href: "/projects/symphoniac",
    external: false,
    demo: "https://symphoniac-demo.vercel.app",
  },
  {
    index: "04",
    title: "Sabroso",
    status: "closed",
    statusLabel: "Closed",
    description:
      "A management system built to run a restaurant end to end, not just to showcase products. Sabroso connects branch management, orders, kitchen, cash register, delivery and stock with its own marketplace, where customers can buy and pay online through Mercado Pago. The biggest challenge was designing the business logic that lets all those areas work together, respecting each branch's rules and needs. A team project that tackles running a whole restaurant operation in a single system.",
    year: "2025",
    stack: ["NestJS", "React", "PostgreSQL", "Auth0"],
    image: "/images/sabroso/panel-home.webp",
    imageSide: "right",
    href: "/projects/sabroso",
    external: false,
  },
  {
    index: "05",
    title: "RST · Military Hospital",
    status: "live",
    statusLabel: "In production",
    description:
      "Frontend internship: working appointment system (Oct 2025 – Jan 2026) and the FullSalud landing page as scrum master (Jan – Mar 2026), leading two people.",
    year: "Oct 2025 – Mar 2026",
    stack: ["Next.js", "NextAuth", "Redux"],
    href: hospitalMilitarUrl,
    external: true,
  },
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: "origen-2015",
    width: 360,
    items: [
      {
        year: "2015 - Present",
        title: "Independent tech repair service",
        description:
          "At 13 I started fixing phones and computers. Diagnosing, quoting, repairing and understanding how both software and hardware work was my first real job solving problems.",
        meta: "Self-employed",
      },
      {
        year: "2015 - 2020",
        title: "Martín Zapata (High school diploma in computing)",
        description:
          'Programming, data handling, systems and robotics. At 15 I built a Bluetooth remote-controlled car with my own app and won, as a team, the inter-school entrepreneurship competition "Emprende U".',
        meta: "Education",
      },
    ],
  },
  {
    id: "ingles-2017",
    width: 360,
    items: [
      {
        year: "2017–2021",
        title: "Play & Say English Institute",
        description:
          "I studied English for four years and graduated with a conversational B2 level.",
        meta: "Education · Languages",
      },
    ],
  },
  {
    id: "feria-2019",
    width: 360,
    items: [
      {
        year: "2019",
        title: "Guaymallén Municipal Fair",
        description:
          "I took charge of administration and systems maintenance. I also worked with Excel, assisted the public and handled sales tasks.",
        meta: "Work · Administration",
      },
    ],
  },
  {
    id: "redes-2019",
    width: 360,
    items: [
      {
        year: "2019",
        title: "RED · WiFi ISP",
        description:
          "I worked on network installations, connectivity and user support. Diagnosing connection failures, providing support to users and assisting clients were part of the daily work.",
        meta: "Work · Networks",
      },
    ],
  },
  {
    id: "ingenieria-2021",
    width: 360,
    items: [
      {
        year: "2021",
        title: "Systems Engineering · UTN",
        description:
          "I completed and passed the first-year subjects of the Systems Engineering degree. Afterwards I put it on hold, intending to resume it later.",
        meta: "Education",
      },
    ],
  },
  {
    id: "bonafide-2022",
    width: 360,
    items: [
      {
        year: "2022",
        title: "Bonafide",
        description:
          "I worked in customer service and cash management, and also as a server and barista. I used Maxirest to manage operations and keep the daily accounts.",
        meta: "Work · Hospitality",
      },
    ],
  },
  {
    id: "tup-2022",
    width: 360,
    items: [
      {
        year: "2023–2025",
        title: "University Degree in Programming · UTN Mendoza",
        description:
          "I trained in software development working with Java, JavaScript, TypeScript, C and C++. I also developed projects involving database design and business logic.",
        meta: "Education · Programming",
      },
    ],
  },
  {
    id: "rst-2025",
    width: 360,
    items: [
      {
        year: "Oct 2025 – Mar 2026",
        title: "Red de Salud Tecnológica (RST)",
        description:
          "I was part of a seven-person team that developed the official appointment system of the Mendoza Military Hospital, which is still running. I worked on the appointment system until January; from January to March I was the scrum master for the FullSalud landing page, leading two people.",
        meta: "Work · Development",
        href: hospitalMilitarUrl,
        linkLabel: "View appointment system",
      },
    ],
  },
];

export const aboutBlocks: AboutBlock[] = [
  {
    id: "quien-soy",
    title: "Who I am",
    intro: [
      "Hi! I am Agustín Sandoval, a full-stack developer with a business mindset.",
      "Before thinking about how to build a tool, I want to understand what problem it has to solve, who will use it and how the environment where it will be implemented works. I believe a good solution should not only meet its goal: it also has to adapt to the needs and context around it.",
      "I like getting involved in every part of a product, from business logic and the data model to the interface and putting it into operation. I look for results that are useful, easy to understand and pleasant to use.",
    ],
    questions: [
      {
        question: "What does it mean to develop with a business mindset?",
        answer:
          "It means technical decisions have to answer a real need. Before choosing a technology, I try to understand the processes, roles, rules and scope of the problem. The solution should adapt to that context, not force people to change how they work without a good reason.",
      },
      {
        question: "What place does design have in my work?",
        answer:
          "For me, the interface is part of the solution. I look for it to be clear, pleasant and easy to understand, even when the logic behind it is complex. A well-designed tool should make work easier and build trust in the people who use it.",
      },
    ],
  },
  {
    id: "mi-recorrido",
    title: "My journey",
    intro: [
      "My relationship with technology started long before working as a developer. Since I was a kid I wanted to understand how things worked, both software and hardware. My first computer arrived when I was 8, and over time that curiosity became a way of learning and solving problems.",
    ],
    questions: [
      {
        question: "What did my early experiences teach me?",
        answer:
          "At 13 I started with a phone and computer tech repair business. For years I diagnosed, quoted, repaired and handed back devices, answered questions and solved follow-up problems. At different times it was an important part of my income and helped me pay for my studies. At RED, a WiFi internet company, I worked on network installations, connectivity and user support. Working directly with the owner, I got to see what it means to keep a service running and respond when something fails. At the Guaymallén Municipal Fair I maintained and automated administrative systems in Excel, and did equipment maintenance. I talked with the owner and employees to understand their processes and adapt the tools to their work. At Bonafide I was a server, barista and cashier, using Maxirest and keeping the daily accounts. These experiences strengthened my communication, my way with people and my understanding of how different businesses work.",
        links: [
          { match: "tech repair", target: { type: "hito", id: "origen-2015" } },
          { match: "RED", target: { type: "hito", id: "redes-2019" } },
          {
            match: "Guaymallén Municipal Fair",
            target: { type: "hito", id: "feria-2019" },
          },
          { match: "Bonafide", target: { type: "hito", id: "bonafide-2022" } },
        ],
      },
      {
        question: "How did I get into programming?",
        answer:
          "I studied computing at the Martín Zapata School of Commerce. From the first year, at 13, I had contact with programming, systems and robotics. There I built a Bluetooth remote-controlled car with my own app. I also took part in Emprende U, where we got first place with Treeft. We were five and we built the project together, with no rigid division of roles. At Graba 03, an audiovisual projects competition with schools from Mendoza and other provinces, we ended among the top five. After high school I spent a year studying Systems Engineering at UTN Mendoza and passed every subject from that period. Later I put the degree on hold and continued my training in the University Degree in Programming, where I consolidated my development knowledge. In the future I want to go back to Engineering.",
        links: [
          {
            match: "Martín Zapata School of Commerce",
            target: { type: "hito", id: "origen-2015" },
          },
          { match: "Emprende U", target: { type: "hito", id: "origen-2015" } },
          {
            match: "Systems Engineering",
            target: { type: "hito", id: "ingenieria-2021" },
          },
          {
            match: "University Degree in Programming",
            target: { type: "hito", id: "tup-2022" },
          },
        ],
      },
      {
        question: "What did I learn outside formal education?",
        answer:
          "I learned to look for information, research and find a way to solve problems on my own. High school gave me study techniques I can apply when learning new languages and technologies, and my work experiences taught me to adapt to different environments. I also developed the ability to stay calm when facing a complaint, listen to people with different needs and understand what they need before proposing a solution. Those lessons are part of how I work today.",
      },
    ],
  },
  {
    id: "como-trabajo",
    title: "How I work",
    intro: [
      "I like getting involved in the problem before the technology. I try to understand what each person needs, how tasks are done and what conditions the solution has to meet. From there I organize the work and make decisions that make sense for the product and its users.",
    ],
    questions: [
      {
        question: "How do I approach a development?",
        answer:
          "First I look to understand the processes, roles, data and business rules. Then I define how to organize the system and which technologies are worth using. I keep an integral view: the interface, the backend, the database and the infrastructure are part of the same solution. In my experience with Vestoria I took this approach through the whole process: gathering needs, defining scope, quoting, delivering and following up afterwards. It taught me that developing also means supporting the client and being responsible for the solution answering what they need.",
        links: [
          { match: "Vestoria", target: { type: "project", index: "02" } },
        ],
      },
      {
        question: "What solutions did I build for concrete needs?",
        answer:
          "Around 2023 I built from scratch an administrative system in Excel for a nonprofit organization. It let them organize members, assignments and attendance. I developed it in about a month, using functions and VBA macros, and it is still running today. I still maintain it. It was an important experience because I had to understand how the institution was organized and turn those processes into a tool usable day to day. It taught me a solution does not need complex technologies to be valuable: it has to solve well the problem it was created for.",
      },
      {
        question: "How do I explain complex things in a simple way?",
        answer:
          "It is a skill I developed since the tech repair days. Often I had to explain why a phone or a computer was failing, what repair it needed and how much it cost, to people without technical knowledge. Later, at RED and in my customer-facing jobs, I kept learning to listen, identify what each person needed and communicate clearly. Today I apply the same to development: I try to make decisions, features and interfaces easy to understand. It is not enough that I understand how a system works; whoever uses it has to be able to understand it too.",
        links: [
          { match: "tech repair", target: { type: "hito", id: "origen-2015" } },
          { match: "RED", target: { type: "hito", id: "redes-2019" } },
        ],
      },
      {
        question: "How do I work with other people and use artificial intelligence?",
        answer:
          "I value communication, organization and sharing decisions. I like setting clear goals, dividing work into understandable tasks and reviewing results. At RST I had the chance to coordinate two people while developing a landing page, organizing tasks and reviewing their work. I also bring artificial intelligence into my process. Working with free models led me to set up agents with their own instructions and skills, organize research and keep versioned documentation. I am interested in building flows where each agent can take on specific tasks, work with context and produce results I can later review and validate.",
        links: [
          { match: "RST", target: { type: "hito", id: "rst-2025" } },
        ],
      },
    ],
  },
  {
    id: "herramientas",
    title: "My tools and skills",
    intro: [
      "I started programming at 13, in high school. That training let me develop logical thinking, understand how computers and systems work, and acquire study techniques I still use to learn new technologies. Over time, university and my projects helped me turn those foundations into practical skills. I like researching, understanding the fundamentals and finding how to bring in new tools as each project needs them.",
    ],
    tools: [
      {
        title: "Programming languages",
        items: ["TypeScript", "JavaScript", "Java", "SQL", "C/C++"],
      },
      {
        title: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS", "Redux Toolkit"],
      },
      {
        title: "Backend",
        items: ["Node.js", "Spring Boot", "NestJS", "MySQL", "MongoDB", "REST API"],
      },
      {
        title: "Databases and persistence",
        items: ["PostgreSQL", "Prisma", "TypeORM", "JPA"],
      },
      {
        title: "Infrastructure and deployment",
        items: ["Docker", "GitHub Actions", "Vercel", "Render", "Neon"],
      },
      {
        title: "Design and visual content",
        items: ["Photoshop", "Illustrator", "After Effects", "Cinema 4D"],
      },
      {
        title: "Other tools and knowledge",
        items: [
          "Advanced Excel: functions, VBA, macros, pivot tables and Power Query.",
          "Arduino and robotics.",
          "B2 English, certified at the Play & Say Institute.",
        ],
      },
    ],
  },
  {
    id: "ultima-experiencia",
    title: "Latest experience and what is next",
    intro: [
      "My most recent experience was at RST (Red de Salud Tecnológica), where I took part in developing systems for a real environment and worked alongside a seven-person team.",
      "I worked on the Mendoza Military Hospital appointment system and on the FullSalud landing page. It was a chance to apply my knowledge in a professional setting, learn how a team works and take on new responsibilities.",
    ],
    links: [
      { match: "RST", target: { type: "hito", id: "rst-2025" } },
      {
        match: "Mendoza Military Hospital",
        target: { type: "hito", id: "rst-2025" },
      },
      { match: "FullSalud", target: { type: "hito", id: "rst-2025" } },
    ],
    closing:
      "You can check the Mendoza Military Hospital appointment system at hospital-militar.fullsalud.com.ar.",
    closingLinks: [
      {
        match: "hospital-militar.fullsalud.com.ar",
        target: {
          type: "external",
          href: "https://hospital-militar.fullsalud.com.ar/",
        },
      },
    ],
    questions: [
      {
        question: "What did I take part in during my experience at RST?",
        answer:
          "On the Military Hospital appointment system I worked in different areas: agenda, appointment management, history, statistics, health insurers, family groups, coverage and PDF receipts. Some features I developed from scratch and others involved modifying and maintaining existing parts. I also took part in search positioning tasks (SEO). I researched keywords and competition, and worked on metadata, content structure, internal links, speed and indexing.",
      },
      {
        question: "What responsibilities did I take on and what did I learn about teamwork?",
        answer:
          "The experience let me work with GitHub, organize tasks, communicate progress and coordinate around shared goals. From January to March 2026 I was in charge of the FullSalud landing page development as scrum master, with two people reporting to me. I made decisions, assigned tasks and reviewed the work. It was a chance to take on responsibilities beyond programming and gain experience coordinating other people's work.",
      },
      {
        question: "What am I working on now?",
        answer:
          "I am currently developing Groasis, a system aimed at beauty businesses, with barbershops as the starting point. It is a chance to put into practice what I have been learning: understanding a business, defining its logic and building features and interfaces that answer its needs. I am also exploring new possibilities, deepening skills and learning technologies. Among them, I want to add AI agents that can answer queries and assist clients. In the future I want to resume Systems Engineering and keep expanding my training. I want to keep learning, take on new challenges and build further than I have so far.",
        links: [
          { match: "Groasis", target: { type: "project", index: "01" } },
          {
            match: "Systems Engineering",
            target: { type: "hito", id: "ingenieria-2021" },
          },
        ],
      },
    ],
  },
];
