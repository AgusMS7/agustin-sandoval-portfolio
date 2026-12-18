# Roadmap — Portfolio

## Estado para nueva sesión

**Fecha:** 2026-12-18  
**Fase actual:** Fase 2 en curso — correcciones post-revisión del hito 6 aplicadas; pendiente re-revisión, push y PR.  
**Repo:** https://github.com/AgusMS7/agustin-sandoval-portfolio — rama `feat/fase-2-home` con los commits del hito 6 sin pushear.  
**Preview del sistema:** `_portfolio/drafts/previews/q-design-system.html` (fuera del repo).  
**Preview del portfolio:** https://agustin-sandoval-portfolio.vercel.app/ — Vercel, 2026-11-30 (previo al hito 6).  
**Trabajo en curso:** Hito 6 de la Fase 2 implementado y verificado: home responsive (hero, intro, proyectos, experiencia, sobre mí y contacto), pantallas de carga (inicial con logo formado y fade de entrada; cortina de casos con logo negro) y gate total de animaciones del hero hasta que el loader desaparece. La revisión dejó cambios solicitados y las correcciones ya están aplicadas en commits locales: skip link restaurado, nav activo calibrado (desktop por estado del pin y mobile/reduced por línea de lectura), limpieza fina, verificaciones de landscape/storage/gate y aterrizajes mobile de Proyectos y Experiencia. Sin pushear; `npm run check` verde (2026-12-18).

### Qué hacer en la próxima sesión

1. Leer `AGENTS.md`, `DESIGN.md`, `docs/roadmap.md`, `docs/content.md`, `docs/qa.md` y `docs/decisions.md`.
2. Re-revisión del hito 6 (reviewer): código, docs y contenido contra `DESIGN.md`, sobre las correcciones post-revisión ya aplicadas.
3. Corregir lo que marque la re-revisión y dejar `npm run check` verde.
4. Push de `feat/fase-2-home` y PR, solo con autorización explícita del usuario en esa tarea.
5. Merge del PR por el usuario; recién ahí cerrar la Fase 2 en este archivo.
6. QA 360/480/768/1440 + `npm run check` antes de publicar. No tocar UI ni código de los repos de proyectos.

### No hacer

- No copiar el HTML del preview Q: implementar con los tokens y reglas de `DESIGN.md`.
- No dar por cerrada la Fase 2 hasta la revisión y el merge del usuario.
- No quitar el link de la demo de Vestoria.
- No mostrar nombre, datos reales, métricas internas ni capturas del cliente de Vestoria.
- No inventar métricas, responsabilidades ni resultados.
- No publicar sin revisión y `npm run check`.

### Preguntas abiertas

- Fase 2: orden de secciones de la home, CTA principal y proof strip.
- Fase 2: metadata base por página.
- Fase 2: estados finales de Vestoria, Symphoniac y RST en la home.
- Orden final de los casos de estudio.
- Dominio: `.dev` final vs. `.com`; `is-a.dev` como temporal.
- Canonical del preview: la home publica `canonical` y `og:url` a `https://agustinsandoval.is-a.dev`, que no está registrado (redirige a `is-a.dev/available`). Configurar `NEXT_PUBLIC_SITE_URL` en Vercel con la URL actual o registrar el dominio.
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

**Fase 2 — Home definitiva y diseño.** Rehacer la home contra `DESIGN.md`; resolver plantilla de caso, navegación desktop/mobile, metadata base y proof strip; usar los links de Fase 1. Fase 1 cerrada: 5 fichas, 5 casos bosquejados, rutas y links definidos.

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
- [x] Preview en Vercel (2026-11-30; https://agustin-sandoval-portfolio.vercel.app/).
- [x] Verificación final de que no haya secretos ni datos de clientes (2026-11-30; `git grep` sobre archivos versionados, sin hallazgos).

**Salida:** repo público, preview live, CI verde, `npm run check` verde y contenido sin datos sensibles.

## Fase 1 — Contenido y arquitectura de información

**Objetivo:** decidir qué se muestra y cómo se conecta antes de escribir páginas. El contenido queda cerrado; plantilla, navegación y metadata se resuelven en Fase 2.

- [x] `docs/content.md` con mapa de rutas, modelo de proyecto y reglas de privacidad.
- [x] Auditar los 5 proyectos: fichas creadas 2026-11-30.
- [x] Cerrar el caso RST: `_portfolio/drafts/rst-caso.md` (2026-11-30).
- [x] Cerrar el inventario de links públicos (2026-11-30).

Plantilla de caso, navegación desktop/mobile y metadata base pasan a Fase 2
(decisión 2026-11-30); no bloquean el cierre del contenido.

**Salida:** 5 casos bosquejados, sin dudas de privacidad, con rutas y links definidos. Cerrada 2026-11-30.

## Fase 2 — Home definitiva y diseño

**Objetivo:** rehacer la home desde cero contra `DESIGN.md`, resolver la plantilla de caso, la navegación desktop/mobile y la metadata base; sin copiar el HTML del preview Q.

- [x] Estructura final de secciones.
- [x] Plantilla de caso de estudio.
- [x] Navegación desktop/mobile.
- [x] Metadata base por página.
- [x] Proof strip final.
- [x] Links de proyectos según Fase 1.
- [x] QA 360/480/768/1440 (matriz sin overflow y smoke de consolas; 2026-12-18).
- [x] `npm run check` (lint, typecheck y build en verde; 2026-12-18).

**Salida:** home final, sin overflow, reveals 10/10 y sin datos sensibles. En curso: correcciones post-revisión aplicadas; pendiente re-revisión, push, PR y merge del usuario.

## Fase 3 — Casos de estudio

**Objetivo:** una página por proyecto, con problema, decisiones y evidencia.

Orden propuesto:

1. Groasis
2. Symphoniac
3. Sabroso
4. RST · Turnero y landing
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
