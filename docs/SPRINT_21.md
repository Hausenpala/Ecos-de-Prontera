# Sprint 21 · Impactos, decisiones y exploración

Plan sobre arenas, revisión inicial 1e1a4bc. Fuente de diseño aportada por el jugador, RO_Survivor_Manual.md.

1. COM y SKL. Resolver el tiempo de simulación, los impactos y el pago de SP antes de modificar la interfaz. Mantener el ataque básico independiente. Un golpe evadido o bloqueado no debe interrumpir. Probar avance negativo, cancelación, prioridades, cambio de arma y Ruwach.
2. DIR, MOB, ELM, MVP y CLS. Alternar presión y exploración. Reutilizar los patrones y la tabla elemental existentes. Integrar daño periódico y señales visuales. Comprobar que cada muerte liquida una sola recompensa.
3. EVT, EXT y ECO. Usar el mismo reloj y las transiciones de sector. Separar el saldo de cuenta de lo que peligra en la salida. Conservar las condiciones de victoria y los sellos. Comprobar éxito, retirada, fallo y limpieza.
4. VIS y CFG. Preparar recursos compactos. Comparar la simulación y el dibujo por separado en navegador. Revisar mandos y distribución en escritorio y móvil.

Los valores de balance son parámetros de prueba del proyecto. Cambios solo en arenas.


> Registro histórico. Para el mapa, los encuentros y el botín temporal rigen las [reglas del sprint 22](SPRINT_22.md).

## Cómo jugar

- **T** abre la comparación de eventos. Cerca del señalado abre su propuesta y permite aceptarla. El botón de pantalla cumple la misma función. Las ofertas muestran objetivo, distancia relativa por flecha, premio, riesgo y tiempo disponible. Cada elección descarta las otras dos de la ronda. La rama sigue disponible.
- **F** conserva el teletransporte local. **X** ofrece volver con todo lo recogido cuando haya una Butterfly Wing temporal o esté abierto el portal tras un guardián. El portal tiene prioridad y dura 30 s. **R** sigue viajando al siguiente tramo o al resumen tras el MVP. Extraer no da una victoria. Queda en el suelo lo que no recogiste.
- **K** permite cambiar la prioridad con flechas y el mínimo de enemigos en alcance entre 0, 1, 2, 3, 5 y 8. También puedes arrastrar los iconos de la barra. La preferencia se guarda por familia. El arma afecta a la activación y al bono. Las técnicas aprendidas conservan su rango.
- **O** abre los ajustes. Se guardan localmente las teclas de acciones y el límite de 30, 60 o sin límite adicional al navegador. Las flechas, Esc, los atajos de filas y los modificadores se reservan para navegación y acceso a técnicas.

## Decisiones de economía

Al morir o abandonar sin extraer se salva el 30 % de las piezas y unidades de material nuevas, redondeado al entero más cercano. Todos los objetos del sorteo tienen la misma probabilidad. No hay prioridad por calidad. Se conserva el 50 % del Zeny y las fichas obtenidos en la aventura, redondeado hacia abajo por moneda. Cartas, álbumes, encargos, clases y todo lo anterior quedan a salvo. Los consumibles de campo caducan. La pausa muestra la exposición y el resumen muestra lo que se conservó.

El juego usa los objetos durante la salida. Cada recogida agrega un recibo en posición aleatoria. El guardado local y el de cuenta se construyen con la misma porción protegida y sin referencias a equipo perdido. Al cerrar sin terminar solo queda la parte asegurada. Terminar por victoria o extracción confirma el saldo completo. La marca de fin impide repetir la liquidación. No hay cambios de tablas de cuenta. Las salidas son locales y no se reanudan en otro dispositivo.

En ciudad el filtro de venta usa el nivel guardado de la pieza, como mínimo el requisito de su modelo y en drops normales el nivel del monstruo de origen si es superior. El equipo antiguo sin dato usa el mínimo del modelo. El filtro no altera el inventario. Se conserva la validación de propiedad, existencias y reserva de equipo antes de vender.

Geffen favorece equipo y metales (+16 % al factor de la tabla), Payon +6 %. Morroc favorece Zeny (+14 %) y Geffen +5 %. Cada minuto añade 1,8 puntos porcentuales hasta 18 adicionales. No afecta las cartas ni los premios únicos.

## Director y ofertas

El ciclo de 63 s tiene exploración de 19 s, avance de 28 s y asedio de 16 s. Modifica frecuencia, reposiciones, formaciones, velocidad al aparecer y refuerzo de élite cada siete apariciones elegibles durante asedio. No pausa el juego. Hay una primera ronda a los 9 s y otra después de un intervalo del 45 % del tramo, con mínimo de 55 s, si quedan al menos 49 s. La segunda espera el cierre de la primera si hay evento activo. El guardián tiene prioridad. La ficha de cada oferta fija la duración, el objetivo y el premio en `expedition.js`.

| Riesgo | Oferta | Condición y pago |
|---|---|---|
| 1 | Acolytes | Recupera 35 % de HP/SP y reduce 16 % el daño 20 s. |
| 1 | Merchant | Compra una Butterfly Wing por 80 Zeny de la salida. También cae de monstruos. |
| 1 | Carrera | Llega a la meta sin ala local en 24 s para ganar un ala de extracción. |
| 2 | Migración | Intercepta a tres de seis viajeros para recibir Zeny. |
| 2 | Infestación | Limpia tres oleadas para recoger materiales. |
| 2 | Treasure Chest | Defiende la apertura 10 s dentro del área, sin intrusos en el centro. |
| 2 | Rescate | Protege al Novice 16 s. El contacto o alejarse consume su margen de 5 s. Materiales y ala. |
| 2 | Warp Portal | Instancia de combate con fondo reutilizado, cuatro guardias y retorno al portal. El mapa y el botín originales se conservan. |
| 3 | Desafío | Vence a dos élites en 19 s para obtener un premio de rama. |
| 3 | Maldición | Sufre 30 % más daño y consigue siete bajas en 22 s. Dos premios. |
| 3 | Despertar | MVP visitante con premio de Bloody Branch. No avanza el contador de guardianes. |
| 3 | Endless Tower | Piloto de tres pisos, oleadas crecientes y premio por piso. Salir del área termina el intento. |

