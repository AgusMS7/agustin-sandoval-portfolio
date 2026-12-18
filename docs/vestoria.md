# Vestoria: una biblioteca de recuerdos elegidos

- **Estado en el sitio:** demo pública
- **Contexto:** trabajo para una clienta real
- **Año:** 2026
- **Rol:** diseño, desarrollo, deploy y relación con la clienta, individual

![Biblioteca de Vestoria con estantes por categoría, álbumes y portadas](../public/images/vestoria/hero-home.webp)

La versión navegable de este caso vive en `/es/proyectos/vestoria`. La prueba
pública es la demo con datos ficticios enlazada al final; el deploy de la
clienta no se publica.

## 1. La biblioteca que ya existía

Las fotos ya estaban en Google Drive. La clienta las había ordenado en carpetas
por categoría y por año, con una lógica que entendía y que no quería abandonar.
El problema era mostrarlas. Había que entrar a Drive, buscar la carpeta y abrir
los archivos de a uno. En una reunión familiar eso no funciona.

La restricción era concreta. Cero fricción para ella y nada de infraestructura
que mantener. Quería ver y mostrar sus fotos en la computadora, el celular o la
televisión, sin aprender otro sistema ni pagar un servidor. Vestoria apunta a
personas mayores y familias.

## 2. La apuesta: recuerdos elegidos

Vestoria parte de una idea simple: los recuerdos que importan se eligen y se
ordenan; después se muestran. Los sistemas de fotos conocidos —Google Photos,
iCloud Photos, OneDrive— funcionan como un cajón. Guardan todo lo que sale del
celular, incluidas capturas, memes y videos. Sirven para no perder nada.
Vestoria hace el pasaje del cajón a la estantería: convierte una selección en
una biblioteca de recuerdos elegidos. La persona decide qué entra y la app le
da un lugar. Lo que se elige se vuelve especial.

El diseño se inspiró en su forma de ordenar: le gustaba armar álbumes. De ahí
salen la estantería, los álbumes encuadernados y las polaroids. La interfaz es
rústica y clásica, con letras grandes y pocos controles. Se siente personal y
familiar, y se opera sin manual. Una vez ordenados los recuerdos, se abre el
link en la computadora, el celular o la televisión y se miran en ese entorno
cálido.

Cada cliente recibe su deploy, su carpeta de Drive y su nombre en la biblioteca.
La estructura de carpetas sigue siendo suya; puede ordenar sin pedir un panel ni
depender de mí. La biblioteca queda en sus manos.

## 3. Decisiones de producto y diseño

### 3.1 Drive como almacenamiento y modelo

Las fotos ya estaban en Drive. Podía construir una base propia con un panel de
carga. Lo descarté porque agregaba mantenimiento, obligaba a duplicar las fotos
y le quitaba la administración de sus carpetas. Elegí Drive: el almacenamiento
no suma un costo nuevo y la organización sigue en sus manos. El costo es depender
de los límites y de la API de Drive; la estructura de carpetas es el modelo, sin
base de datos.

### 3.2 Sin login por diseño

Podía crear una cuenta por persona. La descarté porque la clienta quería mandar
el link y que se abriera. La biblioteca queda en un entorno propio y de baja
exposición: no hay cuentas, no se indexa y se comparte por enlace. La Basic
Auth es opcional. Acepté que la privacidad dependa de esas decisiones: la demo
abre sin credenciales y lleva `noindex`; el deploy de la clienta no permite
incrustarla en otras páginas.

### 3.3 Orden por fecha, con el nombre del archivo primero

El nombre del archivo manda. Si no hay fecha, se lee el EXIF de la imagen; como
último recurso, la fecha de modificación. Podía dejar que el EXIF decidiera;
preferí que el nombre mandara para poder asignar una foto a un momento aunque
su metadata diga otra cosa. Acepté que volver a subir una foto pueda moverla de
grupo.

### 3.4 Diseño cálido, con texturas simuladas

Podía usar una plantilla minimalista y ahorrar tiempo. Elegí una interfaz de
estantes, álbumes encuadernados y polaroids, inspirada en su forma de armar
álbumes, porque la experiencia tenía que sentirse cercana para una persona
mayor. Cuesta más peso visual y más trabajo de detalle. Las primeras texturas
eran imágenes reales de madera, plástico y metal; hacían lenta la carga. Las
simulé con CSS y SVG. Esa vuelta quedó como aprendizaje y reaparece en «Qué
haría distinto».

## 4. Cómo está armada, en lo esencial

Es una aplicación web donde la biblioteca se resuelve del lado del servidor y
la búsqueda, el orden y el visor corren en el cliente. Los datos viven en
Google Drive y se publican en dos despliegues sobre el mismo producto: la demo
pública, con datos ficticios, y el de la clienta.

El visor reproduce video con seek porque el endpoint de medios soporta
respuesta parcial (`Range`). La respuesta se arma en memoria y la plataforma
limita su tamaño; por eso los videos de la demo se mantienen por debajo de ese
límite. La alternativa es streaming real, que quedó pendiente.

## 5. Estado y alcance de la prueba

El proyecto está entregado: la demo y el deploy de la clienta usan el mismo
producto, con biblioteca por categorías, búsqueda, orden, álbumes por mes y
año, visor con zoom y rotación, slideshow, video con seek y miniaturas.

La verificación disponible prueba que el producto compila, pasa sus tests y
responde en la demo, y que la integración con Drive funciona con un catálogo
real de más volumen que la demo. No prueba uso simultáneo, carga ni
recuperación ante fallos. No hay observabilidad ni backup. Las pantallas se
probaron en computadora, celular y televisión. La escala del catálogo real no
se publica, igual que su link.

## 6. Resultado y límites

La clienta usa la biblioteca con sus fotos; la demo pública muestra el mismo
producto con datos ficticios.

La estructura de carpetas es el modelo. No hay base de datos ni panel de
administración. No hay login obligatorio, backup ni observabilidad. Los videos
dependen del límite de tamaño de la plataforma. La caché vive en memoria y se
pierde entre instancias. El catálogo depende de la API de Drive.

El proyecto también fue una práctica de relación con una clienta: relevar,
explicar lo técnico sin tecnicismos y acompañar después de la entrega. Esa
parte no se ve en la demo, pero fue parte del trabajo.

## 7. Qué haría distinto

Cambiaría la respuesta de medios a streaming real para no depender del límite
de tamaño de la plataforma y poder servir videos más grandes. Y no empezaría
con texturas pesadas. Las reales de madera, plástico y metal hacían lenta la
carga; simularlas con CSS y SVG desde el principio habría ahorrado esa vuelta.

El resto lo volvería a hacer igual: Drive como almacenamiento y modelo, sin
login obligatorio, con el orden por fecha y una interfaz que se sienta como una
biblioteca.

## 8. Evidencia y enlaces

- **Demo pública:** https://vestoria-demo.vercel.app (datos ficticios, sin
  credenciales y sin indexación).
- **Capturas:** biblioteca, álbum y visor, con datos ficticios.
- **Deploy de la clienta:** no se publica.
