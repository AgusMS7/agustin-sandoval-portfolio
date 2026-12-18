# Sistema de diseño Q — Plano nocturno grotesk

**Versión:** 0.3 · 2026-12-15  
**Estado:** contrato vigente. La home, los casos, Sobre mí y Contacto son la implementación; este documento manda sobre el código. El Crosshair (cursor de plano, §5) suma el esquema `mixto` sin colores nuevos.

## Fuente de verdad

- **Preview visual:** `_portfolio/drafts/previews/q-design-system.html`
- **Referencia original:** `_portfolio/drafts/previews/q-plano-nocturno-grotesk.html`
- **Implementación:** `app/globals.css` + `components/`
- **Regla:** si un componente o token no está acá, no se inventa. Se propone, se revisa y se actualiza este documento y el preview en el mismo cambio.

## 1. Principios

1. **Estructura visible.** Grillas, bordes de 1px, índices y etiquetas mono. La interfaz muestra cómo está armada.
2. **Contraste editorial.** Titulares grandes y apretados; cuerpo pequeño y legible. La jerarquía hace el trabajo.
3. **Señal, no decoración.** El cyan marca énfasis, foco y estado. Los colores semánticos solo aparecen cuando significan algo.
4. **Sin adornos.** Sin radios, sombras ni gradientes decorativos. Textura sutil, bordes duros y espacio negativo. Los fades de legibilidad y las masks funcionales están permitidos y listados en la sección 2.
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

El radio es siempre `0` (cajas, botones e imágenes); no hay token de radio.

**Prohibido:** agregar colores nuevos, sombras, gradientes o radios sin una razón semántica y actualización de este documento.

**Excepciones documentadas:**

- Gradientes funcionales permitidos: fades de legibilidad sobre imagen (hero del caso y borde del panel de proyectos), masks de recorte (acid squares, marquee y logo del footer). Un gradiente decorativo sigue prohibido.
- Las marcas de terceros conservan su color propio (LinkedIn `#0a66c2`) y se declaran como excepción en el componente.
- Los colores de artwork de banderas conservan los de cada bandera: la AR va como asset CSS y la US inline en `site-footer` (`#fff`, `#b22234`, `#3c3b6e`, con `preserveAspectRatio="none"` para estirarla a todo el alto de su mitad). Se declaran como excepción en el componente.
- El Crosshair dibuja en un canvas fijo de viewport: el gradiente lineal de las guías es solo un fade hacia los bordes (funcional, no decorativo) y el pulso de click es un marco cuadrado, no un círculo. Su esquema vigente (`mixto`) reutiliza `--muted`, `--accent` y `--paper`; no agrega colores.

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

### Escala implementada (`--fs-*`)

| Token | Valor | Uso |
|---|---|---|
| `--fs-display` | `clamp(2.75rem, 1.833rem + 4.074vw, 5.5rem)` | H1 y títulos de escena |
| `--fs-project` | `clamp(2rem, 1.5rem + 2.222vw, 3.5rem)` | Nombre de proyecto |
| `--fs-h2` | `clamp(1.75rem, 1.417rem + 1.481vw, 2.75rem)` | H2 de sección |
| `--fs-body-lg` | `1.125rem` | Lead |
| `--fs-body` | `1.0625rem` | Lectura |
| `--fs-small` | `0.875rem` | Secundario |
| `--fs-mono` | `0.8125rem` | Sistema |
| `--fs-meta` | `0.6875rem` | Metadata |
| `--fs-nav` | `0.6875rem` | Navegación |
| `--fs-button` | `0.75rem` | Botones |
| `--fs-brand` | `0.9375rem` | Marca |

En ≤720px bajan `--fs-mono`, `--fs-small`, `--fs-body`, `--fs-body-lg` y `--fs-brand`. Ningún componente usa un `font-size` en px suelto: si el rol no existe, se agrega acá. Excepción documentada: el número de la 404 usa `clamp(7rem, 26vw, 15rem)` por ser una pieza única de exhibición; el resto de esa página usa la escala.

## 4. Espaciado y layout

Base: **4px**.

