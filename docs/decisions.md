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

**Estado:** aceptada en parte — reemplazada el 2026-12-15 (sin Tailwind, ver entrada siguiente)  
**Contexto:** el portfolio necesita páginas estáticas, buen SEO, deploy simple y margen para casos de estudio.  
**Decisión:** Next.js 16 App Router, React 19, TypeScript, Tailwind v4, npm y Vercel.  
**Alternativas:** Astro (menos ecosistema React para el perfil full-stack), Vite SPA (peor SEO), WordPress (innecesario).  
**Consecuencias:** build estático, App Router, CI con Node 22.13+, deploy en Vercel.

## 2026-12-15 — Fuera Tailwind: reset propio

**Estado:** aceptada  
**Contexto:** el sitio usa tokens y CSS propio; el loader de Tailwind no aportaba y el reset de Preflight duplicaba el del sistema.  
**Decisión:** retirar Tailwind. El reset vive en `app/globals.css` y el build no usa ningún framework utilitario.  
**Alternativas:** mantener Tailwind solo como reset (dependencia sin uso real).  
**Consecuencias:** una dependencia menos; cualquier clase utilitaria nueva requiere token o patrón en `DESIGN.md`.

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

## 2026-11-30 — Fase 0 cerrada: preview en Vercel

**Estado:** aceptada  
**Contexto:** la Fase 0 tenía dos pendientes: preview en Vercel y verificación final de secretos/datos de clientes. El portfolio ya estaba desplegado por el usuario.  
**Decisión:** cerrar la Fase 0 con el preview en Vercel y la verificación de archivos versionados. `npm run check` verde (lint, typecheck y build); sin secretos ni datos de clientes en el contenido versionado.  
**Alternativas:** esperar a la Fase 1 o al deploy final; no aportaba y dejaba la base sin validar en un entorno real.  
**Consecuencias:** hay una URL pública de preview: https://agustin-sandoval-portfolio.vercel.app/. La Fase 1 arranca sobre una base publicada.
