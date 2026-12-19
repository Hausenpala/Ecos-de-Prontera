# Ecos de Prontera · Pruebas y prioridades

[Manual de ingeniería](README.md) · [Índice de código y contenido](docs/REFERENCIA.md)

Ver [Trabajo pendiente](docs/MANTENIMIENTO.md#trabajo-pendiente).

[Abrir juego](index.html) · [Guía de diseño, tablas y referencias](DISENO.md)

## Sprint actual · campos abiertos de Prontera · develop

- [x] Prototipo de terreno continuo por bloques en Prontera. Conservar la plaza y el motor de mapas acotados para las otras regiones.
- [x] Comprobar coordenadas, consumo de memoria acotado, obstáculos, radar, enemigos, botín y Warp.
- [ ] Jugador · probar continuidad, rendimiento y presión al correr en línea recta o volver sobre los propios pasos.
- [ ] Después de validar, ampliar el sistema a Payon, Morroc y Geffen. Revisar densidad y balance. Dejar las cacerías aleatorias y las nuevas clases para después.

## Descubrimiento, controles y ramas · develop

- [x] Mostrar pistas antes del hallazgo y conservar fuentes descubiertas en el bestiario, las misiones y el catálogo.
- [x] Atajos numerados o F1–F9, barras móviles, posición por entorno y restauración.
- [x] Separar cuerpo y cabeza en Bard, Clown, Dancer y Gypsy. Dividir el atlas para incorporar más oficios.
- [x] Abrir Warrior → Crusader → Paladin y Thief → Rogue → Stalker.
- [ ] Jugador · revisar legibilidad, atajos del navegador, movimiento de barras y balance antes de publicar.

## Escenarios de Archer · develop

- [x] Abrir Archer → Bard → Clown y Archer → Dancer → Gypsy junto a Hunter. Los sellos, las armas de cada rama y el aspecto se guardan por separado.
- [x] Dar desde el ascenso una actuación y un ataque. Auras con radio, coste periódico, interruptor y prioridad del rango más alto. Arrow Vulcan dispara nueve veces.
- [x] Añadir cuatro misiones, cuatro armas, 22 habilidades distintas, ambos cuerpos, accesorios y efectos. Verificar herencia, impactos y auras con componentes aislados.
- [ ] Jugador · comparar las tres rutas con DEX y equipo similares. Revisar gasto de SP con una y varias auras, visibilidad de señales enemigas y ajuste de armas y alas con ambos cuerpos. Publicar solo tras aprobación.

## Próximos pasos de la épica · orden recomendado

1. [ ] Tras validar los campos abiertos y su balance, probar Acolyte → Priest → High Priest como siguiente familia base. El atlas ya admite más páginas.
2. [ ] Completar raza y tamaño de monstruos, modificadores de armas y control de activaciones en ataques múltiples. Comparar ascensos, SP y dificultad de las cuatro regiones.
3. [ ] Probar afijos con una familia de armas, encantamientos y búsqueda de fuentes en el bestiario. Conservar cartas, origen, refinado y propiedad.
4. [ ] Separar dificultad de duración. Probar Normal, Difícil y Experto en dos regiones con botín dirigido antes de abrir más mapas.
5. [ ] Evaluar Merchant y su economía de Zeny, y las profesiones alternativas de las próximas familias. Perfiles y clasificación siguen en el horizonte.

## Minimapa y botín · develop

- [x] Ampliar el radar, quitar el fondo blanco, permitir acercar y alejar y mantener el alcance elegido por entorno. El Poring devuelve la escala a 1×.
- [x] Marcar materiales, curación, boosts, equipo y cartas sin perder las señales de cofres, jefes y portales.
- [ ] Jugador · probar legibilidad en oleadas grandes, distancia, mandos táctiles y HUD en las tres apariencias. Publicar en main después de la aprobación.

## Futuro · perfiles y clasificación

- [ ] Perfil local con alias editable y estadísticas por profesión, ruta y modo. Conservar el progreso existente y distinguir victorias, bajas y tiempo hasta vencer al jefe.
- [ ] Identidad opcional para publicar récords. Separar el alias visible de la identidad de la cuenta. Definir consentimiento, recuperación y borrado.
- [ ] Ladder público por ruta y modo. Acordar puntuación y desempates, validar resultados en un servicio externo y prevenir duplicados. Mantener disponible el juego sin conexión.

## Interfaz y almacén · develop

- [x] Alejar la cámara de Prontera sin tocar la de combate.
- [x] Añadir orden por utilidad, buscador y transferencias individuales. Mostrar el saldo repartido y consumir también desde Kafra al entregar, fabricar o refinar.
- [x] Integrar los recursos locales de Basic Skin y permitir elegir la apariencia en O.
- [ ] Jugador · revisar tamaño de la plaza y legibilidad en escritorio y celular. Otras apariencias quedan para una ampliación.

## Combate, colección y ciudad · develop

- [x] P0 · Separar el ritmo de los ataques físicos por AGI de la recarga mágica por DEX. Mostrar en C los bonos por decenas, ángulo por STR, alcance por AGI y esquiva perfecta por LUK.
- [x] P0 · Dar algo más de alcance a los monstruos. Acortar la protección tras recibir daño para que rodearse sea peligroso sin bloquear el movimiento.
- [x] P0 · Revisar DEF y MDEF de todas las familias, en particular Knight sin equipo. Comparar la mitigación con y sin armadura.
- [x] P0 · Rey Poring necesita proyectiles, menor espera entre ataques y un aumento leve de daño.
- [x] P1 · Eliminar gorros y alas del botín directo. Reservar gorros para encargos y algunos para gacha. Alas solo en gacha, visibles en Sombrerería. Materiales de jefe escasos. Actualizar catálogo y bestiario.
- [x] P1 · Convertir Prontera en un mapa recorrible con cámara y obstáculos. Documentar cómo preparar otra ciudad.
- [ ] Jugador · probar contacto en grupo, Knight, tiempos de habilidades y recorrido por Prontera antes de publicar.

## Estilista y primera bifurcación de Mage · develop

- [x] Añadir el Estilista (L) a la plaza. Ocho peinados por sexo, giro, vista con equipo y simulación de evoluciones. Guardar cada familia por separado.
- [x] Dibujar los 17 oficios con ambos cuerpos, 20 gorros y cinco accesorios de espalda. Adaptar el retrato y conservar perfiles antiguos.
- [x] Permitir elegir entre Wizard y Sage al evolucionar desde Mage en Job 15 con los sellos. Añadir dos misiones, el grimorio de Juno y 11 técnicas de Sage y Professor.
- [ ] Jugador · revisar el ajuste de alas y gorros en marcha y al atacar, y comparar consumo de SP y control de grupos de las dos ramas de Mage.
- [x] Ramas musicales de Archer con instrumentos y técnicas propias de Bard y Dancer. El aspecto es independiente de los desbloqueos.

## Colección, gacha y progresión de oficios

- [x] Publicar la versión de Prontera y Kafra en main con el commit ba470a5. Mantener el sprint de colección en develop.
- [x] Ampliar el catálogo de 38 a 76 piezas. Mostrar la colección y las fuentes descubiertas en la mochila.
- [x] Añadir diez gorros, cuatro pares de alas y una mochila de Poring con recetas y vistas previas. Conservar las ocho ranuras existentes.
- [x] Distinguir equipo normal y raro. Dar más oportunidades a élites y cacerías. Repartir los premios del gacha entre dinero, equipo, clases y cartas.
- [x] Aumentar requisitos de misiones base, récords de Job y entregas. Conservar las clases disponibles y las misiones base completadas.
- [ ] El jugador compara el primer equipo útil, el número de aventuras hasta el primer sello, las piezas repetidas y la legibilidad de las alas durante el combate.

## Prontera, clases y Kafra

- [x] Centrar accesos de la plaza y de combate. Mantener el Warp y el reloj libres.
- [x] Abrir con Theme of Prontera al 16 %. Dejar las listas por zona como opción.
- [x] Separar Personajes (P), Kafra (E) y Gremio (J). Añadir objetivos acumulables de clase y pistas de búsqueda para los sellos.
- [x] Retirar canje directo y garantía de clase. Migrar vales y excluir del gacha las clases listas para reclamar.
- [ ] El jugador evalúa la legibilidad del HUD y cuántas aventuras necesita para desbloquear cada clase.

## Balance y mejoras de la aventura

- [x] Warrior inicial con Knight disponible. Novice desbloqueable. Preservar partidas anteriores.
- [x] Separar cajas gratuitas y pagadas, reducir el botín por tramo, añadir 18 materiales exclusivos y revisar las nueve misiones.
- [x] Menor presión inicial, ajuste de velocidad y casteos, ventana de 510 ms y alternativas al daño de área desde rango 2.
- [x] Mantener los bonos de Job al ascender y añadir ocho mejoras permanentes, ahora en Kafra.
- [x] Reloj por tramo y Warp manual sin nuevas oleadas durante la espera.
- [ ] El jugador evalúa la dificultad inicial, el primer ascenso, el ritmo de obtención de armas y misiones, la presión final y las cinco apariencias nuevas.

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
- [ ] Comparar derrotas por tramo y equipo obtenido por minuto en partidas completas de Morroc y Geffen.

## Thief y cacerías

- [x] Novice con dos habilidades de base, rama Thief → Assassin → Assassin Cross, misiones, equipo y animaciones.
- [x] Seis especies comunes, dos líderes con escoltas, cartas, elementos y dos potenciadores de recogida inmediata.
- [ ] Prueba de balance del jugador. Comparar la supervivencia del Novice al inicio con la evasión de Thief y el tiempo necesario para alcanzar cada ascenso.

## Ajustes posteriores al sprint 6

- [x] Mochila sin peso ni cupos, pilas sin límite. Job máximo 20, un punto cada dos niveles y dos puntos al llegar a 20. Rarezas de +1 a +3. Sin tope de técnicas. Rotura en el 20 % de fallos de armas, con devolución de carta.

## Sprint 6 · Gremio y rutas regionales

- [x] Hitos y cupos en K, cuatro alternativas, quinta con LUK 15, elección extra al ascender desde Job 20.
- [x] Bases por vale, 60 almas o caja. Ocho misiones del gremio con materiales y récord de Job. Tienda y forja sin bloqueo de CL.
- [x] Cuatro mapas por región, portales automáticos o por contacto, intervalos en Clásico y Rush. [Ver atlas](recursos/tramos.html).
- [ ] El jugador se encarga de las pruebas de partida y balance. Revisar la carga en su instalación tras limitar la concurrencia y añadir reintentos.
- [x] Ampliación posterior con Thief y las ramas de Mage y Archer.

## Sprint 5 · Profesiones, música y opciones

- [x] Completar Swordsman → Knight → Lord Knight, Archer → Hunter → Sniper y Mage → Wizard → High Wizard. Se conservan las elecciones aleatorias y la línea de Novice. Las cuatro familias usan tres etapas y doce profesiones en total.
- [x] Incorporar 14 habilidades, animaciones en ocho direcciones y controles manuales con F o toque. Comprobar los dos reinicios de Job, la prioridad manual, el bloqueo de curación, los impactos de cada rango y la carga de Amplify Magic Power.
- [x] Revisar los textos de aventura, progresión, inventario y opciones. Probar brillo, minimapa, daño, vibración y cambio de música por zona en navegador. Conservar la búsqueda en las 174 pistas.
- [x] Simular las cuatro familias en Clásico y Rush desde Prontera con CL 20 y equipo mejorado. En la semilla 2177, los tres oficios nuevos derrotaron a los cuatro jefes en ambos modos. Cambiaron por segunda vez entre 9:11 y 10:05 en Clásico y entre 4:38 y 4:53 en Rush. Novice ganó en Rush y llegó a tres jefes al cortar Clásico en 22:20. La simulación elige técnicas automáticamente y no mide la habilidad manual del jugador.

## P0 · Resuelto antes de continuar con profesiones

- [x] Base entrega puntos cada cinco niveles con un solo aviso. Verificados los 490 puntos de progresión y los 48 de creación.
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

### Prioridad para la siguiente prueba humana

- [ ] Probar dos builds de Thief con el mismo equipo y sello. Comparar veneno y piedras, las elecciones descartadas y el tiempo del último jefe.
- [ ] Revisar si compensa desviarse por el botín. Evaluar el precio en almas tras varias expediciones antes de introducir afijos.

## Sprint 4 · Entregado

[Plan original](PLAN.md) · [Catálogo visual](recursos/index.html) · [Inventario de recursos](ASSETS.md)

- Perfil v2 con migración, CL por familia, propietario único por pieza, refinado y reservas por CL. La referencia anterior se conserva.
- Base 99 y Job 20 por etapa. Evolución voluntaria desde Job 10, firmas y árbol de técnicas en K. Vales del primer minijefe además del sorteo de almas.
- Reproductor de 174 MP3 con selección por nombre y número, botones superiores, mezcla de volumen, búsqueda y preferencias locales.

## Plan previo al sprint 6 · Regiones y equipo

1. Separar las regiones y comprobar la navegación de los campos de continuación, incluidos los obstáculos y portales.
2. Comparar la ruta de halcón con la de trampas, y el manejo de SP en las tres profesiones finales. Ajustar con varias semillas y partidas humanas.
3. Revisar el bestiario, el equipo, los afijos y las tasas de almas con las nuevas bajas. Sage y Professor se incorporaron con el estilista y las ramas musicales se añadieron después del minimapa.

## Ronda de balance propuesta antes del sprint 6

| Prioridad | Partida o prueba | Qué observar antes de ajustar |
|---|---|---|
| P0 | Novice en Campos de Prontera con equipo inicial | Tiempo al primer cofre y a la primera invocación, causa de muerte y posibilidad de escapar de la primera oleada. Comparar con arco +3. |
| P0 | Mage con vara básica frente a Swordman y Archer | Comparar bajas, SP restante y golpes recibidos al minuto 3. Probar una rama de control y otra de daño. Si Mage se queda sin opciones, revisar coste, recuperación y primera elección. |
| P0 | Clásico y Rush, misma clase y equipo | Registrar Base, Job y hora de evolución al llegar al segundo mapa. Anotar si el requisito que frenó el cambio fue el sello o la EXP. |
| P0 | Último cuarto de la partida con equipo inicial y refinado | Comprobar que el personaje preparado pueda sobrevivir identificando huecos. Medir si se distingue el ataque del jefe entre patrullas y efectos. Revisar el rendimiento con el mapa lleno. |
| P1 | Varias expediciones de una misma cuenta | Revisar frecuencia de sellos, cartas y excedentes en Kafra. Comparar cuánto aporta buscar cofres frente a permanecer en una zona segura. |
| P1 | Música y efectos durante un combate largo | Comprobar con altavoces y audífonos que sigan oyéndose los avisos de ataque y que el motivo de jefe no canse. |
| P2 | Ampliación del contenido | Comparar la curva de las cuatro regiones antes de añadir otra. |

Para comparar partidas, registrar modo, ruta, clase, refinado, cartas, tiempo, Base, Job, habilidades, cofres y causa de muerte o victoria. Cambiar una variable por prueba.

## Verificación técnica

Desde la carpeta de datos se puede ejecutar `node Survivors/tests.cjs`. Las pruebas usan un perfil aislado. Cubren sorteos, progresión, las cinco líneas de habilidades, mochila, herrero, cartas, monstruos, cofres y rutas. Para comparar las cuatro familias en Clásico y el arranque del Novice, ejecutar `node Survivors/evaluar.cjs --partidas --inicio`. Las simulaciones aceleradas ayudan a detectar errores y picos de dificultad. La sensación de control y el equilibrio entre clases quedan para partidas humanas.