| Uso | Desktop | Mobile |
|---|---|---|
| Ancho máximo | `1200px` | `100% - 32px` |
| Gutter | `24px` | `16px` |
| Hero | `80px 0 64px` | `64px 0 48px` |
| Sección | `88px 0` | `58–64px 0` |
| Contacto | `96px 0 80px` | `64px 0` |
| Nav | `76px` alto | `76px` alto |

Grillas de referencia:

- Proyecto (panel): `minmax(0, 1fr) 320px`; mobile: `1fr`.
- Sobre mí: `1fr minmax(0, 760px) 1fr`; por debajo de 1100px: `minmax(0, 760px)`.
- Caso: `232px minmax(0, 1fr)`; mobile: bloque.
- Footer: identidad flexible + acciones `repeat(2, 150px)`; mobile: una columna.
- Terminal de contacto: ancho máximo `960px`.

Breakpoints: **980px** y **720px**. Excepción documentada: el índice de Sobre mí usa **1099px** porque la columna de lectura de 760px más el raíl no entran por debajo de ese ancho. Cualquier otro breakpoint necesita una razón escrita.

### Escala de espacio

Base 4px: `--space-1` 4 · `--space-2` 8 · `--space-3` 12 · `--space-4` 16 · `--space-5` 24 · `--space-6` 32 · `--space-7` 48 · `--space-8` 64 · `--space-9` 88 · `--space-10` 120.

No todo px necesita token: sí lo que se repite o define ritmo (gaps, paddings de sección, separaciones de bloques).

### Tokens de layout

| Token | Valor | Uso |
|---|---|---|
| `--wrap` | `1200px` | Ancho máximo de contenido |
| `--gutter` | `24px` (`16px` ≤720) | Margen lateral |
| `--header-h` | `76px` | Nav fija y offsets de scroll/sticky |
| `--scene-air` | `40px` | Aire entre el header y la escena (`116px` = `76 + 40`) |

## 5. Componentes

### Navegación — `.nav`

- Fija, 76px, borde inferior de 1px, fondo `color-mix(in srgb, var(--paper) 88%, transparent)` + blur.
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
- **Selector de idioma** (hito 7): junto a la izquierda de Contacto, sin
  caja ni fondo — tile de bandera 24×16px con borde de 1px (excepción de
  color de §2), código `ES`/`EN` en mono `--fs-nav` y chevron; el texto va
  en `--ink` y solo el hover/foco pasa a accent. Es un disclosure con links
  reales a la misma página en el otro locale (`/es` ↔ `/en`); dentro del
  desplegable, la opción activa se marca únicamente con el texto en accent
  y `aria-current` (sin punto ni barra). Vive **solo en la primera vista del
  hero**: entra desde la derecha con el CTA tras el loader y se apaga
  (opacity + `x: 24`, mismo tramo que la salida de la meta) sincronizado
  con la aparición de los links de navegación; al volver arriba reaparece
  con el scrub. En mobile/reduced motion manda el modo compacto (se apaga
  con el primer scroll). No aparece en header de casos ni en el footer.
- Mobile (`≤720px`): marca + toggle hamburguesa de tres líneas (24×2px, target
  de 44×44px, sin borde); al abrir, la línea del medio se retira y las otras dos
  se pliegan en X. El nombre accesible es dinámico («Abrir índice» / «Cerrar
  índice»). El panel disclosure queda debajo del header, en flujo, con fondo
  `paper-2`, borde superior de 1px y label `Secciones`. Links de 56px en mono
  14px, sin números ni bordes de fila; **Contacto** al final como botón outline
  accent de 56px con bloque sólido de flecha a la derecha (56px) que al
  tocar/focar se expande a todo el ancho y retira el label (variante O3 del
  sandbox de rediseño). Activado (zona actual): todo el botón se pinta en
  accent y el texto en paper se mantiene siempre visible —el bloque no se
  expande ni el rótulo se retira al tocar/focar—.
- El panel no es un drawer: sin overlay, sin sombra, sin radios. Cierra con
  `Esc`, clic en un link y al pasar a desktop. `aria-expanded`,
  `aria-controls` y foco visible son obligatorios.
- Entrada tras el loader: la marca entra desde la izquierda y el CTA (o el
  toggle en mobile) desde la derecha, recién cuando la pantalla de carga
  desapareció del todo (`body.app-ready`); hasta ese momento están ocultos.
