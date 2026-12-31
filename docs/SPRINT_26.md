# Sprint 26 · Profundidad de combate

[Backlog](../BACKLOG.md) · [Reglas vigentes](COMBATE.md) · [Mediciones de referencia](RENDIMIENTO.md#sprint-25)

**Plan de diseño sobre `arenas` · base 99ad4bc.** La versión jugable sigue en 25. Los valores de prueba se pueden ajustar con partidas. Las cifras de la versión 25 sirven de referencia.

## Qué debe cambiar para quien juega

- Poder seguir esquivando al subir de Job y abrir las opciones de habilidad cuando haya espacio para decidir.
- Reconocer por qué una técnica rinde distinto contra dos monstruos. Poder acabar una ruta incluso con un arma de mal elemento.
- Distinguir un cambio de fase, una oportunidad para acercarse y los golpes de cada personaje sin tapar las señales de peligro.

## 26.0 · Capturar la referencia antes de tocar números

1. Conservar la versión 25 como referencia. Repetir semillas 2177, 14 y 651 con la misma ruta, dificultad, oficio, equipo, cartas, nivel, política de movimiento y secuencia de elecciones. Para comparar un jefe aislado, fijar además especie, fase inicial y posición.
2. Probar las siete familias de inicio con equipo inicial y con un conjunto intermedio fijo. Empezar por Media en Clásico. Repetir los casos límite en Rush y en Fácil y Difícil. Usar Prontera y Payon como controles y concentrar el ajuste de dificultad en Morroc y Geffen.
3. Registrar en las pruebas locales tiempo atacable, tiempo total, HP perdido por golpe mayor, ventanas de ataque, SP gastado, impactos, daño efectivo por fuente, curación, control y causa de muerte. Separar fallos de puntería, inmunidades e invulnerabilidad de fase. No recoger datos de cuentas.
4. Comparar técnicas del mismo propósito a igual inversión. Distinguir cuántas veces se ofrecieron, se eligieron, pudieron lanzarse y aportaron algo. La frecuencia de una selección automática solo describe al simulador. Para decidir si una técnica se usa poco hace falta observación del jugador.

**Salida** · Una tabla reproducible de referencia y una lista corta de casos problemáticos. Mantener separados los cambios de reglas, presentación y números para poder revertir uno sin perder los otros.

## 26.1 · Subir sin interrumpir

**Acordado** · Dos botones compactos en las esquinas durante la aventura. El izquierdo abre los atributos y el derecho abre directamente el sorteo de habilidades. Se puede posponer indefinidamente dentro de la aventura. Para evolucionar habrá que gastar los puntos.

- Al subir, acumular los puntos sin abrir ventanas. Mostrar el saldo de puntos de atributo a la izquierda y las elecciones a la derecha, incluso con Menús plegado. Ocultar cada botón al quedar sin gastos posibles. Anclar al área segura, fuera del radar, joystick, barra y botón de Warp. Nada parpadea de forma continua.
- C sigue abriendo Atributos. K sigue abriendo el árbol, con acceso a “Elegir · N” y al ascenso. Desde el botón de la esquina entrar directamente a las opciones. Los números eligen solo con el sorteo abierto. En juego siguen activando la barra.
- Abrir la elección pausa la simulación. “Después” o Esc vuelve al combate sin coste. “Saltar” sigue gastando una carga y el punto a cambio de recuperación. Al aprender, presentar la siguiente elección si queda otra, con salida disponible en cualquier momento. Al volver de K respetar la pantalla de origen.
- Guardar por elección el oficio de origen, el valor de LUK al ganar el punto y la tirada de opción adicional. Generar candidatos al llegar al frente de la cola, con requisitos actualizados por los puntos ya gastados. Mantener opciones y rangos al cerrar. Renovar y Excluir son las únicas acciones voluntarias que los cambian. No volver a tirar al abrir el menú, equipar una carta o viajar.
- Si una exclusión o cambio de carta invalida una opción, sustituir solo la inválida, conservando el resto. Como protección propuesta, si no hay ningún candidato legal tras comprobar el árbol completo, ofrecer “Descartar punto” sin curación ni gasto de cargas, con confirmación. Nunca vaciar toda la cola ni impedir el ascenso por falta de candidatos.
- Un solo destello y sonido tenue si hay varias subidas juntas. Mantener la curación y los límites actuales. Prioridad al efecto de ascenso si coincide. Respetar volumen y silencio.

### Ascenso por ventanas

**Acordado** · En cada oficio con tope 25 y evolución desbloqueada, elegir solo en Job 15, 20 o 25. Para evolucionar se deben gastar todos los puntos de habilidad. Los puntos de atributo se pueden conservar. Posponer la elección de habilidad no autoriza a pasar puntos al oficio siguiente.

| Situación | Decisión y efecto |
| --- | --- |
| Job 14 → 15 con tres elecciones pendientes, incluida la nueva | Permitir gastarlas y volver a la selección de rama. El cambio se confirma solo con saldo cero. También se puede seguir con los tres puntos pendientes. |
| Elige continuar en 15 | Job 15 queda cerrado incluso antes de subir a 16. De 16 a 19, K indica “Próximo cambio · Job 20”. Gastar puntos no reabre la ventana. |
| Job 20 | Segunda oportunidad. Se puede cambiar tras resolver los puntos o seguir hasta 25. |
| Job 25 | Última oportunidad. Si cierra el aviso, K permite volver sin subir otro nivel ni repetir el aviso. Puede seguir en el oficio tanto como quiera. |
| Sin rama desbloqueada u oficio terminal | Seguir ganando puntos hasta el tope, sin pedir cambios imposibles. Mantener los requisitos del Job Changer independientes de estas ventanas. |

- Usar la misma condición en C, K, el aviso, los botones y la acción final. Sustituir el aplazamiento único por un registro de la ventana resuelta por oficio. Consultar el árbol o cerrar el sorteo no equivale a renunciar al ascenso. Si el aviso detiene el reloj, solo una decisión explícita consume una ventana.
- Mantener Base, atributos, habilidades y firma gratuita. Reiniciar el Job a 1 y limpiar solo las marcas del oficio previo al confirmar. No dar puntos extra por llegar al tope. Respetar el tope de 35 de las ramas finales y especiales.
- Probar cambios en el mismo cuadro que una muerte, el portal o la victoria. No reabrir menús tras terminar ni hacer avanzar el reloj mientras hay una decisión modal. Las elecciones sobreviven al Warp y se descartan al terminar la aventura, sin añadir reanudación de partidas.

**Propuesta pendiente de confirmación** · Para Novice, ventanas en Job 10 y 15. Si una sola baja cruza varios niveles, procesar hasta la primera ventana disponible y detener el avance de Job durante la decisión. Mantener la EXP excedente en espera. Al continuar, aplicarla una sola vez y comprobar el siguiente umbral. Al ascender, conservar el reinicio actual del Job sin duplicar niveles ni elecciones. El gasto de atributos nunca condiciona el ascenso.

## 26.2 · Afinidades y elección de objetivo

### Datos y cálculo

[Las fichas](../mob-data.js) ya contienen tipo, grado y diez porcentajes de ataque por especie. Son 47 de grado I, 16 de II, 9 de III y 4 de IV. Hoy [el motor](../elements.js) promedia el grado de referencia con I cuando coincide el tipo. Al usar los valores completos aparecerían resistencias absolutas nuevas en 19 especies. **Acordado** · Evitar inmunidades elementales completas en monstruos. Una técnica contra una resistencia que antes anularía su daño conserva el 10 %, también contra guardianes y MVP.

**Propuesta pendiente de confirmación** · Cuando la tabla indica 0 o menos, sustituir ese valor por 20 % para el básico y 10 % para las técnicas contra monstruos. Mantener las protecciones defensivas actuales del personaje.

1. Usar la fila de afinidad de cada especie sin promediar. El grado pertenece al defensor. No sube con el tramo, el nivel del atacante ni la dificultad. King Poring es la única discrepancia de tipo. Propuesta conservadora para el piloto, mantener Agua I como hoy y documentar la excepción a Neutral II de su ficha. No mezclar tablas de tipos distintos.
2. Aplicar una sola vez el multiplicador efectivo al daño. La referencia negativa nunca cura. Conservar las ventajas y resistencias positivas de la ficha. Identificar el básico por su origen real, incluidos arco, libro, instrumento, pistola y barrido. Una técnica activada por el básico sigue siendo técnica.
3. Un fallo de HIT sigue siendo fallo. No atravesar guardias, fases, límites de HP, inmunidades de estado ni condiciones de objetivo. Distinguir daño de veneno y aplicación del estado. Una técnica puramente de control, como Stone Curse, no gana daño por el mínimo.
4. Mantener como hasta ahora la propiedad de carta, arma, infusión y técnica fija. Verificar que los impactos retardados, proyectiles y campos usan la propiedad capturada al emitirlos y que un cambio de arma no convierte un hechizo en vuelo.
5. Bestiario para especies descubiertas con formato breve, por ejemplo “Fantasma III”. Colocar multiplicadores en el detalle, distinguir los dos mínimos y conservar el color de resistencia. No anunciar “Inmune” si hubo daño. C muestra la propiedad efectiva y K la técnica fija o el uso del arma.

### Impacto previsto

Con King Poring en Agua I y un mínimo de 10 % para técnicas, al comparar los 760 cruces contra la versión 25 cambian 148 repartidos en 37 especies. Hay 58 multiplicadores mayores, 90 menores y 612 iguales. Los 31 ceros actuales desaparecen. Solo cambia un cruce neutral, el de Nightmare. Es una comparación de afinidades sin ponderar por frecuencia de aparición, daño base o uso de cada técnica.

Para repetirla, recorrer cada especie de `roMonsters` y las diez claves de `elements` en el orden de `elementIndex`. Comparar `100 × mobAffinity(especie, ataque)` de 25 con el porcentaje de la ficha tras aplicar la excepción de King y el mínimo solo a los valores no positivos. Congelar la referencia antes de reemplazar la función.

### Objetivos automáticos

**Acordado** · Desviar una técnica de daño hacia otro blanco válido si el primero la resiste mucho. Si todos los blancos válidos la resisten, lanzarla igual. El jugador sigue pudiendo apagarla.

- Propuesta de umbral de prueba de resistencia alta cuando el daño efectivo sea del 25 % o menos. Conservar las prioridades actuales si el primer objetivo supera el umbral. Si no lo supera, buscar en el mismo alcance un blanco legal por encima del umbral, respetando las prioridades y el desempate por distancia. Si ninguno mejora de categoría, conservar el original. No buscar siempre la debilidad máxima.
- Reutilizar la misma consulta para reserva de SP y lanzamiento. Elegir antes de pagar o fijar la posición del hechizo. No cobrar dos veces, cambiar de blanco a mitad de vuelo ni alterar el orden de una ráfaga. Un impacto de área evalúa cada receptor individualmente.
- Preservar las excepciones de soporte, autocasteo sobre el héroe, interrupción, control, trampas, portales y objetivos obligatorios de eventos. Los básicos conservan su selección normal. Consultar las afinidades en memoria, sin ordenar todas las criaturas por cuadro.

| Prueba con 100 de daño antes de afinidad | Resultado de diseño |
| --- | --- |
| Neutral contra Nightmare Fantasma III | El básico neutral inflige 20 con el mínimo propuesto y la técnica neutral 10. |
| Agua o fuego contra Angeling Sagrado IV | 10 con cada técnica. Con un segundo blanco compatible en alcance, se prefiere ese blanco. Si queda solo Angeling, se lanza igual. |
| Fuego y viento contra Maya Tierra IV | 200 y 10. El mismo principio se aplica a Orc Lord. |
| Agua y fuego contra High Orc Fuego II | 175 y 10. |
| Sagrado contra Deviling Sombra IV | 200. No confundir con la resistencia de Angeling. |
| Guardián en transición invulnerable | 0 mientras dure la protección, incluso con crítico. |

## 26.3 · Identidad de habilidades y sonido

[El catálogo](REFERENCIA.md#revisión-visual-de-habilidades) ya distingue los 321 iconos. La cola visual contiene 180 técnicas por contrastar. Revisar no implica redibujar. Para cada entrada registrar si ya se distingue, si le falta una fase visual o sonora, si necesita un recurso y cuál es el coste de repetirla.

| Primera muestra, 7 familias | Qué debe poder reconocer el jugador |
| --- | --- |
| Novice · First Aid | Curación propia y breve, distinta del nivel ganado. |
| Swordsman · Bash, Magnum Break | Impacto puntual frente a onda de fuego con alcance legible. |
| Thief · Envenom, Sonic Blow | Golpe inicial frente a campo persistente. Ocho impactos agrupados, con un inicio sonoro claro. |
| Archer · Double Strafe, Arrow Shower | Doble disparo dirigido frente a lluvia sobre un área. |
| Mage · Fire, Cold y Lightning Bolt, Storm Gust | Distinguir los tres elementos sin depender del color. La ventisca cubre los pulsos reales y se apaga con el último. |
| Merchant · Mammonite, Cart Revolution | Golpe pesado sobre un objetivo frente al barrido del carro. |
| Acolyte · Holy Light, Angelus | Destello sobre el objetivo frente a protección de aliados. |

- Revisar primero los recursos locales y las hojas compactas. Distinguir preparación, vuelo si corresponde, impacto y duración. Corregir solo los casos que fallen la comparación individual y en grupo. No alargar la simulación para encajar el arte.
- Agrupar el audio de impactos muy juntos por lanzamiento. Conservar los controles de audio y la prioridad de los avisos enemigos. No volver a dibujar trayectorias completas ni círculos para ataques básicos.
- Revisar el resto del catálogo por patrón y documentar los casos que requieran una segunda pasada. Solo modificar costes, recargas o daño tras medir una desventaja comparable. Registrar antes y después por técnica.

## 26.4 · Guardianes, MVP y balance regional

Primero aplicar afinidades y decisiones de objetivo. Después medir y decidir si hace falta modificar un patrón. Evitar subir vida, defensa y frecuencia a la vez. El equipo mejorado debe acortar combates y la vida del enemigo nunca depende del daño del jugador.

| Región | Encuentro de control | Ajuste propuesto si la prueba falla |
| --- | --- | --- |
| Prontera | Angeling y Deviling con el mismo Mage. King Poring entre saltos. | Corregir bloqueos elementales y conservar la oportunidad de atacar al aterrizar. No endurecer la entrada por defecto. |
| Payon | Cat o’ Nine Tails, Bigfoot y Eddga. Comparar fuego y agua. | Separar el aviso del salto del fuego persistente si se pierde la salida lateral. Repetir Envenom en I y III. |
| Morroc | Maya contra fuego y viento. Ancient Mummy y Scorpion King como alternativas. Phreeoni al emerger. | Si una invocación o el enterramiento deja sin oportunidad al cuerpo a cuerpo, ajustar el descanso tras la acción. Comprobar que la curación se puede interrumpir. |
| Geffen | Kobold Leader, High Orc, Orc Hero y Orc Lord. Comparar físico, magia y control. | Si protección y salvas cierran todos los accesos, desfasar sus inicios. Mantener un pasillo para acercarse y una pausa tras romper el escudo. |

Usar las [referencias previas](PLAN_COMBATE.md#185--criterios-de-balance) para Media con equipo intermedio. Élite 15–30 s, guardián 30–50 s y MVP 45–90 s. King Poring conserva sus bandas por progreso. Son señales de revisión, no duraciones forzadas. Si la pelea es larga por falta de acceso, corregir ventanas antes de tocar HP. Si el jefe cae antes de usar su primera combinación aun en condiciones neutrales, probar un solo cambio de 5–10 % y repetir. Mantener los modificadores de dificultad separados de la afinidad.

## 26.5 · Validación y entrega

**Archivos clave** · Revisar el avance en [game.js](../game.js), el sorteo en [skills.js](../skills.js), la selección y el cambio en [progression.js](../progression.js) y las salidas de [menus.js](../menus.js). Centralizar las afinidades en [elements.js](../elements.js). Verificar las excepciones en [disciplines.js](../disciplines.js) y las fichas de [mob-data.js](../mob-data.js).

| Prueba | Resultado exigido |
| --- | --- |
| Subir varios niveles a la vez, abrir y cerrar, cambiar de Job, pasar por Warp y volver a abrir | Cada nivel de Job ganado genera un punto. Gastados más pendientes cuadran con el total. No hay reelecciones gratis ni pérdida de puntos. Probar Novice, renacido, rama especial, cartas y copia de habilidades. |
| Elementos | Para las 76 especies y los 10 ataques, contrastar los 760 cruces con los datos locales y las excepciones declaradas. Probar críticos, fallos, inmunidad de fase, cartas, infusiones, suelo, disparos y golpes sucesivos. |
| Ascenso y controles | Verificar sugerencia de cambio, aplazar, evolucionar desde K y usar la barra 1–9 y Alt. En PC y móvil comprobar que las dos esquinas siguen accesibles con menús ocultos en 320 × 568, 390 × 844, 844 × 390, 1024 × 600 y 1366 × 768. |
| Rutas y eventos | Cubrir las 96 combinaciones de región, tramo, modo y dificultad. Forzar guardianes alternativos, jefe de torre, rama y portal. Un premio por muerte y extracción intacta. |
| Rendimiento | Repetir 400 objetos juntos, 320 enemigos con efectos, Payon I con Envenom y III con Bigfoot, en 1080p y 4K. Comparar mediana, p95, cuadros largos y memoria con 25 en el mismo equipo. Investigar retrocesos repetidos superiores a 10 % y separar la primera carga. |

**Orden técnico** · Ampliar las pruebas locales antes de cambiar reglas. Adaptar el simulador para que abra y gaste elecciones de forma explícita. Ejecutar regresiones de combate, progresión, economía, encuentros y rendimiento. Revisar en navegador con partida aislada. Actualizar COMBATE, PROFESIONES, REFERENCIA, BACKLOG y novedades al implementar.

**Prueba del jugador** · Ignorar el primer sorteo mientras esquivas, guardar puntos hasta un ascenso, probar una mala combinación elemental y comparar la misma pelea después de cambiar de estrategia. Anotar si se entiende el motivo del daño y si existe una oportunidad real de responder.

Quedan fuera las recetas y los afijos nuevos, las regiones posteriores a Geffen, las dungeons, la ladder y cualquier cambio en cuentas. Implementación futura en `arenas`. La publicación se decide por separado.
