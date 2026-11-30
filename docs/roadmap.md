# Roadmap — Portfolio

## Estado para nueva sesión

**Fecha:** 2026-11-30  
**Fase actual:** Fase 0 cerrada; próxima Fase 1.  
**Repo:** https://github.com/AgusMS7/agustin-sandoval-portfolio — `main` = `49e9e24`, CI verde.  
**Preview del sistema:** `_portfolio/drafts/previews/q-design-system.html` (fuera del repo).  
**Trabajo en curso:** ninguno. Fase 1 no iniciada.

### Qué hacer en la próxima sesión

1. Leer `AGENTS.md`, `DESIGN.md`, `docs/roadmap.md`, `docs/content.md`, `docs/qa.md` y `docs/decisions.md`.
2. Ejecutar Fase 1: auditar los 5 proyectos y convertirlos en briefs de contenido.
3. Trabajar **un proyecto por vez**. Orden propuesto: Groasis → Symphoniac → Sabroso → RST → Vestoria. Confirmar con el usuario antes de arrancar.
4. Actualizar `docs/content.md`, `docs/roadmap.md` y `docs/decisions.md`.
5. No tocar UI ni código de los repos de proyectos.
6. Proponer rama `feat/fase-1-contenido` y PR. No pushear sin autorización.

### No hacer

- No rehacer la home todavía: eso es Fase 2.
- No quitar el link de la demo de Vestoria.
- No mostrar nombre, datos reales, métricas internas ni capturas del cliente de Vestoria.
- No inventar métricas, responsabilidades ni resultados.
- No publicar sin revisión y `npm run check`.

### Preguntas abiertas

- Orden final de los casos de estudio.
- Dominio: `.dev` final vs. `.com`; `is-a.dev` como temporal.
- Analytics: ninguno / Vercel / privacy-first.
- Inglés: Fase 7 o después del primer deploy.
- Confirmar si se mantienen métricas de código tipo “49 tests” en los casos.

### Contexto ya decidido

- Sistema Q: tokens y reglas en `DESIGN.md`; preview visual fuera del repo.
- Vestoria: **clienta real + demo pública con datos ficticios**. Sin datos del cliente.
- Home actual: implementación inicial; se rehará en Fase 2 contra `DESIGN.md`.
- Git: bootstrap en `main`; de ahora en adelante, ramas + PR + merge del usuario.
- Documentación: 2 contratos (`DESIGN.md`, `AGENTS.md`) + 4 docs (`roadmap`, `content`, `qa`, `decisions`) + `README.md`.

---

Este archivo es la fuente de verdad del avance. Una fase por vez. Sin fechas inventadas: se registra orden, dependencias y criterio de salida.

## Estados

- `[ ]` pendiente
- `[~]` en curso
- `[!]` bloqueado
- `[x]` hecho
- `[-]` descartado

## Foco actual

**Fase 1 — Contenido y arquitectura de información.** Auditar los 5 proyectos, escribir briefs, definir plantilla de caso, rutas, navegación y links públicos. Falta el preview de Vercel de la Fase 0.

## Fase 0 — Fundación

**Objetivo:** tener una base publicable, verificable y sin datos sensibles.

- [x] Scaffold Next.js 16 + TypeScript + Tailwind v4.
- [x] Sistema de diseño Q (`DESIGN.md` + preview).
- [x] Home inicial con contenido real.
- [x] CI de lint, typecheck y build.
- [x] QA visual en 360/480/768/1440.
- [x] Sistema de documentación (`docs/` + `AGENTS.md`).
- [x] Vestoria: mantener “clienta real” y demo pública con datos ficticios; quitar datos internos.
- [x] README definitivo.
- [x] Repo Git + push a GitHub.
- [ ] Preview en Vercel.
- [ ] Verificación final de que no haya secretos ni datos de clientes.

**Salida:** repo público, preview live, CI verde, `npm run check` verde y contenido sin datos sensibles.

## Fase 1 — Contenido y arquitectura de información

**Objetivo:** decidir qué se muestra y cómo se conecta antes de escribir páginas.