- No usar “Inicio” ni “Hero” en el nav: el logo vuelve al inicio y el hero es
  contenido, no un destino de navegación.
- Estado activo (`components/use-active-section.ts`): en desktop con pin
  manda el estado del stage —`hero` ninguno; `intro`/`projects` Proyectos;
  `history`/`timeline`/`outro` Experiencia; `about` Sobre mí; `revealed`
  Sobre mí hasta la vista «Contame…» del capítulo de contacto y Contacto
  desde ahí (`data-contact-state`)—. En mobile o reduced motion
  manda la línea de lectura (`header + 24px`): es la última zona de
  `#proyectos`, `#experiencia`, `#sobre-mi-preview`, `#contacto` cuyo inicio
  ya la cruzó o ya llegó a su posición de aterrizaje (su `scroll-margin`),
  sin histéresis; al fondo del documento se activa Contacto si la zona
  existe (su inicio puede no alcanzar a cruzar la línea).
- Destinos del nav: en desktop la marca va a progreso 0, Proyectos al label
  `intro`, Experiencia a `history`, Sobre mí a `preview`, Contacto a la
  preview del capítulo de contacto y cada hito a su apertura con buffer. En
  mobile o reduced motion cada botón cae en su ancla real (`#proyectos`,
  `#experiencia`, `#sobre-mi-preview`, `#contacto`, `#hito-<id>`); en mobile,
  Proyectos aterriza con la proof band justo bajo el header y Experiencia
  deja el título «Un recorrido…» con el margen superior igual al inferior
  del mismo texto (48px).
- Skip link: primer elemento enfocable del body, visible solo al recibir
  foco. Salta a `#contenido`; con el caso abierto como overlay apunta a
  `#case-overlay` y se restaura al cerrar.

### Botones — `.cta-wipe` y `ActionButton`

- `.cta-wipe`: mono uppercase, borde 1px ink, sin radios. En hover/focus un
  relleno accent barre el botón y el texto pasa a paper. Lo usan el CTA del
  hero («Mis proyectos») y Contacto en el nav.
- `ActionButton` (`components/ui/action-button.tsx` + módulo): 150×40px o
  `fullWidth`; label mono a la izquierda e ícono como bloque de color
  (`--tone`) a la derecha, que en hover/focus se expande a todo el botón.
  Tonos: `accent`, `ink`, `brand`, `wip`, `muted`. Sin radios.

### Estados — punto + texto

- En el panel de proyecto: punto cuadrado de 6px en accent más el label en
  mono (`En producción`, `Demo`, `En desarrollo`, `Cerrado`). El estado
  nunca se comunica solo por color (§7).
- Los tokens de estado `--live` y `--wip` quedan definidos en `:root` (§2)
  y se usan en la terminal de contacto, el debug del scrollytelling y el
  tono `wip` de `ActionButton`.

### Crosshair — cursor de plano

- Canvas fijo a pantalla completa (`--z-crosshair: 900`, bajo el grano y
  bajo el skip link), `aria-hidden` y `pointer-events: none`. No es
  enfocable y no cambia el orden de tabulación.
- Solo se activa con puntero fino (`hover:hover` + `pointer:fine`). En
  touch el cursor nativo queda intacto. Con `prefers-reduced-motion`
  el seguimiento es instantáneo y no hay pulse.
- Esquema vigente **`mixto`** (colores por rol, definidos en
  `components/crosshair-config.ts`): guías en `--muted` apagadas
  (alpha 0.07 en los bordes → 0.34 junto al cursor, 1px, gap 14px);
  dot central `--accent` de 3px con respaldo `--paper` de 5px para
  leerse sobre botones sólidos; brackets de lock, pulse cuadrado y
  barra de inserción en `--accent`. El cyan sigue siendo señal:
  nunca tiñe las guías.
- Al pasar sobre `a`, `button` o `[data-crosshair-target]`, el lock
  muestra brackets de esquina de 1px (brazo 14px, padding 6px). El
  pulse es cuadrado: radio 0, también en canvas.
- El crosshair no dibuja números: ni coordenadas en las guías ni
  dimensiones en el lock.
