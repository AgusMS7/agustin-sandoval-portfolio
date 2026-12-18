# Roadmap — Portfolio

Este archivo es la fuente de verdad del estado del proyecto: describe cómo está
el sitio hoy y qué queda por hacer, en una fase por vez. El diseño vive en
`DESIGN.md`; el contenido, en `docs/content.md`; la verificación, en
`docs/qa.md`; las decisiones, en `docs/decisions.md`.

## Estado actual

- **Sitio bilingüe (español e inglés)** con next-intl: home con scrollytelling
  (hero con pantalla de carga, presentación, proyectos, experiencia y
  formación, sobre mí y contacto), cuatro casos de estudio con página propia y
  vista modal, y terminal de contacto con Web3Forms y hCaptcha.
- **Casos publicados:** Groasis (en desarrollo), Vestoria (demo con datos
  ficticios y clienta real detrás), Symphoniac (demo) y Sabroso (cerrado). RST
  · Hospital Militar se enlaza como experiencia en producción, sin página de
  caso en este sitio.
- **CV descargable** en español e inglés, en `public/cv/`.
- **Documentación pública en el repo:** este roadmap, `docs/content.md`,
  `docs/qa.md`, `docs/decisions.md`, los casos en Markdown (`docs/groasis.md`,
  `docs/vestoria.md`, `docs/symphoniac.md`, `docs/sabroso.md`) y el copy de la
  sección personal (`docs/about.md`).
- **Repo:** https://github.com/AgusMS7/agustin-sandoval-portfolio — `main`
  incluye la home definitiva. La versión en inglés está implementada en la rama
  `feat/hito-7-ingles`, pendiente de revisión y merge.
- **Preview:** https://agustin-sandoval-portfolio.vercel.app/ — versión previa
  a la home definitiva y a la versión en inglés.
- **Pendiente de definición:** dominio final (`NEXT_PUBLIC_SITE_URL`) y
  analytics.

## Estados

- `[ ]` pendiente
- `[x]` hecho

## Fase 0 — Fundación

**Objetivo:** base publicable y verificable, sin datos sensibles.

- [x] Scaffold Next.js 16 + TypeScript + npm.
- [x] Sistema de diseño Q (`DESIGN.md`) y estilos propios sin framework
      utilitario.
- [x] CI de lint, typecheck, build y tests en cada PR.
- [x] QA visual en 360/480/768/1440.
- [x] Sistema de documentación (`docs/` + `AGENTS.md` + `README.md`).
- [x] Regla de privacidad de Vestoria: clienta real mencionada, demo pública
      con datos ficticios, sin datos del cliente.
- [x] Repo público y preview en Vercel.
- [x] Configuración solo por nombres de variable en `.env.example`; sin
      secretos versionados.

**Salida:** sitio base publicable, verificable y sin datos sensibles.

## Fase 1 — Contenido y arquitectura de información

**Objetivo:** mapa de rutas, modelo de proyecto e inventario de links cerrados
antes de implementar páginas.

- [x] `docs/content.md` con mapa de rutas, modelo de proyecto y reglas de
      privacidad.
- [x] Inventario de links públicos por proyecto (demo, repo, video o sitio en
      producción, según el caso).

**Salida:** contenido y rutas definidos, sin dudas de privacidad.

## Fase 2 — Home definitiva y diseño

**Objetivo:** home contra `DESIGN.md`, plantilla de caso, navegación
desktop/mobile, metadata base y proof strip.

- [x] Estructura final de secciones (hero, presentación, proyectos,
      experiencia, sobre mí, contacto).
- [x] Navegación desktop/mobile con índice y selector de idioma.
- [x] Metadata base por página, con canonical y alternates por idioma.
- [x] Proof strip y links de proyectos según el inventario.
- [x] Pantallas de carga con compuerta de animación del hero y soporte de
      `prefers-reduced-motion`.
- [x] QA 360/480/768/1440 y `npm run check` en verde.

**Salida:** home final sin overflow horizontal, reveals funcionando y sin
datos sensibles. `main` la incluye mergeada.

## Fase 3 — Casos de estudio

**Objetivo:** una página por proyecto, con problema, decisiones y evidencia
verificable.

- [x] Groasis: experiencia pública, decisiones de producto y aislamiento
      multi-tenant; marcado en desarrollo, sin demo.
- [x] Vestoria: biblioteca sobre Drive, clienta real y demo pública con datos
      ficticios.
