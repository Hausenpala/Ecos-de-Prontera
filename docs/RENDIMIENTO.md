# Rendimiento en campo

## Sprint 25

### Qué cambió

- Las etiquetas de [botín](../drops.js) marcan las filas ocupadas en una pasada por los nombres visibles. Conservan la separación anterior. La hoja de iconos solo se crea con 12 objetos o más y ocupa como máximo 768 × 768 píxeles (2,25 MiB RGBA sin contar copias del navegador). Si se llena, se dibuja directamente. Sombras compartidas, sin recortar recompensas.
- El combate compacta las listas de efectos y enemigos en orden. La navegación almacena ocho vecinos por celda en memoria contigua. El radar descarta copas fuera de vista y reutiliza la cuadrícula de botín. Al viajar se reciclan los lienzos de árboles y se liberan los sobrantes. Se mantiene el reinicio del fondo porque limpiarlo a mano retrasó el cambio de zona.
- Barras y botones actualizan solo los valores que cambian. El sonido ambiente reutiliza clips pausados. La mochila genera texto de búsqueda solo cuando hay una consulta. La reserva de expedición copia las piezas solo al recalcular propietarios. Se serializa de inmediato tanto para cuenta como para invitado.

### Comparación local

Edge temporal, RTX 4080, aceleración activa, 1920 × 1080. Versión 24 (`1c31079`) frente a 25. Milisegundos de trabajo JavaScript, mediana / percentil 95. El suelo incluye dibujo y HUD. No mide la presentación completa en pantalla.

| Escena | 24 | 25 |
| --- | ---: | ---: |
| Sin objetos | 0,3 / 0,5 | 0,3 / 0,4 |
| 100 dispersos | 0,8 / 1,0 | 0,6 / 0,7 |
| 100 juntos | 1,1 / 1,4 | 0,6 / 0,9 |
| 400 dispersos | 1,7 / 2,0 | 1,0 / 1,3 |
| 400 juntos | 17,9 / 18,4 | 1,0 / 1,2 |
| Ordenar 500 piezas | 1,3 / 1,6 | 0,2 / 0,5 |
| Calcular y serializar reservas de 500 piezas | 0,5 / 0,6 | 0,2 / 0,3 |
| 320 enemigos con efectos | 3,3 / 3,7 | 3,4 / 3,9 |

La horda mantuvo la misma suma de posiciones (141809245) y cero intervalos sobre 25 ms en 180 cuadros después del calentamiento. No se aprecia una mejora en CPU en esa escena. A 3840 × 2160 se observaron 13 intervalos sobre 25 ms en la referencia y 2 y 4 en dos repeticiones finales. Aún hay picos, sobre todo al primer uso. Con 400 objetos juntos en 4K, las tres repeticiones dieron una mediana de 1,0 ms de trabajo.

Tras diez vueltas por los cuatro primeros tramos, la memoria JS pasó de 11,2 a 10,6 MiB y los buffers externos de 0,8 a 1,1 MiB. En la versión 25, entre vueltas 1 y 10, hubo 635 nodos y 172 escuchas en ambos extremos. Estas cifras excluyen el coste total de las texturas y del proceso. Queda contrastar en móvil físico y equipos de poca RAM.