- Sobre campos de texto (inputs tipo texto/email/búsqueda/teléfono,
  `textarea`, `contenteditable`) las guías y el lock se retiran y el
  dot morpha (0.12s) a una barra de inserción de plano: stem de 1px
  × 16px con topes de 7px, en el rol `text` del esquema y con
  respaldo `--paper`. Su posición es la del puntero **sin suavizar**
  (sobre texto no se admite lag de aiming) mientras el puntero está
  sobre el campo; el caret de teclado —el bloque de la terminal de
  contacto— sigue siendo el indicador de inserción al escribir.
- El cursor nativo se oculta (`.crosshair-cursor-hidden`) en modo
  crosshair y en modo texto. Sobre campos no-texto (`select`,
  checkbox, radio) el crosshair se retira y manda el cursor nativo.
  El resto del diseño por teclado no cambia.
- Variantes accesibles sin tocar el componente: `CROSSHAIR_SCHEMES`
  (`mixto`, `tinta`, `cyan`, `ambar`, `verde`) y overrides por prop
  (`<CrosshairCursor config={...} />`). Cambiar de esquema es cambiar
  la config; cualquier esquema fuera de `mixto` requiere decisión
  explícita y registro acá.

### Footer — `site-footer` (módulo)

- Borde superior de 1px; identidad (nombre, rol y meta en mono) a la
  izquierda, con la marca recortada de fondo, y acciones en grilla
  `repeat(2, 150px)` a la derecha.
- El botón CV se parte en dos banderas (ES/EN) al hover o al recibir foco.
- Mobile: los textos de identidad van a la izquierda, centrados en vertical
  contra la grilla y con un gap uniforme entre líneas; las acciones van a
  la derecha en grilla 2×2 de botones solo-icono (sin texto visible; el
  nombre accesible va por `aria-label`). El CV queda siempre visible: sus
  dos mitades ES/EN son tocables sin hover y un rótulo «CV» centrado sobre
  las banderas mantiene el nombre a la vista. La marca de agua es más
  grande que el footer y queda recortada por sus bordes: nunca se ve
  completa.
- Sin redes sociales decorativas; solo links reales.

### Pantallas de carga — loader inicial y cortina

- **Inicial** (`site-loader`): fondo `--paper`, logo animado cyan centrado
  (`logo-anim--cyan`, tokens `--accent`/`--ink`), sin texto. Bloquea el
  scroll mientras está puesta. El logo se forma una sola vez (2,8s,
  `LOGO_CYCLE_MS`) y queda formado sin despintarse hasta que la página
  termina de cargar; ahí el logo se expande y se desvanece (0,55s)
  mientras toda la pantalla se funde en fade hacia la página (0,8s) y,
  recién al completarse, marca `app-ready` (libera las animaciones de
  entrada del hero, que nunca corren antes) y desbloquea el scroll.
  Ninguna animación del hero corre antes de ese momento: CSS pausado y fondo, scramble y reveals gateados por `app-ready`. La salida empieza a más tardar a los 8s; `app-ready` puede completarse ≈0,8s después, o ≈9,6s por el fallback. Se salta en visitas siguientes de la misma sesión.
- **Cortina de casos** (`case__curtain`): logo animado negro centrado
  sobre el barrido cyan (`logo-anim--black`; el `#1d1d1b` es color del
  asset, excepción de marca de §2), derecho contra el skew. Mínimo un
  ciclo completo antes de abrir, en ambos sentidos (entrar y volver).
- **Logo** (`components/logo-anim.tsx`): monograma A.S inline con ciclo
  CSS en globals (contorno + barrido de relleno); ids de clip únicos por
  instancia. Con `prefers-reduced-motion`: relleno estático sin trazo y
  sin piso de ciclo (la cortina no existe y se navega directo).

## 6. Movimiento

