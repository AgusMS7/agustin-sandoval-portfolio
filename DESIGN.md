# Sistema de diseño Q — Plano nocturno grotesk

**Versión:** 0.1 · 2026-11-29  
**Estado:** base visual aprobada. La home actual es una implementación; este documento es el contrato.

## Fuente de verdad

- **Preview visual:** `_portfolio/drafts/previews/q-design-system.html`
- **Referencia original:** `_portfolio/drafts/previews/q-plano-nocturno-grotesk.html`
- **Implementación:** `app/globals.css` + `components/`
- **Regla:** si un componente o token no está acá, no se inventa. Se propone, se revisa y se actualiza este documento y el preview en el mismo cambio.

## 1. Principios

1. **Estructura visible.** Grillas, bordes de 1px, índices y etiquetas mono. La interfaz muestra cómo está armada.
2. **Contraste editorial.** Titulares grandes y apretados; cuerpo pequeño y legible. La jerarquía hace el trabajo.
3. **Señal, no decoración.** El cyan marca énfasis, foco y estado. Los colores semánticos solo aparecen cuando significan algo.
4. **Sin adornos.** Sin radios, sombras ni gradientes. Textura sutil, bordes duros y espacio negativo.
5. **Evidencia antes que promesa.** Los estados y métricas se muestran con precisión; nada decorativo que implique algo falso.

## 2. Tokens

| Token | Valor | Uso |
|---|---|---|
| `--paper` | `#0b0c0e` | Fondo base |
| `--paper-2` | `#111318` | Superficies, hover y bloques secundarios |
| `--ink` | `#f2f2ef` | Texto principal, bordes fuertes, botón primario |
| `--muted` | `#8f949c` | Texto secundario, metadatos y labels |
| `--line` | `#252830` | Bordes estructurales y separadores |
| `--accent` | `#7ee7ff` | Énfasis, foco, links y detalles de sistema |
| `--live` | `#8ef0b0` | Estado operativo / en producción |
| `--wip` | `#ffb86b` | En construcción / trabajo en curso |
| `--closed` | `#8f949c` | Cerrado / inactivo |
| `--radius` | `0px` | Sin excepciones |

**Prohibido:** agregar colores nuevos, sombras, gradientes o radios sin una razón semántica y actualización de este documento.

## 3. Tipografía

| Rol | Fuente | Tamaño / línea | Tracking |
|---|---|---|---|
| Display | Space Grotesk 600 | `clamp(44px, 6.2vw, 88px)` / `.96` | `-.06em` |
| H2 | Space Grotesk 600 | `clamp(28px, 3.4vw, 44px)` / `1.05` | `-.045em` |
| H3 | Space Grotesk 600 | `18–24px` / `1.2` | `-.025em` |
| Body | Space Grotesk 400 | `17px` / `1.62` | normal |
| Small | Space Grotesk 400 | `13px` / `1.55` | normal |
| Mono | IBM Plex Mono 400 | `9–11px` | `.06–.09em`, uppercase |

Reglas:

- **Space Grotesk** es la voz: títulos, párrafos y navegación principal.
- **IBM Plex Mono** es el sistema: labels, índices, metadatos, stack chips, botones y navegación.
- La mono nunca se usa para párrafos de lectura.
- El cyan en display se reserva para la última frase o la palabra clave; no para titulares completos.
- No usar más de dos pesos de Space Grotesk en una misma pantalla.

## 4. Espaciado y layout

Base: **4px**.

| Uso | Desktop | Mobile |
|---|---|---|
| Ancho máximo | `1200px` | `100% - 32px` |
| Gutter | `24px` | `16px` |
| Hero | `80px 0 64px` | `64px 0 48px` |
| Sección | `88px 0` | `58–64px 0` |
| Contacto | `96px 0 80px` | `64px 0` |
| Nav | `68px` alto | `68px` alto |

Grillas de referencia:

