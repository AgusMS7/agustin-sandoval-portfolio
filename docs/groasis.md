# Groasis: la operación de un negocio de estética como estado

- **Estado en el sitio:** en desarrollo
- **Contexto:** producto propio
- **Año:** 2026
- **Rol:** producto, diseño y desarrollo full-stack, individual

![Groasis: imagen de portada del caso](../public/images/groasis/hero-case.webp)

La versión navegable de este caso vive en `/es/proyectos/groasis`. El detalle
técnico del producto vive en su repo, enlazado al final.

## 1. El local de estética sin el celular del dueño

Un profesional de la estética trabaja con una mano y contesta WhatsApp con la
otra: la agenda del negocio vive en su cabeza. Cada mensaje es una
interrupción; cada hueco, una decisión que nadie más puede tomar.

Groasis quiere sacar la operación de ahí: es una plataforma para negocios de
estética —barberías, peluquerías, salones de uñas— que convierte la agenda en
el estado operativo del negocio, con disponibilidad, reservas y gestión en un
solo sistema. El cliente resuelve sin preguntar; el profesional atiende sin
interrumpir el trabajo. La apuesta es que el negocio pueda crecer sin que el
dueño esté en cada mensaje.

## 2. El problema y la apuesta

### 2.1 La agenda la sostiene una persona

Son las 9:40. Un profesional de la estética tiene a un cliente en la silla y
las manos ocupadas. El celular vibra: “¿Tenés lugar mañana?”, “¿A las 6?”,
“¿Atiende Juan?”, “¿Cuánto sale el servicio?”. Para, mira el cuaderno, calcula,
responde. Vuelve al cliente. Otro mensaje.

WhatsApp funciona. El problema es que una persona media entre el cliente y la
agenda. Cada reserva a mano es una oportunidad de equivocarse. Cada ausencia es
plata perdida. Cada mensaje sin responder es un cliente que se fue. El negocio
se come la vida. El profesional no puede enfermarse, tomarse una tarde ni
delegar; es dueño, recepcionista y contador a la vez. Y el celular no respeta
horarios: el domingo alguien pregunta si abren.

Del otro lado, el cliente solo quiere que lo atiendan. Pregunta, espera, a
veces no recibe respuesta, a veces llega y el turno no existía. El cliente
quiere ser atendido; el profesional quiere atender. Groasis se ocupa de lo que
pasa entre esas dos cosas.

### 2.2 La restricción

El proyecto es propio e individual. No hay equipo, local piloto ni fecha; el
tiempo es el recurso escaso. Por eso el roadmap no se presenta como producto.

### 2.3 La tesis del producto

Groasis es el sistema operativo del negocio de estética.

La agenda es el corazón: el estado operativo. De ella sale la disponibilidad
real. La pregunta no es “¿este horario está vacío?”. Es “¿este horario sirve
para este servicio?”. Horario, servicio, duración, reservas, descansos y reglas
del local.

El dashboard es el cerebro: ingresos, ocupación, equipo y clientes salen de la
operación. El marketplace es un pilar: descubre negocios, ayuda al cliente
frecuente y muestra la mejor alternativa cuando no hay un encaje exacto.

Web, WhatsApp y carga manual entran a la misma operación. El profesional usa un
número dedicado y comunica el cambio con un mensaje simple. Lo normal se
automatiza; lo extraordinario se muestra para que el profesional decida.

Groasis no procesa pagos ni integra AFIP: registra el turno y deja el cobro
donde ya está. WhatsApp ya es el canal.

El siguiente salto es un asistente de IA que atienda WhatsApp, consulte
disponibilidad y reserve en lenguaje natural. Es una razón por la que empecé
Groasis; la IA sería la interfaz; la operación seguiría siendo Groasis.

### 2.4 La hipótesis de negocio

El mercado son pequeños negocios de estética de Mendoza, con dueño y pocos
profesionales, que hoy funcionan con WhatsApp y un cuaderno. Barberías como
punto de entrada; después peluquerías, uñas y centros de estética.

