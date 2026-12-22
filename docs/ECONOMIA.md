# Economía de las aventuras

## Sprint 7 · Equipo y presión regional

Ejecutar `node economia.cjs --regiones` desde la raíz. Son 500 muestras de botín por región, con semilla 2177, sin Botín, cofres ni cacerías. Cada una usa 375 bajas por tramo y sus cuatro jefes. Se mantiene la mezcla de especies y élites de la [muestra de entregas](#muestra-reproducible). Se compara al mismo Warrior a dos niveles fijos. La primera pieza compatible cumple oficio y CL, aunque sea igual o peor que la que lleva. La mediana cuenta bajas, incluidos los jefes, solo en las muestras donde cayó una. Los duplicados son modelos repetidos dentro de una misma muestra.

| Región | Piezas por muestra | Duplicadas | Al menos una a CL 1 | Mediana CL 1 | Al menos una a CL 10 | Mediana CL 10 |
|---|---:|---:|---:|---:|---:|---:|
| Prontera | 4,33 | 4,5 % | 41,8 % | 579 | 88,4 % | 376 |
| Payon | 5,26 | 6,8 % | 10,4 % | 1128 | 90,8 % | 376 |
| Morroc | 5,72 | 8,7 % | 13,8 % | 373 | 88,6 % | 509 |
| Geffen | 6,03 | 9,4 % | 0 % | — | 97,2 % | 256 |

El coste de entrar temprano se ve sobre todo en Geffen. Para Warrior, el CL cambia más el acceso al equipo que la cantidad de piezas. La proporción de modelos repetidos queda por debajo del 10 % en las cuatro rutas. Por ahora se mantienen los 81 modelos. Antes de ampliar el catálogo o añadir afijos, registrar cuántas piezas mejoran el conjunto real y qué posiciones quedan vacías. El refinado de accesorios afectaría a dos posiciones por personaje además de sus cartas. Queda pendiente comparar el aporte conjunto de ambos accesorios con una pieza de armadura refinada.

### Presión y recompensas por tramo

La tabla muestra los multiplicadores regionales y la media de piezas de los tramos 1 a 4. Los refuerzos por segundo parten de 0,6–1,6 / 1–2,4 / 2,4–3,6 / 3,6–5 antes de multiplicar por densidad, con topes de 55–120 / 80–175 / 175–240 / 240–320 enemigos. Las patrullas adicionales dependen del tiempo y del espacio disponible.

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

La receta previa de Lord Knight alcanzaba 0 %, 1 % y 20 % respectivamente en esta muestra. Conviene reservar hierro y Oridecon si se busca ese sello. Para Super Novice, las dos victorias de Prontera que desbloquean Novice también aportan materiales.

Los porcentajes miden existencias. Aún se requiere el oficio anterior y Job 10 para Super Novice, 17 o 20 según la [misión](REFERENCIA.md#misiones-y-comercio). Knight es inicial y Lord Knight exige Job 20 de Knight. Se conservan las recompensas y los encargos de regiones posteriores. La duración real de una aventura, las muertes y los desvíos quedan para las [pruebas del jugador](../BACKLOG.md#sprint-5--misiones-y-economía-de-progresión).

## Fichas y cartas

Con 1.500 bajas comunes repartidas por igual entre los tramos, los factores son 1, 0,90, 0,79 y 0,70. A 5,5 % de base se esperan 69,9 fichas. Una caja cuesta 65. Los cinco primeros rangos de un atributo pasan de 525 a 450 fichas. Los ocho suman 1.080 fichas, unas 15,4 muestras si se dedica todo a ese atributo. En los ocho atributos anteriores el bono por rango baja un 20 % y el máximo total sube un 28 %. Puntería alcanza +8 HIT. Cada herramienta completa cuesta 300 fichas por tres usos extra. [Precios y migración](DATOS.md#desbloqueos-permanentes).

| Carta | Tramo 1 | Tramo 2 | Tramo 3 | Tramo 4 | Tramo 4 con Botín máximo |
|---|---:|---:|---:|---:|---:|
| Común o élite | 0,10 % | 0,09 % | 0,079 % | 0,070 % | 0,08792 % |
| Mimic, cacería o minijefe | 0,08 % | 0,072 % | 0,0632 % | 0,056 % | 0,070336 % |
| MVP | — | — | — | 0,50 % | 0,628 % |

Con esas 1.500 bajas comunes se esperan 1,271 cartas y un 71,97 % de probabilidad de al menos una. Con Botín al máximo (×1,256) se esperan 1,597 y un 79,76 %. La probabilidad se obtiene restando de uno el producto de las probabilidades de fallar las 375 tiradas de cada tramo. Se excluyen los jefes de este cálculo. La tasa de 0,08 % para encuentros poco frecuentes es de prueba. Registrar las repeticiones por especie, especialmente las que tienen una sola oportunidad por ruta.