- Reveal: `opacity 0 → 1`, `translateY(14px) → 0`, `600ms ease`.
- Hover: `200ms`.
- Pulso live: `2.4s`.
- Crosshair: seguimiento con suavizado `0.3` independiente del frame rate (exponencial por `dt`), entrada/salida de presencia `0.12s`/`0.25s` y snap de lock `0.085s`. La barra de inserción morpha en `fadeSeconds` (0.12s) pero su posición nunca se suaviza. Con `prefers-reduced-motion`: instantáneo y sin pulse.
- `prefers-reduced-motion`: desactivar animaciones y transiciones; los reveals deben quedar visibles.
- El scrollytelling del home usa pin y snap sobre scroll nativo. Es un recorrido narrativo, no scroll hijacking: no se interceptan la rueda ni el touch, y el snap solo asienta paradas dentro del tramo pinneado.
- Sin parallax decorativo ni animaciones de entrada fuera de las escenas del stage.
- Un dueño por efecto: GSAP para la orquestación, CSS para el vínculo simple con scroll.

### Tokens de movimiento

| Token | Valor | Uso |
|---|---|---|
| `--dur-fast` | `0.2s` | Hover y subrayados |
| `--dur-base` | `0.3s` | Transiciones de estado |
| `--dur-slow` | `0.6s` | Reveal y entrada |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entradas |
| `--ease-snap` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | Subrayados y wipes |

Las duraciones del scrollytelling viven en `motion-config.ts` (números, no CSS): son parte del timeline, no del estilo.

### Unidad de pantalla

- `--screen`: alto del stage = `100svh` con fallback `100vh`. Aplica a todo el sitio; `dvh` solo en el raíl del caso y el panel del índice móvil.
- Una unidad del timeline de GSAP equivale a una pantalla: cada vista de pantalla completa dura exactamente una pantalla de scroll.
- Las queries de motion y los parámetros de snap viven en `motion-config.ts`; las duraciones de la narrativa, en cada timeline.

### Vistas del home

| ID | Vista | Pantallas |
|---|---|---|
| A0 | Hero | 1 |
| A1 | Intro (typewriter y proof) | 1 |
| A2.1–A2.4 | Un proyecto por panel | 1 cada uno |
| A3 | Recorrido (título y nave) | 1 |
| A4–A5 | Timeline | travel medido |
| A6–A7 | Preview de Sobre mí y reveal | `stageH − header` |
| B0 | Parada 05 (handoff de Sobre mí) | handoff |
| B1 | Contacto formado, terminal cerrada | 1 |
| B2 | Terminal operativa y footer | 1 |

- El pin del hero mide ~13,7 pantallas a 1440×900 y ~14,2 a 1920×1080. **Es intencional** (decisión del usuario, 2026-12-15): es un recorrido narrativo de paradas, no scroll secuestrado, y se documenta como excepción al máximo orientativo de tres viewports por tramo de §2.6.
- Contacto reserva 300svh: stage (1) más dos páginas (1 cada una). El stage se pinnea cuando toca el top y se libera con el fin del capítulo; el handoff de Sobre mí corre antes.
- Sobre mí se lee en flujo; el reveal final mide exactamente `stageH − header` y se recalcula en cada refresh, resize incluido.
- `?debug=1` muestra markers, progreso, estado, settled, largo del pin y tabla de labels.

### Reglas de snap

- Una parada por gesto: `SNAP_DELAY 0.1`, duración `0.25–0.4` interpolada por distancia, `power1.inOut`, tolerancia `0.002`.
- Sin desplazamiento desde el ancla no hay snap: el refresh inicial y la animación del propio snap no avanzan paradas. Parado exactamente sobre una parada, el snap no mueve.
- Zona libre del viaje horizontal `[timeline, painted)`: navega libre en ambas direcciones y asienta en el borde por el que se sale.
- `painted` se absorbe hacia adelante (`absorb: forward`); la vuelta se detiene en `painted` y después en `preview`.
- Reduced motion y <721px: sin pin ni snap, contenido en flujo con estados finales.
- Espacio y flechas mueven parada por gesto, con las mismas paradas que el snap en todo el recorrido (aperturas de hito incluidas). Desde Sobre mí hay una parada en cada sección del índice —las mismas posiciones a las que llevan sus botones— y el recorrido sigue en la Región B: preview («Contame…») → terminal, y vuelve en ese orden.

### Contacto

- Dos páginas de una pantalla: B1 con el H2 formado y la terminal cerrada (`inert`, footer oculto); B2 con el H2 anclado arriba a la izquierda, la terminal operativa y el footer visible.
- `FORM_SPAN = 0.5` y `DOCK_AT = FORM_SPAN`: el formado ocupa la primera mitad del tramo fijo y el dock la segunda, sin zona muerta.

