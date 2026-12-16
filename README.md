# Agustín Sandoval — Portfolio

Portfolio personal de desarrollo full-stack. Reúne sistemas en producción, producto propio, demos y trabajo en equipo, con el foco en cómo se piensa y se construye cada solución.

**Estado:** en desarrollo. La home con scrollytelling, los casos de estudio y la terminal de contacto están implementados; falta la pasada visual fina y el cierre de publicación.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- GSAP + ScrollTrigger
- CSS propio con tokens (sin framework utilitario; ver `DESIGN.md`)
- npm
- Vercel

## Empezar

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Variables de entorno: copiar `.env.example` a `.env.local` y ajustar `NEXT_PUBLIC_SITE_URL` si hace falta.

## Scripts

```bash
npm run dev        # desarrollo
npm run build      # build de producción
npm run start      # servir el build
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run check      # lint + typecheck + build
```

## Estructura

```text
app/          rutas, layout y estilos globales
components/   componentes de UI
content/      datos del portfolio
docs/         roadmap, contenido, QA y decisiones
DESIGN.md     sistema de diseño
AGENTS.md     reglas para agentes
```

## Diseño

El sistema visual está documentado en [`DESIGN.md`](DESIGN.md): tokens, tipografía, layout, componentes y reglas de uso. No se agregan colores, radios, sombras ni tipografías por fuera de ese contrato.

## Documentación

- [`docs/roadmap.md`](docs/roadmap.md) — fases, estado y criterios de salida.
- [`docs/content.md`](docs/content.md) — arquitectura de información, contenido y privacidad.
- [`docs/qa.md`](docs/qa.md) — Definition of Done, matriz visual y release.
- [`docs/decisions.md`](docs/decisions.md) — decisiones y consecuencias.

## Contenido

Los casos de estudio se construyen con evidencia verificable. No se publican datos de clientes, nombres, métricas internas ni capturas privadas.

Vestoria se presenta como proyecto para una clienta real. Se linkea la demo pública con datos ficticios; no se publican nombre, datos reales, métricas internas ni capturas del panel real.

## Deploy

Pensado para Vercel. Antes de publicar:

```bash
npm run check
```

Configurar `NEXT_PUBLIC_SITE_URL` con el dominio final.

## Contacto

- Email: agustin.matias.sandoval@gmail.com
- GitHub: https://github.com/AgusMS7
- LinkedIn: https://www.linkedin.com/in/agustin-sandoval7/
