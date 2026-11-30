# Proyecto: agustin-sandoval-portfolio

## Antes de tocar UI

0. Si es una sesión nueva, leer `docs/roadmap.md` → “Estado para nueva sesión”.
1. Leer `DESIGN.md`. Es la fuente de verdad visual.
2. Abrir el preview: `_portfolio/drafts/previews/q-design-system.html` (desde la raíz del workspace).
3. Leer `docs/roadmap.md`, `docs/content.md` y `docs/qa.md`.
4. Usar los tokens y clases existentes en `app/globals.css`. No inventar colores, radios, sombras, gradientes ni tipografías.
5. Si falta un patrón, proponerlo y actualizar `DESIGN.md` + preview en el mismo cambio.

## Reglas de implementación

- Sin radios, sombras ni gradientes.
- Bordes de 1px; cyan solo para énfasis, foco y estado.
- Space Grotesk para voz; IBM Plex Mono para sistema y metadata.
- Mantener la jerarquía `h1 → h2 → h3`.
- Mobile: 360 / 480 / 768 / 1440, sin overflow horizontal.
- Respetar `prefers-reduced-motion`.
- Vestoria: se puede mencionar que hay una clienta real y linkear la demo pública con datos ficticios. No mostrar nombre, datos reales, métricas internas ni capturas del panel real.
- No mostrar datos reales de otros clientes.
- No hacer commit, push, branch ni merge sin autorización explícita del usuario.

## Verificación

Antes de cerrar un cambio de UI:

```bash
npm run check
```

Y comprobar en navegador:

- 360, 480, 768 y 1440 sin scroll horizontal.
- Reveals 10/10 al scrollear.
- Sin errores de consola.
- Sin datos sensibles.
