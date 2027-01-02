# Economía de las aventuras

## Referencia vigente · tres tramos

Clásico ofrece 900 s de exploración y Rush 540 s. Los factores de botín por tramo son 1, 0,90 y 0,70. El Merchant puede vender una Yggdrasil Berry por 5.000 Zeny en II o III. Resta primero ganancias de aventura, luego saldo anterior. Solo quedan en riesgo las ganancias sin gastar.

Con `node experiencia.cjs`, 25 semillas por escenario y 190 / 360 / 590 bajas en Prontera, Knight alcanza Job 20 sin bono a los 794 s en Clásico. En Rush, con el 60 % de esas bajas, la mediana es 472 s. Eso deja 106 y 68 s de exploración respectivamente. El cálculo excluye combates de jefe del reloj de tramo.

`node economia.cjs --regiones` distribuye 1.500 bajas en tres grupos de 500 y suma dos guardianes y el MVP. Esta muestra compara botín con bajas constantes. Las tablas por sprint que siguen describen la versión de cuatro tramos y quedan como historial.

## CL y Kafra · propuesta en evaluación

El CL y los rangos ya pertenecen a la familia. Hoy la compra consume fichas. En la [simulación de DPS](DPS.md) se prueba un punto cada dos CL, con tope de 50 al CL 100. Son puntos para repartir, sin duplicar la vía actual. Una alternativa a evaluar es conservar las fichas para redistribuir o para servicios de Kafra. Antes de migrar, medir las elecciones de utilidad y definir cómo respetar inversiones previas y rangos que excedan el nuevo presupuesto. El simulador usa un perfil efímero.

## Sprint 18 · Valor por región

