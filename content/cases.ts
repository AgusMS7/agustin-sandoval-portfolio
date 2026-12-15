import type { ProjectStatus } from "@/content/site";

/**
 * Modelo de un caso de estudio. El contenido es data pura: el índice del caso
 * se deriva de las secciones y subsecciones, sin listas paralelas que puedan
 * desincronizarse del copy.
 */

export type CaseFigure = {
  /** Referencia corta del recurso. Opcional: el epígrafe va solo en caption. */
  label?: string;
  caption: string;
  /** Imagen ya producida. Sin image, la figura queda solo como caption. */
  image?: string;
  alt?: string;
  width?: number;
  height?: number;
};

export type CaseListItem = {
  label: string;
  value: string;
};

export type CaseBlock =
  | { type: "paragraph"; text: string }
  | { type: "figure"; figure: CaseFigure }
  | {
      type: "table";
      label?: string;
      caption?: string;
      head: string[];
      rows: string[][];
    }
  | { type: "callout"; value: string; unit?: string }
  | { type: "list"; items: CaseListItem[] }
  | { type: "video"; src: string; title: string; caption?: string };

export type CaseSubsection = {
  id: string;
  number: string;
  title: string;
  blocks: CaseBlock[];
};

export type CaseSection = {
  id: string;
  number: string;
  title: string;
  blocks: CaseBlock[];
  subsections?: CaseSubsection[];
};

export type CaseStudy = {
  slug: string;
  index: string;
  /** Nombre corto para metadata y navegación. */
  title: string;
  /** Titular completo del caso (h1). */
  headline: string;
  /** Resumen corto para metadata. */
  tagline: string;
  status: ProjectStatus;
  statusLabel: string;
  year: string;
  context: string;
  /** Rol y alcance, en una línea. */
  role: string;
  image: string;
  imageAlt: string;
  heroCaption: CaseFigure;
  repo?: string;
  demo?: string;
  sections: CaseSection[];
};

export const caseSlugs = [
  "groasis",
  "vestoria",
  "symphoniac",
  "sabroso",
  "rst-hospital-militar",
] as const;

export type CaseSlug = (typeof caseSlugs)[number];

const p = (text: string): CaseBlock => ({ type: "paragraph", text });

const figure = (figure: CaseFigure): CaseBlock => ({ type: "figure", figure });

