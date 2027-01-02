# Ecos de Prontera · Pruebas y prioridades

[Manual de ingeniería](README.md) · [Índice de código y contenido](docs/REFERENCIA.md)

[Abrir juego](index.html) · [Guía de diseño](DISENO.md) · [Mantenimiento](docs/MANTENIMIENTO.md#trabajo-pendiente)

## Teletransporte y ritmo · arenas

- [x] Cuatro regiones completas y Cavernas de Izlude en Campos. Torre con Janssen y Bazar de la Fortuna con Lumi.
- [x] Sacrificio con bajas del mapa, cofre con T, alivio automático al recoger Grito de guerra, Choco, Payon III y reservas de SP.
- [x] [Curva y pruebas](docs/AVENTURAS.md#ritmo-y-control). Job 20, CL y redistribución diaria.
- [ ] Diseñar mazmorra y sala de gremio por región, pisos inferiores de Byalan y variantes Nightmare con el generador conservado.
- [ ] Localizar láminas de Piere, Deniro, Side Winder y King Poring. Revisar balance sin asignar atributos en partidas reales.

## Escenarios originales y procedimientos · arenas

- [x] Relevo fuera de cámara, campamentos y escaramuzas ambientales. Entrada gradual en Payon.
- [x] Recinto de MVP en campos y Byalan, asistencia limitada según ritmo de fases.
- [ ] Medir huecos al correr y dificultad del recinto por clase. Estudiar un evento de cerco móvil.

- [x] Geffen hasta la villa orca, escenarios regionales, Byalan con pasadizos, gremio con reintento pagado y torre por oleadas.
- [x] [Densidad y campamentos](docs/AVENTURAS.md#campamentos-y-densidad). Compatibilidad de equipo y EXP nula en Pages.
- [ ] Reducir daño inicial de habilidades, premiar rango 5 y ofrecer más técnicas afines a la familia elegida.
- [ ] Fichas y botín propios para variantes y capitanes. Más salas de torre y animación de invocación del gremio.
- [x] [Procedimientos y pruebas por cambio](docs/FLUJOS.md), [preparación de escenarios](docs/MAPAS.md), catálogo por código y verificación de fuentes y enlaces.
- [ ] Probar cámara, zonas estrechas, entrada, alas y sellos con jugadores. Comparar tiempos y uso de memoria en móvil y PC al alternar mapas. Repetir la receta en otro campo después de validar la escala.
- [ ] Evaluar Byalan 4–6 y Kraken como expansión. En escenas que lo necesiten evaluar agua animada, efectos ambientales y modelos de otras versiones.
- [ ] Antes de publicar, revisar los derechos sobre cada recurso local incluido y comprobar la carga de sectores desde la ruta publicada.

## Aventuras · Piloto en arenas

[Informe, decisiones y escenarios de prueba](docs/AVENTURAS.md) · [Diseño previo y pendientes por profesión](docs/PROXIMO_SPRINT.md).

- [x] Separar Orquestador, Director y ejecución del mapa. Unificar la presión de oleadas y eventos, los perfiles de asedio y el descanso tras cada pico.
- [x] Sacrificio, continuidad voluntaria de Fields, Byalan, cueva de Payon, Endless Tower y sala de gremio con tres dominios de MVP. La sala contrarreloj sigue siendo una variante futura.
- [x] Guardianes por semilla y MVP regional en campos. Tab identifica los dominios del gremio. Optimizar la coloración del lobo envenenado.
- [x] Job 10/20, ventanas ordinarias 15/20, CL 50 por familia y rangos activos separados de las compras históricas.
- [ ] **Prueba humana** · Contrastar los descansos, la dureza de Geffen y el tiempo disponible en tercera profesión. Probar varios pisos con caster y melee, botín/min y continuidad tras el primer MVP.
- [ ] **Antes de publicar** · Conciliar devoluciones de Kafra con el historial, ensayar una migración única y bloquear escrituras antiguas. No se han pagado fichas a cuentas reales. [Plan](docs/PROXIMO_SPRINT.md#migración-al-publicar-en-main).
- [ ] Añadir el árbol de mejoras permanentes por nivel de personaje, redistribución y destino de fichas sobrantes.

## Siguiente revisión · Identidad de profesiones y contenido

- [ ] **Prioridad 1** · Habilidades, sprites ausentes o prestados, variedad de builds y el anexo Rogue y Stalker. Conservar el catálogo y las animaciones validadas.
- [ ] Medir High Priest ante varios objetivos y ampliar DPS a movilidad y curación efectiva.
- [ ] **Torre infinita · escala y encuentros.** Compactar la sala de `1@tower` sin encoger al personaje ni sus ataques. Comparar dos escalas con melee y a distancia. Dejar sitio para esquivar, ver las entradas de oleadas y alcanzar el portal sin largos trayectos vacíos. Conservar el MVP cada cinco pisos.
- [x] **Extracción en torre** · Gratis tras el MVP de cada quinto piso o con un Ala de Mosca. Grito de guerra cae de monstruos con probabilidad según presión. Kafra da 2 puntos por CL retroactivos.
- [ ] **Acceso a la torre.** Hoy entrar y reintentar es gratis. Aprobado para probar con el Capitán Janssen — 1 Sello de la Torre por expedición, también al reintentar desde el primer piso. Mostrar precio y saldo antes de entrar y al morir. Pedir confirmación, descontar una sola vez al iniciar y conservar el sello si se cancela o falla la carga. Sin saldo, ofrecer volver a Prontera. Subir pisos no cuesta sellos.
- [ ] **Origen del sello.** Probar 25 % por MVP final de campo habitual, con entrega garantizada en el tercero consecutivo sin premio. Excluir ramas, torre y gremio. Medir entradas por hora y evitar duplicados al recoger o sincronizar. El precio y la probabilidad quedan sujetos a prueba.
- [ ] **Bazar de la Fortuna · álbumes.** Corregir el giro que no se aprecia. Cargar la ilustración antes de girar del dorso a la cara y mostrar el rango arriba. «Omitir animación» solo durante el giro. Al terminar u omitir, ofrecer «Abrir otro» y el saldo del mismo álbum si quedan copias y premios válidos. Si se agotaron, volver al origen. Probar aperturas consecutivas, doble clic, movimiento reducido y carga lenta desde Lumi y Mochila.
- [ ] **Bazar de la Fortuna · rediseño de sorteos.** Revisar premios comunes, raros y repetidos, probabilidades visibles y utilidad por etapa. Prototipar una elección entre dos recompensas para las cajas y conservar la sorpresa de los álbumes. Comparar el valor por ficha y la utilidad de duplicados antes de ajustar precios o tablas.
- [x] [Fauna y equipo](docs/AVENTURAS.md) de Byalan, Payon y caminos de Greenwood Lake. Atajos, guardianes, retorno por rutas transitables y EXP gradual.
- [x] Reinicio único de temporada con respaldo, compensación fija y protección de clientes antiguos.
- [ ] Encargos por resultados de aventura e historias de Payon. Alberta y Aldebaran por diseñar.

Se mantienen tienda, conjuntos, recetas y el orden del bloque online tras el sprint 28.

## Rutas, director y progresión

- [x] Tres tramos en las cuatro regiones. Clásico 5 min y Rush 3 min por tramo. Dos guardianes, un MVP y terreno central por semilla.
- [x] Presión compartida para oleadas y eventos. Migración en banda. Merchant con Yggdrasil Berry en II y III. Ajustes de Priest, High Priest, Sanctuary y MVP.
- [x] [Guía para IA](docs/GUIA_IA.md) e [informe de DPS](docs/DPS.md) regenerables.
- [ ] **Jugador** · Probar persecución junto al río y al borde, Merchant con saldo previo, y la duración del MVP al llegar sin refinamiento.
- [x] Comparar el modelo de un punto cada dos CL con el tope de 50. [Ensayo anterior](docs/DPS.md) y [nueva propuesta](docs/PROXIMO_SPRINT.md#4-cl-y-kafra).
- [ ] Ampliar el banco a blancos móviles, grupos y curación efectiva. Medir cambios de velocidad en intervalos mayores antes de fijar la curva de CL.

## Revisión de habilidades y encuentros · Sin número de sprint

[Decisiones y orden de prueba](docs/REVISION_HABILIDADES.md) · [Inventario por profesión](docs/CATALOGO_HABILIDADES.md) · [Propuestas evaluadas](docs/PROPUESTAS_HABILIDADES.md) · [Fuentes visuales](docs/EFECTOS_RO.md)

- [x] Corregir Holy Light en esta copia y probar el casteo de Acolyte contra un Spore de Payon.
- [x] Contrastar las primeras clases y módulos externos con el catálogo v2. Separar duplicidades y validación de posibles evoluciones.
- [x] Acolyte, Monk y Priest. Esferas, combos, campos, sonidos y reglas integrados en Survivors. [Notas y pruebas](docs/REVISION_HABILIDADES.md#piloto-local).
- [ ] Validación de juego por el jugador. Revisar lectura de las esferas y combos, curación de enemigos, densidad visual y daño de Magnus con Lex.
- [x] Reservas de SP por clic derecho o K, prioridades 1–3 y animación de Asura por carácter. [Reglas y comprobaciones](docs/COMBATE.md#reservas-de-sp-y-encuentros).
- [x] Piloto de avisos, reloj, Maldición, Warp Portal, escoltas, gravedad de Phreeoni y ritmo de Job trascendido. Filtro Usable independiente en el herrero.
- [ ] Prueba del jugador. Comparar tiempos de las dos rondas, presión con jefe, visibilidad de avisos en móvil, legibilidad de Asura y uso de reservas con Heal.
- [ ] Revisar conjuntos por oficio, recetas y tienda de armas comunes. La venta será por carrito con arrastre y confirmación.
- [ ] Mantener el orden del bloque online de la copia Ecos de Prontera. Conciliar las ramas locales antes de publicar cambios que dependan del sprint 28.

### Rogue y Stalker · primer bloque en arenas

- [x] Rogue recibe Intimidate en Q o botón táctil. Back Stab sigue disponible por elección. Stalker conserva Q y recibe Preserve. Ambos llegan a Job 20.
- [x] Golpe en área y traslado con el blanco superviviente sin consumir alas. Sin destino seguro o blanco se conservan SP y recarga. En duelos, carreras y contra objetivos especiales solo hay daño. Ver [provisions.js](provisions.js), [skills.js](skills.js) y [disciplines.js](disciplines.js).
- [x] Strip Weapon y Strip Armor tiran 35/50/65 % después del impacto y afectan ATQ físico y DEF durante 4 s. Full Strip incluye MDEF. Shadow Strike prioriza a los debilitados y aplica +30 % una vez. Dos configuraciones en [dps.cjs](dps.cjs).
- [x] [Hoja de efectos](recursos/conjuros.cjs) · piezas de Strip, dagas, lanza, moneda y proyectiles ninja. Reutiliza recursos locales. Las trayectorias e impactos se adaptan en [effects.js](effects.js).
- [ ] Prueba de juego junto a ríos, ascenso y legibilidad entre grupos. Medir la pérdida de DPS al trasladarse y continuar el [orden de profesiones](docs/PROXIMO_SPRINT.md).

## Sprint 27 · [Equipo compartido y fabricación](docs/SPRINT_27.md)

En `arenas` local, pendiente de prueba personal. Producción sigue en 25.

- [x] Revisar el equipo de las siete familias y sus 37 oficios. Compartir armas, reservar por rama y conservar las piezas anteriores.
- [x] Separar alcance y ritmo de los básicos. Revisar selección de blancos, manos, habilidades, buscador y filtro Usable.
- [x] Incorporar Cross Shield, seis sombreros, seis afijos y materiales en los seis pedidos renovables de Boya.
- [x] Registrar compatibilidades, actualizar las novedades y probar el catálogo, el guardado y la interfaz.
- [ ] **Jugador** · Comparar con el mismo Swordsman una Stiletto, un Sable y una Claymore. Probar Priest con nudillos, Rogue con arco y Sage con Bible. Valorar el coste de los sombreros y el ritmo de los encargos.

## Sprint 26 · [Profundidad de combate](docs/SPRINT_26.md)

Implementado en `arenas`. Referencia de producción 25.

- [x] **26.0** · Contrastar las siete familias en la ruta automática de Prontera.
- [x] **26.1** · Atributos en la esquina izquierda. Habilidades inmediatas con Recuperar. Ascensos por nivel y nuevos árboles de Novice y Super Novice.
- [x] **26.2** · Afinidades I–IV, daño residual y selección de objetivos para 76 especies.
- [x] **26.3** · Primera revisión de 15 técnicas, efectos y sonido. Quedan 165 en la [cola visual](docs/REFERENCIA.md#revisión-visual-de-habilidades).
- [x] **26.4** · Ajustar pausas de Phreeoni y Orc Lord. Conservar los valores de vida y daño base.
- [x] **26.5** · Verificar cálculos, selección de habilidades, menú en cinco tamaños y rendimiento local.
- [ ] **Jugador** · Probar el ascenso de Super Novice en Job 40 con equipo normal, enfrentar a Angeling y Nightmare y comparar las pausas de los dos MVP en Clásico y Rush. Comparar con los duelos aislados de tres semillas antes de tocar más números.

## Sprints 23 y 24 · [Equipo, balance e identidad visual](docs/SPRINT_24.md)

- [x] Conservar Media, integrar Fácil y Difícil en el director y separar los récords.
- [x] Simplificar equipo, recetas y cartas. Vender camisas iniciales. Seis accesorios de cabeza nuevos.
- [x] Diferenciar los 321 iconos, revisar impactos y ejecuciones y permitir música por ambiente o por zona.
- [ ] Contrastar en partidas reales el tiempo de los jefes, las pociones por minuto y la diferencia de botín entre dificultades. Grados elementales incorporados en 26.
- [ ] Continuar la [revisión de efectos por técnica](docs/REFERENCIA.md#revisión-visual-de-habilidades). Un icono distinto no equivale a una animación exclusiva.

## Sprint 25 · [Rendimiento y memoria](docs/RENDIMIENTO.md#sprint-25)

- [x] Optimizar etiquetas, iconos, sombras, navegación, radar, audio, barras, orden del inventario y guardado. Comparar suelo, hordas, Payon y viajes entre regiones con semillas fijas.
- [ ] Revisar el pico aislado en la primera baja con Envenom en Payon 1 y los intervalos irregulares en 4K. Repetir en móvil real y un PC con memoria limitada.

## Plan · Sprints 14 a 22

Sprints 14 a 22 disponibles en arenas. El piloto de tamaño y retorno de enemigos se limita a Prontera. El contacto y los básicos cambian en todas las regiones. Quedan para el jugador el ritmo de Knight y la primera experiencia con Boya.

| Sprint | Qué cambia para el jugador | Qué comprobar |
| --- | --- | --- |
| 14 | Más espacio para explorar y presión sostenida al moverse | Densidad efectiva, RAM y tiempos de cuadro |
| 15 | Ataques básicos al ritmo de la ASPD mientras usa habilidades | Golpes por segundo, daño y consumo de SP |
| 16 | Job 20 de Knight hacia la mitad de Prontera IV y mejoras de Kafra más graduales | Ritmo sin bono y con +10 % y +20 % |
| 17 | Misiones y mapas que dejan espacio para descubrir | Objetivos claros sin revelar el botín ni los jefes |
| 18 | Regiones desbloqueables y mejores recompensas por avanzar | Ruta inicial viable, sin bloqueos de clases ni atajos de equipo |
| 18.1–18.5 · Combate | [Rediseño de monstruos, amenazas, ramas y jefes](docs/PLAN_COMBATE.md) antes de añadir oficios | Probar Morroc y Geffen para el balance de 18.5 |
| 19 · Incluye los antiguos 20 y 21 | Siete familias y 37 etapas, nuevas ramas y rediseño de habilidades | Ascensos, armas y ritmo de cada especialización |
| 20 | [Efectos de combate y rendimiento](docs/SPRINT_20.md) | Ver identidad de hechizos y fluidez tras viajar |
| 21 | [Expediciones, riesgo y combate](docs/SPRINT_21.md) | Extraer y contrastar el ritmo del autocast |
| 22 | [Mapa, eventos, combate y acceso](docs/SPRINT_22.md) | Lectura de los avisos, reto de la torre y sincronización |

### Sprint 14 · Mapas y rendimiento

- [x] Pilotear +35 % por dimensión. Medir RAM, navegación y tiempos de cuadro antes de extender los cambios. Mantener bordes y semillas en arenas. Los mapas infinitos quedan en develop.
- [x] Reducir actualizaciones fuera de cámara y reubicar comunes lejanos por el lado opuesto fuera de la vista, en terreno transitable. Conservar HP y cantidad, excluyendo jefes, cacerías y unidades en combate.
- [x] [Medir antes y después](docs/RENDIMIENTO.md#prontera-y-ataques-básicos) por tramo, con la misma semilla y equipo. Registrar enemigos en alcance, bajas por minuto, EXP Base y Job y participación de ★. Cronometrar ascensos en el sprint 16. Separar rutas de exploración y combate estacionario en Clásico y Rush. El límite de 400 enemigos por sí solo no indica cuánta EXP recibe el jugador.

- [ ] **Jugador** · Comparar el cruce del río, la distancia entre objetivos y la presión en movimiento con las demás regiones antes de extender el piloto.

### Sprint 15 · Autoataque y ASPD

- [x] Separar el reloj del básico de la ejecución de habilidades en [autoAttack](game.js) y [updateSkills](skills.js). Hoy el reloj ya descuenta tiempo y la falta de SP permite el básico, pero los lanzamientos y las activaciones pueden impedir que salga un golpe listo.
- [x] Permitir que un golpe y una habilidad coincidan. Conservar alcance, proyectiles, impactos en curso y el coste y recarga propios de cada técnica. Dar prioridad visual al lanzamiento sin borrar el impacto del básico. Mantener el ataque físico durante silencio y respetar la interrupción por aturdimiento.
- [x] Con un blanco resistente en alcance durante 60 s, comparar básicos solos, casteo continuo, habilidades instantáneas y SP agotado. A igual ASPD, buscar una diferencia máxima de un golpe sin interrupciones. Probar daga, arco y magia. Evitar golpes acumulados tras una pausa, un Warp o la pérdida de objetivo.
- [x] Medir daño y bajas por minuto de una configuración de AGI frente a otra de habilidades, con inversión comparable. Repetir la medición del 14 antes de fijar la curva de EXP.

- [x] Contacto en las cuatro regiones. Comunes y élites priorizan el golpe listo con preparación máxima de 140 ms y de 70 ms al superponerse. Mantener las tiradas de acierto, la recuperación y la evasión al retirarse.
- [ ] **Jugador** · Atravesar grupos en Prontera I y Payon I. Comparar el contacto con y sin FLEE y probar básicos durante el casteo. Valorar si hace falta una reacción leve adicional al recibir un golpe.

### Sprint 16 · EXP y mejoras de Kafra

- [x] Ajustar las oleadas por densidad y aplicar el descuento del 10 %. Calibrar Job en Prontera sin tocar CL. [Simulación de 25 semillas](docs/ECONOMIA.md#sprint-16) con cambio de Warrior a Knight en Job 15. Mediana de Knight 20 en 17:42 sin bono, 16:50 con +10 % y 16:06 con +20 %. Rush sin bono en 8:44.
- [x] [Kafra por personaje](docs/DATOS.md#desbloqueos-permanentes). EXP +1 % hasta +20 %, 960 fichas en total. Ajustar los otros topes, conservar las cargas y migrar las compras anteriores compensando diferencias una sola vez.
- [ ] **Jugador** · Probar Prontera con equipo inicial sin refinar, sin bono y sin Lord Knight. Anotar bajas, estrellas, Base y Job por tramo y minuto de Knight 20. Comparar Clásico y Rush, cambio en 15 frente a 20 y una partida con bono. Verificar las compras anteriores al cambiar de dispositivo. La simulación presupone las victorias.
- [ ] **Al retomar** · Contrastar con `node experiencia.cjs`, revisar Novice y renacidos en partidas y ajustar solo si hace falta.

### Avisos de nivel y puntos pendientes

Resueltos en el [sprint 26](docs/SPRINT_26.md) con botón de atributos y elección de habilidad inmediata.

### Sprint 17 · Descubrimiento y misiones

- [x] Ur presenta el paisaje y las zonas de cada región. Los encuentros se revelan en la aventura.
- [x] Boya separa las misiones de personajes de las [seis búsquedas piloto](docs/REFERENCIA.md#misiones-y-comercio). Tres puestos con renovación independiente, encargos persistentes y premios en Zeny y materiales desde 27.
- [x] Mostrar cantidades y usos compartidos antes de gastar materiales. El bestiario recuerda los hallazgos y el resumen recoge los avances incluso al perder.
- [ ] **Jugador** · En móvil o PC, revisar si se entiende qué aceptar, qué se puede entregar al volver y si vale la pena desviarse por un cofre. Comprobar también una salida sin encargos y una derrota.
- [ ] **Más adelante** · Revisar los materiales de Boya tras las partidas. Valorar cambiar un pedido, seguir uno en combate y añadir historias opcionales o un diario regional.

### Sprint 18 · Regiones, clases y valor del botín

**Implementado en `arenas`.** [Reglas](DISENO.md#los-caminos-de-midgard) · [Tablas](docs/REFERENCIA.md#los-caminos-de-midgard) · [Estado técnico](docs/RETOMAR_18.md).

- [x] Pasaporte compartido entre Clásico y Rush. El MVP final abre el destino siguiente en el orden Prontera → Payon → Morroc → Geffen. Al actualizar se vuelve a Prontera una vez. Se conservan personajes, pertenencias, misiones y récords.
- [x] Boya comprueba oficio previo, mejor Job y materiales de mochila y Kafra. El pasaporte solo limita el acceso a mapas. Los ingredientes de sellos avanzados conservan sus fuentes regionales.
- [x] K con ayuda desplegable. La LUK efectiva aumenta gradualmente la probabilidad de una alternativa extra, pociones y miel.
- [x] Cuatro calidades, doce afijos, bono discreto por esquiva y elección persistente de una de dos piezas al vencer en Geffen.
- [x] Old Card Album y Mystical Card Album en Mochila → Cartas. Comisión única en Boya y exclusión de cartas a +100.
- [x] Consumibles exclusivos del campo, cofres con botín en el suelo, alas acumulables durante la aventura, controles táctiles e informe de victoria.
- [ ] **Jugador** · Probar ritmo y dificultad con Knight, reintentar, abrir Payon y cambiar de modo. Revisar los sellos en Boya y el valor del equipo de las últimas regiones.
- [ ] **Jugador** · Probar en PC y móvil los atajos, la esquiva y la recogida de cofres. Revisar la frecuencia de alas y si al aterrizar se mantiene la presión sin recibir un golpe inevitable. Con la misma versión de `arenas` en ambos, comprobar que la elección pendiente de Geffen se recupera al sincronizar y se cobra una sola vez.

### Próxima prioridad · Monstruos y jefes

Motor de oleadas en `arenas`. El [plan de combate](docs/PLAN_COMBATE.md) recoge las cinco entregas y las decisiones del jugador.

- [x] **18.1 · Ataques y amenazas.** Piloto aprobado y extendido a los 16 tramos. 28 perfiles de oleada, rotación de grupos, refuerzos y límites de ataques especiales. Ajustados Fabre y Lunatic. Eclipse celeste.
- [ ] **Jugador** · Revisar rodeo de Fabre, legibilidad del salto y cargas en puentes. Comparar presión, fluidez y Job entre regiones en Clásico y Rush.
- [x] **18.2 · Prontera completa.** Dos candidatos por tramo, seis guardianes con combos y escoltas, King Poring con tres fases. Los ataques básicos de oleada se muestran solo con la animación en las cuatro regiones.
- [ ] **Jugador** · Probar la salida de los combos, los Porings marcados con ◆ a corta y larga distancia, el castigo tras los tres saltos y la victoria con una sola entrega de botín.
- [x] **18.3 · Dead Branch.** Cinco eventos, objetivos atacables y un premio al suelo. Solo cuentan para Thief y Boya los eventos con líder derrotado. En el 10 % de álbumes, 95 % Old Card Album y 5 % Mystical Card Album.
- [ ] **Jugador** · Probar las estrellas en ambos modos, el alcance cuerpo a cuerpo en portales, la lectura de proyectiles y la flecha de embestida.
- [x] **18.4a · Payon.** Diez especies comunes, tres guardianes fijos y Eddga en tres fases. Ajuste global de contraste y pulsación de saltos.
- [ ] **Jugador** · Revisar salto, Warp, pasillo de fuego y premio único de Eddga.
- [x] **18.4b · Morroc.** Colonia, 20 especies de oleada, cuatro tramos y Phreeoni en tres fases.
- [ ] **Jugador** · Probar eclosión, Warp, interrupción de Regeneración y premio único de Phreeoni.
- [x] **18.4c · Geffen.** 18 especies de oleada, guardianes por tramo, dupla con Kobold Archer y tres fases de Orc Lord.
- [ ] **Jugador** · Probar el duelo con Orc Hero, eliminar un arquero antes de Cold Bolt, revisar el pasillo central y comprobar la entrega única de la elección final.
- [x] Tras el MVP final se guarda la victoria y el mapa queda abierto sin oleadas ni temporizador. Ver resumen o R cierra la ruta. El recuento excluye el tiempo de recogida.
- [ ] **18.5 · Balance y rendimiento.** Ajustar tiempos de combate, selección de objetivos, daño, EXP y premios en ambos modos. Revisar las partidas del jugador antes de dar el ciclo por aprobado.

### Sprint 18.6 · Equipamiento

- [x] [Modelos y rasgos, afijos regionales, posiciones múltiples, refinado protegido y compatibilidad](docs/EQUIPAMIENTO.md). Comparación automatizada de 189 configuraciones.

### Sprint 18.7 · Mochila y equipo

- [x] Dos columnas de cinco posiciones, selección desde ambas casillas de una pieza compartida, equipo separado de la bolsa y acceso a reservas. Capas visuales de cabeza y alas. [Reglas y migración](docs/EQUIPAMIENTO.md).
- [x] Bloody Branch con premio regional y sin avance de mapa. Eco mágico limitado a cuatro objetivos y medición con 189 configuraciones.
- [ ] **Jugador** · Revisar la mochila en PC y móvil, equipar alas con capa, retirar una máscara desde la casilla inferior y comprobar el ritmo de combate con 18.5.

### Propuestas pendientes

- [ ] **Hechizos.** Revisar sprites locales. Animar al lanzador y marcar con un círculo el objetivo o el suelo durante el casteo. Distinguirlo de los avisos enemigos y retirarlo al interrumpir.


### Sprint 19 · Profesiones y habilidades · pendiente de prueba del jugador

- [x] Integrar los tres sprints de profesiones. [Guía, controles y reproducción](docs/PROFESIONES.md). Acolyte y Merchant tienen encargos de bajas. Novice elige entre Super Novice, Ninja y Gunslinger. Se suman Crusader y Rogue con sus ascensos.
- [x] Dar una firma por ascenso, conservar rangos y sellos, separar los recursos de combate del Zeny y admitir dos auras y reserva de SP. Incorporar equipo y animaciones para las 16 etapas nuevas.
- [ ] Validar en partida tres estilos por rama (grupos, jefe, utilidad), con varias semillas, cartas y equipos. Comparar ascenso temprano y tardío y ajustar el factor 0,75 de EXP de Job. Revisar peinados, armas y consumo de memoria.

### Sprint 20 · Combate y animación

- [x] [Efectos y sonidos, tiempos, pose de daño, acceso a las habilidades, orden de objetos y recortes compactos](docs/SPRINT_20.md).
- [x] Auditar 198 activas, corregir impactos de Ninja y Gunslinger, separar recarga física y mágica y revisar casteos de todas las familias.
- [x] Diferenciar las flechas de Kobold y Orc Archer de las burbujas de ranas. Usar el sprite de flecha con arco, incluido Novice y Sniper.
- [ ] Contrastar la mezcla de sonidos y fluidez en el PC de trabajo y en pantalla táctil.

### Sprint 21 · Expediciones, riesgo y combate

- [x] Separar impacto, tambaleo, reserva e interrupción. Orden de autocast por familia y mínimo de objetivos. Ruwach orbital, venenos, sigilo y Plagiarism.
- [x] Alternar presión y exploración. Ofertas por tramo y ramas (frecuencia revisada en el sprint 22), portales de extracción, Butterfly Wing temporal y resumen con pérdidas. Filtro de venta por nivel del objeto.
- [x] Añadir variantes regionales, invocaciones de élite, auras de MVP, controles reasignables y límite de dibujo con simulación independiente.
- [ ] Probar en móvil la lectura de varios avisos y contrastar la frecuencia de extracción, el valor de la oferta fácil y la duración de la torre. Evaluar fichas y Zeny cuando la cantidad es impar.
- [ ] Evaluar fichas propias de bestiario y recompensas para las variantes. Validar el equilibrio de cada especialización con partidas reales.
- [ ] Definitivas de Lord Knight, Crusader, Whitesmith y Stalker aplazadas por decisión de diseño.

### Sprint 22 · Encuentros y exploración

- [x] Mapa en Tab, accesos plegables y barra adaptativa. Llegadas progresivas, Migración marcada, tres nidadas y cinco oleadas. Acolyte independiente y círculos en caché.
- [x] Identidad defensiva por especie, metamorfosis, guardianes más duraderos y saltos del rey. Cruces, escudos, Heaven’s Drive e iconos corregidos.
- [x] Portada, invitado, cuenta, copias y presencia de prueba. Ajustes de pociones rojas y Butterfly Wing.
- [ ] Probar en el PC de trabajo y móvil. Verificar acceso y presencia entre dos navegadores reales en Supabase, con un invitado y una cuenta.
- [x] Primera pasada de Shield Chain, Asura y ejecuciones de Gunslinger. Contrastar [iconos repetidos y animaciones pendientes](docs/REFERENCIA.md#revisión-visual-de-habilidades) antes de incorporar arte.
- [ ] Elegir una de las [tres rutas propuestas](docs/RUTAS_POST_GEFFEN.md) y decidir recompensas. Ninguna activa todavía.

### 22.2 · Infestación y boletín
- [x] Escalar las tres oleadas por región y tramo, separar las apariciones del jugador y verificar los 16 tramos junto a Endless Tower.
- [x] Consolidar los seis sprints desde 18.6 en el boletín de acceso por categoría.

### 22.1 · Novedades y guardado

- [x] Mostrar las tres últimas versiones después del acceso. Cerrar sesión o salir del juego devuelve a la portada. Guardar cambios locales cada cinco segundos y al ocultar el juego, con sincronización por lotes.
- [x] Mostrar un apodo público obligatorio y guardar el cambio en el perfil. Nunca publicar direcciones de correo.
- [x] Diseñar [Izlude, Alberta y Aldebaran](docs/RUTAS_POST_GEFFEN.md) como sucesoras de Geffen, con tres etapas de seis minutos, enemigos y materiales vinculados a las siete familias actuales.
- [ ] Antes de programar las rutas, separar el hito de Geffen de la cantidad de victorias y revisar los límites de las cuatro etapas. Mantener las dungeons narrativas en estudio.

### Próximos cambios solicitados · sin implementar

- [ ] Verificar contraste de los nuevos iconos de Dead Branch y Bloody Branch sobre distintos terrenos.
- [ ] Medir tiempo de derrota de élites (15–30 s), guardianes (30–50 s) y finales (45–90 s). Probar más vida y DEF/MDEF en jefes y minijefes, recargas más cortas y áreas más anchas o largas. Conservar ventanas para esquivar y la ventaja de equiparse bien.
- [ ] Estudiar niveles de propiedad elemental, resistencias e inmunidades y contrastar daño físico y mágico.
- [ ] Medir memoria y tiempo de dibujo del botín con pantalla llena en equipos modestos. Contrastar con las muestras del sprint 25 sin reducir la cantidad de objetos.

## Sprints anteriores y pruebas pendientes

### Sprint 11 · Interfaz y movimiento

- [x] Integrar Cuenta (U) en la barra personal. Diferenciar las imágenes de Personajes y Cuenta y mostrar ayudas con ratón, teclado o pulsación larga.
- [x] Boya · Job Changer permite cambiar directamente de personaje, desbloquear clases y entregar materiales. Conservar Personajes (P).
- [x] Corregir el paso que interrumpía la caminata con cuadros de duración variable. Conservar las velocidades y poses originales.
- [x] **Jugador** · Sprint 11 aprobado. Probar caminata continua en plaza y campo, junto a obstáculos y durante ataques. Verificar los seis botones en móvil y el cambio con Boya después de reclamar una clase.

### Sprint 12 · Monstruos y combate

- [x] Completar las [51 fichas](docs/REFERENCIA.md#enemigos) con ID de RO, atributos, raza, tamaño, propiedad y nivel elemental, resistencias, habilidades y drops de referencia. Usar [RateMyServer Pre-Renewal](https://ratemyserver.net/index.php?page=mob_db), marcando excepciones y objetos aún sin sprite.
- [x] Compartir cálculos de ataque, defensa, precisión y evasión. Revisar el peso del ATK de jefes. Escalar con seis niveles de amenaza visibles, por zona y tiempo, acortados en Rush. Desbloquear especies y reforzar las anteriores.
- [x] Probar invulnerabilidad de 240 a 160 ms, golpes múltiples y stagger con protección contra interrupciones consecutivas. Medir por separado el máximo de 320 a 400 enemigos y velocidad común −8 %.

- [ ] **Jugador** · Probar el inicio con Novice y el final con Assassin. Comparar ☠ 1 y 6, esquivar el segundo impacto de ×2 y comprobar que se recupera el control después de un golpe al suelo.

### Sprint 13 · Jefes y exploración

- [x] Elegir tres minijefes sin repetición entre los seis de cada región piloto, con la semilla de la aventura. Cualquier candidato puede salir en los tramos 1 a 3. MVP exclusivo del cuarto con más movilidad, alcance, vida y afinidades.
- [x] Dead Branch · Repetir la estrella morada como encuentro opcional con selección y recompensas independientes del Warp. Generar tesoros durante la exploración, persistentes hasta recogerlos o salir del tramo. Comenzar con cero cofres.

- [ ] **Jugador** · Repetir Prontera y Payon. Revisar el tamaño y la dificultad de un antiguo tercer jefe en el primer tramo. Derrotar dos ★ sin abrir el Warp y volver a un cofre que quedó atrás.

### Sprint 10 · Cuentas y presencia

- [x] **Perfil portátil** · Descargar, revisar e importar un perfil desde la plaza, con copia anterior recuperable. Conservar el modo local.
- [x] **Integración en pruebas** · Correo y contraseña, copia inicial, guardado por revisión, cambios pendientes y elección ante conflictos. Separar el invitado de cada cuenta.
- [x] **Presencia en pruebas** · Contar cuentas conectadas y en aventura. Apodos obligatorios desde 22.1. Validar permisos en PostgreSQL y flujo de navegador con respuestas simuladas.
- [x] **Conexión de arenas** · [Configurar el proyecto de pruebas](docs/CUENTAS.md#activación-en-arenas), aplicar la migración y verificar permisos, revisiones y presencia en Supabase.
- [x] **Alta inmediata** · Usuario o correo como identificador, sin confirmación ni recuperación por correo. Mostrar el resultado del primer guardado al crear la cuenta.
- [ ] **Jugador** · Pasar un personaje con equipo refinado y cartas del celular al PC. Comprobar CL, inventario, fichas, Kafra y récords. Probar dos cambios simultáneos y la recuperación de una copia.
- [ ] **Jugador** · Comparar el contador en plaza y campo. Verificar que el apodo cambia en la sala y se conserva al iniciar sesión en otro dispositivo.
- [ ] **Más adelante** · Ladder con resultados verificados en servidor. Mantener fuera de la clasificación el perfil editable y los archivos importados.

### Sprint 9 · Disponible para probar en arenas

- Prontera y Payon tienen seis candidatos regionales antes de su MVP, dos barras y nuevas formas de esquivar.
- Base entrega los puntos de RO clásico en cada subida. Se mantienen las elecciones de Job del sprint 8.
- [Pruebas y pendientes](#sprint-9--jefes-y-música). La revisión de música sigue pendiente.

### Sprint 4 · Legibilidad, interfaz y sonido

- [x] [Prontera caminable](DISENO.md#plaza-de-prontera) con personajes más pequeños, vecinos en movimiento y seis puestos con nombre. Caminar hasta el NPC para hablar y conservar los atajos personales. [Cómo reutilizar la plaza](docs/MANTENIMIENTO.md#preparar-una-ciudad).
- [x] Distinguir el saldo de Zeny y fichas de Kafra de lo ganado en campo. Mostrar el detalle de materiales, cartas y equipo en pausa y al terminar. Conservar precios y partidas.
- [x] Ajustar el contraste regional, hacer transparentes las copas que ocultan actores y acortar la caída de las 45 especies. Revisar la plaza en tres tamaños y añadir Clásica compacta.
- [x] [Música por escena](DISENO.md#opciones-y-música-local), ambiente por distancia y volúmenes independientes para música, efectos y ambiente.
- [x] Aprobación del jugador con un ajuste final. Se retiraron el timbre de ataque y la prueba de sonido del control de alertas. Se mantienen los avisos visuales.

### Sprint 5 · Misiones y economía de progresión

- [x] Una carta por especie, caída inicial de 0,15 % (revisada en el sprint 7) y niveles +0 a +100 por repetidas. [Reglas y migración](docs/DATOS.md#colección-de-cartas).
- [x] **I → Cartas** en ciudad y campo. Selección por posición, traslado entre personajes y pausa automática del efecto sin ranura. Hollgrehenn abre una ranura por pieza.
- [x] Variar peinados de Boya, Ur y tres vecinos con los cortes del salón.
- [x] Mostrar objetivos, existencias en mochila y Kafra, faltantes y pistas de procedencia según el bestiario.
- [x] Ajustar ocho entregas para buscar el primer sello adicional en dos o tres aventuras enfocadas. [Resultados y límites de la muestra](docs/ECONOMIA.md).
- [ ] **Jugador** · Confirmar que desapareció el timbre. Revisar cartas antiguas, probar una repetida, cambiar a equipo sin ranura y volver. Mover una carta a otro personaje, recargar y verificar que solo él la conserva.
- [ ] **Jugador** · Registrar cuántas aventuras lleva conseguir el primer sello después de Knight y desbloquear cada clase. Comparar el botín con y sin desvíos por cofres y revisar qué materiales se acumulan en Kafra.

### Sprint 6 · Rendimiento en campo

- [x] [Aislar las caídas en Payon](docs/RENDIMIENTO.md#payon-con-pocos-enemigos) con Assassin, Envenom y golpe directo. Preparar poses por ruta antes del combate y comprobar el uso de aceleración en el navegador de prueba.

- [x] [Medir escenas reproducibles](docs/RENDIMIENTO.md) con 55, 175 y 320 enemigos. Separar el coste del movimiento, dibujo e interfaz y medir el intervalo real entre cuadros a 1080p y 4K.
- [x] Reutilizar las poses de color de élites y variantes, las celdas de colisión y la lista de dibujo. Conservar la resolución, los efectos, las animaciones, la IA, los tiempos y la cantidad de enemigos.
- [x] Retirar del juego la medición de fotogramas y los informes de pausa y cierre. Conservar las pruebas técnicas externas.
- [ ] **Jugador** · Probar Payon 1 con Assassin y entre ocho y nueve enemigos visibles. Comparar la primera baja de Envenom, las bajas posteriores y los golpes directos. En Payon 3 repetir junto a Bigfoot y comparar con Payon 4.
- [ ] **Jugador** · Jugar con la resolución y opciones habituales. Comparar tramos con distinta densidad. Si vuelve a pegarse, anotar el mapa, la acción y la duración aproximada. Comparar el color de los enemigos, las sombras, el botín y la fluidez con efectos de área.
- [ ] **Tirones tras aplazar el ascenso** · [Dos pruebas en Payon 1](docs/RENDIMIENTO.md#aviso-de-ascenso-en-payon-1) sin tirones sostenidos tras elegir «Más adelante». Si reaparecen, comparar una sesión larga con aceptar el ascenso y con otra región. Queda por confirmar si influye la presión de RAM.
- [ ] Si persisten picos largos, reproducir la situación observada con el mapa y la acción registrados. Revisar apariciones, impactos simultáneos, recogidas y guardado según cuándo ocurran.

### Sprint 7 · Balance regional y equipamiento

- [x] Situar **Mejoras permanentes** en primer lugar en Kafra. Separar las compras por personaje, conservar los rangos antiguos en cada familia y compartir el saldo. Añadir Puntería, rebajar el coste y el bono por rango de los atributos anteriores y subir el tope a ocho. [Precios y migración](docs/DATOS.md#desbloqueos-permanentes).
- [x] Añadir **Usable** en Todo y Equipo. Conservar la búsqueda y evitar el depósito en lote con objetos ocultos. Añadir **Ordenar** en la forja y conservar la selección.
- [x] Probar tasas base de cartas del 0,10 % para comunes y élites, 0,08 % para Mimic, líderes de cacería y minijefes y 0,50 % para MVP. Mostrar las reglas en el bestiario y [calcular el efecto de tramo y Botín](docs/ECONOMIA.md#fichas-y-cartas).
- [x] Sustituir los objetos dibujados a mano en los campos secos por [modelos del cliente](ASSETS.md#puerta-sur--sprint-3). Mantener los obstáculos al 50 % de opacidad al cubrir al personaje o a un enemigo. Conservar los límites de colisión y los tres ríos.
- [x] Corregir los cortes del suelo en Ruta de las caravanas. Alinear los bordes de las baldosas y mezclar las arenas originales alrededor del pozo y entre tonos.
- [x] [Comparar los 16 tramos](docs/ECONOMIA.md#sprint-7--equipo-y-presión-regional) con la curva de EXP Base aprobada. Medir la primera pieza compatible y los duplicados. Mantener por ahora el catálogo y las reglas de accesorios.
- [ ] **Tras las pruebas** · Decidir si conviene ampliar la colección, añadir afijos o permitir refinar accesorios. Registrar primero el oficio, CL y las mejoras reales sobre el equipo que se llevaba.
- [ ] **Jugador** · Comparar dos personajes tras comprar Puntería, recargar y verificar el saldo y el bono al ascender. Probar Usable, una reserva para otro oficio y los cuatro órdenes de la forja.
- [ ] **Jugador** · Revisar el pozo y las arenas de Morroc, la posición de los cactus y la visibilidad de los troncos al pasar por detrás. Anotar cartas y repetidas por región con y sin Botín.
- [ ] **Jugador** · Comparar Clásico y Rush con la misma clase y equipo. Revisar la primera oleada, el primer ascenso y las rutas de escape entre árboles. Evaluar la presión y el rendimiento al final y el tiempo para recoger botín.
- [ ] **Jugador** · En Morroc y Geffen, registrar derrotas por tramo y equipo obtenido por minuto. Probar cambios de equipo con elementos distintos durante la aventura.

### Sprint 8 · Profesiones y ramas de evolución

- [x] Un punto por nivel de Job ganado. Novice empieza en 1, termina en 10 y puede ascender ahí con el sello de Super Novice. Basic Skill empieza gratis en 1 y llega a 9. El Gremio pide Job 10 y conserva récords anteriores.
- [x] Los demás oficios con ascenso pueden cambiar desde Job 15 o ganar cinco puntos adicionales hasta 20. Los renacidos alcanzan 30. Sin premio extra al final. [Costes y reglas](docs/COMBATE.md).
- [x] Revisar el daño mínimo y máximo de básicos y habilidades. Para daño físico, DEX eleva el mínimo y STR el máximo. Para hechizos, INT eleva el máximo y el nivel de Job eleva levemente el mínimo. Aplicar el escalado propio de cada técnica y revisar armas a distancia, críticos y redondeo. Arco, instrumento y látigo mantienen DEX como atributo principal. C muestra el básico y K el daño por impacto.
- [x] Congelación con [hielo y ruptura del cliente](ASSETS.md#congelación). Se rompe con el siguiente golpe que cause daño. Dura menos en élites y minijefes. MVP, muertos vivientes y enemigos con Endure son inmunes.
- [x] Revisar las tres ramas de Archer. K muestra el gasto de las auras y la regeneración durante tres segundos. Verificados el cambio al arco, la cancelación de lanzamientos incompatibles y la reanudación al recuperar SP.
- [x] Si los doce ángulos de refuerzo fallan, buscar en el perímetro fuera de cámara. Se detectó en pruebas de esquinas en Payon y Geffen.
- [ ] Ampliar las familias y ramas de evolución a partir de las comparaciones del jugador. El atlas `salon.png` ya ocupa 3980 de 4096 filas. Revisar el empaquetado o separar hojas antes de añadir cuerpos.
- [ ] **Jugador** · Con Novice gastar ocho puntos en Basic Skill y uno en First Aid. Comprobar el sello y la oferta en Job 10. En otra familia comparar cambiar en 15 con aplazar hasta 20. Revisar si la frecuencia de elecciones interrumpe el combate.
- [ ] **Jugador** · Comparar el intervalo de C y K al subir STR, DEX o INT. En Payon comparar Cold Bolt con Storm Gust y comprobar si se distingue el hielo, su ruptura y la inmunidad de un MVP.
- [ ] **Jugador** · Probar veneno y piedras con Novice usando el mismo equipo y sello. Anotar las opciones descartadas y la duración del último combate. Comparar la supervivencia inicial y el tiempo hasta cada ascenso con Thief.
- [ ] **Jugador** · Probar Knight contra varios enemigos y revisar los tiempos de las habilidades. Comparar el control de grupos y el gasto de SP de ambas ramas de Mage, y el rendimiento del halcón, las trampas y las auras de Archer.

### Sprint 9 · Jefes y música

- [ ] Revisar la música integrada en la página, los recursos de audio simultáneos y el coste de los cambios de pista. Comprobar si el navegador introduce tirones al cargar o mezclar temas y descartar reproducción duplicada.
- [ ] Explicar cuándo cambia sola la música. Contrastar selección manual, fin de pista, aleatorio, zona, presión de la horda, jefe, Warp y regreso a Prontera. Verificar que se respete la elección del jugador.

- [x] **Piloto en Prontera y Payon** · Doce minijefes y dos MVP. Dos barras que suman la vida previa, movimientos por especie, secuencias de ataque y estados. [Fases y técnicas](docs/REFERENCIA.md#jefes-del-piloto).
- [x] Incorporar Toad, Dragon Fly, Deviling, Choco, Savage y Cat o' Nine Tails desde los archivos locales, con sus caídas, cartas y botín. Conservar las cacerías.
- [x] **Atributos** · Entrega por Base de RO clásico. Total de 1273 a nivel 99, coste por decena y reparto opcional de hasta 10 niveles por clic.
- [ ] **Jugador** · Comparar dos aventuras de Prontera. Atraer a Mastering o Toad al puente, comprobar que se entiende el aterrizaje y buscar la abertura de la onda de King Poring. Revisar que haya un solo premio por jefe.
- [ ] **Jugador** · En Payon comparar un melee y un lanzador. Probar la salida del barrido de Bigfoot o el teleport de Cat o' Nine Tails. Revisar si el fuego de Eddga permite escapar antes de la carga y si se leen los estados en pantalla.
- [ ] **Jugador** · Probar C al pasar de Base 4 a 5 y de 5 a 6 (+3 y +4). Anotar Base, atributos, equipo y tiempo que dura cada fase en Clásico y Rush. Evaluar si el nuevo presupuesto deja a algún jefe sin tiempo de atacar.
- [ ] Ajustar dificultad tras las pruebas. Extender la segunda barra a Morroc y Geffen después de validar el piloto.

## Sprint 3 · Exploración en arenas

- [x] Generar un trazado por aventura dentro de los límites de la arena. Mantenerlo al recorrerla y al abrir menús. Mostrar la semilla en pausa y reproducirla en el atlas.
- [x] Incorporar pradera, tierra, agua, piedra, pavimento y detalles arquitectónicos de los [recursos locales](ASSETS.md#puerta-sur--sprint-3).
- [x] Conservar la llegada central, un río, un puente y huellas cortas en el piloto de Puerta sur aprobado. Retirar las construcciones dibujadas a mano y sus colisiones.
- [x] Proyectar los RSM de madera y piedra con las texturas del cliente. Separar la baranda que se superpone a los actores. Compartir la geometría del cruce entre campo, radar y atlas.
- [x] Retirar las cuatro rocas de la pradera, sus sombras y sus colisiones. Conservar los árboles y el trazado de cada semilla.
- [x] Verificar la conectividad con `node geografia.cjs` y los 16 fondos con `node navegador.cjs --atlas` desde la raíz del repositorio.
- [ ] Jugador · comparar dos aventuras. Revisar que el trazado cambie al salir de nuevo y que al volver sobre tus pasos todo siga en su sitio. Anotar la semilla de Esc para reproducir un problema.
- [ ] Jugador · recorrer las dos orillas en Clásico y Rush. Revisar si se reconoce el puente en el radar y en Noche y si es posible retirarse ante una oleada.
- [ ] Jugador · atraer una patrulla y a Mastering a un puente. Revisar atascos, facilidad para escapar, botín junto al agua y fluidez. Probar el Warp y la llegada a Senda del trébol.
- [x] Extender el cruce solo a Sendero de sauces (Payon II) y Bosque del héroe (Geffen III). Mantener trece tramos sin río y los suelos regionales.
- [x] Revisar los 16 fondos. Aplicar el relieve a movimiento, cargas, empujes, apariciones y botín. Mostrarlo en rojo en el [atlas](recursos/tramos.html).
- [x] Documentar la [reconstrucción del piloto y de los recortes](docs/RIBERAS.md) y añadir la comprobación sin escritura con `--verificar`.
- [ ] Jugador · comparar el paso de piedra de Payon II con el de madera de Geffen III. En Paso del oso y Guarida de Eddga, rodear el risco con una patrulla. Revisar la roca del noreste de Mar de arena y los pozos de Morroc. Anotar tramo, semilla si aparece y lugar si hay un atasco.

## Sprint 2.5 · Balance de EXP Base · aprobado en arenas

- [x] Moderar la EXP Base de las oleadas por encima de la curva sin bajar la densidad. Conservar Job, CL y recompensas de jefes y líderes.
- [x] Balance aprobado por el jugador. Se conserva la curva durante el piloto.

## v0.1.0 · Archer y el regreso a Prontera · arenas

- [x] Integrar Archer → Bard → Clown y Archer → Dancer → Gypsy, con misiones, instrumentos, látigos, auras y Arrow Vulcan.
- [x] Mantener el traje y los accesorios de espalda de cada oficio musical al cambiar de cabeza y peinado.
- [x] Usar el efecto breve de teletransporte en los viajes. Mantener el audio de las cajas.

## Sprint 2 · arenas

- [x] Encabezado de región y tramo sobre el reproductor. Warp sobre los accesos, cuenta atrás grande y mejoras de contraste en Noche.
- [x] Equipo y cartas engarzadas intercambiables desde la mochila durante la aventura. Separar el almacén de Kafra y filtrar por tipo.
- [x] Iconos de botín contrastados en el suelo. Aumentar en un 10 % el arbolado de los escenarios con árboles.
- [x] Reiniciar Theme of Prontera al volver de una aventura y reproducir el sonido de viaje.

## Arenas · rama de trabajo desde main

- [x] Ampliar los dieciséis campos con bordes y conservar la plaza. Probar arboledas en las entradas de Prontera y Payon.
- [x] Aumentar separación y detección de patrullas. Aplicar la curva 1→3, 2→4, 4→5, 5→6 en Clásico y Rush.
- [x] Acotar las flechas para cofres lejanos y viajar con R o automáticamente a los 30 s del minijefe.

## Interfaz y almacén · develop

- [x] Alejar la cámara de Prontera sin tocar la de combate.
- [x] Añadir orden por utilidad, buscador y transferencias individuales. Mostrar el saldo repartido y consumir también desde Kafra al entregar, fabricar o refinar.
- [x] Integrar los recursos locales de Basic Skin y permitir elegir la apariencia en O.

## Combate, colección y ciudad · develop

- [x] P0 · Separar el ritmo de los ataques físicos por AGI de la recarga mágica por DEX. Mostrar en C los bonos por decenas, ángulo por STR, alcance por AGI y esquiva perfecta por LUK.
- [x] P0 · Dar algo más de alcance a los monstruos. Acortar la protección tras recibir daño para que rodearse sea peligroso sin bloquear el movimiento.
- [x] P0 · Revisar DEF y MDEF de todas las familias, en particular Knight sin equipo. Comparar la mitigación con y sin armadura.
- [x] P0 · Rey Poring necesita proyectiles, menor espera entre ataques y un aumento leve de daño.
- [x] P1 · Eliminar gorros y alas del botín directo. Reservar gorros para encargos y algunos para gacha. Alas solo en gacha, visibles en Sombrerería. Materiales de jefe escasos. Actualizar catálogo y bestiario.
- [x] P1 · Convertir Prontera en un mapa recorrible con cámara y obstáculos. Documentar cómo preparar otra ciudad.

## Estilista y primera bifurcación de Mage · develop

- [x] Añadir el Estilista (L) a la plaza. Ocho peinados por sexo, giro, vista con equipo y simulación de evoluciones. Guardar cada familia por separado.
- [x] Dibujar los 17 oficios con ambos cuerpos, 20 gorros y cinco accesorios de espalda. Adaptar el retrato y conservar perfiles antiguos.
- [x] Permitir elegir entre Wizard y Sage al evolucionar desde Mage en Job 15 con los sellos. Añadir dos misiones, el grimorio de Juno y 11 técnicas de Sage y Professor.

## Colección, gacha y progresión de oficios

- [x] Publicar la versión de Prontera y Kafra en main con el commit ba470a5. Mantener el sprint de colección en develop.
- [x] Ampliar el catálogo de 38 a 76 piezas. Mostrar la colección y las fuentes descubiertas en la mochila.
- [x] Añadir diez gorros, cuatro pares de alas y una mochila de Poring con recetas y vistas previas. Conservar las ocho ranuras existentes.
- [x] Distinguir equipo normal y raro. Dar más oportunidades a élites y cacerías. Repartir los premios del gacha entre dinero, equipo, clases y cartas.
- [x] Aumentar requisitos de misiones base, récords de Job y entregas. Conservar las clases disponibles y las misiones base completadas.

## Prontera, clases y Kafra

- [x] Centrar accesos de la plaza y de combate. Mantener el Warp y el reloj libres.
- [x] Abrir con Theme of Prontera al 16 %. Dejar las listas por zona como opción.
- [x] Separar Personajes (P), Kafra (E) y Gremio (J). Añadir objetivos acumulables de clase y pistas de búsqueda para los sellos.
- [x] Retirar canje directo y garantía de clase. Migrar vales y excluir del gacha las clases listas para reclamar.

## Balance y mejoras de la aventura

- [x] Warrior inicial con Knight disponible. Novice desbloqueable. Preservar partidas anteriores.
- [x] Separar cajas gratuitas y pagadas, reducir el botín por tramo, añadir 18 materiales exclusivos y revisar las nueve misiones.
- [x] Menor presión inicial, ajuste de velocidad y casteos, ventana de 510 ms y alternativas al daño de área desde rango 2.
- [x] Mantener los bonos de Job al ascender y añadir ocho mejoras permanentes, ahora en Kafra.
- [x] Reloj por tramo y Warp manual sin nuevas oleadas durante la espera.

## Mejoras del backlog anterior

- [x] **P0 · Bestiario (V).** Disponible en Prontera y en aventura. Ubicación por región, tramos frecuentes, cacerías y jefes. Botín oculto con ??? hasta encontrar la especie. Guardar descubrimientos entre partidas.
- [x] **P1 · Recuento breve.** Antes del resumen final, mostrar miniaturas y bajas por especie, destacando los jefes. Reutilizar los retratos del bestiario. Continuar al ritmo del jugador con Ver resumen. Guardar el resultado una sola vez.
- [x] **P1 · Ataque básico melee.** Acortar el alcance y anticipar el golpe con un arco breve en el suelo que coincida con la dirección, radio y área dañina. Menor radio a una mano, mayor a dos. Compensar el riesgo con daño a varios objetivos. Conservar el arco del Archer sin aviso ni área.
- [x] **P2 · Atributos secundarios.** Centralizar el alcance por arma en statsFor y twoHanded. Separar Perfect Dodge y Perfect Crit de FLEE y CRIT. Revisar la esquiva de cartas ya existente para evitar sumarla dos veces. Topes iniciales de 20 % y 8 %, respectivamente.
- [x] **P2 · Sombrerería.** Mover las recetas desde la forja a un NPC propio en Prontera. Añadir recetas con materiales de varias regiones, mostrar faltantes y enlazar con el bestiario. Se exportan los cinco sombreros nuevos en ocho direcciones.

## Payon, Morroc y Geffen

- [x] Corregir el bloqueo al dibujar lobos en reposo y cubrir las ocho orientaciones de las escoltas.
- [x] Añadir cuatro tramos en Morroc y cuatro en Geffen, con 20 especies, cartas, escoltas, música y jefes.
- [x] Comprobar el selector local, las dos variantes del portal, el álbum y el atlas en [navegador](navegador.cjs).

## Thief y cacerías

- [x] Novice con dos habilidades de base, rama Thief → Assassin → Assassin Cross, misiones, equipo y animaciones.
- [x] Seis especies comunes, dos líderes con escoltas, cartas, elementos y dos potenciadores de recogida inmediata.

## Historial del ciclo anterior

Los sprints 4 a 6 que siguen pertenecen al ciclo anterior. Los pendientes vigentes están agrupados en [Próximos sprints de arenas](#próximos-sprints-de-arenas).

### Ajustes posteriores al sprint 6

- [x] Mochila sin peso ni cupos, pilas sin límite. Job máximo 20, un punto cada dos niveles y dos puntos al llegar a 20. Rarezas de +1 a +3. Sin tope de técnicas. Rotura en el 20 % de fallos de armas, con devolución de carta.

### Sprint 6 anterior · Gremio y rutas regionales

- [x] Hitos y cupos en K. La quinta opción depende de la suerte y cada nivel ganado de Job otorga un punto.
- [x] Bases por vale, 60 almas o caja. Ocho misiones del gremio con materiales y récord de Job. Tienda y forja sin bloqueo de CL.
- [x] Cuatro mapas por región, portales automáticos o por contacto, intervalos en Clásico y Rush. [Ver atlas](recursos/tramos.html).

### Sprint 5 anterior · Profesiones, música y opciones

- [x] Completar Swordsman → Knight → Lord Knight, Archer → Hunter → Sniper y Mage → Wizard → High Wizard. Se conservan las elecciones aleatorias y la línea de Novice. Las cuatro familias usan tres etapas y doce profesiones en total.
- [x] Incorporar 14 habilidades, animaciones en ocho direcciones y controles manuales con F o toque. Comprobar los dos reinicios de Job, la prioridad manual, el bloqueo de curación, los impactos de cada rango y la carga de Amplify Magic Power.
- [x] Revisar los textos de aventura, progresión, inventario y opciones. Probar brillo, minimapa, daño, vibración y cambio de música por zona en navegador. Conservar la búsqueda en las 174 pistas.
- [x] Simular las cuatro familias en Clásico y Rush desde Prontera con CL 20 y equipo mejorado. En la semilla 2177, los tres oficios nuevos derrotaron a los cuatro jefes en ambos modos. Cambiaron por segunda vez entre 9:11 y 10:05 en Clásico y entre 4:38 y 4:53 en Rush. Novice ganó en Rush y llegó a tres jefes al cortar Clásico en 22:20. La simulación elige técnicas automáticamente y no mide la habilidad manual del jugador.

### P0 · Resuelto antes de continuar con profesiones

- [x] Histórico del prototipo · 490 puntos por bloques y 48 de creación. El sprint 9 reemplazó la curva de Base.
- [x] Job ofrece tres opciones como máximo en seis hitos por oficio. Cupos, mejoras de rango, exclusión, renovación y salto. Novice tiene 23 técnicas entre sus tres etapas. Las herramientas se mejoran con almas en P.
- [x] Se reduce el crecimiento ofensivo sobre 40 y aumenta la resistencia de las oleadas al final. Repetir con jugadores para decidir la intensidad del ajuste.
- [x] Botín de enemigos en el terreno, recogida por proximidad, pociones desde I o Q y recuperación de objetos raros y premios de jefe al cruzar o ganar.
- [x] Perfil anterior compatible. Verificados en el navegador la compra con almas, la oferta al volver de K, exclusión, consumo desde ambos accesos y persistencia tras recargar.

### Comprobación anterior al sprint 5

Simulación con movimiento circular desde Prontera, equipo mejorado, CL 20 y semilla 2177. El límite de observación son 140 segundos después de la aparición del jefe final. Los tiempos de victoria incluyen esa pelea.

| Familia | Base al minuto 20 | Clásico | Rush |
|---|---|---|---|
| Novice | 79 | 3 jefes al cortar en 22:20 | Victoria en 10:44 |
| Swordsman | 84 | Victoria en 21:32 | Victoria en 11:08 |
| Archer | 84 | Victoria en 20:58 | Victoria en 10:36 |
| Mage | 83 | Victoria en 20:12 | Victoria en 10:13 |

Con equipo inicial, 5 de 6 Novice en movimiento alcanzaron tres minutos y ninguno quieto. En cuatro pruebas largas de Clásico con semillas 2177, 370, 651 y 4 ganó 2 de 4 veces con equipo mejorado y sellos, y 0 de 4 con equipo inicial y sin evolución. Las pruebas combinan equipo y acceso a profesiones. Son referencias para comparar iteraciones, no tasas de victoria esperadas.

### Sprint 4 anterior · Entregado

[Plan original](PLAN.md) · [Catálogo visual](recursos/index.html) · [Inventario de recursos](ASSETS.md)

- Perfil v2 con migración, CL por familia, propietario único por pieza, refinado y reservas por CL. La referencia anterior se conserva.
- Base 99 y Job 20 por etapa. Evolución voluntaria desde Job 10, firmas y árbol de técnicas en K. Vales del primer minijefe además del sorteo de almas.
- Reproductor de 174 MP3 con selección por nombre y número, botones superiores, mezcla de volumen, búsqueda y preferencias locales.

### Plan previo al sprint 6 · Regiones y equipo

1. Separar las regiones y comprobar la navegación de los campos de continuación, incluidos los obstáculos y portales.
2. Comparar la ruta de halcón con la de trampas, y el manejo de SP en las tres profesiones finales. Ajustar con varias semillas y partidas humanas.
3. Revisar el bestiario, el equipo, los afijos y las tasas de almas con las nuevas bajas. Sage y Professor se incorporaron con el estilista. Bard y Dancer se integraron después, en v0.1.0.

### Ronda de balance propuesta antes del sprint 6

| Prioridad | Partida o prueba | Qué observar antes de ajustar |
|---|---|---|
| P0 | Novice en Campos de Prontera con equipo inicial | Tiempo al primer cofre y a la primera invocación, causa de muerte y posibilidad de escapar de la primera oleada. Comparar con arco +3. |
| P0 | Mage con vara básica frente a Warrior y Archer | Comparar bajas, SP restante y golpes recibidos al minuto 3. Probar una rama de control y otra de daño. Si Mage se queda sin opciones, revisar coste, recuperación y primera elección. |
| P0 | Clásico y Rush, misma clase y equipo | Registrar Base, Job y hora de evolución al llegar al segundo mapa. Anotar si el requisito que frenó el cambio fue el sello o la EXP. |
| P0 | Último cuarto de la partida con equipo inicial y refinado | Comprobar que el personaje preparado pueda sobrevivir identificando huecos. Medir si se distingue el ataque del jefe entre patrullas y efectos. Revisar el rendimiento con el mapa lleno. |
| P1 | Varias expediciones de una misma cuenta | Revisar frecuencia de sellos, cartas y excedentes en Kafra. Comparar cuánto aporta buscar cofres frente a permanecer en una zona segura. |
| P1 | Música y efectos durante un combate largo | Comprobar con altavoces y audífonos que sigan oyéndose los avisos de ataque y que el motivo de jefe no canse. |
| P2 | Ampliación del contenido | Comparar la curva de las cuatro regiones antes de añadir otra. |

Para comparar partidas, registrar modo, ruta, clase, refinado, cartas, tiempo, Base, Job, habilidades, cofres y causa de muerte o victoria. Cambiar una variable por prueba.

## Verificación técnica

Desde la carpeta de datos se puede ejecutar `node Survivors/tests.cjs`. Las pruebas usan un perfil aislado. Cubren sorteos, progresión, las cinco líneas de habilidades, mochila, herrero, cartas, monstruos, cofres y rutas. Para comparar las cuatro familias en Clásico y el arranque del Novice, ejecutar `node Survivors/evaluar.cjs --partidas --inicio`. Las simulaciones aceleradas ayudan a detectar errores y picos de dificultad. La sensación de control y el equilibrio entre clases quedan para partidas humanas.
