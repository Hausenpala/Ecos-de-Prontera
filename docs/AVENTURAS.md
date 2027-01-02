# Aventuras · Informe de la entrega en arenas

Piloto de los dos documentos directorales. La primera etapa reorganiza los campos y calibra la experiencia. La continuación habilita los otros formatos. El último encargo del jugador sustituye los topes 25/25/35. El código de referencia es el de Survivors. La otra copia local del sprint 28 no se fusionó.

## Guía de juego

Habla con Ur en Prontera. Tab abre el mapa de objetivos. Las referencias R y X corresponden a los controles iniciales y se pueden reasignar. R viaja o abre el resumen tras ganar. En campos, X extrae en un portal o con Butterfly Wing. En la torre, X usa un Ala de Mosca salvo en la salida gratuita tras cada MVP. F conserva su uso de desplazamiento. El botín del suelo sigue las reglas habituales de recogida y viaje. Recoge los objetos antes de extraer.

| Destino | Acceso | Avance | Salida |
|---|---|---|---|
| Campos originales | Pasaporte habitual | Dos guardianes distintos y un MVP. Tres tramos de 5 min o 3 en Rush | Portal de 30 s entre tramos. Tras el MVP, resumen o nuevo ciclo voluntario |
| Byalan · Izlude | Tras Geffen | Tres pisos de 6 min o 4 en Rush. Dos guardianes y un MVP | Portal de 30 s y ciclos como en campo. Récord separado |
| Cueva de Payon | Tras Payon | 18, 28 y 40 bajas del piso. Alcanza el sello y derrota al jefe, con MVP en el tercero | R avanza y X extrae tras cada guardián. Victoria finita |
| Endless Tower | Tras Morroc | Tres oleadas por piso. Elimina a todos y vence un MVP cada cinco pisos | R sube. X extrae gratis tras vencer al MVP en 5, 10, 15… o consume un Ala de Mosca en cualquier otro momento |
| Sala de gremio | Tras Geffen | 20.000 Z por entrada. Tab identifica tres dominios. Tras el tercero vuelve a empezar con más peligro | X extrae entre duelos tras la primera victoria. Reintentar requiere confirmar otro pago |

Ur abre Teletransporte. Cada uno de los tres tramos de los cuatro campos usa su escenario del cliente. La torre se visita con el Capitán Janssen. En Byalan, Tab indica los pasadizos y T permite cruzar. Un campamento separado protege un cofre remoto.

Se conserva la profesión, el equipo, las habilidades y la progresión de la aventura al cambiar de tramo, piso o ciclo. Los pisos por objetivo no tienen cuenta atrás ni selección Rush. Los portales de estos pisos esperan tu decisión. La sala contrarreloj queda como variante independiente.

## Decisiones del piloto

- **Exploración.** Las patrullas pueden acampar o intercambiar golpes sin matarse. Al acercarte o atacar se incorporan al combate. Los perseguidores comunes rezagados pueden volver por delante fuera de cámara, con la vida que conservaban.
- **MVP de campo.** Tras el segundo guardián, al vencer el reloj del tercer tramo, el héroe viaja a un claro del mapa. El borde limita el movimiento y bloquea Fly Wing sin consumirla. El exterior se oscurece. Al vencer se libera el mapa. Las fases muy rápidas pueden recibir hasta dos escoltas de apoyo si el héroe conserva más del 55 % de vida.
- **Cueva de Payon.** Dos enemigos al entrar. Primer refuerzo a partir de 3,5 s y presión gradual durante 24 s.

