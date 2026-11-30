# Decisiones

Registro corto de decisiones con contexto y consecuencias. No es un changelog.

## Formato

```md
## AAAA-MM-DD — Título

**Estado:** propuesta / aceptada / reemplazada / descartada
**Contexto:** qué problema había.
**Decisión:** qué se eligió.
**Alternativas:** qué se descartó y por qué.
**Consecuencias:** qué implica.
```

## 2026-11-29 — Stack del portfolio

**Estado:** aceptada  
**Contexto:** el portfolio necesita páginas estáticas, buen SEO, deploy simple y margen para casos de estudio.  
**Decisión:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, npm y Vercel.  
**Alternativas:** Astro (menos ecosistema React para el perfil full-stack), Vite SPA (peor SEO), WordPress (innecesario).  
**Consecuencias:** build estático, App Router, CI con Node 22.13+, deploy en Vercel.

## 2026-11-29 — Sistema de diseño Q

**Estado:** aceptada  
**Contexto:** había 17 direcciones visuales y la Q combinaba la estructura de A, la paleta de O y la tipografía de D.  
**Decisión:** usar Q como contrato visual: near-black, cyan, Space Grotesk + IBM Plex Mono, bordes de 1px, sin radios ni sombras.  
**Alternativas:** seguir explorando previews; mezclar más direcciones; usar una plantilla.  
**Consecuencias:** `DESIGN.md` es la fuente de verdad; cualquier patrón nuevo se documenta y se prueba en 360/480/768/1440.

## 2026-11-29 — Documentación del proyecto

**Estado:** aceptada  
**Contexto:** el desarrollo necesita orden sin duplicar información.  
**Decisión:** 2 contratos (`DESIGN.md`, `AGENTS.md`) + 4 documentos vivos (`docs/roadmap.md`, `docs/content.md`, `docs/qa.md`, `docs/decisions.md`) + `README.md` como entrada.  
**Alternativas:** un único documento monolítico; documentación solo en `_portfolio/`; Issues sin docs.  
**Consecuencias:** cada dato tiene un hogar; el roadmap manda el avance; QA y contenido se referencian, no se copian.

## 2026-11-29 — Vestoria: clienta real + demo pública

**Estado:** aceptada  
**Contexto:** Vestoria es un proyecto para una clienta real y eso es una credencial. Hay una demo pública con datos ficticios que sirve como prueba; los datos internos no son públicos.  
**Decisión:** mencionar que hay una clienta real y linkear la demo pública con datos ficticios. No mostrar nombre de la clienta, datos reales, métricas internas ni capturas del panel real.  
**Alternativas:** no mostrar demo; omitir el proyecto; contar solo el stack.  
**Consecuencias:** el caso se cuenta desde el rol, las decisiones y el aprendizaje; la demo es la prueba visible y el cliente real es la credencial.

## 2026-11-29 — Bootstrap del repo

**Estado:** aceptada  
**Contexto:** el proyecto se creó sin Git y hay que publicarlo.  
**Decisión:** commit inicial en `main` para crear la base; a partir de ahí, rama por fase/tarea, PR y merge del usuario.  
**Alternativas:** empezar con `main` vacío y PR inicial (más ceremonia para un bootstrap).  
**Consecuencias:** el repo queda visible desde el primer push; las próximas tareas no van directo a `main`.

## Decisiones abiertas

- Dominio final: `agustinsandoval.dev` vs. `.com`.
- `is-a.dev` como alias temporal.
- Analytics: sin analytics, Vercel Analytics o alternativa privacy-first.
- Inglés: fase 7 o después del primer deploy.
- Orden final de los casos de estudio.
