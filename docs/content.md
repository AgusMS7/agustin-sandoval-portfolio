# Contenido y arquitectura de información

Este archivo define qué se muestra, cómo se organiza y qué no se publica. El diseño vive en `DESIGN.md`; el avance en `docs/roadmap.md`; la verificación en `docs/qa.md`.

## 1. Mapa de rutas

| Ruta | Página | Estado |
|---|---|---|
| `/` | Home | inicial, se rehace en Fase 2 |
| `/proyectos/groasis` | Caso Groasis | pendiente |
| `/proyectos/vestoria` | Caso Vestoria | pendiente |
| `/proyectos/symphoniac` | Caso Symphoniac | pendiente |
| `/proyectos/sabroso` | Caso Sabroso | pendiente |
| `/proyectos/rst-hospital-militar` | Caso RST | pendiente |
| `/sobre-mi` | Perfil y trayectoria | pendiente |
| `/cv` | CV web + print | pendiente |
| `/en` | Versión inglesa | opcional, Fase 7 |

Navegación principal: **Proyectos**, **Experiencia y formación**, **Sobre mí** y **Contacto** como último botón destacado. El logo vuelve al inicio; el hero no es un ítem de nav. No hay CTA separado de “Hablemos”: el contacto se resuelve en la sección. En mobile, panel `Índice` con los mismos destinos y Contacto al final. **CV** se agrega cuando exista la página.

## 2. Jerarquía de contenido

1. **Home:** quién es, qué construye, prueba breve y acceso a los 5 casos.
2. **Caso de estudio:** problema, contexto, rol, decisiones, stack, evidencia y resultado.
3. **Sobre mí:** relato profesional, formación, trayectoria y forma de trabajo.
4. **CV:** versión escaneable y versión print/PDF.
5. **Contacto:** email, GitHub, LinkedIn y disponibilidad.

La home no cuenta todo: abre la puerta. El detalle vive en los casos.

## 3. Modelo de proyecto

Cada proyecto debe tener:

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
};
```

El caso completo vive aparte, en el modelo `CaseStudy` de `content/cases.ts`.

Reglas:

- `description` resume el proyecto; el detalle vive en el caso.
- `href` solo contiene URLs públicas y permitidas (demo con datos ficticios o sitio público).
- `evidence` se etiqueta como **verificado**, **inferido** o **por confirmar**.
- Si no hay link público, el caso se explica igual; no se inventa una demo.

## 4. Inventario actual

| Proyecto | Contexto | Estado | Link público | Regla |
|---|---|---|---|---|
| Groasis | Producto propio | En construcción | `https://github.com/AgusMS7/groasis-gestion-negocio` | Repo público; no mostrar datos de usuarios, entornos reales ni credenciales. Sin licencia: no presentarlo como reusable |
| Vestoria | Clienta real | En producción | `https://vestoria-demo.vercel.app` · `https://github.com/AgusMS7/vestoria-biblioteca-digital` | Demo pública con datos ficticios; no mostrar nombre, datos reales, métricas internas ni capturas del panel real |
| Symphoniac | Demo full-stack | Demo | `https://symphoniac-demo.vercel.app` · `https://github.com/AgusMS7/symphoniac` · `https://symphoniac-api.onrender.com/` | Datos de demo; no presentar como producción |
| Sabroso | Proyecto final en equipo | Cerrado | `https://github.com/AgusMS7/sabroso` | Código público; no atribuir todo el trabajo a una sola persona |
| RST · Hospital Militar | Pasantía frontend | En producción | `https://hospital-militar.fullsalud.com.ar/` | Solo información pública y responsabilidades confirmadas |

Links confirmados por el usuario el 2026-11-30. Groasis ya es público; sin demo.
Vestoria y Symphoniac suman repo; Symphoniac suma API. RST queda solo con el
sitio del hospital.

## 5. Privacidad

### Vestoria

- **Sí:** mencionar que es una clienta real, que el proyecto está en producción y linkear la demo pública con datos ficticios.
- **No:** mostrar el nombre de la clienta, datos reales, métricas internas, capturas del panel real ni links privados.
- El caso se cuenta desde el rol, las decisiones y el aprendizaje; no desde los datos del negocio.

### RST · Hospital Militar

- Usar solo el sitio público y responsabilidades confirmadas.
- No mostrar datos de pacientes, turnos, sistemas internos ni capturas no públicas.

### Groasis

- Producto propio; no mostrar datos de usuarios, entornos reales ni credenciales.
- Las métricas de código se muestran solo si están verificadas.

### Regla general

- Ninguna captura con nombres, emails, teléfonos, direcciones, documentos o datos de negocio reales.
- Si una imagen necesita datos, se usan datos ficticios y se declara.
- Ante duda: no publicar.

## 6. Copy

- Español rioplatense, directo, sin marketing vacío.
- Beneficio primero; técnica después.
- Frases cortas; una idea por párrafo.
- Nada de “apasionado”, “revolucionario”, “blazing fast” sin evidencia.
- Los estados se dicen con precisión: en producción, demo, en construcción, cerrado.
- No atribuir trabajo en equipo a una sola persona.
- No inventar métricas, responsabilidades ni resultados.

## 7. Plantilla de caso de estudio

```md
# Proyecto

## Resumen
Qué es, para quién y en qué estado está.

## Contexto
Negocio, equipo, restricciones y punto de partida.

## Mi rol
Qué hice, con quién y qué decisiones tomé.

## Problema
Qué había que resolver y por qué importaba.

## Decisiones
3–5 decisiones técnicas o de producto, con alternativa y razón.

## Arquitectura
Stack, modelo de datos, integraciones y deploy.

## Evidencia
Links públicos, tests, capturas con datos ficticios o fragmentos de código.

## Resultado
Qué cambió y qué se aprendió. Sin inflar métricas.

## Próximo paso
Qué haría distinto o qué falta.
```

## 8. Links

- Solo links públicos, estables y permitidos.
- Links externos con `rel="noreferrer noopener"`.
- Si no hay link, no se muestra un botón falso.
- Un proyecto sin demo puede tener caso de estudio igual.

## 9. Actualización

- Cada caso nuevo o cambio de copy actualiza este archivo si cambia el inventario o una regla.
- Las decisiones de contenido se registran en `docs/decisions.md`.
- El roadmap se actualiza al cerrar la tarea.
