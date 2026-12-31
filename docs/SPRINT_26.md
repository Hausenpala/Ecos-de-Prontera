# Sprint 26 · Profundidad de combate

[Backlog](../BACKLOG.md) · [Reglas vigentes](COMBATE.md) · [Mediciones de referencia](RENDIMIENTO.md#sprint-25)

**Implementación local en `arenas`.** Producción sigue en 25. La última decisión de diseño mantiene el sorteo inmediato. Esta revisión sustituye la propuesta de guardar elecciones.

## Qué debe cambiar para quien juega

- Asignar atributos desde la esquina inferior izquierda. Al subir de Job, elegir una técnica o recuperar HP y SP.
- Reconocer por qué una técnica rinde distinto contra dos monstruos. Poder acabar una ruta incluso con un arma de mal elemento.
- Distinguir un cambio de fase, una oportunidad para acercarse y los golpes de cada personaje sin tapar las señales de peligro.

## 26.0 · Capturar la referencia antes de tocar números

1. Conservar la versión 25 como referencia. Repetir semillas 2177, 14 y 651 con la misma ruta, dificultad, oficio, equipo, cartas, nivel, política de movimiento y secuencia de elecciones. Para comparar un jefe aislado, fijar además especie, fase inicial y posición.
2. Probar las siete familias de inicio con equipo inicial y con un conjunto intermedio fijo. Empezar por Media en Clásico. Repetir los casos límite en Rush y en Fácil y Difícil. Usar Prontera y Payon como controles y concentrar el ajuste de dificultad en Morroc y Geffen.
3. Registrar en las pruebas locales tiempo atacable, tiempo total, HP perdido por golpe mayor, ventanas de ataque, SP gastado, impactos, daño efectivo por fuente, curación, control y causa de muerte. Separar fallos de puntería, inmunidades e invulnerabilidad de fase. No recoger datos de cuentas.
4. Comparar técnicas del mismo propósito a igual inversión. Distinguir cuántas veces se ofrecieron, se eligieron, pudieron lanzarse y aportaron algo. La frecuencia de una selección automática solo describe al simulador. Para decidir si una técnica se usa poco hace falta observación del jugador.

**Salida** · Una tabla reproducible de referencia y una lista corta de casos problemáticos. Mantener separados los cambios de reglas, presentación y números para poder revertir uno sin perder los otros.

## 26.1 · Puntos y ascensos

- La esquina inferior izquierda muestra el icono de atributos y el saldo solo si alcanza para alguna mejora. También funciona con el menú plegado. C y K conservan sus funciones. No se añade otro botón de habilidades.
- Las ofertas pausan como antes. **Recuperar** consume el punto y una carga para llenar HP y SP, incluso durante Berserk. La ayuda aparece al pasar el cursor, con foco de teclado y en pantalla táctil. Se conserva la clave `skip` del guardado y las mejoras compradas.
- La subida de Base agrupa sonido y destello por lote. La curación periódica de nivel no cambia.

| Oficio | Tope | Ascenso en la aventura |
| --- | ---: | --- |
| Novice | 10 | First Aid gratuito, rango 1, cuesta 3 SP al usarse. Basic Skill pasa de 0 a 9 automáticamente. Si hay sellos, elegir entre Super Novice, Ninja y Gunslinger es obligatorio al llegar a 10. Sin sello, seguir jugando. |
| Super Novice | 40 | Solo en 40 a Expanded, con sello. Se puede volver desde K. |
| Etapas ordinarias con evolución | 25 | En 15, 20 o 25. Cerrar una oferta antes del tope la da por rechazada. En el tope se puede volver desde K. |
| Etapas terminales | 35 | Sin ascenso. Incluye Expanded, Ninja y Gunslinger. |

Cada ascenso exige resolver las ofertas de habilidad, conserva los puntos de atributo y reinicia Job en 1 con la firma gratuita. Si una baja cruza varios niveles, el avance se detiene en la primera ventana con un sello disponible. Al seguir se aplica la EXP pendiente sin duplicarla. Al ascender se reinicia. El nivel requerido para obtener un sello es independiente de la ventana de uso.

### Super Novice

39 elecciones, 65 técnicas en su sección y las dos heredadas. Incorpora las 57 técnicas únicas de Swordsman, Thief, Archer, Mage, Merchant y Acolyte, las de principiante que antes se sorteaban, la firma propia y las excepciones de su árbol anterior. Se comparten los requisitos, costes y límites. No se conceden todas al ascender. K agrupa las seis familias por separado. Katana queda habilitada para Super Novice y Expanded para aprovechar la maestría a dos manos.

Referencia de diseño en [Novice](https://irowiki.org/classic/Novice) y [Super Novice](https://irowiki.org/classic/Super_Novice). La asignación automática, el regalo de First Aid y el tope 40 son reglas de esta adaptación.

## 26.2 · Afinidades y elección de objetivo

### Datos y cálculo

[Las fichas](../mob-data.js) ya contienen tipo, grado y diez porcentajes de ataque por especie. Son 47 de grado I, 16 de II, 9 de III y 4 de IV. Hoy [el motor](../elements.js) promedia el grado de referencia con I cuando coincide el tipo. Al usar los valores completos aparecerían resistencias absolutas nuevas en 19 especies. **Acordado** · Evitar inmunidades elementales completas en monstruos. Una técnica contra una resistencia que antes anularía su daño conserva el 10 %, también contra guardianes y MVP.

**Ajuste piloto** · Cuando la tabla indica 0 o menos, sustituir ese valor por 20 % para el básico y 10 % para las técnicas contra monstruos. Mantener las protecciones defensivas actuales del personaje.

1. Usar la fila de afinidad de cada especie sin promediar. El grado pertenece al defensor. No sube con el tramo, el nivel del atacante ni la dificultad. King Poring es la única discrepancia de tipo. Mantener Agua I como excepción a Neutral II de su ficha. No mezclar tablas de tipos distintos.
2. Aplicar una sola vez el multiplicador efectivo al daño. La referencia negativa nunca cura. Conservar las ventajas y resistencias positivas de la ficha. Identificar el básico por su origen real, incluidos arco, libro, instrumento, pistola y barrido. Una técnica activada por el básico sigue siendo técnica.
3. Un fallo de HIT sigue siendo fallo. No atravesar guardias, fases, límites de HP, inmunidades de estado ni condiciones de objetivo. Distinguir daño de veneno y aplicación del estado. Una técnica puramente de control, como Stone Curse, no gana daño por el mínimo.
4. Mantener como hasta ahora la propiedad de carta, arma, infusión y técnica fija. Verificar que los impactos retardados, proyectiles y campos usan la propiedad capturada al emitirlos y que un cambio de arma no convierte un hechizo en vuelo.
5. Bestiario para especies descubiertas con formato breve, por ejemplo “Fantasma III”. Colocar multiplicadores en el detalle, distinguir los dos mínimos y conservar el color de resistencia. No anunciar “Inmune” si hubo daño. C muestra la propiedad efectiva y K la técnica fija o el uso del arma.

### Impacto previsto

Con King Poring en Agua I y un mínimo de 10 % para técnicas, al comparar los 760 cruces contra la versión 25 cambian 148 repartidos en 37 especies. Hay 58 multiplicadores mayores, 90 menores y 612 iguales. Los 31 ceros actuales desaparecen. Solo cambia un cruce neutral, el de Nightmare. Es una comparación de afinidades sin ponderar por frecuencia de aparición, daño base o uso de cada técnica.

Para repetirla, recorrer cada especie de `roMonsters` y las diez claves de `elements` en el orden de `elementIndex`. Comparar `100 × mobAffinity(especie, ataque)` de 25 con el porcentaje de la ficha tras aplicar la excepción de King y el mínimo solo a los valores no positivos. Congelar la referencia antes de reemplazar la función.

### Objetivos automáticos

**Acordado** · Desviar una técnica de daño hacia otro blanco válido si el primero la resiste mucho. Si todos los blancos válidos la resisten, lanzarla igual. El jugador sigue pudiendo apagarla.

- Se considera resistencia alta un multiplicador de 25 % o menos. Conservar las prioridades actuales si el primer objetivo supera el umbral. Si no lo supera, buscar en el mismo alcance un blanco legal por encima del umbral, respetando las prioridades y el desempate por distancia. Si ninguno mejora de categoría, conservar el original. No buscar siempre la debilidad máxima.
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

[El catálogo](REFERENCIA.md#revisión-visual-de-habilidades) ya distingue los 321 iconos. De las 180 técnicas de la cola de 25, se revisaron las 15 de la tabla y quedan 165. Revisar no implica redibujar. Para cada entrada registrar si ya se distingue, si le falta una fase visual o sonora, si necesita un recurso y cuál es el coste de repetirla.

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

Se renovaron First Aid, Bash, Magnum Break, Envenom, Mammonite, Cart Revolution, Holy Light y Angelus mediante fotogramas y sonido. Los dos disparos, la lluvia, los tres bolts, Sonic Blow y Storm Gust conservan sus secuencias existentes. [Recursos y reconstrucción](../ASSETS.md).

## 26.4 · Guardianes, MVP y balance regional

En Media, la pausa intermedia tras Emerger de Phreeoni pasa de 0,4 a 0,85 s y la que separa Break Shield de la descarga de Orc Lord pasa de 0,4 a 0,8 s. Se aplica el factor de descanso de cada dificultad. El último golpe conserva su descanso normal. No se suben HP ni daño base de los jefes.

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
| Subir varios niveles a la vez, resolver los puntos, rechazar el ascenso y viajar | Sin ascenso intermedio desde K. No se pierden ventanas en una baja múltiple. Comprobar el ascenso obligatorio de Novice y el caso sin sello. |
| Elementos | Para las 76 especies y los 10 ataques, contrastar los 760 cruces con los datos locales y las excepciones declaradas. Probar críticos, fallos, inmunidad de fase, cartas, infusiones, suelo, disparos y golpes sucesivos. |
| Ascenso y controles | Verificar sugerencia de cambio, aplazar, evolucionar desde K y usar la barra 1–9 y Alt. En PC y móvil comprobar que el botón izquierdo sigue accesible con menús ocultos en 320 × 568, 390 × 844, 844 × 390, 1024 × 600 y 1366 × 768. |
| Rutas y eventos | Cubrir las 96 combinaciones de región, tramo, modo y dificultad. Forzar guardianes alternativos, jefe de torre, rama y portal. Un premio por muerte y extracción intacta. |
| Rendimiento | Repetir 400 objetos juntos, 320 enemigos con efectos, Payon I con Envenom y III con Bigfoot, en 1080p y 4K. Comparar mediana, p95, cuadros largos y memoria con 25 en el mismo equipo. Investigar retrocesos repetidos superiores a 10 % y separar la primera carga. |

**Orden técnico** · Ampliar las pruebas locales antes de cambiar reglas. Adaptar el simulador para que abra y gaste elecciones de forma explícita. Ejecutar regresiones de combate, progresión, economía, encuentros y rendimiento. Revisar en navegador con partida aislada. Actualizar COMBATE, PROFESIONES, REFERENCIA, BACKLOG y novedades al implementar.

### Comparación de daño aislado

`node duelos26.cjs` en cada copia compara las siete familias con nueve blancos individuales inmóviles durante doce segundos. Se usan las semillas 2177, 14 y 651, el arma inicial a +0 y +4 y las mismas habilidades en ambas versiones. Son 378 muestras por versión. Los blancos tienen DEF y MDEF 12 y FLEE 1. Se iguala Basic Skill a 5 para aislar el efecto de las resistencias. Esto mide daño contra propiedades, no el tiempo real para matar un jefe.

| Jugador y objetivo | Daño medio 25 | Daño medio 26 |
| --- | ---: | ---: |
| Novice contra Nightmare | 62 | 98 |
| Mage con fuego y agua contra Angeling | 706 | 468 |
| Mage con fuego y agua contra Maya | 1598 | 1716 |
| Acolyte contra Deviling | 1002 | 1125 |
| Archer contra Phreeoni | 962 | 962 |

El mayor riesgo del piloto es el enfrentamiento de Mage con Angeling. Revisar si los básicos y la nueva selección de objetivos permiten resolverlo en una partida normal. El aumento contra Maya es intencional.

### Resultados locales

- `node sprint26.cjs` verifica la unión de las seis familias, ventanas de los 30 ascensos, 760 combinaciones, selección de blanco, efectos y recuperación de los MVP. `node navegador.cjs --oficios26` prueba cinco tamaños, evolución obligatoria y Recuperar. Cuentas aisladas con transporte simulado.
- `node evaluar.cjs --inicio --partidas` simuló las siete familias. En la ruta automática de Prontera con equipo y semilla 2177, Novice llegó a Super al minuto 4,74 y a Expanded al 19,71. Tres jefes superados frente a dos en 25. Archer venció a cuatro y Swordsman a cero en ambas versiones. No extrapolar a todos los jugadores. Quedan las partidas comparables con las otras semillas de 26.0.
- En la comparación consecutiva con 25 y 320 enemigos, 1080p dio 7,9 ms de trabajo mediano en ambas versiones. En 4K, 8,1 ms en ambas y p95 de 11,1 frente a 11,7 ms. Los intervalos sobre 25 ms pasaron de 44 a 42 de 180. Persisten picos. La muestra con 400 objetos apilados dio 1,2 ms de mediana. En Payon I hubo un intervalo de 49,9 ms en una caída con Envenom. Las cuatro variantes resolvieron las nueve bajas.

**Para el jugador** · Probar Super Novice sin equipo avanzado, comparar Mage contra Angeling y Deviling y comprobar si las pausas de Phreeoni y Orc Lord permiten un contraataque. Faltan valoración del sonido, móvil físico y balance de partidas completas en Morroc y Geffen. La publicación se decide por separado.
