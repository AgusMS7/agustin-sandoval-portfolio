# Contenido y arquitectura de información

Este archivo define qué se muestra, cómo se organiza y qué no se publica. El
diseño vive en `DESIGN.md`; el avance, en `docs/roadmap.md`; la verificación,
en `docs/qa.md`.

## 1. Mapa de rutas

El sitio es bilingüe con rutas simétricas por idioma (`localePrefix: always`).

| Ruta | Página | Estado |
|---|---|---|
| `/es`, `/en` | Home (hero, presentación, proyectos, experiencia, sobre mí, contacto) | Implementada |
| `/es/proyectos/<slug>`, `/en/projects/<slug>` | Caso de estudio (`groasis`, `vestoria`, `symphoniac`, `sabroso`) | Implementada, en ambos idiomas |
| `/es/proyectos/<slug>` abierto desde la home | El mismo caso como modal interceptado, con URL propia | Implementado |
| Turnero de RST | Enlace externo desde la home; sin página de caso en este sitio | Implementado como enlace |
| `/cv` | No existe como página: el CV se descarga en PDF desde `public/cv/` | PDF en español e inglés |
| `/sobre-mi` | No existe como ruta: el sobre mí es una sección de la home | Implementado como sección |
| Cualquier otra ruta | 404 localizado | Implementado |

Las URLs sin idioma (`/proyectos/<slug>`) redirigen de forma permanente a su
par en español. La navegación principal es: **Proyectos**, **Experiencia y
formación**, **Sobre mí** y **Contacto** como último botón destacado. El logo
vuelve al inicio; el hero no es un ítem de nav. En mobile, panel «Índice» con
los mismos destinos y Contacto al final.

## 2. Jerarquía de contenido

1. **Home:** quién es, qué construye, prueba breve y acceso a los casos.
2. **Caso de estudio:** problema, contexto, rol, decisiones, arquitectura
   esencial, evidencia y límites.
3. **Sobre mí:** relato profesional dentro de la home, con preguntas que
   profundizan cada bloque. Su copy, en `docs/about.md`.
4. **CV:** PDF descargable en español e inglés.
5. **Contacto:** sección de la home con formulario, email, GitHub y LinkedIn.

La home no cuenta todo: abre la puerta. El detalle vive en los casos.

## 3. Modelo de proyecto y de caso

Cada proyecto de la home se define en `content/site.ts` (y su par en inglés en
`content/site.en.ts`):

```ts
type Project = {
  index: string;
  title: string;
  status: "live" | "demo" | "wip" | "closed";
  statusLabel: string;
  description: string;
  year: string;
  stack: string[];
  image?: string;
  imageSide?: "left" | "right";
  linkLabel?: string;
  evidence?: { value: string; label: string }[];
  href: string;
  external: boolean;
  demo?: string;
};
```

Cada caso completo se define como datos en `content/cases.ts` (par en inglés
en `content/cases.en.ts` y `content/cases/*.en.ts`): secciones y subsecciones
con bloques de párrafo, figura, tabla, lista, callout o video. El índice del
caso navegable se deriva de esas secciones, sin listas paralelas.

Reglas:

- `description` resume el proyecto; el detalle vive en el caso.
- `href` y `demo` solo contienen URLs públicas y permitidas (demo con datos
  ficticios o sitio público).
- Si no hay link público para un caso, el caso se explica igual y se enlaza su
  documento en `docs/`; no se inventa una demo.
- El texto de la interfaz vive en `messages/es.json` y `messages/en.json`; el
  contenido largo, en los módulos `content/` de cada idioma. Ningún componente
  decide idioma: recibe el locale y pide su contenido.

## 4. Inventario actual

