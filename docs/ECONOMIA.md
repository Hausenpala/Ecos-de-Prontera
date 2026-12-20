# Sprint 5 · Ritmo de la primera entrega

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

Los porcentajes miden existencias. Aún se requiere el oficio anterior y Job 17 o 20 según la [misión](REFERENCIA.md#misiones-y-comercio). Knight es inicial y Lord Knight exige Job 20 de Knight. Se conservan las recompensas y los encargos de regiones posteriores. La duración real de una aventura, las muertes y los desvíos quedan para las [pruebas del jugador](../BACKLOG.md#sprint-5--misiones-y-economía-de-progresión).

## Fichas y cartas

Para 1.500 bajas repartidas por igual, sin contar jefes ni mejoras, los factores son 1, 0,90, 0,79 y 0,70. La media de fichas es 69,9 a una tasa base de 5,5 %. Una caja de Kafra cuesta 65 y completar los cinco rangos de un atributo cuesta 525, unas 7,5 aventuras de ese tamaño si todo se dedica a ese atributo. Se mantienen los precios.

La tasa base de cartas en prueba es 0,15 %. La media calculada es 1,907 cartas y la probabilidad de obtener al menos una es 85,16 %, calculada como uno menos el producto de las probabilidades de fallar las 375 tiradas de cada tramo. Cada especie depende de cuántas veces aparezca. Un jefe con una sola tirada por aventura tardará mucho más en subir de nivel. El máximo +100 es un límite de crecimiento, sin garantía de alcanzarlo durante la progresión. Registrar especies, repetidas y niveles útiles antes de volver a ajustar la tasa.
