# Sabroso: la operación del restaurante sobre un solo modelo de datos

- **Estado en el sitio:** cerrado
- **Contexto:** académico, en equipo
- **Año:** 2025
- **Rol:** desarrollo en un equipo de tres, como proyecto final de la Tecnicatura
  Universitaria en Programación; el caso no asigna tareas individuales

![Catálogo público de Sabroso con productos elaborados e insumos, y filtros por tipo, categoría y precio](../public/images/sabroso/hero-catalog.webp)

La versión navegable de este caso vive en `/es/proyectos/sabroso`. El detalle
técnico vive en el repo, enlazado al final. No hay demo pública: la sección 6.2
explica por qué.

## 1. Un restaurante que opera en piezas sueltas

Son las 12:40 y el salón está lleno. La caja toma un pedido, la cocina recibe
otro por un canal distinto, el delivery pregunta por una dirección y el stock
vive en una planilla que nadie actualizó. La promoción se avisó por WhatsApp; la
factura se arma en otro programa. Cada pieza funciona. La operación sigue
partida.

Sabroso reúne la operación de un restaurante con sucursales en un mismo modelo:
pedidos, cocina, caja, delivery, stock, promociones y facturación, con roles
operativos. Cada sucursal conserva su catálogo, su stock y sus reglas. La
apuesta es que el pedido, el insumo y el comprobante compartan la misma
información.

## 2. El problema y la apuesta

### 2.1 La operación separada

La escena se repite en cada turno. El cajero anota un pedido en el sistema de
caja; la cocina lo recibe por otra pantalla o por un mensaje; el delivery se
coordina por teléfono; el stock se descuenta en una planilla; la promoción se
carga en el canal de turno. Cuando algo se desactualiza, la decisión se toma
sin contexto: se produce lo que no se vendió, se promociona lo que no hay o se
factura un pedido que ya cambió.

El problema no es que falte una pantalla: es que la operación está partida en
piezas que no comparten el mismo modelo. El pedido, el stock, la promoción y la
factura viven en lugares distintos. La información se duplica, las promociones
no llegan a todas las sucursales y la producción se decide sin ver el stock
real.

Del otro lado, el cliente quiere pedir y recibir lo que pidió. El restaurante
quiere cumplir sin reconciliar planillas. Sabroso se ocupa de lo que pasa entre
esas dos cosas.

### 2.2 La restricción

Sabroso nació como trabajo final de la Tecnicatura Universitaria en
Programación (UTN Facultad Regional Mendoza, 2025). El equipo fue de tres. El
dominio fue ficticio: no hubo un cliente real ni datos reales, y el proyecto no
se desplegó. La consigna pedía un gestor de restaurantes y un marketplace; el
producto resolvió las dos cosas sobre el mismo modelo.

La restricción explica el foco: menos pantallas sueltas y más reglas de negocio
compartidas. El objetivo era cubrir el ciclo operativo con un modelo de dominio
coherente, no operar un restaurante real. Los tres recorrieron todo el código
en algún momento: backend, frontend, modelo de datos, roles, PDFs y pedidos. El
trabajo en equipo fue parte del aprendizaje: coordinar cambios y comunicar
decisiones sobre el mismo repositorio.

### 2.3 La tesis

Sabroso es un gestor de restaurantes con múltiples sucursales y un marketplace
propio. El marketplace es del restaurante: catálogo, carrito y pedidos de un
solo negocio. La tesis es que el pedido, el stock, la promoción y la factura
compartan el mismo modelo, y que la sucursal sea una dimensión real del
dominio.

Tres decisiones sostienen el sistema: la sucursal como parte del modelo, el
pedido como máquina de estados y el borrado lógico en el catálogo. Cada una
tiene su alternativa, su costo aceptado y una prueba visible en el repo, las
capturas o el video.

## 3. Decisiones de producto y modelo

### 3.1 La sucursal como dimensión real

Se podía tratar la sucursal como un filtro sobre un catálogo único. Se descartó
porque el restaurante no opera igual en cada local: cambian el stock, las
promociones y el contexto de caja. Se modeló como parte de las entidades cuando
el proyecto ya estaba avanzado. El costo fue más complejidad en las consultas y
en la interfaz; el beneficio, que la operación de cada sucursal quede separada
de verdad.