| Proyecto | Contexto | Estado en el sitio | Link público | Regla |
|---|---|---|---|---|
| Groasis | Producto propio | En desarrollo | `https://github.com/AgusMS7/groasis-gestion-negocio` | Repo público; no mostrar datos de usuarios, entornos reales ni credenciales |
| Vestoria | Clienta real | Demo | `https://vestoria-demo.vercel.app` | Demo pública con datos ficticios; no mostrar nombre, datos reales, métricas internas, capturas del panel real ni enlazar el repo del producto |
| Symphoniac | Demo full-stack | Demo | `https://symphoniac-demo.vercel.app` · `https://github.com/AgusMS7/symphoniac` · `https://symphoniac-api.onrender.com/` | Datos de demo; no presentar como producción |
| Sabroso | Proyecto final en equipo | Cerrado | `https://github.com/AgusMS7/sabroso` · video de presentación | Código y video públicos, con datos ficticios; no atribuir todo el trabajo a una sola persona |
| RST · Hospital Militar | Pasantía frontend | En producción | `https://hospital-militar.fullsalud.com.ar/` | Solo información pública y responsabilidades confirmadas |

## 5. Privacidad

### Vestoria

- **Sí:** mencionar que es una clienta real, que usa la biblioteca construida a
  su medida y linkear la demo pública con datos ficticios.
- **No:** mostrar el nombre de la clienta, datos reales, métricas internas,
  capturas del panel real, links privados ni el repo del producto.
- El caso se cuenta desde el rol, las decisiones y el aprendizaje; no desde los
  datos del negocio.

### RST · Hospital Militar

- Usar solo el sitio público y responsabilidades confirmadas.
- No mostrar datos de pacientes, turnos, sistemas internos ni capturas no
  públicas.

### Groasis

- Producto propio; no mostrar datos de usuarios, entornos reales ni
  credenciales.
- Las métricas de código se muestran solo si están verificadas.

### Regla general

- Ninguna captura con nombres, emails, teléfonos, direcciones, documentos o
  datos de negocio reales.
- Si una imagen necesita datos, se usan datos ficticios y se declara.
- Ante duda: no publicar.

## 6. Copy

- Español rioplatense en el sitio, directo y sin marketing vacío. La versión
  en inglés conserva el mismo registro directo.
- Beneficio primero; técnica después.
- Frases cortas; una idea por párrafo.
- Nada de «apasionado», «revolucionario» o «blazing fast» sin evidencia.
- Los estados se dicen con precisión: en producción, demo, en desarrollo,
  cerrado.
- No atribuir trabajo en equipo a una sola persona.
- No inventar métricas, responsabilidades ni resultados.

## 7. Estructura de un caso de estudio

Cada caso es una cadena de decisiones con costo, no una cronología de tareas.
La cantidad de secciones y su orden los fija cada caso; los módulos típicos
son:

1. **Apertura:** qué es, para quién y cuál es la apuesta, en pocos párrafos.
2. **Problema y contexto:** negocio o consigna, rol, restricciones y punto de
   partida.
3. **Decisiones de producto y diseño:** cada una con su alternativa, su costo
   y su prueba visible.
4. **Arquitectura esencial:** solo la técnica que forma parte del argumento
   del caso. El detalle completo vive en el repo de cada proyecto.
5. **Estado y alcance:** qué existe, qué está probado y qué no se probó.
6. **Resultado, límites y aprendizaje:** qué cambió y qué se haría distinto.
7. **Evidencia:** enlaces públicos (demo, repo, API o video) que permiten
   verificar.

El texto público de cada caso también vive en Markdown: `docs/groasis.md`,
`docs/vestoria.md`, `docs/symphoniac.md` y `docs/sabroso.md`. Esas versiones
conservan la narrativa y los enlaces, sin el detalle técnico que ya está en el
repo de cada producto.

## 8. Links

- Solo links públicos, estables y permitidos.
- Links externos con `rel="noreferrer noopener"`.
- Si no hay link, no se muestra un botón falso.
- Un proyecto sin demo puede tener caso de estudio igual.

## 9. Actualización

- Cada caso nuevo o cambio de copy actualiza este archivo si cambia el mapa de
  rutas, el inventario o una regla de privacidad.
- Las decisiones de contenido se registran en `docs/decisions.md`.
- El roadmap se actualiza al cerrar cada fase.