El modelo es una hipótesis: una suscripción por negocio, con una puerta de
entrada accesible para ganar tracción. El precio no está definido. El valor
también es una hipótesis: si Groasis evita una o dos reservas perdidas por mes,
se paga solo. No hay validación en un local.

La venta es local: empezar con negocios fundadores, resolverles el día a día y
crecer por recomendación. La defensa es la operación: cuando agenda, clientes y
reservas viven en Groasis, cambiar de herramienta significa migrar el día a
día.

## 3. Decisiones de producto y diseño

### 3.1 Producto: la agenda como estado operativo

Podía construir un calendario y derivar la disponibilidad después. Lo descarté
porque un calendario no sabe si un hueco sirve para un servicio que el
profesional no hace o no entra. Elegí modelar el estado: horario, servicio,
duración, reservas, descansos y reglas del local. Cuesta un modelo más complejo
y un MVP lento; el motor no está implementado ni validado con uso real.

### 3.2 Diseño: identidad propia con sistema

Podía usar una plantilla y ahorrar tiempo. Elegí un sistema propio, Salvia y
Ámbar, con tokens y componentes documentados, porque la interfaz es parte del
producto y necesitaba controlar estados y accesibilidad. La interfaz esconde la
complejidad: el cliente reserva sin aprender el sistema; el profesional lo usa
sin administrarlo. Cuesta tiempo y mantenimiento.

## 4. Decisión técnica: aislamiento multi-tenant

La home resuelve filtros y búsqueda en el servidor; los filtros viajan por la
URL. Cada negocio es un tenant y las consultas pasan por un filtro de tenant
que fija ese contexto antes de consultar la base.

Podía filtrar cada consulta en la aplicación y confiar en que ningún endpoint
olvidara el `where`. Elegí aplicar el aislamiento en la base, con un rol de
runtime sin privilegios de administrador; las migraciones usan un rol aparte.
Cuesta más trabajo inicial y migraciones más delicadas. Falta probarlo con otro
negocio real.

![Diagrama de contenedores de Groasis: el cliente y el profesional llegan a la app; la sesión, la búsqueda y la base quedan del lado del servidor](../public/images/groasis/diagram-c4-containers.svg)

La complejidad aceptada es ese esquema multi-tenant: más trabajo inicial, menos
riesgo de fuga entre negocios. Queda deuda concreta: el sistema de diseño vive
fuera del repo y un clon externo no reproduce la interfaz sin vendorizarlo, y
la deuda de dependencias queda por resolver antes de presentar el proyecto como
reutilizable.

## 5. Qué existe y qué falta

| Hecho | En curso | Siguiente |
|---|---|---|
| Experiencia pública sobre mocks; autenticación por email, Google y Facebook; esquema multi-tenant; CI configurado y documentación. | Responsive fino y estados de carga, parcial. | Mapa, popup de reserva y después agenda, disponibilidad, reservas, WhatsApp y dashboard; deploy y primer local piloto. |

Está en desarrollo: no hay deploy ni demo pública. La reserva, el mapa y
WhatsApp no existen todavía; agenda y dashboard son la siguiente fase.

No se midió uso real: no hay usuarios, local piloto ni deploy. La verificación
disponible prueba compilación, tipos y tests. Además, hablé personalmente con
algunos dueños de estética para entender sus problemas y contarles la idea; la
mini prueba de campo fue exitosa a nivel cualitativo. Eso no prueba que un
negocio lo use a diario, que la disponibilidad funcione con servicios reales
ni que el aislamiento resista dos negocios reales. Eso queda para el primer
local.

## 6. Qué sigue

El próximo corte es cerrar la experiencia pública: mapa, popup de reserva y
responsive fino. Después, agenda visual, motor de disponibilidad y reservas
manuales.

Para el primer local piloto queda dejar el repo publicable (licencia y README),
resolver la deuda de dependencias y probar el circuito completo con un negocio
real. No hay fecha: el desarrollo es aprendizaje y el proyecto va a terminar.

## 7. Evidencia y enlaces

- **Repo:** https://github.com/AgusMS7/groasis-gestion-negocio
- **Demo:** no hay todavía.
- **Capturas:** las de la experiencia pública, con datos ficticios.
