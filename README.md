# Time tracking dashboard

Soluci?n del reto Time tracking dashboard de Frontend Mentor. Un panel responsive presenta el tiempo dedicado a seis actividades y permite consultar sus estad?sticas diarias, semanales y mensuales.

[English version](./README-en.md) ? [Sitio publicado](https://jesusaid.github.io/Time-tracking-dashboard/) ? [Repositorio](https://github.com/JesuSaid/Time-tracking-dashboard)

## Funcionalidades

- Perfil de Jeremy Robson y actividades Work, Play, Study, Exercise, Social y Self Care.
- Selecci?n exclusiva entre Daily, Weekly y Monthly. Daily es el periodo inicial.
- Horas actuales y anteriores para cada actividad, con las etiquetas Yesterday, Last Week y Last Month.
- Presentaci?n de cero horas y distinci?n entre `1hr` y `hrs`.
- Distribuci?n de una columna en m?vil, dos columnas de actividades en tablet y tres junto al perfil vertical en escritorio.
- Estados de hover, selecci?n y foco visible.

Los botones de tres puntos tienen nombre accesible y est?n preparados para una ampliaci?n posterior. Actualmente no abren un men? ni ejecutan acciones.

## Capturas reales

Capturas de la implementaci?n local, tomadas en Chrome. Los periodos elegidos muestran las tres vistas disponibles. Al recargar, el panel vuelve a Daily.

### Escritorio ? Daily ? 1440 ? 1024

![Panel de escritorio con el perfil a la izquierda y seis actividades en el periodo Daily](./assets/images/dashboard-desktop-daily.png)

### M?vil ? Weekly ? ancho de 375 px

Captura de p?gina completa, con las seis actividades en una columna.

![Panel m?vil completo con Weekly seleccionado](./assets/images/dashboard-mobile-weekly.png)

### Tablet ? Monthly ? ancho de 768 px

![Panel tablet con Monthly seleccionado y actividades en dos columnas](./assets/images/dashboard-tablet-monthly.png)

## Tecnolog?as

- HTML sem?ntico, encabezados jer?rquicos, listas y botones nativos.
- CSS con propiedades personalizadas, Grid, Flexbox, clases BEM y propiedades l?gicas.
- Enfoque mobile-first con media queries `min-width`.
- JavaScript nativo para eventos, atributos de datos y actualizaci?n del DOM.
- Rubik alojada localmente, pesos 300, 400 y 500, con `font-display: swap`.
- Git para organizar avances relacionados y GitHub Pages como alojamiento.

La aplicaci?n no necesita dependencias, frameworks ni compilaci?n.

## Ejecutar en local

Clona el repositorio y abre `index.html` en el navegador. Tambi?n puedes usar la extensi?n Live Server de tu editor para trabajar con recarga autom?tica.

```sh
git clone https://github.com/JesuSaid/Time-tracking-dashboard.git
cd Time-tracking-dashboard
```

Los recursos usan rutas relativas. La aplicaci?n actual no solicita `data.json` mediante `fetch`, por lo que no necesita un servidor para cargar las estad?sticas.

## Organizaci?n

| Ruta | Funci?n |
| --- | --- |
| `index.html` | Perfil, controles, seis tarjetas y estad?sticas de los tres periodos |
| `styles.css` | Tokens, componentes, estados y distribuci?n responsive |
| `fonts.css` | Declaraciones locales de Rubik |
| `script.js` | Selecci?n de periodo, visibilidad y estado accesible |
| `data.json` | Datos originales usados para contrastar las cifras del HTML |
| `assets/images/` | Avatar, iconos, favicon y capturas reales |
| `assets/Rubik/` | Archivos de la tipograf?a |
| `design/` | Referencias visuales originales |

## Decisiones y aprendizajes

### Estructura y datos

Cada tarjeta contiene tres bloques de estad?sticas identificados mediante `data-timeframe`. Solo el bloque del periodo seleccionado permanece visible. Esta soluci?n permite practicar la relaci?n entre HTML y JavaScript y conservar la estructura de las tarjetas.

Las cifras y sus textos est?n escritos en HTML. `data.json` sirve como referencia de comprobaci?n y no se lee durante la ejecuci?n. Si se modifican los datos originales, tambi?n hay que actualizar el HTML.

### Una funci?n compartida

Los botones se seleccionan con `querySelectorAll` y cada evento obtiene el periodo desde `dataset.timeframe`. La funci?n `updateStatistics` recorre los bloques y modifica su propiedad `hidden`. Despu?s actualiza `aria-pressed` para que solo un bot?n represente la selecci?n activa.

La misma funci?n sirve para los tres periodos y las seis actividades. No se reconstruyen los controles, por lo que el foco se conserva durante el cambio.

### Decoraci?n y contenido

Cada actividad combina una franja decorativa y una superficie de contenido. El contenedor usa `position: relative` y reserva espacio superior con `padding-block-start`. La franja usa posicionamiento absoluto con `inset: 0`, mientras que el contenido participa en el flujo y se pinta por encima.

Esto permiti? comprender por qu? el padding desplaza el contenido en el flujo, mientras que la decoraci?n absoluta ocupa el contenedor desde sus bordes. Los iconos de categor?a se presentan como fondos decorativos.

### Responsive y modelo de caja

La base m?vil se ampl?a desde `40rem` y `68.75rem`, equivalentes a 640 y 1100 px con un tama?o ra?z de 16 px. Las tarjetas usan `minmax(0, 1fr)` y permiten que los textos se acomoden sin forzar alturas r?gidas.

Se practicaron Grid para la distribuci?n, Flexbox para alinear contenido, unidades rem, interlineado sin unidad y tokens reutilizables para espacios, radios, colores y tipograf?a. Tambi?n se comprob? c?mo `box-sizing: border-box` incluye el borde en el tama?o del avatar.

### Interacci?n y accesibilidad

Los controles declaran `type="button"`, conservan el teclado nativo y muestran un contorno mediante `:focus-visible`. El periodo activo usa `aria-pressed` adem?s de una diferencia visual.

El avatar tiene texto alternativo vac?o porque el nombre aparece al lado. Las franjas decorativas se excluyen mediante `aria-hidden`. Los botones de opciones tienen nombres espec?ficos para cada actividad.

La revisi?n de contraste llev? a cambiar ?Report for? a blanco. El contraste de los periodos inactivos permanece como limitaci?n conocida y se documenta debajo.

### Trabajo por hitos

El desarrollo avanz? desde HTML y tipograf?a hasta presentaci?n m?vil, tablet, escritorio e interacci?n. Los commits en ingl?s agrupan cambios relacionados. Revisar diferencias, recursos y comportamiento antes de confirmar ayud? a detectar errores sin mezclar avances independientes.

## Pruebas y l?mites

Se revis? la implementaci?n local con Chrome y herramientas temporales de comprobaci?n. Estas herramientas no forman parte de las dependencias del proyecto.

| Comprobaci?n | Resultado |
| --- | --- |
| Seis actividades y tres periodos | Los 36 valores actuales y anteriores coinciden con `data.json` |
| Cero, singular/plural y etiquetas anteriores | Correctos |
| Selecciones repetidas y regreso a otros periodos | Datos y `aria-pressed` coherentes |
| Tab, Shift+Tab, Enter y Espacio | Recorrido y activaci?n correctos, con foco visible |
| Anchos 320, 375, 768 y 1440 px | Sin desbordamiento horizontal en las pruebas |
| L?mites 639/640 y 1099/1100 px | Cambio correcto de distribuci?n |
| Ventana de 1440 ? 400 px y zoom real 200 %/400 % | Inicio y final alcanzables mediante scroll |
| HTML-Validate con reglas recomendadas | 0 errores y 0 advertencias |
| Sintaxis CSS y JavaScript | Sin errores detectados |
| Fuente renderizada y recursos locales | Rubik 300/400/500 y recursos cargados correctamente |
| Consola y `git diff --check` durante la revisi?n | Sin errores ni problemas de espacios |

**Limitaciones conocidas**

- Los periodos inactivos conservan un contraste aproximado de 3.79:1 sobre su fondo. La revisi?n con axe-core lo se?ala frente al objetivo de 4.5:1 para ese texto. La correcci?n de ?Report for? ya est? aplicada.
- Las pruebas autom?ticas y de teclado no sustituyen una prueba con lector de pantalla. Esa comprobaci?n no se ha realizado.
- Existen peque?as diferencias visuales con los JPG, como el tama?o del avatar y la altura de las tarjetas m?viles.
- Las pruebas y capturas corresponden a la versi?n local. El enlace p?blico debe comprobarse nuevamente despu?s de publicar estos cambios.

## Trabajo futuro

La ampliaci?n acordada consiste en un men? por actividad con la opci?n ?Ver detalle?, que permita consultar las horas actuales y anteriores de Daily, Weekly y Monthly reutilizando `data.json`.

Antes de implementarlo habr? que definir su presentaci?n y comprobar apertura, cierre, navegaci?n por teclado, estado accesible y gesti?n del foco. El reto original no especifica las acciones de ese men?.

## Colaboraci?n con IA

Desarroll? el HTML, CSS y JavaScript con acompa?amiento de ChatGPT/Codex como gu?a. La colaboraci?n incluy? planificaci?n por hitos, explicaci?n de conceptos, revisi?n de cambios, sugerencias de commits y comprobaciones funcionales, responsive y de accesibilidad.

La IA tambi?n redact? estos README y tom? capturas reales de la implementaci?n. La documentaci?n describe las decisiones finalmente implementadas y distingue el trabajo futuro y las pruebas pendientes.

## Autor y cr?ditos

Desarrollado por [JesuSaid](https://github.com/JesuSaid). Dise?o y recursos del reto de [Frontend Mentor](https://www.frontendmentor.io). Las referencias del proyecto est?n en `design/` y la paleta original en [style-guide.md](./style-guide.md).
