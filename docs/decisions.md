# Decisiones

Registro de las decisiones vigentes del proyecto, con su contexto y sus
consecuencias. No es un historial: cuando una decisión se reemplaza, la entrada
se actualiza y queda solo la vigente.

## Formato

```md
## AAAA-MM-DD — Título

**Estado:** aceptada
**Contexto:** qué problema había.
**Decisión:** qué se eligió.
**Consecuencias:** qué implica.
```

## 2026-12-15 — Stack: Next.js y estilos propios

**Estado:** aceptada
**Contexto:** el sitio necesita páginas con buen SEO, casos de estudio con
URL propia y un sistema visual controlado al detalle. Los tokens del sistema
de diseño ya definían colores, tipografías y espaciados.
**Decisión:** Next.js 16 (App Router), React 19, TypeScript, npm y despliegue
en Vercel. Los estilos son CSS propio con tokens en `app/globals.css`, sin
framework utilitario.
**Consecuencias:** build con App Router y CI con Node 24; cada patrón visual
nuevo requiere primero su token o componente en `DESIGN.md`.

## 2026-11-29 — Sistema de diseño Q

**Estado:** aceptada
**Contexto:** el sistema visual combina estructura editorial, paleta oscura y
tipografía grotesca, con reglas estrictas de uso.
**Decisión:** Q como contrato visual: fondo near-black, cyan solo para
énfasis, foco y estado, Space Grotesk para la voz e IBM Plex Mono para el
sistema, bordes de 1px, sin radios, sombras ni gradientes decorativos.
**Consecuencias:** `DESIGN.md` es la fuente de verdad visual; cualquier patrón
nuevo se documenta ahí y se prueba en 360/480/768/1440.

## 2026-11-29 — Documentación del proyecto

**Estado:** aceptada
**Contexto:** el desarrollo necesita orden sin duplicar información entre
README, documentos internos y casos.
**Decisión:** dos contratos (`DESIGN.md`, `AGENTS.md`), documentos vivos en
`docs/` (`roadmap`, `content`, `qa`, `decisions` y los casos en Markdown) y
`README.md` como puerta de entrada pública.
**Consecuencias:** cada dato tiene un solo hogar; el roadmap marca el estado,
QA define la verificación y el README enlaza en lugar de repetir.

## 2026-11-29 — Vestoria: clienta real + demo pública

**Estado:** aceptada
**Contexto:** Vestoria es un proyecto para una clienta real y eso es una
credencial. Hay una demo pública con datos ficticios que sirve como prueba;
los datos internos no son públicos.
**Decisión:** mencionar que hay una clienta real y linkear la demo pública con
datos ficticios. No mostrar nombre de la clienta, datos reales, métricas
internas, capturas del panel real ni enlazar el repo del producto.
**Consecuencias:** el caso se cuenta desde el rol, las decisiones y el
aprendizaje; la demo es la prueba visible y la clienta real es la credencial,
sin exponer su identidad.

## 2026-11-29 — Flujo Git

**Estado:** aceptada
**Contexto:** el desarrollo continúa fase por fase, con revisión antes de cada
publicación.
**Decisión:** trabajo en una rama por fase o tarea, creada desde `main`; PR con
revisión y CI en verde; el merge a `main` lo ejecuta el usuario.
**Consecuencias:** `main` solo cambia por merge de PR; ningún cambio llega a
producción sin revisión.

## Decisiones abiertas

- **Dominio final:** se define entre un dominio propio y el alias temporal
  actual. Mientras tanto, la URL canónica se configura con
  `NEXT_PUBLIC_SITE_URL`.
- **Analytics:** sin analytics, Vercel Analytics o una opción privacy-first.
