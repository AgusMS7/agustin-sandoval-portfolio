export type ProjectStatus = "live" | "demo" | "wip" | "closed";

export type Project = {
  index: string;
  title: string;
  status: ProjectStatus;
  statusLabel: string;
  description: string;
  context: string;
  year: string;
  stack: string[];
  image?: string;
  imageSide?: "left" | "right";
  linkLabel?: string;
  evidence?: { value: string; label: string }[];
  evidenceNote?: string;
  href: string;
  external: boolean;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
  meta: string;
  href?: string;
  linkLabel?: string;
};

const hospitalMilitarUrl = "https://hospital-militar.fullsalud.com.ar/";

export type TimelineMilestone = {
  id: string;
  width: number;
  items: TimelineItem[];
};

export type Principle = {
  index: string;
  title: string;
  description: string;
};

export const site = {
  name: "Agustín Sandoval",
  role: "Full-stack",
  email: "agustin.matias.sandoval@gmail.com",
  github: "https://github.com/AgusMS7",
  linkedin: "https://www.linkedin.com/in/agustin-sandoval7/",
  location: "Mendoza, Argentina",
  availability: "Disponible full-time. Remoto o Mendoza, Argentina. Inglés B2.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://agustinsandoval.is-a.dev",
} as const;

export const projects: Project[] = [
  {
    index: "01",
    title: "Groasis",
    status: "wip",
    statusLabel: "En desarrollo",
    description:
      "Mi producto estrella. Groasis es una plataforma integral para negocios de estética que combina una agenda inteligente, automatización de reservas y herramientas de gestión con un marketplace donde los clientes pueden descubrir profesionales y encontrar servicios. Un proyecto propio en el que diseño y desarrollo una solución para simplificar la operación de los negocios y mejorar la experiencia de sus clientes.",
    context: "Producto propio",
    year: "2026",
    stack: ["Next.js", "Prisma", "PostgreSQL", "Auth.js"],
    image: "/images/groasis/groasis-hero.jpg",
    imageSide: "left",
    evidence: [
      { value: "19", label: "modelos" },
      { value: "13", label: "tablas con RLS" },
      { value: "291", label: "tests" },
    ],
    evidenceNote: "verificado 2026-12",
    href: "/proyectos/groasis",
    external: false,
  },
  {
    index: "02",
    title: "Vestoria",
    status: "demo",
    statusLabel: "Demo",
    description:
      "Una biblioteca propia de recuerdos elegidos. Nació como una solución a medida para una clienta y hoy cada cliente recibe su deploy, su carpeta de Drive y su nombre en la biblioteca. Convierte fotos y videos de Google Drive en álbumes organizados por fecha, con una experiencia cálida e intuitiva que se recorre desde la computadora, el celular o la televisión.",
    context: "Cliente",
    year: "2026",
    stack: ["Next.js", "Drive API", "Vercel"],
    image: "/images/vestoria/home.webp",
    imageSide: "right",
    href: "/proyectos/vestoria",
    external: false,
  },
  {
    index: "03",
    title: "Symphoniac",
    status: "demo",
    statusLabel: "Demo",
    description:
      "Lo que comenzó como un proyecto universitario se convirtió en una demo funcional de una tienda de instrumentos musicales. Rediseñé la experiencia desde cero, incorporé búsqueda, filtros y un panel de administración, y construí un backend propio con una base de datos relacional. También integré Docker y publiqué todo con servicios gratuitos para que cualquiera pueda explorar el catálogo y probar sus funcionalidades. Un proyecto individual que refleja mi evolución como desarrollador full-stack, con especial foco en backend y calidad de código.",
    context: "Académico",
    year: "2025–2026",
    stack: ["React", "Spring Boot", "PostgreSQL", "Docker"],
    image: "/images/symphoniac/home.webp",
    imageSide: "left",
    href: "/proyectos/symphoniac",
    external: false,
  },
  {
    index: "04",
    title: "Sabroso",
    status: "closed",
    statusLabel: "Cerrado",
    description:
      "Un sistema de gestión pensado para operar un restaurante de punta a punta, no solo para mostrar sus productos. Sabroso conecta la gestión de sucursales, pedidos, cocina, caja, delivery y stock con un marketplace propio, donde los clientes pueden comprar y pagar online mediante Mercado Pago. El mayor desafío fue diseñar la lógica de negocio que hace posible que todas estas áreas trabajen en conjunto, respetando las reglas y necesidades de cada sucursal. Un proyecto desarrollado en equipo que aborda la complejidad de llevar la operación de un restaurante a un mismo sistema.",
    context: "Proyecto final",
    year: "2025",
    stack: ["NestJS", "React", "PostgreSQL", "Auth0"],
    image: "/images/sabroso/home.png",
    imageSide: "right",
    href: "/proyectos/sabroso",
    external: false,
  },
  {
    index: "05",
    title: "RST · Hospital Militar",
    status: "live",
    statusLabel: "En producción",
    description:
      "Pasantía frontend: landing y turnero operativo. Último mes con dos personas a cargo.",
    context: "Pasantía",
    year: "2025–26",
    stack: ["Next.js", "NextAuth", "Redux"],
    href: hospitalMilitarUrl,
    external: true,
  },
];

