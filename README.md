# Agustín Sandoval — Portfolio

> Portfolio personal bilingüe (español e inglés) de Agustín Sandoval,
> desarrollador full-stack. Reúne cuatro casos de estudio con página propia,
> una experiencia de pasantía en producción y el recorrido profesional, con
> demo, repo o video como prueba de cada proyecto.

[![CI](https://github.com/AgusMS7/agustin-sandoval-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/AgusMS7/agustin-sandoval-portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

**[Ver el preview](https://agustin-sandoval-portfolio.vercel.app/)** ·
**[Contacto](#autor-y-licencia)**

![Home en español: titular «Que parezca simple. Que funcione en serio.», navegación superior y botón de acceso a proyectos](docs/screenshots/home-es.png)

El preview de Vercel se publicó en una etapa temprana del sitio y puede no
reflejar el código actual. La forma de ver el estado actual del código es
correr el proyecto en local, como se muestra a continuación.

## Empezar

Requisitos: Node.js 22.22.2 o superior (el repo fija 24 en `.nvmrc` y en CI) y
npm.

```bash
npm ci
cp .env.example .env.local   # en Windows: Copy-Item .env.example .env.local
npm run dev
```

Abrir `http://localhost:3000`: la raíz redirige al idioma preferido y, por
defecto, a `/es`. Ejemplos de rutas:

- Home en español: `http://localhost:3000/es`
- Home en inglés: `http://localhost:3000/en`
- Caso Groasis: `http://localhost:3000/es/proyectos/groasis`
- Mismo caso en inglés: `http://localhost:3000/en/projects/groasis`

Las URLs viejas sin idioma también funcionan: `/proyectos/<slug>` redirige a su
par en español (`/es/proyectos/<slug>`).

El formulario de contacto necesita `NEXT_PUBLIC_WEB3FORMS_KEY` en `.env.local`
para poder enviar (ver [Configuración](#configuración)). Sin esa clave, el
resto del sitio funciona y el envío muestra error.

## Por qué existe

Un portfolio cumple una función distinta a un CV: mostrar trabajo real, con sus
decisiones y sus límites, en vez de enumerar responsabilidades. Este sitio
presenta cada proyecto como un caso con contexto, problema, decisiones con
costo y evidencia enlazada (demo pública con datos ficticios, repo o video),
para que quien evalúa pueda verificar en minutos en lugar de confiar en una
descripción.

## Para quién es

Para quien evalúa perfiles de desarrollo full-stack: empleadores, clientes
potenciales y otros desarrolladores que revisan el código. La home se puede
leer sin conocimientos técnicos; el detalle de implementación está en los
casos, en el código y en la documentación del repo.

## Qué incluye

- **Home con scrollytelling:** hero con pantalla de carga, presentación,
  proyectos, experiencia y formación, sobre mí y contacto, con animaciones al
  desplazar y respeto por `prefers-reduced-motion`.
- **Bilingüe simétrico:** rutas `/es` y `/en`, con textos de interfaz en
  `messages/` y contenido localizado en `content/` (incluidos los cuatro casos
  en ambos idiomas) y selector de idioma en el encabezado.
- **Cuatro casos de estudio** con página propia y vista modal sin recargar la
  home: Groasis, Vestoria, Symphoniac y Sabroso. El texto de cada caso también
  vive en Markdown en `docs/` (ver [Documentación](#documentación)).
- **RST · Hospital Militar** como experiencia en producción: enlaza al turnero
  público, sin página de caso en este sitio.
- **Terminal de contacto:** formulario con validación, límite de 300 caracteres
  para el mensaje y protección hCaptcha invisible, con envío vía Web3Forms.
- **CV descargable** en español e inglés, en `public/cv/`.
- **SEO base:** metadatos por página, `robots.txt` y `sitemap.xml` generados
  desde `app/robots.ts` y `app/sitemap.ts`.

## Capturas

Capturas de escritorio (1440 × 900), tomadas de la home y de un caso ya
cargados, con `prefers-reduced-motion` para que cada sección se vea completa y
sin animación en curso. El sitio no muestra datos de clientes; la única
dirección visible es el email de contacto público.

### Home (español)

![Home en español: titular «Que parezca simple. Que funcione en serio.», navegación superior y botón de acceso a proyectos](docs/screenshots/home-es.png)

### Proyectos

![Sección de proyectos: primera tarjeta con imagen del proyecto, descripción, stack y enlace al caso](docs/screenshots/proyectos.png)

### Experiencia y formación

![Sección de experiencia y formación: línea de tiempo con los primeros hitos del recorrido profesional y educativo](docs/screenshots/experiencia.png)

### Sobre mí

![Sección «Sobre mí»: bloque «Quién soy» con el texto principal y las preguntas desplegables](docs/screenshots/sobre-mi.png)

### Contacto

![Terminal de contacto: campos de nombre, email, asunto y mensaje con el contador 0/300, botón de envío y accesos del pie de página](docs/screenshots/contacto.png)

### Caso de estudio

![Página del caso Groasis: portada con el título del proyecto y la primera sección del caso](docs/screenshots/caso-groasis.png)

### Home (inglés)

![Home en inglés: titular «Make it look simple. Make it actually work.» y navegación en inglés](docs/screenshots/home-en.png)

## Proyectos presentados

| Proyecto | Estado en el sitio | Caso | Prueba pública |
|---|---|---|---|
| Groasis | En desarrollo | [docs/groasis.md](docs/groasis.md) | [Repo](https://github.com/AgusMS7/groasis-gestion-negocio) |
| Vestoria | Demo | [docs/vestoria.md](docs/vestoria.md) | [Demo con datos ficticios](https://vestoria-demo.vercel.app) |
| Symphoniac | Demo | [docs/symphoniac.md](docs/symphoniac.md) | [Demo](https://symphoniac-demo.vercel.app) · [Repo](https://github.com/AgusMS7/symphoniac) · [API](https://symphoniac-api.onrender.com/) |
| Sabroso | Cerrado | [docs/sabroso.md](docs/sabroso.md) | [Repo](https://github.com/AgusMS7/sabroso) · [Video](https://www.youtube.com/watch?v=dNgjCC4dHQc) |
| RST · Hospital Militar | En producción | — (externo) | [Turnero](https://hospital-militar.fullsalud.com.ar/) |

Groasis es un producto propio en construcción, todavía sin demo. Vestoria se
presenta con su demo pública de datos ficticios: es trabajo para una clienta
real y no se publican su nombre, sus datos, métricas internas ni capturas de su
panel. Sabroso es un trabajo final en equipo de tres personas y no tiene demo
desplegada. El detalle de cada caso está en su documento de `docs/`.

## Cómo está construido

| Capa | Tecnología | Rol |
|---|---|---|
| Framework | Next.js 16.4.6 (App Router) + React 19.3.0 | Rutas, layout y renderizado del sitio |
| Lenguaje | TypeScript | Tipado de componentes, contenido y tests |
| Internacionalización | next-intl 4.17.4 | Rutas `/es` y `/en`, detección de idioma y mensajes |
| Animación | GSAP 3.15.1 | Reveals al desplazar, loader y movimiento de la home |
| Estilos | CSS propio con tokens (`app/globals.css`) | Sistema de diseño Q documentado en `DESIGN.md`; sin framework utilitario |
| Iconografía | lucide-react 1.84.0 | Iconos de interfaz |
| Contacto | Web3Forms + hCaptcha | Envío del formulario desde el navegador, con token de captcha |
| Tests | Vitest 5 + Playwright 1.66 + axe | Unitarios, E2E de comportamiento y accesibilidad |
| CI / deploy | GitHub Actions + Vercel | Verificación en cada PR y publicación del preview |

Decisiones que ordenan el código:

- **El contenido es data pura.** Los casos se definen como datos en
  `content/cases.ts` (y su par en inglés) y la home lee proyectos, recorrido y
  sobre mí desde `content/site.ts`; el índice de cada caso se deriva de sus
  secciones, sin listas paralelas que puedan desincronizarse.
- **Cada idioma tiene su módulo.** `messages/es.json` y `messages/en.json`
  cubren la interfaz; `content/*.en.ts` y `content/cases/*.en.ts` cubren el
  contenido largo. Agregar un idioma implica un par de archivos por capa, no
  tocar componentes.
- **Los casos abren como modal interceptado** sobre la home
  (`app/[locale]/@modal/`), con URL propia indexable y vuelta atrás sin
  recargar.
- **El movimiento tiene una compuerta:** ninguna animación del hero corre hasta
  que la pantalla de carga desaparece, y con `prefers-reduced-motion` el sitio
  se presenta estático y completo.
- **Estilos con tokens propios:** el reset y las clases viven en
  `app/globals.css` junto con los tokens de `DESIGN.md`. Un patrón visual
  nuevo requiere primero su token o componente documentado.

## Configuración

Copiar `.env.example` a `.env.local`. Solo se usan estas variables:

| Variable | Requerida | Default | Propósito |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | No | `https://agustinsandoval.is-a.dev` | URL canónica para metadatos, `robots.txt` y `sitemap.xml` |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Sí, para enviar el formulario | — | Clave pública de Web3Forms; sin ella, el envío falla con error visible |

No hay secretos en el repo: `.env.local` está ignorado por Git. La clave de
sitio de hCaptcha es pública por diseño y vive en el código del formulario.

## Calidad

```bash
npm run dev          # desarrollo en http://localhost:3000
npm run build        # build de producción
npm run start        # servir el build
npm run lint         # ESLint
npm run typecheck    # TypeScript sin emitir
npm run check        # lint + typecheck + build
npm run test         # unitarios (Vitest, tests/unit/)
npm run test:e2e     # E2E + axe (Playwright, tests/e2e/)
```

El CI de GitHub Actions (`.github/workflows/ci.yml`) corre en cada pull request
y en cada push a `main`, con Node 24: instala con `npm ci`, pasa lint, tipos,
build y tests unitarios, y después la suite E2E con Chromium, WebKit y un
perfil móvil. La suite de escenario incluye un control de accesibilidad con axe
sobre violaciones serias y críticas. Para correr los E2E contra un servidor ya
levantado, se puede definir `PLAYWRIGHT_BASE_URL`; sin la variable, Playwright
levanta el build en el puerto 3100.

## Estado y límites

- **En desarrollo activo.** La home, los casos, el sobre mí, el contacto y la
  versión en inglés están implementados; el cierre de publicación (dominio
  final, SEO completo y revisión final) está en curso y se sigue en
  `docs/roadmap.md`.
- **Dominio pendiente.** La URL por defecto es de reserva; el dominio final se
  define en `docs/decisions.md` y se configura con `NEXT_PUBLIC_SITE_URL`.
- **El sitemap incluye solo la home.** Las rutas de casos se descubren desde
  los enlaces internos de la home.
- **El formulario depende de servicios externos.** Sin `NEXT_PUBLIC_WEB3FORMS_KEY`
  o sin resolver el captcha, el mensaje no se envía y la interfaz lo informa.
## Estructura

```text
app/[locale]/   rutas por idioma: home, casos (página y modal), layout, 404
app/            globals.css, robots.ts, sitemap.ts, iconos
components/     UI de la home, los casos, el loader y la terminal de contacto
content/        datos del sitio; contenido en inglés en los pares *.en.ts
i18n/           configuración de next-intl (rutas y locales)
messages/       textos de interfaz es/en
lib/            utilidades (scroll)
public/         imágenes por proyecto, CV en PDF, marca e iconos
tests/          unitarios (Vitest) y E2E + axe (Playwright)
docs/           roadmap, contenido, QA, decisiones, casos en Markdown y capturas
DESIGN.md       sistema de diseño Q: contrato visual del sitio
AGENTS.md       reglas para trabajar en este repo
LICENSE         licencia MIT del código
```

## Documentación

- [Sistema de diseño](DESIGN.md) — `DESIGN.md`: tokens, tipografía, layout y
  componentes. Manda sobre el código.
- [Roadmap](docs/roadmap.md) — `docs/roadmap.md`: fases, estado y criterios de
  salida.
- [Contenido](docs/content.md) — `docs/content.md`: mapa de rutas, modelo de
  proyecto y reglas de privacidad.
- [QA y release](docs/qa.md) — `docs/qa.md`: definición de hecho, matriz visual
  y checklist de publicación.
- [Decisiones](docs/decisions.md) — `docs/decisions.md`: decisiones con su
  contexto y consecuencias.
- Casos de estudio en Markdown: [Groasis](docs/groasis.md) ·
  [Vestoria](docs/vestoria.md) · [Symphoniac](docs/symphoniac.md) ·
  [Sabroso](docs/sabroso.md). El detalle técnico de cada producto vive en su
  propio repo, enlazado al final de cada caso.
- [Sobre mí](docs/about.md) — `docs/about.md`: copy de la sección personal de
  la home.

## Autor y licencia

Desarrollado por **Agustín Sandoval**, desarrollador full-stack en Mendoza,
Argentina. Bajo licencia [MIT](LICENSE), con el aviso de copyright incluido.
Cada proyecto presentado en los casos se rige por las condiciones de su propio
repo.

**Contacto:** [agustin.matias.sandoval@gmail.com](mailto:agustin.matias.sandoval@gmail.com) ·
[GitHub](https://github.com/AgusMS7) ·
[LinkedIn](https://www.linkedin.com/in/agustin-sandoval7/)