Dead Branch, Bloody Branch e Invasión de portales usan el sistema de ramas existente, con aviso previo, icono y círculo. El tipo se sortea al anunciar. La rama no comparte las bajas de misiones con los otros eventos. Los eventos limpian invocaciones y marcas al cerrar. Los premios físicos caen al suelo. Las definitivas quedan fuera de este sprint por decisión del jugador.

## Combate

- Ventana compartida de daño de 160 ms. Evasiones y bloqueos no retrasan el casteo. El impacto aceptado resta 0,25 de progreso y reduce el desplazamiento al 48 % durante 140 ms, con 620 ms entre tambaleos. La presión de contactos cercanos tiene un piso de velocidad del 48 %. Endure impide el tambaleo. Moving Guard reduce el retroceso 18 % por rango al moverse y 9 % en reposo.
- Los impactos se procesan antes de completar. El SP se reserva al iniciar. Progreso inferior a −0,15 o silencio interrumpe, devuelve el 50 % y espera 650 ms. Cambio de arma incompatible, desactivación o cambio de escena reembolsan el coste. La barra visual se limita a cero. El valor real puede ser negativo. Las habilidades instantáneas pagan al activar y las auras mantienen su coste por periodo.
- Ruwach gira 5 s a 1,85 rad/s con radio 80. Revela y golpea por 46 % de MATK, como máximo una vez por enemigo cada 1,15 s. El sigilo corta nuevas persecuciones comunes a más de 114 unidades. Plagiarism suma opciones de una lista compatible al recibir ataques identificables y conserva una elección por aventura.
- Poison usa hasta cinco cargas por monstruo, renovación común de tres pulsos y sustitución de la más antigua. Captura ATQ al aplicar y resuelve defensa y afinidad al pulsar. No vuelve a tirar acierto, crítico ni efectos de equipo. Envenom, Venom Dust y Venom Knife desplazan parte del golpe directo a veneno. En el jugador se acumula hasta tres veces y no mata por sí solo. Hierba verde y Detoxify lo eliminan.
- Se conserva la matriz elemental por nivel de la ficha del monstruo. Las armas físicas ajustan daño por tamaño. Sagrado tiene una ventaja adicional contra demonios y muertos vivientes. Viento contra hielo y fuego contra piedra ganan 12 %. El impacto rompe el hielo y despierta al dormido. No se pretende replicar las fórmulas comerciales.
- Poring retiene una referencia de material hasta morir. Fabre activo puede formar una Pupa a los 30 s y pasar a Creamy 6 s después. Archer Skeleton regula distancia, Rideword drena hasta 6 SP al acertar una carga cada 4 s, Isis flanquea y High Orc se interpone para proteger al más débil cercano. Las tres primeras variantes regionales usan las fichas y premios base de Zombie, Nightmare y Mummy respectivamente. No son cartas o filas nuevas del bestiario.
- Los cuatro MVP convocan refuerzos por intervalo y potencian escoltas en radio. King acelera, Eddga aumenta daño, Phreeoni protege y Orc Lord combina velocidad y daño. Una de cada cuatro invocaciones de la escolta es élite. Se respeta el tope de ocho para los refuerzos periódicos.

## Repetición y resultados

`node sprint21.cjs` comprueba SP, prioridad, umbrales, estados, impactos, movimiento, reloj, muerte, salidas, ofertas, aislamiento del refugio y venta. La simulación avanza a 60 pasos/s, recupera hasta 500 ms por cuadro largo y descarta el tiempo oculto o pausado. Se compara el mismo escenario a 30, 60 y 144 Hz, incluidas posiciones de enemigos y ofertas.

Se ejecutaron las regresiones generales, de equipo, habilidades, balance, piloto, viajes, geografía, economía, densidad y experiencia. En navegador se recorrieron los 16 tramos y se probaron controles, eventos y extracción, también a 390 × 844 emulados. En la muestra de carga 1920 × 1080 con RTX 4080, 320 enemigos con efectos, el trabajo de CPU p95 fue 3,9 ms tras calentamiento. Es una muestra local y no garantiza rendimiento en otros equipos.

La simulación de experiencia aproxima el orden de apariciones con el de las bajas. Sin sabiduría, con ascenso en Job 15, la mediana llega a Knight 20 a los 1055 s en normal y 515 s en Rush. Es un hito, no el tope de 25. Los límites vigentes de 15, 25 y 35 reemplazan las antiguas aserciones de 10 y 30.

Muestra de pilotos automáticos en Prontera normal, semilla de combate 2177, sin seleccionar eventos. Novice inicial sobrevivió 53 s. Con CL 20 y equipo mejorado el piloto circular de Sword quedó fuera de alcance de Toad en el terreno 2178. Al acercarse al jefe lo venció y pasó a Knight en el minuto 5,10. En el recorrido circular de Thief con Envenom cayeron tres guardianes. Mage con Napalm Beat y Fire Bolt superó dos. El piloto usa movimiento prefijado y pasos de 50 ms. Estos resultados sirven para detectar bloqueos, no para estimar tasas de victoria de jugadores.