export const timeline: TimelineItem[] = [
  {
    year: "2026",
    title: "RST · Frontend",
    description:
      "Landing y turnero para el Hospital Militar. Último mes a cargo de la landing con dos personas.",
    meta: "Next.js · NextAuth · Redux",
  },
  {
    year: "2026",
    title: "Groasis · Producto propio",
    description:
      "Gestión para negocios de estética. 19 modelos, RLS en 13 tablas y 23 archivos de test.",
    meta: "Next.js · Prisma · PostgreSQL",
  },
  {
    year: "2025",
    title: "TUP · UTN Mendoza",
    description:
      "Egreso de la Tecnicatura Universitaria en Programación. Antes, primer año de Ingeniería en Sistemas.",
    meta: "Formación",
  },
  {
    year: "2025",
    title: "Sabroso · Proyecto final",
    description:
      "Gestión de restaurantes en equipo de 3. Modelo de negocio, sucursales, promociones y ajustes de base.",
    meta: "NestJS · React · PostgreSQL",
  },
  {
    year: "2022",
    title: "Bonafide · Atención al público",
    description:
      "Mozo, barista y caja. Cuenta diaria con Maxirest. Seis meses de trato directo con clientes.",
    meta: "Trabajo · Operaciones",
  },
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: "origen-2015",
    width: 360,
    items: [
      {
        year: "2015 - Actualidad",
        title: "Servicio técnico independiente",
        description:
          "A los 13 arranqué arreglando celulares y computadoras. Diagnosticar, presupuestar, reparar y entender cómo funciona tanto el software como el hardware fue mi primer trabajo real resolviendo problemas.",
        meta: "Trabajo propio",
      },
      {
        year: "2015 - 2020",
        title: "Martín Zapata (Bachiller en informática)",
        description:
          'Programación, manejo de datos, sistemas y robótica. A los 15 armé un auto a control remoto con Arduino y a los 17 gané, en equipo, la competencia intercolegial de proyecto emprendedor "Emprende U".',
        meta: "Formación",
      },
    ],
  },
  {
    id: "ingles-2017",
    width: 360,
    items: [
      {
        year: "2017–2021",
        title: "Instituto de Inglés Play & Say",
        description:
          "Estudié inglés durante cuatro años y egresé con un nivel B2 conversacional.",
        meta: "Formación · Idiomas",
      },
    ],
  },
  {
    id: "feria-2019",
    width: 360,
    items: [
      {
        year: "2019",
        title: "Feria Municipal de Guaymallén",
        description:
          "Me encargué de la administración y el mantenimiento de sistemas. También trabajé con Excel, atendiendo al público y realizando tareas de venta.",
        meta: "Trabajo · Administración",
      },
    ],
  },
  {
    id: "redes-2019",
    width: 360,
    items: [
      {
        year: "2019",
        title: "RED · ISP WiFi",
        description:
          "Trabajé en la instalación, el mantenimiento y la administración de redes. Diagnosticar fallas de conectividad, brindar soporte a usuarios y atender clientes formaban parte del trabajo diario.",
        meta: "Trabajo · Redes",
      },
    ],
  },
  {
    id: "ingenieria-2021",
    width: 360,
    items: [
      {
        year: "2021",
        title: "Ingeniería en Sistemas · UTN",
        description:
          "Completé y aprobé las materias del primer año de Ingeniería en Sistemas. Después puse la carrera en pausa, con la intención de retomarla más adelante.",
        meta: "Formación",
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
          "Trabajé en atención al cliente y gestión de caja, además de desempeñarme como mozo y barista. Utilicé Maxirest para gestionar las operaciones y llevar las cuentas diarias.",
        meta: "Trabajo · Gastronomía",
      },
    ],
  },
  {
    id: "tup-2022",
    width: 360,
    items: [
      {
        year: "2022–2025",
        title: "Tecnicatura en Programación · UTN Mendoza",
        description:
          "Me formé en desarrollo de software trabajando con Java, JavaScript, TypeScript, C y C++. También desarrollé proyectos que involucraron diseño de bases de datos y lógica de negocio.",
        meta: "Formación · Programación",
      },
    ],
  },
  {
    id: "rst-2025",
    width: 360,
    items: [
      {
        year: "dic 2025 – may 2026",
        title: "Red de Salud Tecnológica (RST)",
        description:
          "Formé parte de un equipo de 7 personas que desarrolló el turnero oficial del Hospital Militar de Mendoza, que continúa en funcionamiento. Además, junto con otras dos personas, lideré el diseño de la landing page de Full Salud.",
        meta: "Trabajo · Desarrollo",
        href: hospitalMilitarUrl,
        linkLabel: "Ver turnero",
      },
    ],
  },
];