const groasis: CaseStudy = {
  slug: "groasis",
  index: "01",
  title: "Groasis",
  headline: "Groasis: la operación de un negocio de estética como estado",
  tagline: "El sistema operativo del negocio de estética.",
  status: "wip",
  statusLabel: "En desarrollo",
  year: "2026",
  context: "Producto propio",
  role: "Producto propio e individual; producto, diseño y desarrollo full-stack.",
  image: "/images/groasis/hero.webp",
  imageAlt: "Groasis: imagen de portada del caso",
  heroCaption: {
    caption:
      "La experiencia pública convierte la búsqueda en una decisión: el cliente elige servicio, ubicación y horario, y ve los negocios que encajan.",
  },
  repo: "https://github.com/AgusMS7/groasis-gestion-negocio",
  sections: [
    {
      id: "el-local",
      number: "01",
      title: "Parte del crecimiento del negocio",
      blocks: [
        p(
          "Un profesional de la estética trabaja con una mano y contesta WhatsApp con la otra: **la agenda del negocio vive en su cabeza**. Cada mensaje es una interrupción; cada hueco, una decisión que nadie más puede tomar.",
        ),
        p(
          "Groasis quiere sacar la operación de ahí: es una plataforma para negocios de estética —barberías, peluquerías, salones de uñas— que convierte la agenda en el estado operativo del negocio, con disponibilidad, reservas y gestión en un solo sistema. El cliente resuelve sin preguntar; el profesional atiende sin interrumpir el trabajo. La apuesta es que el negocio pueda crecer sin que el dueño esté en cada mensaje.",
        ),
      ],
    },
    {
      id: "problema-y-apuesta",
      number: "02",
      title: "El problema y la apuesta",
      blocks: [],
      subsections: [
        {
          id: "agenda-sostenida-por-una-persona",
          number: "02.1",
          title: "La agenda la sostiene una persona",
          blocks: [
            p(
              "Son las 9:40. Un profesional de la estética tiene a un cliente en la silla y las manos ocupadas. El celular vibra: “¿Tenés lugar mañana?”, “¿A las 6?”, “¿Atiende Juan?”, “¿Cuánto sale el servicio?”. Para, mira el cuaderno, calcula, responde. Vuelve al cliente. Otro mensaje.",
            ),
            p(
              "WhatsApp funciona. El problema es que una persona media entre el cliente y la agenda. Cada reserva a mano es una oportunidad de equivocarse. Cada ausencia es plata perdida. Cada mensaje sin responder es un cliente que se fue. El negocio se come la vida. El profesional no puede enfermarse, tomarse una tarde ni delegar; es dueño, recepcionista y contador a la vez. Y el celular no respeta horarios: el domingo alguien pregunta si abren.",
            ),
            p(
              "Del otro lado, el cliente solo quiere que lo atiendan. Pregunta, espera, a veces no recibe respuesta, a veces llega y el turno no existía. El cliente quiere ser atendido; el profesional quiere atender. Groasis se ocupa de lo que pasa entre esas dos cosas.",
            ),
          ],
        },
        {
          id: "la-restriccion",
          number: "02.2",
          title: "La restricción",
          blocks: [
            p(
              "El proyecto es propio e individual. No hay equipo, local piloto ni fecha; el tiempo es el recurso escaso. Por eso el roadmap no se presenta como producto.",
            ),
          ],
        },
        {
          id: "tesis-del-producto",
          number: "02.3",
          title: "La tesis del producto",
          blocks: [
            p("Groasis es el sistema operativo del negocio de estética."),
            p("**La agenda es el corazón**: el estado operativo. De ella sale la disponibilidad real. La pregunta no es “¿este horario está vacío?”. Es “¿este horario sirve para este servicio?”. Horario, servicio, duración, reservas, descansos y reglas del local."),
            p(
              "El dashboard es el cerebro: ingresos, ocupación, equipo y clientes salen de la operación. El marketplace es un pilar: descubre negocios, ayuda al cliente frecuente y muestra la mejor alternativa cuando no hay un encaje exacto.",
            ),
            p(
              "Web, WhatsApp y carga manual entran a la misma operación. El profesional usa un número dedicado y comunica el cambio con un mensaje simple. Lo normal se automatiza; lo extraordinario se muestra para que el profesional decida.",
            ),
            p(
              "Groasis no procesa pagos ni integra AFIP: registra el turno y deja el cobro donde ya está. WhatsApp ya es el canal.",
            ),
            p(
              "El siguiente salto es un asistente de IA que atienda WhatsApp, consulte disponibilidad y reserve en lenguaje natural. Es una razón por la que empecé Groasis; la IA sería la interfaz; la operación seguiría siendo Groasis.",
            ),
          ],
        },
        {
          id: "hipotesis-de-negocio",
          number: "02.4",
          title: "La hipótesis de negocio",
          blocks: [
            p(
              "El mercado son pequeños negocios de estética de Mendoza, con dueño y pocos profesionales, que hoy funcionan con WhatsApp y un cuaderno. Barberías como punto de entrada; después peluquerías, uñas y centros de estética.",
            ),
            p(
              "El modelo es una hipótesis: una suscripción por negocio, con una puerta de entrada accesible para ganar tracción. El precio no está definido. El valor también es una hipótesis: si Groasis evita una o dos reservas perdidas por mes, se paga solo. No hay validación en un local.",
            ),
            p(
              "La venta es local: empezar con negocios fundadores, resolverles el día a día y crecer por recomendación. La defensa es la operación: cuando agenda, clientes y reservas viven en Groasis, cambiar de herramienta significa migrar el día a día.",
            ),
          ],
        },
      ],
    },
    {
      id: "decisiones-producto-diseno",
      number: "03",
      title: "Decisiones de producto y diseño",
      blocks: [],
      subsections: [
        {
          id: "agenda-como-estado-operativo",
          number: "03.1",
          title: "Producto: la agenda como estado operativo",
          blocks: [
            p(
              "Podía construir un calendario y derivar la disponibilidad después. Lo descarté porque un calendario no sabe si un hueco sirve para un servicio que el profesional no hace o no entra. **Elegí modelar el estado**: horario, servicio, duración, reservas, descansos y reglas del local. Cuesta un modelo más complejo y un MVP lento; el motor no está implementado ni validado con uso real. La prueba estructural está en 4.3.",
            ),
          ],
        },
        {
          id: "identidad-propia-con-sistema",
          number: "03.2",
          title: "Diseño: identidad propia con sistema",
          blocks: [
            p(
              "Podía usar una plantilla y ahorrar tiempo. **Elegí un sistema propio**, Salvia y Ámbar, con tokens y componentes documentados, porque la interfaz es parte del producto y necesitaba controlar estados y accesibilidad. La interfaz esconde la complejidad: el cliente reserva sin aprender el sistema; el profesional lo usa sin administrarlo. Cuesta tiempo y mantenimiento. La prueba está en el código de la pantalla pública: `aria-pressed` en favoritas, `role=\"status\"` para el total, manejo de teclado y `prefers-reduced-motion` (28 de noviembre de 2026).",
            ),
            figure({
              caption:
                "La identidad propia se ve en la jerarquía y en los estados de la tarjeta: recomendada, favorita y foco. Los datos son ficticios.",
              image: "/images/groasis/tarjeta-negocio.webp",
              alt: "Captura de la tarjeta de negocio en la experiencia pública de Groasis",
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
      title: "Decisiones técnicas, stack y complejidad",
      blocks: [],
      subsections: [
        {
          id: "stack-y-criterio",
          number: "04.1",
          title: "Stack y criterio",
          blocks: [
            p(
              "La UI es un monolito Next.js 16 con App Router y Server Components; React 19 y TypeScript; Prisma 7 sobre Neon PostgreSQL; Auth.js v5; Tailwind v4; Vitest y GitHub Actions. El stack importa por lo que permite: resolver la búsqueda en el servidor, mantener un esquema multi-tenant y probar el dominio sin levantar la UI.",
            ),
            {
              type: "table",
              head: ["Capa", "Pieza", "Qué permite"],
              rows: [
                [
                  "UI y rutas",
                  "Next.js 16 · App Router · React 19",
                  "Resolver búsqueda y filtros en el servidor",
                ],
                [
                  "Contratos",
                  "TypeScript · Zod",
                  "Esquema estricto y validación de entrada",
                ],
                [
                  "Datos",
                  "Prisma 7 · Neon PostgreSQL",
                  "Multi-tenant con RLS a nivel base",
                ],
                [
                  "Autenticación",
                  "Auth.js v5",
                  "Email, Google y Facebook",
                ],
                [
                  "Verificación",
                  "Vitest · GitHub Actions",
                  "291 tests y CI por PR",
                ],
              ],
            },
          ],
        },
        {
          id: "arquitectura-en-una-vista",
          number: "04.2",
          title: "Arquitectura en una vista",
          blocks: [
            p(
              "La home resuelve filtros y búsqueda en el servidor; los filtros viajan por la URL. Cada negocio es un tenant: el slug se resuelve a un `tenantId` y las consultas pasan por `withTenant`, que setea `app.tenant_id` para el RLS. El runtime usa un rol sin `BYPASSRLS`.",
            ),
            figure({
              caption:
                "La búsqueda se resuelve en el servidor; el runtime consulta Neon con un rol sin BYPASSRLS y las migraciones usan un rol administrador.",
              image: "/images/groasis/c4-contenedores.svg",
              alt: "C4 de contenedores: el cliente y el profesional llegan a la app Next.js; Auth.js gestiona la sesión; la app consulta Neon a través de withTenant, que fija el tenant.",
              width: 1200,
              height: 720,
            }),
          ],
        },
        {
          id: "aislamiento-multitenant",
          number: "04.3",
          title: "Aislamiento multi-tenant con RLS",
          blocks: [
            p(
              "Podía filtrar cada consulta por `tenant` en la aplicación y confiar en que ningún endpoint olvidara el `where`. **Elegí RLS en 13 tablas**, con una política simétrica y un rol de runtime sin `BYPASSRLS`; las migraciones usan un rol administrador aparte. Cuesta más trabajo inicial y migraciones más delicadas.",
            ),
            p(
              "La prueba es el esquema y la migración `rls_tenant_isolation`: 19 modelos, 6 migraciones, 13 tablas tenant-scoped y el runtime con `app_user` (28 de noviembre de 2026). Falta probarlo con otro negocio real.",
            ),
          ],
        },
        {
          id: "complejidad-y-deuda",
          number: "04.4",
          title: "Complejidad aceptada y deuda pendiente",
          blocks: [
            p(
              "La complejidad aceptada es el esquema multi-tenant y el RLS: más trabajo inicial, menos riesgo de fuga. La deuda es concreta: el sistema de diseño vive fuera del repo y un clon externo no reproduce la UI sin vendorizarlo; `npm audit` deja deuda (30/11/2026), a resolver antes de presentarlo como reusable; el CI está configurado, no re-ejecutado.",
            ),
          ],
        },
      ],
    },
    {
      id: "existe-y-probado",
      number: "05",
      title: "Qué existe y qué está probado",
      blocks: [],
      subsections: [
        {
          id: "estado-del-proyecto",
          number: "05.1",
          title: "Estado del proyecto",
          blocks: [
            {
              type: "table",
              head: ["Hecho", "En curso", "Siguiente"],
              rows: [
                [
                  "Experiencia pública M0–M3 sobre mocks; autenticación email, Google y Facebook; esquema multi-tenant con RLS; CI configurado y documentación.",
                  "Responsive fino y estados de carga (M6), parcial.",
                  "M4 mapa; M5 popup de reserva; Fases 1–7 (agenda, disponibilidad, reservas, portal, tiempo real, WhatsApp, búsqueda y dashboard); deploy y piloto.",
                ],
              ],
            },
            p(
              "Está en desarrollo: no hay deploy ni demo pública; sin link hasta licencia, README y escaneo. La reserva, el mapa y WhatsApp no existen; agenda y dashboard son la siguiente fase.",
            ),
          ],
        },
        {
          id: "verificacion",
          number: "05.2",
          title: "Verificación",
          blocks: [
            p(
              "La verificación corrió el 30/11/2026: `npm test` pasó 291 tests en 23 archivos; `npm run build` y `npm run type-check` terminaron sin errores; `npm run lint` dio 0 errores y 1 warning. El esquema se revisó el 28/11/2026 (ver 4.3). La UI no se ejecutó.",
            ),
            {
              type: "callout",
              value: "291",
              unit: "tests en **23 archivos** · npm test, 30 de noviembre de 2026",
            },
          ],
        },
        {
          id: "alcance-de-la-prueba",
          number: "05.3",
          title: "Alcance de la prueba",
          blocks: [
            p(
              "**No se midió uso real**: no hay usuarios, local piloto ni deploy. La verificación prueba compilación, tipos y tests; el esquema existe y el aislamiento está definido. Además, hablé personalmente con algunos dueños de estética para entender sus problemas y contarles la idea; la mini prueba de campo fue exitosa. No prueba que un negocio lo use a diario, que la disponibilidad funcione con servicios reales ni que el RLS resista dos negocios reales. Eso queda para el primer local.",
            ),
          ],
        },
      ],
    },
    {
      id: "que-sigue",
      number: "06",
      title: "Qué sigue",
      blocks: [],
      subsections: [
        {
          id: "proximo-corte",
          number: "06.1",
          title: "El próximo corte",
          blocks: [
            p(
              "Cerrar la experiencia pública: mapa (M4), popup de reserva (M5) y responsive fino (M6). Después, Fases 1 y 2: agenda visual, motor de disponibilidad y reservas manuales.",
            ),
          ],
        },
        {
          id: "primer-local",
          number: "06.2",
          title: "El primer local",
          blocks: [
            p(
              "Dejar el repo publicable (licencia, README y sistema de diseño), resolver la deuda de dependencias y encontrar el primer local para probar el circuito completo. No hay fecha: el desarrollo es aprendizaje y el proyecto va a terminar.",
            ),
          ],
        },
      ],
    },
  ],
};

const vestoria: CaseStudy = {
  slug: "vestoria",
  index: "02",
  title: "Vestoria",
  headline: "Vestoria: una biblioteca de recuerdos elegidos",
  tagline: "Una biblioteca propia de recuerdos elegidos.",
  status: "demo",
  statusLabel: "Demo",
  year: "2026",
  context: "Cliente",
  role: "Trabajo individual; diseño, desarrollo, deploy y relación con la clienta.",
  image: "/images/vestoria/home.webp",
  imageAlt: "Biblioteca de Vestoria con estantes por categoría, álbumes y portadas",
  heroCaption: {
    caption:
      "Los estantes por categoría convierten las carpetas de Drive en una biblioteca: cada álbum muestra su portada y cuántos medios tiene.",
  },
  demo: "https://vestoria-demo.vercel.app",
  repo: "https://github.com/AgusMS7/vestoria-biblioteca-digital",
  sections: [
    {
      id: "la-biblioteca-que-ya-existia",
      number: "01",
      title: "La biblioteca que ya existía",
      blocks: [
        p(
          "Las fotos ya estaban en Google Drive. La clienta las había ordenado en carpetas por categoría y por año, con una lógica que entendía y que no quería abandonar. El problema era mostrarlas. Había que entrar a Drive, buscar la carpeta y abrir los archivos de a uno. En una reunión familiar eso no funciona.",
        ),
        p(
          "La restricción era concreta. Cero fricción para ella y nada de infraestructura que mantener. Quería ver y mostrar sus fotos en la computadora, el celular o la televisión, sin aprender otro sistema ni pagar un servidor. Vestoria apunta a personas mayores y familias.",
        ),
        figure({
          caption:
            "Los estantes por categoría convierten las carpetas de Drive en una biblioteca: cada álbum muestra su portada y cuántos medios tiene. Los datos son ficticios.",
          image: "/images/vestoria/home.webp",
          alt: "Biblioteca de Vestoria con estantes por categoría, álbumes y portadas",
          width: 1440,
          height: 900,
        }),
      ],
    },
    {
      id: "la-apuesta",
      number: "02",
      title: "La apuesta: recuerdos elegidos",
      blocks: [
        p(
          "Vestoria parte de una idea simple: los recuerdos que importan se eligen y se ordenan; después se muestran. Los sistemas de fotos conocidos —Google Photos, iCloud Photos, OneDrive— funcionan como un cajón. Guardan todo lo que sale del celular, incluidas capturas, memes y videos. Sirven para no perder nada. Vestoria hace el pasaje del cajón a la estantería: convierte una selección en una biblioteca de recuerdos elegidos. La persona decide qué entra y la app le da un lugar. Lo que se elige se vuelve especial.",
        ),
        p(
          "El diseño se inspiró en su forma de ordenar: le gustaba armar álbumes. De ahí salen la estantería, los álbumes encuadernados y las polaroids. La interfaz es rústica y clásica, con letras grandes y pocos controles. Se siente personal y familiar, y se opera sin manual. Una vez ordenados los recuerdos, se abre el link en la computadora, el celular o la televisión y se miran en ese entorno cálido.",
        ),
        p(
          "Cada cliente recibe su deploy, su carpeta de Drive y su nombre en la biblioteca. La estructura de carpetas sigue siendo suya; puede ordenar sin pedir un panel ni depender de mí. La biblioteca queda en sus manos.",
        ),
      ],
    },
    {
      id: "decisiones-producto-diseno",
      number: "03",
      title: "Decisiones de producto y diseño",
      blocks: [],
      subsections: [
        {
          id: "drive-como-almacenamiento",
          number: "03.1",
          title: "Drive como almacenamiento y modelo",
          blocks: [
            p(
              "Las fotos ya estaban en Drive. Podía construir una base propia con un panel de carga. Lo descarté porque agregaba mantenimiento, obligaba a duplicar las fotos y le quitaba la administración de sus carpetas. **Elegí Drive**: el almacenamiento no suma un costo nuevo y la organización sigue en sus manos. El costo es depender de los límites y de la API de Drive; la estructura de carpetas es el modelo, sin base de datos. La prueba es la demo con 6 álbumes y 54 medios (29 de noviembre de 2026) y el catálogo real, que tiene más volumen que la demo.",
            ),
          ],
        },
        {
          id: "sin-login-por-diseno",
          number: "03.2",
          title: "Sin login por diseño",
          blocks: [
            p(
              "Podía crear una cuenta por persona. La descarté porque la clienta quería mandar el link y que se abriera. La biblioteca queda en un entorno propio y de baja exposición: no hay cuentas, no se indexa y se comparte por enlace. La Basic Auth es opcional. Acepté que la privacidad dependa de esas decisiones. La prueba es la demo, que abre sin credenciales, lleva `noindex` y permite incrustarla en otra página; el deploy de la clienta mantiene `X-Frame-Options: DENY` (25 de noviembre de 2026).",
            ),
          ],
        },
        {
          id: "orden-por-fecha",
          number: "03.3",
          title: "Orden por fecha, con el nombre del archivo primero",
          blocks: [
            p(
              "El nombre del archivo manda. Si no hay fecha, se lee el EXIF de la imagen; como último recurso, la fecha de modificación. Podía dejar que el EXIF decidiera; preferí que el nombre mandara para poder asignar una foto a un momento aunque su metadata diga otra cosa. Acepté que volver a subir una foto pueda moverla de grupo. La prueba está en los tests de extracción de fechas y en los álbumes de la demo, agrupados por mes y año (20 y 29 de noviembre de 2026).",
            ),
            figure({
              caption:
                "El álbum agrupa por mes y año y ordena por fecha: el nombre del archivo manda y el EXIF entra como respaldo. Los datos son ficticios.",
              image: "/images/vestoria/album.webp",
              alt: "Álbum de Vestoria con polaroids agrupadas por mes y año",
              width: 1440,
              height: 900,
            }),
          ],
        },
        {
          id: "diseno-calido",
          number: "03.4",
          title: "Diseño cálido, con texturas simuladas",
          blocks: [
            p(
              "Podía usar una plantilla minimalista y ahorrar tiempo. Elegí una interfaz de estantes, álbumes encuadernados y polaroids, inspirada en su forma de armar álbumes, porque la experiencia tenía que sentirse cercana para una persona mayor. Cuesta más peso visual y más trabajo de detalle. La prueba es que el mismo producto se probó en computadora, celular y televisión (confirmado por el usuario, 25 de noviembre de 2026). Las primeras texturas eran imágenes reales de madera, plástico y metal; hacían lenta la carga. Las simulé con CSS y SVG. Esa vuelta quedó como aprendizaje y aparece en «Qué haría distinto».",
            ),
          ],
        },
      ],
    },
    {
      id: "como-esta-armada",
      number: "04",
      title: "Cómo está armada",
      blocks: [],
      subsections: [
        {
          id: "stack-y-criterio",
          number: "04.1",
          title: "Stack y criterio",
          blocks: [
            p(
              "La app es un monolito Next.js 16 con App Router y React 19; TypeScript y Tailwind 4. La home resuelve categorías y álbumes en el servidor; la búsqueda, el orden y el visor corren en el cliente. La API corre en Node y los datos viven en Drive.",
            ),
            {
              type: "list",
              items: [
                {
                  label: "UI",
                  value:
                    "Next.js 16, React 19, Tailwind 4. Home en servidor; interacción en cliente.",
                },
                {
                  label: "API",
                  value:
                    "cinco rutas `GET` en Node. Validan IDs, MIME, `Range` y límite por IP.",
                },
                {
                  label: "Datos",
                  value:
                    "Google Drive API v3 con un service account de solo lectura. La estructura de carpetas es el modelo.",
                },
                {
                  label: "Infra",
                  value:
                    "Vercel y Google Cloud. Dos deploys sobre el mismo repo: la demo pública y el de la clienta.",
                },
              ],
            },
          ],
        },
        {
          id: "limite-video",
          number: "04.2",
          title: "El límite que se ve en el video",
          blocks: [
            p(
              "El visor reproduce video con seek porque el endpoint de medios soporta `Range` (206/416). La respuesta se arma en memoria y Vercel la limita a 4,5 MB; por eso los videos de la demo se mantienen por debajo de ese tamaño. La alternativa es streaming real, que quedó pendiente. La prueba es el contrato verificado en la demo: 200, 206/416, 400, 404, 415 y 503 (19 de noviembre de 2026).",
            ),
          ],
        },
      ],
    },
    {
      id: "existe-y-probado",
      number: "05",
      title: "Qué existe y qué está probado",
      blocks: [],
      subsections: [
        {
          id: "estado",
          number: "05.1",
          title: "Estado",
          blocks: [
            {
              type: "table",
              head: ["Hecho", "En curso", "Siguiente"],
              rows: [
                [
                  "Biblioteca por categorías, búsqueda, orden, álbumes por mes y año, visor con zoom y rotación, slideshow, video con seek y miniaturas. Demo pública con datos ficticios y deploy de la clienta.",
                  "—",
                  "Streaming de video y texturas más livianas; sin fecha.",
                ],
              ],
            },
            p(
              "El proyecto está entregado: la demo y el deploy de la clienta usan el mismo producto. La prueba pública es la demo con datos ficticios.",
            ),
          ],
        },
        {
          id: "verificacion",
          number: "05.2",
          title: "Verificación",
          blocks: [
            p(
              "La verificación corrió el 20 de noviembre de 2026: `npm test` pasó 49 tests en 10 archivos; `npm run build` terminó sin errores; `npm run lint` dio 0 errores y 5 warnings preexistentes. El CI corre lint, build y tests; el PR de la fase 1 quedó en verde (20 de noviembre de 2026). La demo se verificó el 29 de noviembre de 2026: 6 álbumes y 54 medios (48 fotos y 6 videos).",
            ),
            {
              type: "callout",
              value: "54",
              unit: "medios en **6 álbumes** · demo pública con **datos ficticios**, 29 de noviembre de 2026",
            },
          ],
        },
        {
          id: "alcance-de-la-prueba",
          number: "05.3",
          title: "Alcance de la prueba",
          blocks: [
            p(
              "La verificación prueba que el producto compila, pasa los tests y responde en la demo. También prueba que la integración con Drive funciona con un catálogo real de más volumen que la demo. No prueba uso simultáneo, carga ni recuperación ante fallos. No hay observabilidad ni backup. Las pantallas se probaron en computadora, celular y televisión (confirmado por el usuario, 25 de noviembre de 2026). La escala del catálogo real no se publica, igual que su link.",
            ),
            figure({
              caption:
                "El visor a pantalla completa funciona con zoom, rotación y teclado; el mismo producto se mira en computadora, celular y televisión. Los datos son ficticios.",
              image: "/images/vestoria/viewer.webp",
              alt: "Visor de Vestoria a pantalla completa con una foto y controles de zoom y rotación",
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
      title: "Resultado y límites",
      blocks: [
        p(
          "La clienta usa la biblioteca con sus fotos, en un catálogo más grande que la demo; la demo pública muestra el mismo producto con datos ficticios.",
        ),
        p(
          "La estructura de carpetas es el modelo. No hay base de datos ni panel de administración. No hay login obligatorio, backup ni observabilidad. Los videos dependen del límite de 4,5 MB de Vercel. La caché vive en memoria y en Vercel se pierde entre instancias. El catálogo depende de la API de Drive.",
        ),
        p(
          "El proyecto también fue una práctica de relación con una clienta: relevar, explicar lo técnico sin tecnicismos y acompañar después de la entrega. Esa parte no se ve en la demo, pero fue parte del trabajo.",
        ),
      ],
    },
    {
      id: "que-haria-distinto",
      number: "07",
      title: "Qué haría distinto",
      blocks: [
        p(
          "Cambiaría la respuesta de medios a streaming real para no depender del límite de 4,5 MB de Vercel y poder servir videos más grandes. Y no empezaría con texturas pesadas. Las reales de madera, plástico y metal hacían lenta la carga; simularlas con CSS y SVG desde el principio habría ahorrado esa vuelta.",
        ),
        p(
          "El resto lo volvería a hacer igual: Drive como almacenamiento y modelo, sin login obligatorio, con el orden por fecha y una interfaz que se sienta como una biblioteca.",
        ),
      ],
    },
  ],
};

const symphoniac: CaseStudy = {
  slug: "symphoniac",
  index: "03",
  title: "Symphoniac",
  headline: "De un proyecto universitario a una demo funcional",
  tagline: "De un proyecto universitario a una demo funcional.",
  status: "demo",
  statusLabel: "Demo",
  year: "2025–2026",
  context: "Académico",
  role: "Full-stack individual con foco en backend: frontend, API, base, Docker, tests, CI y publicación.",
  image: "/images/symphoniac/productos.webp",
  imageAlt:
    "Catálogo de Symphoniac con filtros, búsqueda y grilla de instrumentos musicales",
  heroCaption: {
    caption:
      "El catálogo resuelve búsqueda, filtro y paginación en una sola vista; los datos son ficticios.",
  },
  repo: "https://github.com/AgusMS7/symphoniac",
  demo: "https://symphoniac-demo.vercel.app",
  sections: [
    {
      id: "de-simple-proyecto-a-demo",
      number: "01",
      title: "De un simple proyecto a una demo funcional",
      blocks: [
        p(
          "Symphoniac nació como proyecto de Laboratorio de Computación 4 (UTN FRM, 2025). La consigna pedía un catálogo de instrumentos con imágenes y una API mínima. Hoy es una demo que se puede recorrer: catálogo con búsqueda, filtros y paginación, detalle con galería, carrito, panel de administración, backend propio y publicación con servicios gratuitos.",
        ),
        p(
          "La pregunta que ordena el caso es cómo se pasa de una entrega que compila a un sistema que se puede usar. No alcanza con que compile: hay que rediseñar la interfaz, construir el backend, integrar lo que ya existía y ponerlo online sin que se caiga.",
        ),
      ],
    },
    {
      id: "punto-de-partida",
      number: "02",
      title: "El punto de partida y la restricción",
      blocks: [],
      subsections: [
        {
          id: "la-consigna",
          number: "02.1",
          title: "La consigna",
          blocks: [
            p(
              "La versión original tenía un diseño simple, típico de una entrega de facultad: catálogo, imágenes y una API con dos consultas. La consigna no pedía login, pagos ni operación real, y la entrega se aprobó con 10. El frontend ya consumía categorías, imágenes y pedidos que esa API mínima no cubría.",
            ),
          ],
        },
        {
          id: "la-restriccion",
          number: "02.2",
          title: "La restricción",
          blocks: [
            p(
              "El proyecto es individual y académico. No hay cliente, usuarios ni presupuesto. El recurso escaso es el tiempo, y el objetivo es que la demo se pueda mostrar y recorrer sin explicación previa. Tampoco se puede vender como tienda real: no hay checkout ni pagos.",
            ),
          ],
        },
        {
          id: "demo-funcional",
          number: "02.3",
          title: "Qué significa “demo funcional”",
          blocks: [
            p(
              "Una demo funcional es el ciclo completo. Tiene que levantar igual en cualquier máquina, responder desde una API propia, mostrar datos en una interfaz con identidad propia y permitir probar el panel sin registrarse. La demo es pública y de solo lectura: se recorre el catálogo, se prueba el panel, pero los cambios quedan en el navegador.",
            ),
          ],
        },
      ],
    },
    {
      id: "decisiones-producto-diseno",
      number: "03",
      title: "Decisiones de producto y diseño",
      blocks: [],
      subsections: [
        {
          id: "rehacer-backend",
          number: "03.1",
          title: "Rehacer el backend sobre lo existente",
          blocks: [
            p(
              "La API original tenía dos consultas y no cubría categorías, imágenes ni pedidos. Podía estirarla con parches o rehacer el backend sobre el frontend que ya existía. **Elegí lo segundo**: Spring Boot, una base relacional y un contrato REST completo. Armé un monorepo con los commits originales. Cuesta más trabajo y deja el backend Express afuera por incompleto. Lo respaldan los 24 endpoints, las 5 tablas y más de 100 tests.",
            ),
          ],
        },
        {
          id: "demo-solo-lectura",
          number: "03.2",
          title: "Una demo de solo lectura",
          blocks: [
            p(
              "La demo es pública y no tiene login. Si el backend aceptara escrituras, cualquiera podría alterar o borrar datos. Podía agregar autenticación, dejar el backend abierto o publicar una demo de solo lectura. **Elegí lo último**: el servidor rechaza los cambios con 405, el navegador guarda carrito, favoritos y edición del panel en `localStorage`, y si el servidor gratuito no despierta el sitio muestra una copia estática. Cuesta que las escrituras no persistan y que el panel sea de demo. Lo prueba el `POST` que responde 405 y el checkout frenado con “No disponible para demo”.",
            ),
            figure({
              caption:
                "El carrito calcula subtotal y envío, pero frena la compra: el límite de la demo está a la vista y no se disimula.",
              image: "/images/symphoniac/carrito.webp",
              alt: "Carrito de Symphoniac con el resumen de compra y el aviso de que el checkout no está disponible en la demo",
              width: 1440,
              height: 900,
            }),
          ],
        },
        {
          id: "rediseno-sistema-propio",
          number: "03.3",
          title: "Un rediseño con sistema propio",
          blocks: [
            p(
              "La interfaz original era simple y no tenía un sistema propio. Podía dejarla, usar una plantilla o rehacerla con un sistema propio. **Elegí la dirección “Escenario”**: fondo nocturno, naranja como única luz de acción, Bricolage Grotesque para display, IBM Plex Mono para metadatos e Inter para el cuerpo; movimiento sutil con `prefers-reduced-motion` y formularios accesibles. Cuesta tiempo y mantenimiento. Lo respalda `docs/design-system.md`, con tokens en `index.css`, 24 primitivas de shadcn y errores de formulario con `aria-describedby` y `role=\"alert\"`.",
            ),
          ],
        },
      ],
    },
    {
      id: "como-esta-armado",
      number: "04",
      title: "Cómo está armado",
      blocks: [],
      subsections: [
        {
          id: "stack-y-criterio",
          number: "04.1",
          title: "Stack y criterio",
          blocks: [
            p(
              "El criterio fue el ciclo completo: probar y publicar la interfaz, la API, la base y el entorno sin depender de una máquina propia ni de un servicio pago. La tabla ordena qué pieza cubre cada parte.",
            ),
            {
              type: "table",
              head: ["Capa", "Pieza", "Qué resuelve"],
              rows: [
                [
                  "UI",
                  "React 19 · TypeScript · Vite 7 · Tailwind v4 · shadcn/ui",
                  "Interfaz tipada, componentes accesibles y build rápido.",
                ],
                [
                  "API",
                  "Spring Boot 4.2 · JPA · Bean Validation",
                  "Contrato REST, persistencia y errores centralizados.",
                ],
                [
                  "Datos",
                  "PostgreSQL 17",
                  "Esquema y seed reproducibles, también para los tests.",
                ],
                [
                  "Calidad",
                  "Vitest · JUnit · Playwright · GitHub Actions",
                  "Tres capas de tests y CI en cada cambio.",
                ],
                [
                  "Entorno",
                  "Docker Compose",
                  "Los tres servicios se levantan igual en cualquier máquina.",
                ],
                [
                  "Publicación",
                  "Vercel · Render · Neon",
                  "Demo pública a costo cero.",
                ],
              ],
            },
          ],
        },
        {
          id: "arquitectura-en-una-vista",
          number: "04.2",
          title: "Arquitectura en una vista",
          blocks: [
            p(
              "El navegador entra por Nginx, que sirve la SPA y proxya `/api` e `/images` al backend en el puerto 3001. El backend habla con PostgreSQL por JPA. En local, `docker compose up -d --build` levanta la base, la API y el frontend. En producción, Vercel sirve el frontend, Render la API y Neon la base.",
            ),
            figure({
              caption:
                "Nginx resuelve la SPA y proxya la API y las imágenes; el backend consulta PostgreSQL. Los tres servicios corren en Docker y se publican por separado.",
              image: "/images/symphoniac/c4-contenedores.svg",
              alt: "C4 de contenedores: el navegador entra por Nginx, que sirve la SPA y proxya la API y las imágenes al backend Spring Boot; el backend consulta PostgreSQL por JPA. En producción: Vercel, Render y Neon.",
              width: 1200,
              height: 720,
            }),
          ],
        },
        {
          id: "publicacion-gratuita",
          number: "04.3",
          title: "Publicación a costo cero con arranque en frío",
          blocks: [
            p(
              "Publicar la demo implicaba pagar hosting o aceptar el plan gratuito. **Elegí Vercel, Render y Neon en sus planes gratuitos**. Cuesta el arranque en frío: Render duerme a los 15 minutos y la primera carga puede demorar. El frontend espera 8 segundos y, si el backend no responde, muestra un snapshot estático; cuando despierta, lo reemplaza solo. Lo respaldan la demo online, la API con 30 instrumentos y 5 categorías, el 405 en `POST` y los tres servicios healthy en Docker.",
            ),
          ],
        },
        {
          id: "complejidad-y-deuda",
          number: "04.4",
          title: "Complejidad aceptada y deuda",
          blocks: [
            p(
              "El monorepo se armó con `git subtree` desde tres repos para conservar 14 commits y sus fechas. El backend Express quedó afuera por incompleto. La deuda que persiste es concreta: la tabla `instrumento` conserva columnas duplicadas (`cantidadVendida` y `cantidadVendidaAlt`) y un campo `imagen` legacy que convive con `product_images`; la documentación del repo todavía describe el deploy como planificado. `npm audit` dio 0 vulnerabilidades el 2026-11-27, como foto de ese día, no como garantía.",
            ),
          ],
        },
      ],
    },
    {
      id: "existe-y-probado",
      number: "05",
      title: "Qué existe y qué está probado",
      blocks: [],
      subsections: [
        {
          id: "estado-del-proyecto",
          number: "05.1",
          title: "Estado del proyecto",
          blocks: [
            {
              type: "table",
              label: "Tabla 2",
              caption:
                "La demo está terminada y publicada; el estado demo no se presenta como producción.",
              head: ["Hecho", "En curso", "Siguiente"],
              rows: [
                [
                  "Rediseño completo, backend Spring Boot con 24 endpoints, 5 tablas, Docker, 129 tests, CI de 3 jobs y demo pública de solo lectura.",
                  "—",
                  "Sin trabajo comprometido: el proyecto queda como demo funcional y se mantiene en planes gratuitos.",
                ],
              ],
            },
          ],
        },
        {
          id: "verificacion",
          number: "05.2",
          title: "Verificación",
          blocks: [
            p(
              "La verificación del 2026-11-28 dejó CI verde en `main` (`8ed91f6`): 129 tests en tres capas (22 backend, 98 frontend, 9 E2E). La demo respondió 200 el 2026-11-30; la API devolvió 30 instrumentos y 5 categorías, y rechazó `POST` con 405. Docker levantó los tres servicios healthy el 2026-11-26.",
            ),
            {
              type: "callout",
              value: "129",
              unit: "tests en tres capas: 22 backend, 98 frontend y 9 E2E; CI en `main`, 28 de noviembre de 2026.",
            },
          ],
        },
        {
          id: "alcance-de-la-prueba",
          number: "05.3",
          title: "Alcance de la prueba",
          blocks: [
            p(
              "La verificación prueba que el proyecto compila, tipa, pasa tests contra PostgreSQL real y se publica. No prueba uso real: no hay usuarios, ni login, ni checkout, ni pedidos. Los datos son ficticios y las fotos son de stock con licencia. El arranque en frío es parte del límite de la demo, declarado desde el principio.",
            ),
          ],
        },
      ],
    },
    {
      id: "que-me-llevo",
      number: "06",
      title: "Qué me llevo y qué haría distinto",
      blocks: [
        p(
          "El rediseño es la parte que más me gusta: comparar la versión original con la actual muestra cuánto cambió mi criterio. También aprendí a integrar piezas que ya existían, a diseñar una base desde cero y a sostener el proyecto con tests y publicación.",
        ),
        p(
          "Si lo hiciera de nuevo, integraría Docker desde el principio. Lo sumé para ampliar el conjunto de herramientas; el efecto es que el proyecto se levanta igual en cualquier máquina, y ese beneficio conviene tenerlo desde el inicio. También planificaría mejor la estructura de la base: las columnas duplicadas y el campo `imagen` legacy vienen de arrastrar un esquema viejo.",
        ),
        p(
          "Hoy Symphoniac queda como demo funcional: se puede recorrer, probar el panel y leer el código.",
        ),
      ],
    },
  ],
};

const sabroso: CaseStudy = {
  slug: "sabroso",
  index: "04",
  title: "Sabroso",
  headline:
    "Sabroso: la operación del restaurante sobre un solo modelo de datos",
  tagline: "La operación del restaurante sobre un solo modelo de datos.",
  status: "closed",
  statusLabel: "Cerrado",
  year: "2025",
  context: "Académico · Equipo",
  role: "Equipo de tres; los tres recorrieron todo el código en algún momento: backend, frontend, modelo de datos, roles, PDFs y pedidos.",
  image: "/images/sabroso/catalog.png",
  imageAlt:
    "Catálogo público de Sabroso con productos elaborados e insumos, y filtros por tipo, categoría y precio",
  heroCaption: {
    caption:
      "El catálogo público reúne productos elaborados e insumos; los filtros acotan por tipo, categoría y precio. Es la entrada del cliente a la misma operación que después ven caja, cocina y administración.",
  },
  repo: "https://github.com/AgusMS7/sabroso",
  sections: [
    {
      id: "un-restaurante-en-piezas-sueltas",
      number: "01",
      title: "Un restaurante que opera en piezas sueltas",
      blocks: [
        p(
          "Son las 12:40 y el salón está lleno. La caja toma un pedido, la cocina recibe otro por un canal distinto, el delivery pregunta por una dirección y el stock vive en una planilla que nadie actualizó. La promoción se avisó por WhatsApp; la factura se arma en otro programa. Cada pieza funciona. La operación sigue partida.",
        ),
        p(
          "Sabroso reúne la operación de un restaurante con sucursales en un mismo modelo: pedidos, cocina, caja, delivery, stock, promociones y facturación, con roles operativos. Cada sucursal conserva su catálogo, su stock y sus reglas. La apuesta es que el pedido, el insumo y el comprobante compartan la misma información.",
        ),
        figure({
          caption:
            "El catálogo público reúne productos elaborados e insumos; los filtros acotan por tipo, categoría y precio. Es la entrada del cliente a la misma operación que después ven caja, cocina y administración.",
          image: "/images/sabroso/catalog.png",
          alt: "Catálogo público de Sabroso con productos elaborados e insumos, y filtros por tipo, categoría y precio",
          width: 1440,
          height: 900,
        }),
      ],
    },
    {
      id: "problema-y-apuesta",
      number: "02",
      title: "El problema y la apuesta",
      blocks: [],
      subsections: [
        {
          id: "la-operacion-separada",
          number: "02.1",
          title: "La operación separada",
          blocks: [
            p(
              "La escena se repite en cada turno. El cajero anota un pedido en el sistema de caja; la cocina lo recibe por otra pantalla o por un mensaje; el delivery se coordina por teléfono; el stock se descuenta en una planilla; la promoción se carga en el canal de turno. Cuando algo se desactualiza, la decisión se toma sin contexto: se produce lo que no se vendió, se promociona lo que no hay o se factura un pedido que ya cambió.",
            ),
            p(
              "El problema no es que falte una pantalla: es que la operación está partida en piezas que no comparten el mismo modelo. El pedido, el stock, la promoción y la factura viven en lugares distintos. La información se duplica, las promociones no llegan a todas las sucursales y la producción se decide sin ver el stock real.",
            ),
            p(
              "Del otro lado, el cliente quiere pedir y recibir lo que pidió. El restaurante quiere cumplir sin reconciliar planillas. Sabroso se ocupa de lo que pasa entre esas dos cosas.",
            ),
          ],
        },
        {
          id: "la-restriccion",
          number: "02.2",
          title: "La restricción",
          blocks: [
            p(
              "Sabroso nació como trabajo final de la Tecnicatura Universitaria en Programación (UTN Facultad Regional Mendoza, 2025). El equipo fue de tres. El dominio fue ficticio: no hubo un cliente real ni datos reales, y el proyecto no se desplegó. La consigna pedía un gestor de restaurantes y un marketplace; el producto resolvió las dos cosas sobre el mismo modelo.",
            ),
            p(
              "La restricción explica el foco: menos pantallas sueltas y más reglas de negocio compartidas. El objetivo era cubrir el ciclo operativo con un modelo de dominio coherente, no operar un restaurante real. Los tres recorrieron todo el código en algún momento: backend, frontend, modelo de datos, roles, PDFs y pedidos. El trabajo en equipo fue parte del aprendizaje: coordinar cambios y comunicar decisiones sobre el mismo repositorio.",
            ),
          ],
        },
        {
          id: "la-tesis",
          number: "02.3",
          title: "La tesis",
          blocks: [
            p(
              "Sabroso es un gestor de restaurantes con múltiples sucursales y un marketplace propio. El marketplace es del restaurante: catálogo, carrito y pedidos de un solo negocio. La tesis es que el pedido, el stock, la promoción y la factura compartan el mismo modelo, y que la sucursal sea una dimensión real del dominio.",
            ),
            p(
              "El punto fuerte del proyecto es la gestión y el modelo de negocio; se respalda en el modelado de la base de datos (25 tablas) y en el sistema de roles (cinco roles operativos).",
            ),
            p(
              "Tres decisiones sostienen el sistema: la sucursal como parte del modelo, el pedido como máquina de estados y el borrado lógico en el catálogo. Cada una tiene una alternativa descartada, un costo aceptado y una prueba.",
            ),
          ],
        },
      ],
    },
    {
      id: "decisiones-producto-modelo",
      number: "03",
      title: "Decisiones de producto y modelo",
      blocks: [],
      subsections: [
        {
          id: "sucursal-como-dimension",
          number: "03.1",
          title: "La sucursal como dimensión real",
          blocks: [
            p(
              "Se podía tratar la sucursal como un filtro sobre un catálogo único. Se descartó porque el restaurante no opera igual en cada local: cambian el stock, las promociones y el contexto de caja. Se modeló como parte de las entidades cuando el proyecto ya estaba avanzado. El costo fue más complejidad en las consultas y en la interfaz; el beneficio, que la operación de cada sucursal quede separada de verdad. Lo respaldan las 25 tablas y las pantallas de sucursales y empresa (28/11/2026).",
            ),
          ],
        },
        {
          id: "pedido-como-maquina-de-estados",
          number: "03.2",
          title: "El pedido como máquina de estados",
          blocks: [
            p(
              "Se podía dejar un campo de estado libre. Se descartó porque permitía saltos inválidos: cobrar un pedido que no se preparó o entregar uno que no se pagó. Se definieron estados y transiciones condicionadas por la forma de pago. El costo es más reglas que mantener; el beneficio, que el flujo no avance por caminos que el negocio no admite. Lo respaldan `docs/domain-flows.md` y la pantalla de pedidos; el video muestra el recorrido.",
            ),
            figure({
              caption:
                "La gestión de pedidos muestra cliente, fecha, forma de pago, total y estado. Las acciones cambian según las reglas del pedido; el flujo no permite saltos que el negocio no admite.",
              image: "/images/sabroso/admin-orders.png",
              alt: "Gestión de pedidos en Sabroso con cliente, fecha, forma de pago, total y estado",
              width: 1600,
              height: 900,
            }),
          ],
        },
        {
          id: "borrado-logico-catalogo",
          number: "03.3",
          title: "Borrado lógico en el catálogo",
          blocks: [
            p(
              "Se podía borrar registros de forma definitiva. Se optó por conservarlos con borrado lógico y una vista para restaurarlos. El costo es filtrar en cada consulta; el beneficio, no perder historial ni romper referencias de pedidos y facturas. Lo respaldan la pantalla de productos eliminados y el ABM del catálogo.",
            ),
            figure({
              caption:
                "Los productos eliminados se conservan y se pueden restaurar. El registro no se pierde: sale de la vista habitual y queda disponible para volver.",
              image: "/images/sabroso/admin-deleted-products.png",
              alt: "Productos eliminados en Sabroso, conservados con la opción de restaurarlos",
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
      title: "Roles y capas de acceso",
      blocks: [
        p(
          "El sistema define cinco roles operativos: administrador, cajero, cocinero, delivery y cliente. Cada rol tiene un nivel de acceso y un conjunto de funciones. Auth0 administra la identidad y el rol; el backend valida el token, extrae los roles y aplica guards de autenticación y de roles; el frontend usa esa información para armar la navegación y proteger las rutas. La sucursal activa se valida con un guard propio, así que el acceso depende del rol y del local en el que se está operando.",
        ),
        p(
          "El administrador ve toda la operación y puede acceder a las funciones de caja, cocina y delivery; cada rol operativo conserva su vista. El cliente accede al catálogo, arma el carrito y elige entrega o retiro; la administración gestiona catálogo, stock, promociones, usuarios y sucursales. Los permisos se definen por función.",
        ),
        figure({
          caption:
            "La cocina ve la cola de pedidos en preparación y los productos a elaborar. Caja y cocina trabajan con su propia vista sobre el mismo pedido; el cliente ve el catálogo, arma el carrito y sigue sus pedidos.",
          image: "/images/sabroso/kitchen.png",
          alt: "Pantalla de cocina en Sabroso con la cola de pedidos en preparación y los productos a elaborar",
          width: 1440,
          height: 900,
        }),
      ],
    },
    {
      id: "como-esta-armado",
      number: "05",
      title: "Cómo está armado",
      blocks: [
        p("El proyecto es un monorepo; estas son las capas:"),
        {
          type: "list",
          items: [
            {
              label: "UI",
              value:
                "React 18 + Vite + TypeScript, con rutas y navegación por rol.",
            },
            {
              label: "API",
              value:
                "NestJS 11, módulos por dominio, autenticación con Auth0 y roles operativos, Swagger.",
            },
            {
              label: "Datos",
              value:
                "PostgreSQL + TypeORM; 25 tablas; catálogo, stock y promociones separados por sucursal.",
            },
            {
              label: "Integraciones",
              value:
                "Auth0 para identidad, MercadoPago para checkout, Cloudinary para imágenes y PDFKit/Puppeteer para comprobantes.",
            },
          ],
        },
        p(
          "El pedido atraviesa estados condicionados por la forma de pago; la caja descuenta stock al confirmar, no al crear el carrito. La factura conserva la forma de pago y el identificador de MercadoPago cuando el pago es virtual, y genera el comprobante en PDF.",
        ),
      ],
    },
    {
      id: "resultado-y-limites",
      number: "06",
      title: "Resultado y límites",
      blocks: [],
      subsections: [
        {
          id: "que-funciona",
          number: "06.1",
          title: "Qué funciona",
          blocks: [
            p(
              "Funciona el ciclo operativo: catálogo y carrito, pedidos con estados, cocina, caja, delivery, stock de insumos, producción, promociones, facturación con PDF, roles y borrado lógico.",
            ),
          ],
        },
        {
          id: "verificacion",
          number: "06.2",
          title: "Verificación",
          blocks: [
            p(
              "El build de backend y frontend pasa; el type-check de los dos paquetes da 0 errores (29 de noviembre de 2026). El CI corre build, lint y type-check en cada push a `main` y en cada pull request. No hay una suite de tests automatizada: la prueba pública es el recorrido del video y las capturas. El video y las 24 capturas usan datos ficticios.",
            ),
          ],
        },
        {
          id: "por-que-no-hay-demo",
          number: "06.3",
          title: "Por qué no hay demo",
          blocks: [
            p(
              "No es deployable como demo pública: el modelo de negocio necesita Auth0, MercadoPago, Cloudinary, datos operativos de varias sucursales y roles reales. Montarlo como demo implicaría simular esa operación y exponer integraciones que no aportan a una prueba pública. A eso se suma el enfoque: el valor está en la gestión y el modelo de negocio; una demo mostraría pantallas y dejaría fuera la lógica que las sostiene. Por eso se muestra con el video, las capturas y el repo.",
            ),
            {
              type: "video",
              src: "https://www.youtube-nocookie.com/embed/dNgjCC4dHQc",
              title:
                "Presentación final de Sabroso: recorrido de la operación del restaurante",
              caption:
                "Presentación final del proyecto. El recorrido usa datos ficticios.",
            },
          ],
        },
        {
          id: "fuera-de-alcance",
          number: "06.4",
          title: "Fuera de alcance",
          blocks: [
            p(
              "Quedan fuera una app móvil, la logística de un marketplace de vendedores independientes y las notificaciones en tiempo real. Auth0 y MercadoPago son integraciones de alcance, no un servicio en producción.",
            ),
          ],
        },
      ],
    },
    {
      id: "que-haria-distinto",
      number: "07",
      title: "Qué haría distinto",
      blocks: [
        p(
          "Si lo retomara, cambiaría cuatro cosas: tests desde el inicio, migraciones versionadas, permisos definidos desde el arranque y la sucursal modelada desde el inicio. También cambiaría el diseño de la interfaz. La integración multi-sucursal tardía fue lo más difícil: hubo que reacomodar el modelo con el sistema funcionando.",
        ),
      ],
    },
  ],
};

const caseStudies: Partial<Record<CaseSlug, CaseStudy>> = {
  groasis,
  vestoria,
  symphoniac,
  sabroso,
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug as CaseSlug];
}