- Hero: `1.12fr / .88fr`; mobile: `1fr`.
- Proof strip: `4` columnas; mobile: `2`.
- Proyecto: `44px / 1fr / 160px / 210px / 20px`; mobile: `28px / 1fr / 16px`.
- Principios: `3` columnas; mobile: `1`.
- Contacto: `1.2fr / .8fr`; mobile: `1fr`.
- Timeline: `130px / 1fr`; mobile: `1fr`.

Breakpoints: **980px** y **720px**. No agregar breakpoints nuevos sin necesidad real.

## 5. Componentes

### Navegación — `.nav`

- Sticky, 76px, borde inferior de 1px, fondo `rgb(11 12 14 / 88%)` + blur.
- Marca: monograma `AS` de 32px con borde + nombre en 15px; link a `/`.
  Hover/focus: monograma y nombre pasan a accent.
- Desktop: links de texto sin recuadro ni numeración —Proyectos, Experiencia y
  formación, Sobre mí— en mono 11px, uppercase, muted, gap 30px.
  Hover/focus: color accent y subrayado de 1px que crece desde la izquierda y se
  retrae hacia la derecha.
- **Contacto** es un botón outline más grande que los links: borde accent, texto
  accent, mono 12px, padding `15px 24px` y flecha `↓`. Hover/focus: fondo accent,
  texto paper y flecha desplazada 3px hacia abajo. Es un link a `#contacto`, no un
  `mailto`. No existe un CTA separado “Hablemos”.
- Mobile (`≤720px`): marca + toggle de texto `Índice` / `Cerrar` (mínimo 44px,
  sin borde, con subrayado accent animado). El panel disclosure queda debajo del
  header, en flujo, con fondo `paper-2`, borde superior de 1px y label `Secciones`.
  Links de 56px en mono 14px, sin números ni bordes de fila; **Contacto** al final
  como botón outline accent de 64px con flecha.
- El panel no es un drawer: sin overlay, sin sombra, sin radios. Cierra con
  `Esc`, clic en un link y al pasar a desktop. `aria-expanded`,
  `aria-controls` y foco visible son obligatorios.
- No usar “Inicio” ni “Hero” en el nav: el logo vuelve al inicio y el hero es
  contenido, no un destino de navegación.

### Botones — `.btn`

- Mono 10px, uppercase, borde 1px, padding `13px 18px`.
- Primario: fondo ink, texto paper; hover accent.
- Ghost: borde ink, fondo transparente; hover paper-2.
- Sin radios. Sin íconos externos: usar flechas tipográficas (`↓`, `↗`).

### Estados — `.status`

- `live`: punto `--live` con pulso de 2.4s.
- `wip`: punto `--wip`.
- `closed`: punto `--closed`.
- Texto mono 9px, uppercase. No usar estos colores para decoración.

### Section heading — `.section-head`

- Índice + eyebrow + H2 + descripción.
- Borde inferior de 1px; descripción a la derecha en desktop, debajo en mobile.
- El índice siempre es numérico (`01`, `02`, `03`).

### Project row — `.project`

- 5 columnas: índice, título/descripción, contexto/año, stack, flecha.
- Borde inferior de 1px; hover con fondo paper-2 y desplazamiento leve.
- La flecha cambia a accent en hover.
- No usar cards con sombra ni imágenes en la home.

### Timeline — `.timeline`

- Línea vertical de 1px; puntos de 7px con borde accent.
- Año en mono accent; título H3; descripción muted; meta mono.
- Mobile: una columna, año arriba.

### Blueprint — `.blueprint`

- Marco de 1px ink; esquinas accent de 9px.
- Fondo con grilla de 28px; capas con borde superior.
- Capas: Producto, UI, API, Datos, Infra.
- Es un diagrama, no una captura. No reemplazar por imagen.

### Contacto — `.contact`

- H2 grande con la última frase en accent.
- Email con borde inferior; hover accent.
- Columna lateral con disponibilidad, GitHub y LinkedIn.
- Mobile: una columna; borde superior en la columna lateral.