En [Payon](#payon-con-pocos-enemigos), una primera baja con Envenom registró un intervalo de 660 ms, con 1,8 ms de simulación y 3,2 ms de envío de dibujo. En dos sesiones nuevas el mismo cuadro dio 10 y 10,1 ms. Las tres ejecuciones resolvieron las nueve bajas en cada variante. No hay causa confirmada para el pico. Mantener el caso abierto.

### Repetición

Desde la raíz, `node sprint25.cjs` comprueba 1.200 etiquetas frente a la búsqueda anterior, límite del atlas, recogida de 400 unidades y aislamiento del equipo en riesgo. `node navegador.cjs --rendimiento --perfil25` usa una partida temporal con semilla 2177, tres series por escena de 54 cuadros (se descartan seis, la tabla usa la segunda serie), 45 operaciones con la mochila y diez vueltas con recolección de memoria en las vueltas 1, 5 y 10. `--suelo25` limita la prueba al botín y `--viajes25` omite el suelo. Para las hordas usar `node navegador.cjs --rendimiento --carga`. Añadir `--4k` a cualquiera de las pruebas de navegador. Los bancos de pruebas no se cargan desde el juego.

## Prontera y ataques básicos

Sprints 14 y 15. Comparación con ed2fdb2 en Camino real, Edge 1920 × 1080, RTX 4080, 400 enemigos y efectos, caso [400,true] en measure. Tras 45 cuadros de calentamiento se tomaron 180 muestras por versión.

| Medida | Anterior | Piloto |
| --- | ---: | ---: |
| Trabajo mediano / p95 | 3,5 / 4,3 ms | 3,7 / 4,9 ms |
| Intervalos sobre 25 ms en muestra | 0 | 0 |
| Peor intervalo de calentamiento | 280 ms | 250 ms |
| Memoria JS aproximada / fondo RGBA / tintes | 13 / 41 / 33 MiB | 13 / 41 / 33 MiB |

La memoria JS procede de performance.memory. El fondo se estima a cuatro bytes por píxel. Falta medir RAM total de proceso en partidas largas. El piloto amplía el terreno en pantalla usando la misma textura. Revisar nitidez en juego antes de extenderlo.

Ejecutar `node densidad.cjs` desde el repositorio. La VM toma los primeros 30 s de cada tramo en Prontera, semilla 2177, jugador inmóvil o en trayectoria circular, en Clásico y Rush. El control elimina como máximo un objetivo en 220 unidades cada medio segundo. Para la línea anterior usar el mismo guion con tests.cjs de ed2fdb2. Las cifras resumen los cuatro tramos. El guion muestra el desglose de EXP Base, Job, cacerías y unidades cercanas.

| Control | Bajas/min antes | Bajas/min piloto | ★ antes / piloto |
| --- | ---: | ---: | ---: |
| Clásico quieto | 60 | 57 | 0 / 0 |
| Clásico en movimiento | 79,5 | 68,5 | 2 / 0 |
| Rush quieto | 60,5 | 57 | 0 / 0 |
| Rush en movimiento | 79,5 | 72 | 2 / 0 |

Con `node densidad.cjs --combate` se usa autoAttack con regeneración real de SP. Thief Base 45 intercambia 32 y 10 de AGI e INT, y rangos 5 y 1 de Double Attack y Envenom. En Clásico, quieto, la variante de AGI registró 69,5 bajas/min, 10.495 de daño efectivo y 154 SP gastados, frente a 81 bajas/min, 12.495 y 140 SP con Envenom. La trayectoria móvil produjo 16,5 y 25 bajas/min respectivamente. El ensayo aísla el combate sin subir de nivel ni morir. Una semilla y un cambio en encuentros ★ no bastan para decidir el recorte de EXP. Medir aventuras completas de Knight en el sprint 16.

`node tests.cjs` compara 60 s de básicos cada 250 ms en daga, arco y vara, con habilidades, sin ellas y sin SP. También verifica el contacto al cruzar cinco especies a dos velocidades y al salir de alcance.

## Aviso de ascenso en Payon 1

Dos pruebas cortas con Edge sin ventana a 1920 × 1080, aceleración activa en RTX 4080 y perfil temporal. Se usó un encuentro controlado con Thief, Envenom y 60 enemigos. Al pasar de Job 14 a 15 se eligió la habilidad, se esperó unos cinco segundos en la oferta real de Assassin y se pulsó «Más adelante». Se midieron cinco segundos tras el clic y tres tras el Warp. Son muestras técnicas con sonido desactivado.

| Prueba | Máximo previo | p95 tras aplazar | Máximo tras aplazar | Máximo tras Warp |
| --- | --- | --- | --- | --- |
| 1 | 150 ms | 10,1 ms | 20,1 ms | 10,1 ms |
| 2 | 149,6 ms | 10,1 ms | 10,2 ms | 10,3 ms |

La memoria residente del proceso de renderizado pasó de 817 a 844 MiB y de 822 a 849 MiB. Tras cambiar de tramo llegó a 923 y 930 MiB. La memoria de JavaScript tras aplazar fue de 11,5 y 11,2 MiB. El tiempo entre cuadros siguió estable. En otro control, al retrasar las primeras bajas, el pico de 160 ms apareció en el primer intervalo, antes de combatir. Sigue sin determinarse la causa de los tirones reportados en partidas reales.

El medidor de la aventura se retiró del bucle, la pausa y el resumen. El banco externo se ejecuta por separado. Para investigar una recurrencia, anotar mapa, acción, duración y si se soluciona al cambiar de tramo.

## Payon con pocos enemigos

Ejecutar `node navegador.cjs --rendimiento --payon` en la raíz del repositorio. [El banco](../rendimiento.cjs) prepara Assassin, seis enemigos de fondo y tres blancos de 1 HP. Cada escena repite tres grupos de bajas y comprueba que se resuelvan nueve. Ejecuta el campo de Envenom, el daño, el botín, la recogida y el dibujo a pasos controlados. En el tercer tramo uno de los seis es Bigfoot. El jefe se dibuja sin ejecutar su ciclo de ataques. El sonido queda silenciado y la partida del jugador está aislada.

En cada serie se indican los intervalos máximos por fase en ms. Cada entrada de `picos` muestra el cuadro, la fase, el intervalo entre callbacks, el coste de la lógica y el coste de enviar el dibujo e interfaz. Comparación del coste de dibujo del primer grupo de bajas a 1080p en Edge temporal, antes y después de preparar las poses por ruta.

| Escena | Antes | Después |
|---|---:|---:|
| Payon 1 · Envenom con caídas | 25,0 ms | 1,6 ms |
| Payon 1 · Envenom ocultando solo la caída en el banco de prueba | 0,8 ms | 0,5 ms |
| Payon 1 · Golpe directo con caídas | 33,6 ms | 0,7 ms |
| Payon 3 · Envenom con Bigfoot presente | 33,2 ms | 0,9 ms |

La primera caída concentraba el coste incluso con golpe directo. La imagen de 4096 × 2641 ocupa 41,3 MiB en RGBA. El juego ahora prepara una hoja de 1024 × 1209 en Payon, unos 4,7 MiB adicionales que reutiliza durante los cuatro tramos. La preparación ocurre al entrar en la región. Se conservan las 673 poses y el original como respaldo.

En la última repetición, los intervalos de las bajas con Envenom en Payon 1 y 3 fueron de hasta 10,1 ms. En una repetición anterior ya con la corrección hubo un intervalo de 40,1 ms durante la animación. Estos valores dependen del equipo y la carga concurrente. No explican todos los picos de una partida normal.

Edge identificó la RTX 4080 y declaró activos Canvas 2D, rasterización y composición acelerados en el proceso temporal. Se consulta solo ese proceso. La configuración del navegador habitual se conserva.

## Cómo repetir la prueba de oleadas

Desde la raíz del repositorio con Node 24 y Edge o Chrome, cerrar otros bancos de rendimiento y ejecutar por separado los comandos.

```powershell
node navegador.cjs --rendimiento
node navegador.cjs --rendimiento --4k --carga
```

[El banco](../rendimiento.cjs) usa un perfil temporal y sustituye el bucle de la plaza por una escena sintética de Camino real con semilla 2177. Mantiene el minimapa, mueve al objetivo y ejecuta movimiento, separación, dibujo e interfaz. Cada cuadro avanza un paso fijo de 1/60 s para comparar la misma trayectoria. Se calientan 45 cuadros y se miden 180. La prueba desactiva el sonido y los ataques reales. Los tiempos excluyen la preparación del terreno y el calentamiento inicial de las hojas de color. No evalúa recompensas, escrituras por bajas ni la dificultad real.

- En los sprints 12–13 se compararon 320 y 400 unidades con efectos en Camino real. Para reproducir la comparación, usar los casos `[[320,true],[400,true]]` en measure, resolución 1920 × 1080, semilla 2177, Edge con aceleración, 45 cuadros de calentamiento y 180 de muestra por caso. En RTX 4080, trabajo mediano 3,0 y 3,4 ms, p95 3,7 y 3,9 ms. Tintes 30,5 y 33 MiB. Ningún intervalo sobre 25 ms en las muestras. El primer calentamiento llegó a 270 ms. La prueba aísla movimiento, dibujo e interfaz. Queda medir la RAM total y las partidas largas del sprint 14.
- Sin opciones se miden 55, 175 y 320 enemigos y una cuarta escena con 320 y efectos. La carga máxima tiene 98 enemigos con tinte, 80 objetos, diez indicadores de lanzamiento, 24 cifras, doce caídas y cuatro efectos de fuego.
- `--carga` mide solo esa cuarta escena. `--4k` conserva la ventana de 1920 × 1080 y usa escala de dispositivo 2. `--software` pide al navegador desactivar la GPU. Por omisión, el banco de rendimiento deja la aceleración en manos del navegador. Mantener los mismos parámetros entre revisiones.
- `--capturas` emite la escena como JPEG en base64. La suma de posiciones redondeadas permite detectar divergencias importantes de desplazamiento. Los tiempos de dibujo miden el envío de órdenes. El intervalo entre cuadros incluye las esperas del navegador.

## Mediciones del sprint 6

Comparación con `2f67b78` en Edge sin ventana visible. Dos pares alternados con la misma escena 4K de máxima carga y el mismo banco, usando el juego anterior como referencia y omitiendo allí la lectura del panel nuevo. Los tiempos corresponden a intervalos entre cuadros en milisegundos.

| Ejecución | Mediana | p95 | Máximo | Más de 25 ms |
|---|---:|---:|---:|---:|
| Anterior 1 | 50 | 60,1 | 70,4 | 180/180 |
| Sprint 6, primera | 29,3 | 31,9 | 59,9 | 100/180 |
| Anterior 2 | 50 | 60 | 62,6 | 180/180 |
| Sprint 6, segunda | 29,7 | 39,6 | 70 | 101/180 |

La suma de posiciones fue 104231226 en las cuatro ejecuciones. Las hojas de color ocuparon unos 33 MiB de píxeles en este escenario. El intervalo mediano bajó alrededor de un 41 %. Los máximos siguen siendo variables. Una ejecución independiente del sprint 6 alcanzó 270 ms. No se aisló la causa de ese pico. A 1080p la serie completa del sprint 6 tuvo un p95 de 10,1 ms en las cuatro escenas. En otra prueba a 1080p con carga máxima desde el primer cuadro, el calentamiento alcanzó 280 ms. El panel en Pausa incluye esos primeros cuadros. El resultado depende del equipo, navegador y carga simultánea. Falta contrastarlo con la partida real del jugador.

El [motor](MOTOR.md#rendimiento-en-campo) conserva las mismas poses y filtros, la resolución, las sombras, los indicadores, la población y el orden de las colisiones. La caché pertenece a la aventura. Su límite de 48 MiB corresponde a píxeles RGBA de las hojas tintadas, sin contar las superficies temporales y la memoria interna del navegador.