- [x] `docs/content.md` con mapa de rutas, modelo de proyecto y reglas de privacidad.
- [ ] Auditar los 5 proyectos: evidencia, links, estado y qué se muestra.
- [ ] Definir plantilla de caso de estudio.
- [ ] Decidir navegación desktop/mobile.
- [ ] Definir metadata base por página.
- [ ] Cerrar el inventario de links públicos.

**Salida:** 5 casos bosquejados, sin dudas de privacidad, con rutas y links definidos.

## Fase 2 — Home definitiva

**Objetivo:** rehacer la home desde cero contra `DESIGN.md`, sin copiar el HTML del preview Q.

- [ ] Estructura final de secciones.
- [ ] Navegación mobile.
- [ ] Proof strip final.
- [ ] Links de proyectos según Fase 1.
- [ ] QA 360/480/768/1440.
- [ ] `npm run check`.

**Salida:** home final, sin overflow, reveals 10/10 y sin datos sensibles.

## Fase 3 — Casos de estudio

**Objetivo:** una página por proyecto, con problema, decisiones y evidencia.

Orden propuesto:

1. Groasis
2. Symphoniac
3. Sabroso
4. RST · Hospital Militar
5. Vestoria — clienta real + demo pública con datos ficticios; sin nombre, datos internos ni capturas del panel real.

Por cada caso:

- [ ] Problema y contexto.
- [ ] Rol y restricciones.
- [ ] Decisiones técnicas.
- [ ] Stack y arquitectura.
- [ ] Evidencia verificable.
- [ ] Link público o demo permitida.
- [ ] QA y revisión.

**Salida:** 5 casos completos, enlazados desde la home y revisados.

## Fase 4 — Sobre mí + CV

**Objetivo:** contar el perfil y permitir descargar el CV.

- [ ] `/sobre-mi` con relato corto y trayectoria.
- [ ] `/cv` con versión web.
- [ ] Versión print/PDF.
- [ ] Links de contacto.
- [ ] QA mobile y print.

**Salida:** páginas terminadas, print correcto y sin datos sensibles.

## Fase 5 — SEO, performance y accesibilidad

**Objetivo:** que el sitio se encuentre, cargue bien y se pueda usar con teclado.

- [ ] Metadata por página.
- [ ] Open Graph e imágenes sociales.
- [ ] `sitemap.xml`, `robots.txt` y 404.
- [ ] Datos estructurados.
- [ ] Revisión de foco, contraste y teclado.
- [ ] `prefers-reduced-motion`.
- [ ] Lighthouse/axe.
- [ ] Links sin romper.

**Salida:** métricas razonables, sin errores de consola y navegación completa por teclado.

## Fase 6 — Deploy y dominio

**Objetivo:** pasar de preview a producción.

- [ ] Vercel producción.
- [ ] Variables de entorno.
- [ ] `is-a.dev` o dominio final.
- [ ] DNS, SSL y redirects.
- [ ] Email de contacto.
- [ ] Verificación de secretos.
- [ ] Monitoreo básico.

**Salida:** sitio live, dominio funcionando y sin secretos expuestos.

## Fase 7 — Inglés · opcional

**Objetivo:** versión inglesa sin duplicar mantenimiento.

- [ ] Arquitectura i18n.
- [ ] Diccionario ES/EN.
- [ ] `/en` y `hreflang`.
- [ ] Revisión de tono y SEO.

**Salida:** versión inglesa completa y revisada.

## Fase 8 — Mantenimiento

- [ ] Revisión mensual de links.
- [ ] Actualización de dependencias.
- [ ] Revisión de contenido y métricas.
- [ ] Revisión de seguridad y datos sensibles.

## Reglas de avance

- Una fase por vez; no se abre la siguiente sin cerrar la anterior.
- Cada tarea actualiza este archivo.
- Un cambio de alcance se registra en `docs/decisions.md`.
- Git: rama por fase/tarea, PR, revisión y merge del usuario.
- Nada de datos reales de clientes.