Consulta las [tablas de calidad, álbumes, afijos y consumibles](REFERENCIA.md#los-caminos-de-midgard). Los porcentajes anteriores de suficiencia de materiales solo evalúan existencias. Para cobrar un sello cuentan el oficio anterior, el récord de Job y los materiales, cualquiera sea su origen. El acceso regional determina qué enemigos puedes encontrar.

| Origen del equipo compatible | Probabilidad de afijo |
| --- | --- |
| Común, primera o segunda mitad | 0 % / 10 % |
| Élite, primera o segunda mitad | 10 % / 20 % |
| Líder ★ o minijefe | 30 % |
| MVP | 100 % |

La probabilidad se aplica después de conseguir calzado, capa o accesorio. Orc Lord ofrece dos piezas distintas a elegir, una válida para la familia o universal. El botín directo de cartas conserva su tirada. El sorteo de álbumes es independiente de Botín y del modo. En Geffen se obtiene un OCA al completar el pasaporte. En victorias posteriores, 8 % OCA y 0,5 % místico son resultados excluyentes.

## Sprint 7 · Equipo y presión regional

Ejecutar `node economia.cjs --regiones` desde la raíz. Son 500 muestras de botín por región, con semilla 2177, sin Botín, cofres ni cacerías. Cada una usa 375 bajas por tramo y sus cuatro jefes. Se mantiene la mezcla de especies y élites de la [muestra de entregas](#muestra-reproducible). Se compara al mismo Warrior a dos niveles fijos. La primera pieza compatible cumple oficio y CL, aunque sea igual o peor que la que lleva. La mediana cuenta bajas, incluidos los jefes, solo en las muestras donde cayó una. Los duplicados son modelos repetidos dentro de una misma muestra.

| Región | Piezas por muestra | Duplicadas | Al menos una a CL 1 | Mediana CL 1 | Al menos una a CL 10 | Mediana CL 10 |
|---|---:|---:|---:|---:|---:|---:|
| Prontera | 4,33 | 4,5 % | 41,8 % | 579 | 88,4 % | 376 |
| Payon | 5,26 | 6,8 % | 10,4 % | 1128 | 90,8 % | 376 |
| Morroc | 5,72 | 8,7 % | 13,8 % | 373 | 88,6 % | 509 |
| Geffen | 6,03 | 9,4 % | 0 % | — | 97,2 % | 256 |

El coste de entrar temprano se ve sobre todo en Geffen. Para Warrior, el CL cambia más el acceso al equipo que la cantidad de piezas. La proporción de modelos repetidos queda por debajo del 10 % en las cuatro rutas. La medición corresponde a 81 modelos. Con los [140 del sprint 27](SPRINT_27.md), registrar cuántas piezas mejoran el conjunto real y qué posiciones quedan vacías. El refinado de accesorios afectaría a dos posiciones por personaje además de sus cartas. Queda pendiente comparar el aporte conjunto de ambos accesorios con una pieza de armadura refinada.

### Presión y recompensas por tramo

La tabla muestra los multiplicadores regionales y la media de piezas de los tramos 1 a 4. Los refuerzos por segundo parten de 0,6–1,6 / 1–2,4 / 2,4–3,6 / 3,6–5 antes de multiplicar por densidad, con topes de 55–120 / 80–175 / 175–270 / 270–400 enemigos. Las patrullas adicionales dependen del tiempo y del espacio disponible.

| Región | HP | ATQ | Densidad | Equipo ordinario y minerales por baja | Piezas por tramo |
|---|---|---:|---:|---|---|
| Prontera | 1 / 1,045 / 1,09 / 1,135 | 1 | 1 | 1 / 0,90 / 0,79 / 0,70 | 1,05 / 0,95 / 0,91 / 1,41 |
| Payon | 1,34 | 1,14 | 1,10 | 1,5 / 1,35 / 1,185 / 1,05 | 1,34 / 1,20 / 1,12 / 1,60 |
| Morroc | 1,51 | 1,22 | 1,14 | 1,7 / 1,53 / 1,343 / 1,19 | 1,49 / 1,36 / 1,18 / 1,68 |
| Geffen | 1,68 | 1,32 | 1,19 | 1,9 / 1,71 / 1,501 / 1,33 | 1,62 / 1,40 / 1,27 / 1,74 |

El MVP garantiza una pieza, lo que explica el repunte del último tramo. Clásico reparte las oleadas en 20 minutos y Rush en 10 con EXP ×2. Se conserva la curva de EXP Base. La muestra fija las bajas y no mide minutos, derrotas, duración de los combates ni oportunidades de recoger objetos. [Pruebas del jugador](../BACKLOG.md#sprint-7--balance-regional-y-equipamiento).

## Sprint 5 · Ritmo de la primera entrega

El objetivo es conseguir los materiales de un primer sello adicional al de Knight en dos o tres aventuras enfocadas. Boya indica el récord de Job, la clase previa, las cantidades en mochila y en Kafra, el faltante y una pista de zona. El jugador decide qué entregar. La forja y los encargos compiten por los mismos materiales.

## Muestra reproducible

Ejecutar `node economia.cjs` en la raíz del repositorio. Usa la función de botín del juego con semilla 2177 y un perfil aislado sin mejoras. Para calcular la disponibilidad de materiales se acumulan 1.000 pares de aventuras, una en Prontera y otra en Payon. La mitad añade una tercera en Prontera y la otra mitad en Payon.

Cada aventura aporta 375 bajas por tramo y sus cuatro jefes. La muestra aproxima la mezcla de especies con el grupo regional y las destacadas, limita las primeras 105 bajas al grupo inicial y marca como élite una de cada 19 bajas ordinarias. Se recoge todo, sin cofres, desvíos de cacería, compras ni gastos. Cada fila se evalúa por separado sobre el mismo botín.

| Materiales suficientes para | Tras dos | Tercera en Prontera | Tercera en Payon |
|---|---:|---:|---:|
| Assassin | 40 % | 81 % | 48 % |
| Super Novice | 5 % | 86 % | 7 % |
| Lord Knight | 35 % | 52 % | 82 % |
| Hunter | 34 % | 83 % | 44 % |
| Bard | 42 % | 71 % | 56 % |
| Dancer | 32 % | 48 % | 69 % |
| Wizard | 31 % | 42 % | 74 % |
| Sage | 44 % | 60 % | 72 % |

La receta previa de Lord Knight alcanzaba 0 %, 1 % y 20 % respectivamente en esta muestra. Conviene reservar hierro y Oridecon si se busca ese sello. Para Super Novice, las dos victorias que desbloquean Novice también aportan materiales.

Los porcentajes miden existencias. Aún se requiere el oficio anterior y Job 10 para Super Novice, 17 o 20 según la [misión](REFERENCIA.md#misiones-y-comercio). Knight es inicial y Lord Knight exige Job 20 de Knight. Se conservan las recompensas y los encargos de regiones posteriores. La duración real de una aventura, las muertes y los desvíos quedan para las [pruebas del jugador](../BACKLOG.md#sprint-5--misiones-y-economía-de-progresión).

## Sprint 16

Ejecutar `node experiencia.cjs`. Se reproducen recompensas en Prontera con 25 semillas por escenario, sin equipo adicional. La referencia supone 190, 290, 430 y 590 bajas de oleada por tramo, la mitad en Rush, con un élite cada 19 y los cuatro jefes. La simulación mide EXP por bajas y presupone las victorias. Falta validar el ritmo de combate con el jugador.

| Mediana con cambio en Job 15 | Ascenso Clásico | Knight 20 Clásico | Knight 20 Rush |
|---|---:|---:|---:|
| Sin bono | 8:04 | 17:42 | 8:44 |
| EXP +10 % | 7:29 | 16:50 | 8:18 |
| EXP +20 % | 7:01 | 16:06 | 7:56 |
| 40 % más bajas y dos ★, sin bono | 5:48 | 14:37 | 7:06 |

Al aplazar hasta Job 20 sin bono, la mediana de Knight 20 es 19:31 o 9:43. El modelo anterior sin bono terminaba en Knight 15 en la muestra de referencia. La corrección por densidad es una estimación moderada a partir del [piloto](RENDIMIENTO.md#prontera-y-ataques-básicos). El multiplicador de Job se calibró aparte para Prontera. El informe separa las fuentes de Job y muestra segundos de ruta, sin espera del Warp ni duración del combate del jefe.

## Fichas y cartas

Con 1.500 bajas comunes repartidas por igual entre los tramos, los factores son 1, 0,90, 0,79 y 0,70. A 5,5 % de base se esperan 69,9 fichas. Una caja cuesta 65. Los primeros cinco rangos porcentuales cuestan 90 fichas y los 20 suman 960, unas 13,7 muestras. El coste medio por punto porcentual de EXP baja de 56,25 a 48 fichas. Puntería alcanza +10 HIT por 810 fichas. Cada herramienta completa cuesta 300 fichas por tres usos extra. [Precios y migración](DATOS.md#desbloqueos-permanentes).

| Carta | Tramo 1 | Tramo 2 | Tramo 3 | Tramo 4 | Tramo 4 con Botín máximo |
|---|---:|---:|---:|---:|---:|
| Común o élite | 0,10 % | 0,09 % | 0,079 % | 0,070 % | 0,08792 % |
| Mimic, cacería o minijefe | 0,08 % | 0,072 % | 0,0632 % | 0,056 % | 0,070336 % |
| MVP | — | — | — | 0,50 % | 0,628 % |

Con esas 1.500 bajas comunes se esperan 1,271 cartas y un 71,97 % de probabilidad de al menos una. Con Botín al máximo (×1,256) se esperan 1,597 y un 79,76 %. La probabilidad se obtiene restando de uno el producto de las probabilidades de fallar las 375 tiradas de cada tramo. Se excluyen los jefes de este cálculo. La tasa de 0,08 % para encuentros poco frecuentes es de prueba. Registrar las repeticiones por especie, especialmente las que tienen una sola oportunidad por ruta.
