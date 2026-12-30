# Sprints 23 y 24 · Equipo, balance y habilidades

## Director

El selector de expedición fija la dificultad al salir. Se mantiene durante viajes y portales, independientemente de Clásico o Rush. Media conserva los cálculos y las claves de récord de 22.2. Las demás añaden un sufijo. Referencia en [catalog.js](../catalog.js).

| Valor relativo a Media | Fácil | Difícil |
| --- | ---: | ---: |
| HP de enemigos normales | 0,82 | 1,25 |
| HP de guardianes, MVP y líderes | 0,80 | 1,38 |
| Daño enemigo | 0,84 | 1,09 |
| Velocidad de marcha | 0,90 | 1,05 |
| Probabilidad de variante veloz | −4 puntos | +9 puntos |
| Límite de población | 0,86 | 1,08 |
| Frecuencia de refuerzos | 0,87 | 1,12 |
| Presupuesto de ataques simultáneos | −1, mínimo 2 | +1 |
| Recarga especial y descansos entre combos | 1,14 | 0,90 |
| Primera nidada de Infestación | 0,80 | 1,10 |
| Probabilidad de poción por baja | 1,55 | 0,72 |
| Zeny y probabilidad de equipo por baja | 1 | 1,25 |

Los plazos de esquiva, la tercera baja asistida, los cofres, la EXP por enemigo, las cartas y la extracción mantienen sus reglas. La tirada de equipo del MVP sigue garantizada. Los portales conservan la dificultad. Se mantiene el límite de 25/50/100 en Infestación y las cinco rondas de la torre. La cifra de botín expresa una probabilidad relativa por baja, no el rendimiento por minuto.

## Equipo y taller

I–IV indica calidad. El nivel de objeto (iLv) del botín usa el mayor entre 1, el CL mínimo y el nivel de la criatura. Una pieza antigua sin dato usa el CL mínimo con piso 1. La mochila, Kafra y la forja ordenan de mayor a menor. El catálogo agrupa modelos, no copias. Las cartas siguen las cinco filas de equipo.

La primera entrega de camisa queda registrada en `starters` aun tras venderla. Solo puede venderse libre de equipos y reservas. Las armas iniciales quedan protegidas, incluido el arco de respaldo. Las seis recetas se incorporan al taller con materiales de mochila y almacén. Fabricables solo muestra lo que ya se puede crear.

## Técnicas y música

El [catálogo](REFERENCIA.md#revisión-visual-de-habilidades) compara archivos PNG. Se sustituyeron las imágenes genéricas por otras del cliente local, incluidas equivalencias temáticas para pasivas propias. Shield Chain reparte el golpe en cinco vuelos, Asura usa sus seis caracteres y Gunslinger distingue ráfagas, rifle, escopeta y granadas. Los impactos comunes usan el atlas de conjuros.

Por zona conserva el cambio automático. Las listas Tranquila y Acción utilizan los archivos locales de la selección del proyecto y permanecen al cambiar de región. Pausa y volumen se guardan por navegador. Referencias para la selección de campo en [iRO Wiki](https://irowiki.org/wiki/BGM_Files) y [listado de mapas y pistas](https://rakurariho.net/cosmology/system/music/index.html).

## Pruebas reproducibles

- `node sprint24.cjs` comprueba perfiles, orden, 96 combinaciones, 100.000 bajas simuladas por nivel y los efectos prioritarios.
- `node navegador.cjs --plaza --equipo` comprueba el selector, taller, cartas, forja y listas. `--cuentas` usa transporte simulado. `--encuentros` comprueba las vistas en cinco tamaños.
- Para validar sensaciones, repetir una ruta con el mismo equipo y registrar bajas, curación, daño recibido, duración de cada jefe y ganancias por minuto. Las simulaciones no miden la dificultad percibida.