## 7. Accesibilidad

- Un solo `h1` por página; jerarquía `h1 → h2 → h3`.
- Focus visible: outline accent de 2px, offset 3px.
- Contraste mínimo AA para texto. Excepción documentada: la mono de sistema
  (labels, índices, metadatos) puede ir desde 10px porque su contraste está
  verificado (muted/paper 6,41:1 y muted/paper-2 6,09:1) y nunca se usa para
  párrafos de lectura (§3). Los links de índice tienen alto mínimo de 24px.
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
| Tipografía | `app/[locale]/layout.tsx` + `--fs-*` |
| Header | `components/site-header.tsx` + `.nav` |
| Estado activo del nav | `components/use-active-section.ts` | Desktop por `data-state` del pin; mobile/reduced por línea de lectura (§5). |
| Skip link | `app/[locale]/layout.tsx` + `.skip-link` | Primer foco del body; `#contenido`, o `#case-overlay` con el caso abierto. |
| Idioma (i18n) | `i18n/routing.ts`, `i18n/request.ts`, `i18n/navigation.ts`, `proxy.ts`, `messages/{es,en}.json` | Routing simétrico `/es`/`/en` con pathnames localizados; el swap del header lo maneja el timeline del hero (`data-language-switch`). |
| Scrollytelling | `components/hero-scroll.tsx` + `motion-config.ts` |
| Títulos fold | `components/fold-title.tsx` + `.fold-title` (globals) | Despliegue por caracteres con detector IO, gateado por `app-ready`. |
| Retrato de Sobre mí | `components/about-portrait.tsx` + `.about-intro__portrait` | Revelado por clip-path y línea accent, gateado por `app-ready`. |
| Stack mobile de proyectos | `components/project-stack-mobile.tsx` | Slots sticky con escala/dim por cobertura y snap por zonas ≤720px. |
| Terminal reveal | `components/terminal-reveal.tsx` + `.terminal-reveal` | Apertura temporal de la terminal en mobile, gateada por `app-ready`. |
| Sobre mí | `components/about-story.tsx`, `about-content.tsx`, `about-index.tsx` |
| Contacto | `components/contact-chapter.tsx`, `contact-terminal.tsx` |
| Caso | `components/case-view.tsx`, `case-index.tsx`, `case.css` (hoja global del caso) |
| Scroll instantáneo | `lib/scroll.ts` (único escritor de `scroll-behavior`) |
| Reveal | `components/ui/scroll-reveal.tsx` (hasta el spike CSS) |
| Crosshair | `components/crosshair-cursor.tsx` + `components/crosshair-config.ts` + `.crosshair-canvas` | Esquema `mixto`; variantes en la config, nunca en el componente. |
| Loader inicial | `components/site-loader.tsx` + `.site-loader` | Formación única del logo, salida expand+fade, libera el hero (`app-ready`) al desaparecer. Precarga y decodifica las imágenes de paneles: es el único warm-up. |
| Logo animado / cortina | `components/logo-anim.tsx` + `.logo-anim`; cortina en `case-curtain.ts` / `case-view.tsx` | Color por variante; negro sobre la cortina cyan en ambos sentidos. |
| Footer | `components/site-footer.tsx` + `ui/action-button.tsx` |
| Datos | `content/site.ts`, `content/site.en.ts`, `content/cases.ts`, `content/cases.en.ts`, `content/cases/*.en.ts`, `content/navigation.ts` |

## 12. Checklist de cierre

- [ ] Tokens existentes; sin colores nuevos.
- [ ] Sin radios, sombras ni gradientes decorativos.
- [ ] 360 / 390 / 480 / 768 / 980 / 1440 sin overflow.
- [ ] Un dueño de scroll por tramo; snap predecible.
- [ ] Reduced motion completo.
- [ ] Teclado: nada invisible enfocable.
- [ ] `npm run check` verde.
- [ ] Sin datos reales de clientes.
- [ ] `DESIGN.md` actualizado si cambió un patrón.
- [ ] Revisión antes de publicar.
