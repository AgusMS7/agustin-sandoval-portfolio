# QA y release

## Definition of Done

Una tarea de UI o contenido está terminada cuando:

- [ ] Funciona en 360, 480, 768 y 1440 sin scroll horizontal.
- [ ] No hay errores de consola.
- [ ] La jerarquía `h1 → h2 → h3` es correcta.
- [ ] Foco visible y navegación por teclado.
- [ ] `prefers-reduced-motion` respetado.
- [ ] Links externos con `rel="noreferrer noopener"`.
- [ ] Sin datos reales de clientes ni secretos.
- [ ] `npm run check` verde.
- [ ] `docs/roadmap.md` actualizado.
- [ ] Revisión antes de publicar.

## Matriz visual

| Ancho | Qué mirar |
|---|---|
| 360 | Título, nav, tablas, filas de proyecto, contacto |
| 480 | Saltos de línea, proof strip, blueprint |
| 768 | Nav completa, hero, secciones |
| 1440 | Composición, jerarquía, espacios |

En la home: los reveals se activan por escena al scrollear (hero, intro, proyectos, recorrido, timeline, sobre mí y contacto).

Pantalla de carga: ninguna animación del hero corre hasta que desapareció del todo (fondo, scramble, reveals y entradas del header incluidos). Con carga lenta el logo queda formado en espera y la salida es un fade a la página; en `prefers-reduced-motion`, logo estático y salida al cargar.

## Navegador

- Chrome/Edge local.
- Mobile emulation en DevTools.
- Safari/iOS antes de un lanzamiento público.
- Sin extensiones que alteren la página.

## Accesibilidad

- Teclado: Tab, Shift+Tab, Enter y Esc.
- Skip link funcional.
- Foco visible en todos los controles.
- Contraste AA para texto.
- Estados con texto, no solo color.
- Imágenes con `alt` real.
- `prefers-reduced-motion`: sin animaciones y contenido visible.

## Contenido

- Sin nombres, emails, teléfonos, direcciones, documentos ni datos de negocio reales.
- Vestoria: clienta real mencionada y demo pública con datos ficticios permitida; sin nombre, datos reales, métricas internas ni capturas del panel real.
- RST: solo sitio público y responsabilidades confirmadas.
- Groasis: sin datos de usuarios ni entornos reales.
- Métricas solo si están verificadas; si no, se omiten.
- El proof numérico de tests de la home y el límite de 300 caracteres del mensaje de contacto (con su contador) son contenido publicado: si cambian en el código, este archivo se actualiza en el mismo cambio.

## Comandos

```bash
npm install
npm run dev
npm run check
npm run test
npm run test:e2e
```

`npm run check` ejecuta lint, typecheck y build. `npm run test` corre los unitarios (Vitest) y `npm run test:e2e` los de navegador (Playwright: comportamiento, matriz de anchos, teclado, reduced motion, 404 y axe con gate en violaciones serias/críticas). Lighthouse se corre como reporte baseline, sin gate.

## Release

Antes de publicar:

- [ ] `npm run check` verde.
- [ ] Build de producción correcto.
- [ ] Variables de entorno configuradas.
- [ ] `NEXT_PUBLIC_SITE_URL` correcta.
- [x] `robots.txt` y `sitemap.xml` generados (el sitemap incluye la home).
- [x] Metadata por página, canonical, alternates por idioma y Open Graph con título y descripción (la imagen social está pendiente).
- [x] 404 funcional y localizado.
- [ ] Links internos y externos revisados.
- [ ] Sin secretos en el repo.
- [ ] Sin datos de clientes.
- [ ] Dominio, SSL y redirects.
- [ ] Preview de Vercel revisado.
- [ ] Revisión final del usuario.

## Objetivos de calidad

Orientativos, no promesas:

- Performance ≥ 90 en mobile.
- Accessibility ≥ 95.
- Best Practices ≥ 95.
- SEO ≥ 95.

Si no se alcanza, se documenta la razón y la deuda.

## Revisión

- Antes de publicar se contrasta el cambio contra el código, los documentos y
  el contenido: rutas, estados, links y reglas de privacidad de este archivo.
- Las correcciones de una revisión se aplican en la misma rama y se vuelve a
  correr la verificación completa.
- El merge a `main` lo ejecuta el usuario.