- [x] Symphoniac: demo funcional de solo lectura, publicada con servicios
      gratuitos.
- [x] Sabroso: gestor con sucursales hecho en equipo, sin demo desplegada; la
      prueba es el video, las capturas y el repo.
- [x] RST · Hospital Militar: enlace al turnero en producción desde la home,
      sin página de caso.
- [x] Cada caso con su versión en inglés y su documento en Markdown en
      `docs/`.

**Salida:** cuatro casos completos enlazados desde la home, más la experiencia
de RST enlazada en externo.

## Fase 4 — Sobre mí y CV

**Objetivo:** contar el perfil y ofrecer el CV para descargar.

- [x] Sección «Sobre mí» en la home, con bloques y preguntas desplegables
      (copy en `docs/about.md`).
- [x] Sección «Experiencia y formación» con el recorrido en línea de tiempo.
- [x] CV en PDF en español e inglés (`public/cv/`), listo para imprimir.

**Salida:** perfil y CV disponibles desde el sitio, sin datos sensibles. No se
construyó una página `/cv`: el CV se descarga como PDF.

## Fase 5 — SEO, performance y accesibilidad

**Objetivo:** que el sitio se encuentre, cargue bien y se pueda usar con
teclado.

- [x] Metadata por página con canonical y alternates por idioma.
- [x] Open Graph y tarjetas de Twitter con título y descripción.
- [x] `robots.txt`, `sitemap.xml` y página 404. El sitemap incluye la home;
      las rutas de casos se descubren por los enlaces internos.
- [x] Foco visible, navegación por teclado, jerarquía de encabezados y
      contraste según `docs/qa.md`.
- [x] `prefers-reduced-motion` respetado en animaciones y loader.
- [x] Suite E2E con control de accesibilidad (axe) sobre violaciones serias y
      críticas; Lighthouse como reporte, sin gate.
- [x] Imagen para Open Graph/Twitter.
- [x] Datos estructurados (JSON-LD).

**Salida:** sitio encontrable y operable con teclado, con la imagen social y
los datos estructurados implementados; la validación externa queda pendiente
para después del deploy.

## Fase 6 — Deploy y dominio

**Objetivo:** pasar del preview a producción con dominio propio.

- [x] Preview en Vercel y variables de entorno base (`NEXT_PUBLIC_SITE_URL`,
      `NEXT_PUBLIC_WEB3FORMS_KEY`).
- [x] Verificación de secretos y datos de clientes en lo versionado.
- [ ] Dominio final: registro o baja del alias temporal, con
      `NEXT_PUBLIC_SITE_URL` apuntando al dominio elegido.
- [ ] DNS, SSL y redirects del dominio final.
- [ ] Definir analytics (ninguno, Vercel o una opción privacy-first).

**Salida:** sitio en producción bajo dominio propio, con variables configuradas
y monitoreo básico definido.

## Fase 7 — Inglés

**Objetivo:** versión inglesa completa sin duplicar mantenimiento.

- [x] Arquitectura i18n con rutas simétricas `/es` y `/en`, detección de
      idioma y redirects de URLs sin idioma.
- [x] Diccionario de interfaz (`messages/es.json`, `messages/en.json`) y
      contenido localizado (casos, sobre mí y recorrido en módulos `*.en.ts`).
- [x] Los cuatro casos traducidos, con metadata y alternates por idioma.
- [x] Selector de idioma en el encabezado.
- [ ] Merge de la rama `feat/hito-7-ingles` a `main`, a cargo del usuario.

**Salida:** versión inglesa completa en `main`, con paridad de contenido
respecto del español.

## Fase 8 — Mantenimiento

- [ ] Revisión periódica de links externos (demos, repos, video y turnero).
- [ ] Actualización de dependencias y del conteo de evidencia de cada caso.
- [ ] Revisión de contenido y métricas publicadas contra su fuente.
- [ ] Revisión de seguridad y de datos sensibles en lo versionado.

## Reglas de avance

- Una fase por vez; no se abre la siguiente sin cerrar la anterior.
- Este archivo se actualiza al cerrar cada fase con el estado resultante, no
  con el historial de trabajo.
- Un cambio de alcance se registra en `docs/decisions.md`.
- Git: rama por fase o tarea, PR, revisión y merge del usuario.
- Nada de datos reales de clientes, en ninguna fase.
