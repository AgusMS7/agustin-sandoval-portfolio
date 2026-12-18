# De un proyecto universitario a una demo funcional

- **Estado en el sitio:** demo
- **Contexto:** académico
- **Años:** 2025–2026
- **Rol:** full-stack individual, con foco en backend: frontend, API, base,
  Docker, tests, CI y publicación

![Catálogo de Symphoniac con filtros, búsqueda y grilla de instrumentos musicales](../public/images/symphoniac/hero-products.webp)

La versión navegable de este caso vive en `/es/proyectos/symphoniac`. El detalle
técnico vive en el repo, enlazado al final.

## 1. Un catálogo de facultad que se puede recorrer

Symphoniac nació como proyecto de Laboratorio de Computación 4 (UTN FRM, 2025).
La consigna pedía un catálogo de instrumentos con imágenes y una API mínima.
Hoy es una demo que se puede recorrer: catálogo con búsqueda, filtros y
paginación, detalle con galería, carrito, panel de administración, backend
propio y publicación con servicios gratuitos.

La pregunta que ordena el caso es cómo se pasa de una entrega que compila a un
sistema que se puede usar. No alcanza con que compile: hay que rediseñar la
interfaz, construir el backend, integrar lo que ya existía y ponerlo online sin
que se caiga.

## 2. El punto de partida y la restricción

### 2.1 La consigna

La versión original tenía un diseño simple, típico de una entrega de facultad:
catálogo, imágenes y una API con dos consultas. La consigna no pedía login,
pagos ni operación real, y la entrega se aprobó con 10. El frontend ya consumía
categorías, imágenes y pedidos que esa API mínima no cubría.

### 2.2 La restricción

El proyecto es individual y académico. No hay cliente, usuarios ni presupuesto.
El recurso escaso es el tiempo, y el objetivo es que la demo se pueda mostrar y
recorrer sin explicación previa. Tampoco se puede vender como tienda real: no
hay checkout ni pagos.

### 2.3 Qué significa “demo funcional”

Una demo funcional es el ciclo completo. Tiene que levantar igual en cualquier
máquina, responder desde una API propia, mostrar datos en una interfaz con
identidad propia y permitir probar el panel sin registrarse. La demo es pública
y de solo lectura: se recorre el catálogo, se prueba el panel, pero los cambios
quedan en el navegador.

## 3. Decisiones de producto y diseño

### 3.1 Rehacer el backend sobre lo existente

La API original tenía dos consultas y no cubría categorías, imágenes ni
pedidos. Podía estirarla con parches o rehacer el backend sobre el frontend que
ya existía. Elegí lo segundo: un backend propio con base relacional y un
contrato REST completo. Armé un monorepo conservando los commits originales.
Cuesta más trabajo y deja el backend anterior afuera por incompleto.

### 3.2 Una demo de solo lectura

La demo es pública y no tiene login. Si el backend aceptara escrituras,
cualquiera podría alterar o borrar datos. Podía agregar autenticación, dejar
el backend abierto o publicar una demo de solo lectura. Elegí lo último: el
servidor rechaza los cambios, el navegador guarda carrito, favoritos y edición
del panel localmente, y si el servidor gratuito no despierta, el sitio muestra
una copia estática. Cuesta que las escrituras no persistan y que el panel sea
de demo. El límite queda a la vista: el checkout se frena en la propia interfaz.

### 3.3 Un rediseño con sistema propio

La interfaz original era simple y no tenía un sistema propio. Podía dejarla,
usar una plantilla o rehacerla con un sistema propio. Elegí la dirección
“Escenario”: fondo nocturno, naranja como única luz de acción, Bricolage
Grotesque para display, IBM Plex Mono para metadatos e Inter para el cuerpo;
movimiento sutil con `prefers-reduced-motion` y formularios accesibles. Cuesta
tiempo y mantenimiento.

## 4. Cómo está armado y publicado, en lo esencial

En local, un único comando levanta los tres servicios (base, API y frontend)
con la misma configuración en cualquier máquina; un servidor de paso sirve la
interfaz y redirige la API y las imágenes al backend. En publicación, cada
pieza corre en un servicio separado.

![Diagrama de contenedores de Symphoniac: el navegador entra por el servidor web, que sirve la interfaz y proxya la API y las imágenes al backend; el backend consulta la base](../public/images/symphoniac/diagram-c4-containers.svg)

Publicar la demo implicaba pagar hosting o aceptar el plan gratuito. Elegí
servicios gratuitos para las tres piezas. El costo es el arranque en frío: el
servicio de la API duerme tras un rato sin uso y la primera carga puede
demorar. El frontend espera un tiempo acotado y, si el backend no responde,
muestra una copia estática; cuando despierta, la reemplaza sola.

La deuda que persiste es concreta: el esquema conserva columnas duplicadas y un
campo de imagen heredado que conviven con el modelo actual. Viene de arrastrar
una estructura vieja al rehacer el backend.

## 5. Estado y alcance de la prueba

La demo está terminada y publicada, y el estado demo no se presenta como
producción: rediseño completo, backend propio, entorno reproducible y demo
pública de solo lectura. Sin trabajo comprometido hacia adelante: el proyecto
queda como demo funcional, mantenido en planes gratuitos.

La verificación disponible prueba que el proyecto compila, tipa, pasa tests
contra una base real y se publica. No prueba uso real: no hay usuarios, ni
login, ni checkout, ni pedidos. Los datos son ficticios y las fotos son de
stock con licencia. El arranque en frío es parte del límite de la demo,
declarado desde el principio.

## 6. Qué me llevo y qué haría distinto

El rediseño es la parte que más me gusta: comparar la versión original con la
actual muestra cuánto cambió mi criterio. También aprendí a integrar piezas
que ya existían, a diseñar una base desde cero y a sostener el proyecto con
tests y publicación.

Si lo hiciera de nuevo, integraría el entorno reproducible desde el principio:
el efecto es que el proyecto se levanta igual en cualquier máquina, y ese
beneficio conviene tenerlo desde el inicio. También planificaría mejor la
estructura de la base: las columnas duplicadas y el campo heredado vienen de
arrastrar un esquema viejo.

Hoy Symphoniac queda como demo funcional: se puede recorrer, probar el panel y
leer el código.

## 7. Evidencia y enlaces

- **Repo:** https://github.com/AgusMS7/symphoniac
- **Demo:** https://symphoniac-demo.vercel.app
- **API de demo:** https://symphoniac-api.onrender.com