export type AboutLink = {
  match: string;
  target:
    | { type: "project"; index: string }
    | { type: "hito"; id: string }
    | { type: "external"; href: string };
};

export type AboutQuestion = {
  question: string;
  answer: string;
  links?: AboutLink[];
};

export type AboutToolGroup = {
  title: string;
  items: string[];
};

export type AboutBlock = {
  id: string;
  eyebrow: string;
  title: string;
  intro: string[];
  closing?: string;
  closingLinks?: AboutLink[];
  questions?: AboutQuestion[];
  tools?: AboutToolGroup[];
  links?: AboutLink[];
};

export const aboutBlocks: AboutBlock[] = [
  {
    id: "quien-soy",
    eyebrow: "1. Quién soy",
    title: "Quién soy",
    intro: [
      "¡Hola! Soy Agustín Sandoval, desarrollador full-stack con criterio de negocio.",
      "Antes de pensar en cómo desarrollar una herramienta, me interesa entender qué problema tiene que resolver, quiénes van a utilizarla y cómo funciona el entorno en el que se va a implementar. Creo que una buena solución no solo debe cumplir su objetivo: también tiene que adaptarse a las necesidades y al contexto que la rodea.",
      "Me gusta involucrarme en las distintas partes de un producto, desde la lógica del negocio y el modelo de datos hasta la interfaz y su puesta en funcionamiento. Busco que el resultado sea útil, fácil de entender y agradable de usar.",
    ],
    questions: [
      {
        question: "¿Qué significa desarrollar con criterio de negocio?",
        answer:
          "Significa que las decisiones técnicas tienen que responder a una necesidad real. Antes de elegir una tecnología, intento comprender los procesos, los roles, las reglas y el alcance del problema. La solución debe adaptarse a ese contexto, no obligar a las personas a cambiar su forma de trabajar sin una buena razón.",
      },
      {
        question: "¿Qué lugar ocupa el diseño en mi trabajo?",
        answer:
          "Para mí, la interfaz es parte de la solución. Busco que sea clara, agradable y fácil de entender, incluso cuando detrás exista una lógica compleja. Una herramienta bien diseñada debería facilitar el trabajo y generar confianza en quienes la utilizan.",
      },
    ],
  },
  {
    id: "mi-recorrido",
    eyebrow: "2. Mi recorrido",
    title: "Mi recorrido",
    intro: [
      "Mi relación con la tecnología empezó mucho antes de trabajar como desarrollador. Desde chico me interesó entender cómo funcionaban las cosas, tanto el software como el hardware. Mi primera computadora llegó cuando tenía 8 años y, con el tiempo, esa curiosidad se convirtió en una forma de aprender y resolver problemas.",
    ],
    questions: [
      {
        question: "¿Qué me dejaron mis primeras experiencias?",
        answer:
          "A los 13 años empecé con el servicio técnico de celulares y computadoras. Durante años diagnostiqué, presupuesté, reparé y entregué equipos, además de atender consultas y resolver problemas posteriores. Fue un trabajo que en distintos momentos representó una parte importante de mis ingresos y me ayudó a pagar mis estudios. En RED, una empresa de internet por WiFi, trabajé con instalaciones de redes, conectividad y soporte a usuarios. Al trabajar directamente con el dueño, pude conocer de cerca lo que implica mantener un servicio funcionando y responder cuando algo falla. En la Feria Municipal de Guaymallén mantuve y automaticé sistemas administrativos en Excel, además de realizar mantenimiento de los equipos. Hablaba con el dueño y los empleados para entender sus procesos y adaptar las herramientas a su trabajo. En Bonafide fui mozo, barista y cajero, utilizando Maxirest y llevando la cuenta diaria. Estas experiencias fortalecieron mi comunicación, el trato con las personas y mi comprensión del funcionamiento de distintos negocios.",
        links: [
          { match: "servicio técnico", target: { type: "hito", id: "origen-2015" } },
          { match: "RED", target: { type: "hito", id: "redes-2019" } },
          {
            match: "Feria Municipal de Guaymallén",
            target: { type: "hito", id: "feria-2019" },
          },
          { match: "Bonafide", target: { type: "hito", id: "bonafide-2022" } },
        ],
      },
      {
        question: "¿Cómo fue mi acercamiento a la programación?",
        answer:
          "Estudié informática en la Escuela de Comercio Martín Zapata. Desde primer año, a los 13, tuve contacto con la programación, los sistemas y la robótica. Allí construí un auto a control remoto por Bluetooth con una aplicación propia. También participé en Emprende U, donde obtuvimos el primer puesto con Treeft. Éramos cinco y construimos el proyecto entre todos, sin una división rígida de roles. En Graba 03, una competencia de proyectos audiovisuales con participación de escuelas de Mendoza y otras provincias, quedamos entre los cinco primeros. Después de la secundaria cursé un año de Ingeniería en Sistemas en la UTN Mendoza y aprobé todas las materias de ese período. Más adelante puse la carrera en pausa y continué mi formación en la Tecnicatura Universitaria en Programación, donde consolidé mis conocimientos de desarrollo. A futuro quiero retomar Ingeniería.",
        links: [
          {
            match: "Escuela de Comercio Martín Zapata",
            target: { type: "hito", id: "origen-2015" },
          },
          { match: "Emprende U", target: { type: "hito", id: "origen-2015" } },
          {
            match: "Ingeniería en Sistemas en la UTN Mendoza",
            target: { type: "hito", id: "ingenieria-2021" },
          },
          {
            match: "Tecnicatura Universitaria en Programación",
            target: { type: "hito", id: "tup-2022" },
          },
        ],
      },
      {
        question: "¿Qué aprendí fuera de la formación académica?",
        answer:
          "Aprendí a buscar información, investigar y encontrar la manera de resolver problemas por mi cuenta. La secundaria me dio técnicas de estudio que puedo aplicar al aprender nuevos lenguajes y tecnologías, y mis experiencias laborales me enseñaron a adaptarme a distintos entornos. También desarrollé la capacidad de mantener la calma ante un reclamo, escuchar a personas con necesidades diferentes y entender qué necesitan antes de proponer una solución. Son aprendizajes que hoy forman parte de mi manera de trabajar.",
      },
    ],
  },
  {
    id: "como-trabajo",
    eyebrow: "3. Cómo trabajo",
    title: "Cómo trabajo",
    intro: [
      "Me gusta involucrarme en el problema antes que en la tecnología. Intento comprender qué necesita cada persona, cómo se realizan las tareas y qué condiciones tiene que cumplir la solución. A partir de ahí organizo el trabajo y tomo decisiones que tengan sentido para el producto y sus usuarios.",
    ],
    questions: [
      {
        question: "¿Cómo encaro un desarrollo?",
        answer:
          "Primero busco entender los procesos, los roles, los datos y las reglas del negocio. Después defino cómo organizar el sistema y qué tecnologías conviene utilizar. Mantengo una visión integral: la interfaz, el backend, la base de datos y la infraestructura forman parte de una misma solución. En mi experiencia con Vestoria pude llevar este enfoque a todo el proceso: relevar necesidades, definir el alcance, presupuestar, entregar y realizar el seguimiento posterior. Me permitió entender que desarrollar también implica acompañar al cliente y hacerse responsable de que la solución responda a lo que necesita.",
        links: [
          { match: "Vestoria", target: { type: "project", index: "02" } },
        ],
      },
      {
        question: "¿Qué soluciones desarrollé para necesidades concretas?",
        answer:
          "Alrededor de 2023 construí desde cero un sistema administrativo en Excel para una organización sin fines de lucro. Permitía organizar miembros, asignaciones y asistencia. Lo desarrollé en aproximadamente un mes, utilizando funciones y macros con VBA, y todavía sigue en funcionamiento. También continúo manteniéndolo. Fue una experiencia importante porque tuve que entender cómo se organizaba la institución y convertir esos procesos en una herramienta que pudiera utilizarse en el día a día. Me enseñó que una solución no necesita tecnologías complejas para ser valiosa: tiene que resolver bien el problema para el que fue creada.",
      },
      {
        question: "¿Cómo explico cuestiones complejas de manera sencilla?",
        answer:
          "Es una capacidad que desarrollé desde el servicio técnico. Muchas veces tenía que explicar por qué un celular o una computadora fallaba, qué reparación necesitaba y cuánto costaba, a personas que no tenían conocimientos técnicos. Después, en RED y en mis trabajos de atención al público, seguí aprendiendo a escuchar, identificar qué necesitaba cada persona y comunicarme con claridad. Hoy aplico lo mismo al desarrollo: intento que las decisiones, las funcionalidades y las interfaces sean fáciles de comprender. No alcanza con que yo entienda cómo funciona un sistema; también tiene que poder entenderlo quien lo utiliza.",
        links: [
          { match: "servicio técnico", target: { type: "hito", id: "origen-2015" } },
          { match: "RED", target: { type: "hito", id: "redes-2019" } },
        ],
      },
      {
        question: "¿Cómo trabajo con otras personas y utilizo la inteligencia artificial?",
        answer:
          "Valoro la comunicación, la organización y la posibilidad de compartir decisiones. Me gusta establecer objetivos claros, dividir el trabajo en tareas comprensibles y revisar los resultados. En RST tuve la oportunidad de coordinar a dos personas durante el desarrollo de una landing, organizando tareas y revisando su trabajo. También incorporo inteligencia artificial en mi proceso. Trabajar con modelos gratuitos me llevó a configurar agentes con instrucciones y skills propias, organizar investigaciones y mantener documentación versionada. Me interesa construir flujos donde cada agente pueda asumir tareas específicas, trabajar con contexto y producir resultados que después pueda revisar y validar.",
        links: [
          { match: "RST", target: { type: "hito", id: "rst-2025" } },
        ],
      },
    ],
  },
  {
    id: "herramientas",
    eyebrow: "4. Mis herramientas y habilidades",
    title: "Mis herramientas y habilidades",
    intro: [
      "Empecé a programar a los 13 años, durante la secundaria. Esa formación me permitió desarrollar el pensamiento lógico, comprender cómo funcionan las computadoras y los sistemas, y adquirir técnicas de estudio que hoy utilizo para aprender nuevas tecnologías. Con el tiempo, la universidad y mis proyectos me ayudaron a convertir esas bases en habilidades prácticas. Me gusta investigar, comprender los fundamentos y encontrar la manera de incorporar nuevas herramientas según las necesidades de cada proyecto.",
    ],
    tools: [
      {
        title: "Lenguajes de programación",
        items: ["TypeScript", "JavaScript", "Java", "SQL", "C/C++"],
      },
      {
        title: "Frontend",
        items: ["React", "Next.js", "Tailwind CSS", "Redux Toolkit"],
      },
      {
        title: "Backend",
        items: ["Node.js", "Spring Boot", "NestJS", "MySQL", "MongoDB", "API REST"],
      },
      {
        title: "Bases de datos y persistencia",
        items: ["PostgreSQL", "Prisma", "TypeORM", "JPA"],
      },
      {
        title: "Infraestructura y despliegue",
        items: ["Docker", "GitHub Actions", "Vercel", "Render", "Neon"],
      },
      {
        title: "Diseño y contenido visual",
        items: ["Photoshop", "Illustrator", "After Effects", "Cinema 4D"],
      },
      {
        title: "Otras herramientas y conocimientos",
        items: [
          "Excel avanzado: funciones, VBA, macros, tablas dinámicas y Power Query.",
          "Arduino y robótica.",
          "Inglés B2, certificado en el Instituto Play & Say.",
        ],
      },
    ],
  },
  {
    id: "ultima-experiencia",
    eyebrow: "5. Última experiencia y lo que viene",
    title: "Última experiencia y lo que viene",
    intro: [
      "Mi experiencia más reciente fue en RST (Red de Salud Tecnológica), donde participé en el desarrollo de sistemas para un entorno real y trabajé junto a un equipo de siete personas.",
      "Trabajé en el turnero del Hospital Militar de Mendoza y en la landing de FullSalud. Fue una oportunidad para aplicar mis conocimientos en un entorno profesional, conocer la dinámica de un equipo y asumir nuevas responsabilidades.",
    ],
    links: [
      { match: "RST", target: { type: "hito", id: "rst-2025" } },
      {
        match: "Hospital Militar de Mendoza",
        target: { type: "hito", id: "rst-2025" },
      },
      { match: "FullSalud", target: { type: "hito", id: "rst-2025" } },
    ],
    closing:
      "Podés conocer el turnero del Hospital Militar en hospital-militar.fullsalud.com.ar.",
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
        question: "¿En qué participé durante mi experiencia en RST?",
        answer:
          "En el turnero del Hospital Militar trabajé en distintas áreas: agenda, gestión de turnos, historial, estadísticas, obras sociales, grupo familiar, coberturas y comprobantes en PDF. Algunas funcionalidades las desarrollé desde cero y otras implicaron modificar y mantener partes existentes. También participé en tareas de posicionamiento en buscadores (SEO). Investigué palabras clave y competencia, y trabajé sobre metadatos, estructura de contenidos, enlaces internos, velocidad e indexación.",
      },
      {
        question: "¿Qué responsabilidades asumí y qué aprendí del trabajo en equipo?",
        answer:
          "La experiencia me permitió trabajar con GitHub, organizar tareas, comunicar avances y coordinarme con objetivos compartidos. Durante el último mes quedé a cargo del desarrollo de la landing de FullSalud, con dos personas a cargo. Me ocupé de tomar decisiones, distribuir tareas y revisar el trabajo. Fue una oportunidad para asumir responsabilidades más allá de la programación y ganar experiencia coordinando el trabajo de otras personas.",
      },
      {
        question: "¿En qué estoy trabajando ahora?",
        answer:
          "Actualmente estoy desarrollando Groasis, un sistema orientado a negocios de estética, con las barberías como punto de partida. Es una oportunidad para poner en práctica lo que fui aprendiendo: comprender un negocio, definir su lógica y construir funcionalidades e interfaces que respondan a sus necesidades. También estoy explorando nuevas posibilidades, profundizando habilidades y aprendiendo tecnologías. Entre ellas, me interesa incorporar agentes de inteligencia artificial que puedan atender consultas y asistir a los clientes. A futuro quiero retomar Ingeniería en Sistemas y seguir ampliando mi formación. Me interesa continuar aprendiendo, asumir nuevos desafíos y llevar cada vez más lejos lo que puedo construir.",
        links: [
          { match: "Groasis", target: { type: "project", index: "01" } },
          {
            match: "Ingeniería en Sistemas",
            target: { type: "hito", id: "ingenieria-2021" },
          },
        ],
      },
    ],
  },
];

export const principles: Principle[] = [
  {
    index: "01",
    title: "Producto primero",
    description:
      "Entiendo el negocio, los roles y el flujo antes de elegir la tecnología. La pantalla es la última consecuencia.",
  },
  {
    index: "02",
    title: "Datos con criterio",
    description:
      "Modelo relaciones, permisos y reglas. Un backend ordenado no es un detalle: es lo que hace que el producto aguante.",
  },
  {
    index: "03",
    title: "De punta a punta",
    description:
      "UI, API, base de datos y deploy. Puedo moverme en toda la capa y hablar el idioma de cada parte.",
  },
];