### 3.2 El pedido como máquina de estados

Se podía dejar un campo de estado libre. Se descartó porque permitía saltos
inválidos: cobrar un pedido que no se preparó o entregar uno que no se pagó. Se
definieron estados y transiciones condicionadas por la forma de pago. El costo
es más reglas que mantener; el beneficio, que el flujo no avance por caminos que
el negocio no admite.

### 3.3 Borrado lógico en el catálogo

Se podía borrar registros de forma definitiva. Se optó por conservarlos con
borrado lógico y una vista para restaurarlos. El costo es filtrar en cada
consulta; el beneficio, no perder historial ni romper referencias de pedidos y
facturas.

## 4. Roles y capas de acceso

El sistema define cinco roles operativos: administrador, cajero, cocinero,
delivery y cliente. Cada rol tiene un nivel de acceso y un conjunto de
funciones. La identidad y el rol se apoyan en un proveedor externo; el backend
valida el token y aplica los controles de rol, y el frontend usa esa información
para armar la navegación y proteger las rutas. La sucursal activa se valida
aparte, así que el acceso depende del rol operativo y del local en el que se
está operando.

El administrador ve toda la operación y puede acceder a las funciones de caja,
cocina y delivery; cada rol operativo conserva su vista. El cliente accede al
catálogo, arma el carrito y elige entrega o retiro; la administración gestiona
catálogo, stock, promociones, usuarios y sucursales. Los permisos se definen
por función.

## 5. Cómo funciona el flujo, en lo esencial

El pedido atraviesa estados condicionados por la forma de pago. La caja
descuenta stock al confirmar, no al crear el carrito. La factura conserva la
forma de pago y el identificador del procesador cuando el pago es virtual, y
genera el comprobante en PDF.

El proyecto es un monorepo con interfaz, API y base relacional, e integraciones
de identidad, pago e imágenes. El detalle de capas, módulos y contratos vive en
el repo.

## 6. Resultado y límites

### 6.1 Qué funciona

Funciona el ciclo operativo: catálogo y carrito, pedidos con estados, cocina,
caja, delivery, stock de insumos, producción, promociones, facturación con PDF,
roles y borrado lógico.

La verificación disponible es de compilación: el build y el type-check de
backend y frontend pasan. No hay una suite de tests automatizada: la prueba
pública es el recorrido del video y las capturas, todas con datos ficticios.

### 6.2 Por qué no hay demo

No es desplegable como demo pública: el modelo de negocio necesita identidad
externa, procesador de pagos, almacenamiento de imágenes, datos operativos de
varias sucursales y roles reales. Montarlo como demo implicaría simular esa
operación y exponer integraciones que no aportan a una prueba pública. A eso se
suma el enfoque: el valor está en la gestión y el modelo de negocio; una demo
mostraría pantallas y dejaría fuera la lógica que las sostiene. Por eso se
muestra con el video, las capturas y el repo.

### 6.3 Fuera de alcance

Quedan fuera una app móvil, la logística de un marketplace de vendedores
independientes y las notificaciones en tiempo real. La identidad y el pago son
integraciones de alcance, no un servicio en producción.

## 7. Qué haría distinto

Si lo retomara, cambiaría cuatro cosas: tests desde el inicio, migraciones
versionadas, permisos definidos desde el arranque y la sucursal modelada desde
el inicio. También cambiaría el diseño de la interfaz. La integración
multi-sucursal tardía fue lo más difícil: hubo que reacomodar el modelo con el
sistema funcionando.

## 8. Evidencia y enlaces

- **Repo:** https://github.com/AgusMS7/sabroso
- **Video:** https://www.youtube.com/watch?v=dNgjCC4dHQc — presentación final,
  con datos ficticios.
- **Capturas:** https://github.com/AgusMS7/sabroso/blob/main/docs/screenshots/README.md
  — con datos ficticios.
- **Demo desplegada:** no hay, por lo explicado en 6.2.