### Footer — `.footer`

- Borde superior; mono 10px; dos columnas en desktop, una en mobile.
- Sin redes sociales decorativas; solo links reales.

## 6. Movimiento

- Reveal: `opacity 0 → 1`, `translateY(14px) → 0`, `600ms ease`.
- Hover: `200ms`.
- Pulso live: `2.4s`.
- `prefers-reduced-motion`: desactivar animaciones y transiciones; los reveals deben quedar visibles.
- No usar parallax, scroll hijacking ni animaciones de entrada largas.

## 7. Accesibilidad

- Un solo `h1` por página; jerarquía `h1 → h2 → h3`.
- Focus visible: outline accent de 2px, offset 3px.
- Contraste mínimo AA para texto; muted solo en tamaños ≥13px.
- Links externos con `rel="noreferrer noopener"`.
- Imágenes con `alt` real; capturas de casos solo con datos ficticios.
- No comunicar estado solo por color: el estado siempre lleva texto.
- Respetar `prefers-reduced-motion`.
- Navegación por teclado en todos los controles.

## 8. Responsive

- Probar **360, 480, 768 y 1440**.
- Sin scroll horizontal en ningún ancho.
- A 720px se oculta el módulo de navegación y aparece el botón `Índice`;
  **Contacto** vive dentro del panel mobile como último botón destacado.
- A 980px el hero pasa a una columna.
- Los textos no deben quedar cortados ni superpuestos.
- Las tablas y filas de proyecto deben colapsar sin perder información.

## 9. Hacer / No hacer

**Hacer**

- Usar tokens y clases existentes.
- Mantener bordes de 1px y radios en 0.
- Reservar el cyan para énfasis, foco y estado.
- Usar mono para metadata y navegación.
- Probar los cuatro anchos y `npm run check`.
- Documentar cualquier patrón nuevo en este archivo y en el preview.

**No hacer**

- Agregar colores, sombras, gradientes o radios nuevos.
- Usar cyan en párrafos largos o como fondo dominante.
- Convertir la mono en texto de lectura.
- Inventar componentes por fuera de este documento.
- Mostrar datos reales de clientes, nombres o capturas sin permiso.
- Publicar sin revisión y sin `npm run check`.

## 10. Privacidad de contenido

- **Vestoria:** se puede mencionar que hay una clienta real como credencial y linkear la demo pública con datos ficticios. No mostrar nombre, datos reales, métricas internas ni capturas del panel real.
- **RST / Hospital Militar:** solo información pública y responsabilidades confirmadas.
- **Groasis:** producto propio; no mostrar datos de usuarios ni entornos reales.
- Cualquier métrica (`tests`, `medios`, `endpoints`, `tablas`) debe estar verificada o marcarse como demo.

## 11. Implementación

| Pieza | Archivo / clase |
|---|---|
| Tokens | `app/globals.css` → `:root` |
| Tipografía | `app/layout.tsx` + `.hero-title`, `.section-head h2` |
| Botones | `.btn`, `.btn-primary`, `.btn-ghost` |
| Estados | `components/status-badge.tsx` + `.status` |
| Proyectos | `components/project-row.tsx` + `.project` |
| Blueprint | `components/blueprint.tsx` + `.blueprint` |
| Reveal | `components/reveal.tsx` + `.reveal` |
| Header / footer | `components/site-header.tsx`, `components/site-footer.tsx` |
| Datos | `content/site.ts` |

## 12. Checklist de cierre

- [ ] Tokens existentes; sin colores nuevos.
- [ ] Sin radios, sombras ni gradientes.
- [ ] 360 / 480 / 768 / 1440 sin overflow.
- [ ] Reveals 10/10 al scrollear.
- [ ] `npm run check` verde.
- [ ] Sin datos reales de clientes.
- [ ] Preview y `DESIGN.md` actualizados si cambió un patrón.
- [ ] Revisión antes de publicar.