- **Campos.** Dos guardianes regionales distintos. MVP propio de cada región. Byalan, Tower y gremio permiten los cuatro. Repetir ciclos no entrega nuevos sellos ni elecciones de Geffen.
- **Riesgo.** Cada ciclo de campo completado asegura lo recogido. Continuar reinicia solo los recibos expuestos y fija una referencia de Zeny y fichas. El Merchant gasta antes lo recién obtenido. En derrota o abandono se conserva aproximadamente un 30 % de objetos nuevos y la mitad de las monedas expuestas, con cartas y álbumes protegidos. Extraer conserva todo lo recogido. Tower no asegura automáticamente cada piso. No se restaura el instante de combate al recargar.
- **Sacrificio.** Atraer fauna normal al círculo y matarla dentro. Sin invocaciones propias. Base de 20 a 40 bajas según región y tramo, escalada por dificultad y con mínimo de 20. Se conserva el premio de SP.
- **Pisos.** La presión sube con el tiempo. En la cueva el botín común se agota a las dos cuotas más ocho envíos. La EXP Base, Job y CL conserva un mínimo del 5 % con fracciones acumuladas. El factor es 0,05 + 0,95 / (1 + exceso²), con exceso en cuotas tras la primera. Los jefes conservan su bono. Mitad de probabilidad de Fly Wing.
- **Gremio.** Héroe y enemigo del dominio deben estar dentro. El radio baja de 820 a 450. Cuota inicial de 12, +2 por victoria hasta 30. Diez segundos de descanso tras cada duelo. Resistencia ×1,23 y ataque ×1,10 por victoria hasta 18. Después solo sigue creciendo la resistencia, linealmente. La EXP común disminuye desde el envío 36, con 38 envíos por unidad de exceso y un piso del 5 %. Cada victoria reinicia el contador. Una ronda nueva mantiene el riesgo y la dificultad. La entrada se cobra una vez al iniciar, fuera del botín expuesto. Reintentar avisa y exige confirmar con saldo suficiente.
- **Torre.** Se reutiliza una sala de 1@tower. Sube la población de 18 a 65 por piso con siete familias rotatorias. Adaptación infinita de la limpieza por pisos del [video](https://www.youtube.com/watch?v=lmmMuKeW6t8) y la [guía](https://roggh.com/endless-tower-guide/).
- **Job y CL.** Novice hasta 10, los demás hasta 20. Ascensos ordinarios en 15 y 20. Super Novice pasa a Expanded en 20. Base +2 del 5 % y +3 del 0,4 %, con ayuda leve de LUK y garantía en la séptima oferta apta. CL da 2 puntos por nivel desde CL 1 hasta CL 50 por familia. El saldo es 2 × CL menos los puntos invertidos, también en perfiles anteriores. Mantiene la curva hasta CL 18 y luego el 45 % del incremento anterior. Coste de CL 50 de 58.629 EXP, equivalente a unas 28 salidas de 2.170 EXP. Es una referencia, no una garantía. [Compensación de temporada](CUENTAS.md#temporada-1).

## Dónde modificar cada regla

| Archivo | Responsabilidad y límites |
|---|---|
| [orchestrator.js](../orchestrator.js) | journeys, semilla, acceso, reloj, objetivo, decisión de continuar, portales, victoria y récord. resolved distingue decisión o cierre. cycleReady identifica victoria de campo, completedAt el cierre. La extracción se liquida una sola vez |
| [director.js](../director.js) | Políticas de intensidad, aparición, presión, objetivos, ritmos, EXP y escalado. El presupuesto de avisos es independiente del límite de población |
| [world.js](../world.js) y [navigation.js](../navigation.js) | Cargar el terreno, colocar enemigos, trasladar al personaje, reconstruir colisiones y marcar el mapa. Los pisos sin reloj no deben calcular segundos a partir de un porcentaje |
| [roles.js](../roles.js), [patrones.js](../patrones.js) y [enemies.js](../enemies.js) | Reservas de ataques, movimiento, fases y dibujo. Consultar hasTimeFor para no desactivar ataques en las mazmorras. La hoja morada del veneno se crea una vez por especie en la caché de tintes de 48 MiB |
| [expedition.js](../expedition.js) | Ofertas, Sacrificio, recibos y balance de pérdidas. bankedProfile produce la copia segura y settleRun impide pagos dobles |
| [game.js](../game.js) y [menus.js](../menus.js) | Aplicación de daño, EXP y controles, selección de formato y resumen |
| [progression.js](../progression.js), [adventure.js](../adventure.js) y [catalog.js](../catalog.js) | clRanks por familia, XP histórica, ventanas de ascenso y topes. characters[].talents preserva compras antiguas. Probar perfiles antes de cualquier publicación |
| [recursos/pisos.cjs](../recursos/pisos.cjs) y [terrain.js](../terrain.js) | Preparar los ocho escenarios por capas. [Procedimiento](MAPAS.md) |

La referencia de distribución de la [cueva de Payon](https://ratemyserver.net/mapinfo.php?map=pay_dun00) y [Greenwood Lake](https://ratemyserver.net/index.php?map=gld_dun01&page=npc_shop_warp&s_block=mob_block) se contrastó con los recursos GAT y GND locales. La navegación conserva la componente principal del GAT de cada piso. Quedan para más adelante los pisos inferiores y Kraken.

## Temporada 1 · fauna y progresión

- 21 especies con ficha, carta y animaciones. Los ocho guardianes de los dos primeros pisos se alternan por parejas. Merman y Nine Tail cierran sus respectivas rutas como MVP locales. Los rangos de jefe son adaptaciones del juego.
- Byalan usa [piso 1](https://ratemyserver.net/index.php?map=iz_dun00&page=npc_shop_warp&s_block=mob_block), [piso 2](https://ratemyserver.net/index.php?map=iz_dun01&page=npc_shop_warp&s_block=mob_block) y [piso 3](https://ratemyserver.net/index.php?map=iz_dun02&page=npc_shop_warp&s_block=mob_block). Las grietas enlazan pares separados por paredes. Cada extremo lleva al otro del mismo nombre.
- Payon usa [galería](https://ratemyserver.net/index.php?map=pay_dun00&page=npc_shop_warp&s_block=mob_block), [cripta](https://ratemyserver.net/index.php?map=pay_dun01&page=npc_shop_warp&s_block=mob_block) y [osario](https://ratemyserver.net/index.php?map=pay_dun02&page=npc_shop_warp&s_block=mob_block). En [Greenwood Lake](https://ratemyserver.net/index.php?map=gld_dun01&page=npc_shop_warp&s_block=mob_block) los caminos usan Am Mut, Skeleton General y Gajomart. Los círculos mantienen las escoltas. Eventos y ramas mantienen sus propios encuentros.
- Para cambiar la fauna editar `habitatWaves` en oleadas.js y el sorteo en orchestrator.js. Vincular mob-data.js, catalog.js, roles.js, cards.js y elements.js. Para jefes revisar bosses.js y guardianes.js. Para equipo revisar armory.js y gear-effects.js. Regenerar con `node recursos/profesiones.cjs --expedicion`, `node recursos/profesiones.cjs --taller` y `node recursos/cartas.cjs`. Usar los SPR, ACT e iconos locales. Verificar con aventuras.cjs, piloto.cjs y balance.cjs.
- Siete piezas de botín. Máscara de buceo contra peces, Diadema del difunto contra no muertos, Aqua Robe para daño elemental, Aqua Shoes contra enemigos controlados, Máscara de zorro durante la recuperación del blanco, Pendiente de sabio para sanar y Collar de Matyr contra élites.
- El director reutiliza el coste de navegación. Tras 1,3 s de desvío detrás de una pared puede recolocar una unidad libre fuera de cámara en una ruta más corta. Mantiene sus HP. Los obstáculos siguen bloqueando ataques.
- [Reinicio de temporada](CUENTAS.md#temporada-1) y pruebas sin cuentas reales.



Para extender las misiones usar adventureResult. Emite boss, floor, cycle, victory, sacrifice y el resultado terminal. run.outcomes mantiene contadores, run.onResult permite observar la transición y run.observe da una muestra por segundo de campo. Sin telemetría externa. El récord del navegador no equivale a una clasificación validada.

## Director y balance

Se toma una muestra por segundo y se retienen 20 segundos de historial. Las bajas remuneradas se comparan con una referencia independiente de la corrección. El ajuste suavizado tiene límites de ±15 %. Se consideran cercanía, salud, daño reciente, SP y avisos activos. Las salas externas limpian la muestra. Se respetan los golpes comprometidos y los enemigos a distancia de contacto.

El ciclo de presión dura 80 s en Clásico y 57,6 s en Rush. El asedio alterna flancos, resistentes, veloces e intercepción. En disipación se reducen refuerzos y los grupos comunes libres se repliegan por tandas. Se registra recuperación si baja la presión residual y fallo si sigue alta. El reloj continúa. En el último 10 % de cada tramo no se anuncian nuevas ofertas. Se guarda como máximo una oportunidad durante un pico.

### Campamentos y densidad

Cada 0,42 s, `director.js` mide presión inmediata y camino transitable hacia delante. Prioriza relevar perseguidores fuera de vista conservando vida. Alterna patrullas, escaramuzas, flanqueos y líderes. `world.js` descuenta las tandas del ritmo del campo. `orchestrator.js` reserva plazas al avanzar por cuevas y gremio. La torre conserva oleadas finitas. Payon mantiene dos exploradores iniciales y su pausa de 3,5 s.

`node patrullas.cjs` recorre tres trayectorias por destino a 180 unidades/s con muestras cada medio segundo. Porcentaje sin rivales delante a menos de 740 unidades de recorrido, al retirar un enemigo cercano cada 0,6 s sin simular daño ni botín.

| Destino | Antes | Ahora | Grupos observados antes → ahora |
|---|---:|---:|---:|
| Payon cueva | 44 % | 13 % | 4 → 23 |
| Gremio | 12 % | 11 % | 18 → 19 |
| Byalan | 0 % | 0 % | 27 → 39 |
| Geffen | 0 % | 0 % | 34 → 43 |

Corriendo sin bajas, el promedio de rivales delante en gremio pasó de 4,5 a 4,9 y en la cueva de 3,1 a 4,1. Validar en juego manual las curvas y el exceso de presión en estrechamientos.

### Ritmo y control

- `node curva.cjs` reproduce en Difícil 384/530/690 bajas por tramo y otra serie al 72 %. Sin puntos asignados, promoción inmediata. Comprueba ascensos y tope en cuatro regiones. El primer ascenso llega entre 242 y 279 s y a ritmo medio entre 330 y 345 s. Es una simulación de EXP por bajas, no de daño o supervivencia. Los costes acumulados ya eran no lineales. Ajustamos entrega por nivel y etapa siguiendo la separación entre [Base](https://ratemyserver.net/index.php?op=1&page=misc_table_exp) y [Job](https://ratemyserver.net/index.php?op=4&page=misc_table_exp).
- La retirada global se sustituye por pérdida paulatina de persecución y cerco lateral. Grito de guerra se sortea al matar monstruos comunes desde el segundo 18. El director eleva la probabilidad base de 0,15 % según enemigos cercanos, vida baja y daño reciente. Cae donde murió el monstruo, dura 12 s en el suelo y activa 3,5 s de miedo al recogerlo. Espera mínima de 65 s. Sin inventario, botón ni interrupción de ataques comprometidos.
- Kafra permite 10 rangos por atributo permanente y 4 por utilidad. Los puntos por encima del límite vuelven a estar libres. Una redistribución de familia por cuenta y día local por 5 fichas. Las compras históricas permanecen separadas.
- `node recursos/cartas.cjs` prepara el índice y las láminas disponibles a partir de cardbmp. Las especies sin ilustración conservan su icono. Ver pendientes en el backlog.

### Medición de experiencia anterior

Medianas en segundos de ascenso disponible con elección inmediata, a ritmo de referencia. Las celdas son primer / segundo ascenso. Los perfiles con Wisdom 20 de esta tabla usan las mismas bajas que los de Wisdom 0.

| Región | Clásico 0 | Clásico 20 | Rush 0 | Rush 20 |
|---|---:|---:|---:|---:|
| Prontera | 287 / 539 | 216 / 485 | 179 / 315 | 138 / 275 |
| Payon | 261 / 546 | 204 / 482 | 165 / 325 | 127 / 285 |
| Morroc | 269 / 536 | 209 / 480 | 167 / 320 | 127 / 280 |
| Geffen | 266 / 552 | 208 / 488 | 168 / 335 | 126 / 292 |

- `node calibracion.cjs` reproduce 1.512 libros de bajas entre 4 regiones, 7 familias, 2 ritmos, Wisdom 0/10/20, factores de bajas 0,75/1/1,25 y semillas 2177, 551 y 1113. Se separan los 216 casos Novice. Los 1.296 ordinarios alcanzaron ambos hitos. Dispersión p10–p90 del segundo ascenso en Prontera Clásico sin mejoras a ritmo normal, 526–545 s. La primera pasada, sin corrección regional, situaba el primer ascenso de Geffen en 110 s. La ventaja de Wisdom se mantiene. El segundo hito de algunas series queda unos segundos fuera del intervalo deseado.
- `node experiencia.cjs` usa 25 semillas de Swordsman por configuración. El punto inicial de referencia era 398 s para Knight y 794 s para Knight 20. Ahora son 299 s para Knight y 544 s para Lord Knight. El segundo indicador ha cambiado de definición. No se midió una compilación intermedia de paridad de forma aislada.
- 10.000 secuencias de ofertas por modalidad, sin aceptar refugios ni contar el auxilio de Acolyte. Medias de 3,8054 y 3,6888 oportunidades en Clásico y Rush.

### Combate y rendimiento

- `node calibracion.cjs --combate` y la variante `--equipado` ejecutan el motor durante hasta 90 s. Siete familias por región, quietas o en círculo, dificultad Media y una semilla. Con equipo inicial murieron los 28 perfiles quietos y 24 de 28 móviles. Con equipo +4 y CL 25 murieron 27 quietos y 12 móviles. Entre los móviles equipados hubo 0, 2, 4 y 6 muertes respectivamente en Prontera, Payon, Morroc y Geffen. El agente toma la primera elección y no esquiva ataques deliberadamente. Estos resultados no estiman la mortalidad humana.
- En la primera pasada reducir refuerzos dejó cero recuperación efectiva en las diez muestras móviles iniciales que alcanzaron el final del pico. Tras el repliegue, las diez consiguieron entrar en recuperación. Con equipo, 24 de 25. Algunas recuperaciones duraron poco, especialmente en mapas avanzados. Revisar Geffen con jugadores.
- `node densidad.cjs` y `node densidad.cjs --combate` aíslan ventanas de 30 s. La IA estacionaria en Clásico pasó de p95 de 0,50 / 1,58 / 2,06 ms a 0,48 / 1,54 / 2,69 ms por tramo en la muestra de control. Aumentó la concentración de monstruos en el tercero. El ensayo de Thief ahora prepara el equipo inicial antes de salir.
- Edge con aceleración RTX 4080 a 1920 × 1080, 320 enemigos con efectos. p95 de trabajo 3,8 ms tras calentamiento, sin intervalos sobre 25 ms en los 180 cuadros medidos. Hubo picos de carga inicial. El lobo de Payon con veneno reutilizó una hoja de 3.430.448 bytes en 5.000 dibujos de VM. En Edge, 180 cuadros a 1366 × 768, p95 de intervalo 16,7 ms y cero sobre 25 ms. Es un banco aislado, no garantiza ausencia de tirones en todo equipo.

### Regresión y siguientes pasos

Ejecutar `node aventuras.cjs` para las transiciones aceleradas. Incluye ocho ciclos entre campo y Byalan, compra entre ciclos, recarga del perfil seguro, doble liquidación, CL histórico, disipación, objetivos alcanzables, Tower 16 pisos y prueba numérica aislada del piso 1.000.000, sala 3/1/2, Sacrificio y lobo. En navegador usar `node navegador.cjs --aventuras` y `node navegador.cjs --rendimiento` con perfil temporal.

Además se ejecutan tests, piloto, sprint21, sprint22, sprint24–27, acolyte, oficios, viajes, balance, experiencia, geografia, economia, armory, duelos26 y docs/verificar-catalogo, todos con Node y extensión .cjs. Ver [DPS](DPS.md). Regenerar el índice con `node docs/indice.cjs --actualizar` y comprobarlo sin argumentos.

Falta validación humana de ritmo, lectura de pasos y dificultad por clase. La compensación de monedas, los sprites pendientes, el árbol de CL y las funciones online permanecen en [BACKLOG](../BACKLOG.md). Solo la corrección de compatibilidad llegó a main. Ver [Cuentas](CUENTAS.md).
