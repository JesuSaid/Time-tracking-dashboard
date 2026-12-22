# Time tracking dashboard

Solución del reto Time tracking dashboard de Frontend Mentor. Un panel responsive presenta el tiempo dedicado a seis actividades y permite consultar sus estadísticas diarias, semanales y mensuales.

[English version](./README-en.md) · [Sitio publicado](https://jesusaid.github.io/Time-tracking-dashboard/) · [Repositorio](https://github.com/JesuSaid/Time-tracking-dashboard)

## Funcionalidades

- Perfil de Jeremy Robson y actividades Work, Play, Study, Exercise, Social y Self Care.
- Selección exclusiva entre Daily, Weekly y Monthly. Daily es el periodo inicial.
- Horas actuales y anteriores para cada actividad, con las etiquetas Yesterday, Last Week y Last Month.
- Presentación de cero horas y distinción entre `1hr` y `hrs`.
- Distribución de una columna en móvil, dos columnas de actividades en tablet y tres junto al perfil vertical en escritorio.
- Estados de hover, selección y foco visible.

Los botones de tres puntos tienen nombre accesible y están preparados para una ampliación posterior. Actualmente no abren un menú ni ejecutan acciones.

## Capturas reales

Capturas de la implementación local, tomadas en Chrome. Los periodos elegidos muestran las tres vistas disponibles. Al recargar, el panel vuelve a Daily.

### Escritorio · Daily · 1440 × 1024

![Panel de escritorio con el perfil a la izquierda y seis actividades en el periodo Daily](./assets/images/dashboard-desktop-daily.png)

### Móvil · Weekly · ancho de 375 px

Captura de página completa, con las seis actividades en una columna.

![Panel móvil completo con Weekly seleccionado](./assets/images/dashboard-mobile-weekly.png)

### Tablet · Monthly · ancho de 768 px

![Panel tablet con Monthly seleccionado y actividades en dos columnas](./assets/images/dashboard-tablet-monthly.png)

## Tecnologías

- HTML semántico, encabezados jerárquicos, listas y botones nativos.
- CSS con propiedades personalizadas, Grid, Flexbox, clases BEM y propiedades lógicas.
- Enfoque mobile-first con media queries `min-width`.
- JavaScript nativo para eventos, atributos de datos y actualización del DOM.
- Rubik alojada localmente, pesos 300, 400 y 500, con `font-display: swap`.
- Git para organizar avances relacionados y GitHub Pages como alojamiento.

La aplicación no necesita dependencias, frameworks ni compilación.

## Ejecutar en local

Clona el repositorio y abre `index.html` en el navegador. También puedes usar la extensión Live Server de tu editor para trabajar con recarga automática.

```sh
git clone https://github.com/JesuSaid/Time-tracking-dashboard.git
cd Time-tracking-dashboard
```

Los recursos usan rutas relativas. La aplicación actual no solicita `data.json` mediante `fetch`, por lo que no necesita un servidor para cargar las estadísticas.

## Organización

| Ruta | Función |
| --- | --- |
| `index.html` | Perfil, controles, seis tarjetas y estadísticas de los tres periodos |
| `styles.css` | Tokens, componentes, estados y distribución responsive |
| `fonts.css` | Declaraciones locales de Rubik |
| `script.js` | Selección de periodo, visibilidad y estado accesible |
| `data.json` | Datos originales usados para contrastar las cifras del HTML |
| `assets/images/` | Avatar, iconos, favicon y capturas reales |
| `assets/Rubik/` | Archivos de la tipografía |
| `design/` | Referencias visuales originales |

## Decisiones y aprendizajes

### Estructura y datos

Cada tarjeta contiene tres bloques de estadísticas identificados mediante `data-timeframe`. Solo el bloque del periodo seleccionado permanece visible. Esta solución permite practicar la relación entre HTML y JavaScript y conservar la estructura de las tarjetas.

Las cifras y sus textos están escritos en HTML. `data.json` sirve como referencia de comprobación y no se lee durante la ejecución. Si se modifican los datos originales, también hay que actualizar el HTML.

### Una función compartida

Los botones se seleccionan con `querySelectorAll` y cada evento obtiene el periodo desde `dataset.timeframe`. La función `updateStatistics` recorre los bloques y modifica su propiedad `hidden`. Después actualiza `aria-pressed` para que solo un botón represente la selección activa.

La misma función sirve para los tres periodos y las seis actividades. No se reconstruyen los controles, por lo que el foco se conserva durante el cambio.

### Decoración y contenido

Cada actividad combina una franja decorativa y una superficie de contenido. El contenedor usa `position: relative` y reserva espacio superior con `padding-block-start`. La franja usa posicionamiento absoluto con `inset: 0`, mientras que el contenido participa en el flujo y se pinta por encima.

Esto permitió comprender por qué el padding desplaza el contenido en el flujo, mientras que la decoración absoluta ocupa el contenedor desde sus bordes. Los iconos de categoría se presentan como fondos decorativos.

### Responsive y modelo de caja

La base móvil se amplía desde `40rem` y `68.75rem`, equivalentes a 640 y 1100 px con un tamaño raíz de 16 px. Las tarjetas usan `minmax(0, 1fr)` y permiten que los textos se acomoden sin forzar alturas rígidas.

Se practicaron Grid para la distribución, Flexbox para alinear contenido, unidades rem, interlineado sin unidad y tokens reutilizables para espacios, radios, colores y tipografía. También se comprobó cómo `box-sizing: border-box` incluye el borde en el tamaño del avatar.

### Interacción y accesibilidad

Los controles declaran `type="button"`, conservan el teclado nativo y muestran un contorno mediante `:focus-visible`. El periodo activo usa `aria-pressed` además de una diferencia visual.

El avatar tiene texto alternativo vacío porque el nombre aparece al lado. Las franjas decorativas se excluyen mediante `aria-hidden`. Los botones de opciones tienen nombres específicos para cada actividad.

La revisión de contraste llevó a cambiar «Report for» a blanco. El contraste de los periodos inactivos permanece como limitación conocida y se documenta debajo.

### Trabajo por hitos

El desarrollo avanzó desde HTML y tipografía hasta presentación móvil, tablet, escritorio e interacción. Los commits en inglés agrupan cambios relacionados. Revisar diferencias, recursos y comportamiento antes de confirmar ayudó a detectar errores sin mezclar avances independientes.

## Pruebas y límites

Se revisó la implementación local con Chrome y herramientas temporales de comprobación. Estas herramientas no forman parte de las dependencias del proyecto.

| Comprobación | Resultado |
| --- | --- |
| Seis actividades y tres periodos | Los 36 valores actuales y anteriores coinciden con `data.json` |
| Cero, singular/plural y etiquetas anteriores | Correctos |
| Selecciones repetidas y regreso a otros periodos | Datos y `aria-pressed` coherentes |
| Tab, Shift+Tab, Enter y Espacio | Recorrido y activación correctos, con foco visible |
| Anchos 320, 375, 768 y 1440 px | Sin desbordamiento horizontal en las pruebas |
| Límites 639/640 y 1099/1100 px | Cambio correcto de distribución |
| Ventana de 1440 × 400 px y zoom real 200 %/400 % | Inicio y final alcanzables mediante scroll |
| HTML-Validate con reglas recomendadas | 0 errores y 0 advertencias |
| Sintaxis CSS y JavaScript | Sin errores detectados |
| Fuente renderizada y recursos locales | Rubik 300/400/500 y recursos cargados correctamente |
| Consola y `git diff --check` durante la revisión | Sin errores ni problemas de espacios |

**Limitaciones conocidas**

- Los periodos inactivos conservan un contraste aproximado de 3.79:1 sobre su fondo. La revisión con axe-core lo señala frente al objetivo de 4.5:1 para ese texto. La corrección de «Report for» ya está aplicada.
- Las pruebas automáticas y de teclado no sustituyen una prueba con lector de pantalla. Esa comprobación no se ha realizado.
- Existen pequeñas diferencias visuales con los JPG, como el tamaño del avatar y la altura de las tarjetas móviles.
- Las pruebas y capturas corresponden a la versión local. El enlace público debe comprobarse nuevamente después de publicar estos cambios.

## Trabajo futuro

La ampliación acordada consiste en un menú por actividad con la opción «Ver detalle», que permita consultar las horas actuales y anteriores de Daily, Weekly y Monthly reutilizando `data.json`.

Antes de implementarlo habrá que definir su presentación y comprobar apertura, cierre, navegación por teclado, estado accesible y gestión del foco. El reto original no especifica las acciones de ese menú.

## Colaboración con IA

Desarrollé el HTML, CSS y JavaScript con acompañamiento de ChatGPT/Codex como guía. La colaboración incluyó planificación por hitos, explicación de conceptos, revisión de cambios, sugerencias de commits y comprobaciones funcionales, responsive y de accesibilidad.

La IA también redactó estos README y tomó capturas reales de la implementación. La documentación describe las decisiones finalmente implementadas y distingue el trabajo futuro y las pruebas pendientes.

## Autor y créditos

Desarrollado por [JesuSaid](https://github.com/JesuSaid). Diseño y recursos del reto de [Frontend Mentor](https://www.frontendmentor.io). Las referencias del proyecto están en `design/` y la paleta original en [style-guide.md](./style-guide.md).
