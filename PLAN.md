# Integración de la propuesta con el prototipo

[Manual de ingeniería](README.md) · [Índice de código y contenido](docs/REFERENCIA.md)

[Propuesta original](propuestas/ECOS_DE_PRONTERA_FINAL.md) · [Juego actual](DISENO.md) · [Recursos verificados](ASSETS.md) · [Backlog](BACKLOG.md)

> Este análisis describe la versión anterior al sprint 4. La [guía actual](DISENO.md) y el [backlog](BACKLOG.md) registran la migración, los cambios de nivel y las pruebas posteriores. Las simulaciones históricas de esta página corresponden a la versión anterior del motor.

## Recomendación

Usar las cuatro familias de la propuesta como alcance de la primera versión. La motivación para volver a jugar sería conseguir una pieza, carta o mejora para un personaje concreto. Antes de ampliar el catálogo, probar una expedición completa de Archer → Hunter → Sniper en Prontera Normal. Permite validar dos cambios de oficio, arco, halcón, trampas, SP y equipo persistente aprovechando lo que ya existe. La prueba siguiente sería Mage para comprobar casteos y daño por pulsos.

La propuesta es una referencia de trabajo. Las cifras y los cambios de perfil de este plan todavía no rigen la partida actual.

## Qué encaja y qué exige cambios

| Sistema | Lo que funciona hoy | Integración recomendada |
|---|---|---|
| Partida | Exploración automática, ocho direcciones, sin dash, cofres, Mimics, Kafra y botín al morir. Rush ya funciona. | Mantener el ciclo y validar primero los 20 minutos. Congelar ajustes de Rush hasta calibrar Clásico. |
| Profesiones | Cuatro familias y nueve estados. Cada oficio aporta sus habilidades y la evolución puede aplazarse con K. | Doce estados en tres etapas. Reasignar el desbloqueo de Hyper a Expanded conservando la equivalencia del guardado. Añadir Lord Knight, Sniper y High Wizard. Posponer las ramas alternativas del sprint anterior. |
| Desbloqueos | Novice inicial, nuevas clases y sellos aleatorios, garantía a la quinta caja. | Conservar la colección y sumar una vía determinista por logro. Un sello obtenido por logro sale del sorteo. Probar desbloquear la primera familia elegida tras el primer miniboss. Evitar que el acceso a la prueba dependa del azar. |
| Niveles | Base 25 y Job 24 por expedición. El oficio requiere sello, Job y atributos. | CL individual 1–100, BL temporal 1–99 y JL 1–20 por etapa. El cambio pasa a ser voluntario desde JL 10, sin requisitos de atributo. Al cambiar solo se reinicia JL. |
| Habilidades | Se elige una mejora por Job. Algunas reemplazan la técnica previa. Las activas se pueden apagar. | Firma gratis al entrar en cada etapa. Conservar habilidades previas y sus interruptores. Ofrecer tres opciones al acumular dos puntos y permitir asignación directa desde K. F solo para Play Dead o Berserk, con equivalente táctil. |
| Combate | Fórmula de ATK y MATK, tiradas, cadencia, casteo, golpes separados y zonas. | Conservar el reloj de impactos. Especificar por habilidad si el daño se expresa por golpe o por lanzamiento. Introducir elemento, tamaño, raza y presupuesto de activaciones antes de afijos complejos. |
| Equipo | Se comparte una misma pieza entre conjuntos y se activa por Base. Hay dos copias por modelo y se reciclan excedentes. | Identidad única por pieza, propietario por familia, requisitos CL, equipo preparado en Prontera. Permitir conjuntos condicionales por evolución. Eliminar el reciclaje automático antes de introducir afijos. |
| Mapas | El recorrido actual cambia de Prontera a Payon o viceversa a mitad de partida. | Dos regiones independientes. Mantenerse en la región elegida y cambiar de zona por portal o al segundo hito. Mastering final en Prontera y Eddga en Payon. Conservar los cuatro hitos. Cerrar a los 90 s extra, sin nuevas oleadas de EXP. |
| Economía | El álbum del herrero ya muestra especies, cartas y equipo. Las tasas están repartidas entre tablas, funciones y textos. | Generar bestiario, botín y simulación desde una única tabla de fuentes. Buscar por especie, carta, modelo o afijo. Aplicar tasas de carta MVP solo por victoria y excluirlas de regalos comunes. |

## Qué revelan las pruebas

Se ejecutó [evaluar.cjs](evaluar.cjs) sobre el motor actual. Cuatro simulaciones de Clásico desde Prontera con semilla 2177, familias desbloqueadas, equipo mejorado, movimiento circular y selección automática de atributos y skills. Se midió la experiencia cruda antes de consumirla, incluso si el personaje alcanzaba el tope. La proyección aplica las fórmulas nuevas a esas bajas sin cambiar el combate. Las rutas actuales aún mezclan regiones. Esta muestra sirve para detectar incompatibilidades, no estima la tasa de victoria humana.

| Familia | Bajas al minuto 10 | EXP Base | BL actual | BL con la curva propuesta | EXP Job |
|---|---:|---:|---:|---:|---:|
| Novice | 842 | 4.606 | 16 | 17 | 2.428 |
| Swordman | 836 | 4.503 | 16 | 17 | 2.359 |
| Archer | 960 | 5.245 | 17 | 18 | 2.788 |
| Mage | 973 | 5.204 | 17 | 18 | 2.758 |

**Base.** Con la curva nueva, la meta media al minuto 10 es BL 52, equivalente a 57.102 EXP. Esto pide entre 10,9 y 12,7 veces la experiencia actual hasta ese minuto. El Archer llegó al minuto 20 con 2.720 bajas y 21.199 EXP, que darían BL 33 frente al objetivo BL 85. Aplicar un multiplicador único para toda la partida haría que los tramos se desajustaran.

| Minuto | BL medio | EXP acumulada propuesta | EXP del tramo | Bajas del tramo de Archer | EXP media necesaria por baja en ese ejemplo |
|---|---:|---:|---:|---:|---:|
| 2 | 13 | 2.367 | 2.367 | 150 | 15,8 |
| 5 | 28 | 14.093 | 11.726 | 287 | 40,9 |
| 10 | 52 | 57.102 | 43.009 | 523 | 82,2 |
| 15 | 72 | 118.241 | 61.139 | 796 | 76,8 |
| 20 | 85 | 171.165 | 52.924 | 964 | 54,9 |

La última columna es un diagnóstico. Conservar las diferencias entre especies. Para cada región y tramo, restar del presupuesto los premios fijos de jefe y dividir lo restante por la EXP ponderada de las bajas de referencia. Fijar esos coeficientes antes de empezar la partida. Así matar más sigue siendo valioso. Volver a simular cuando cambien niveles, densidad y daño.

**Job.** Se necesitan 1.345 EXP para alcanzar JL 10 y otras 1.682 para repetirlo en la segunda etapa. Al minuto 5 las cuatro pruebas acumularon 843–1.258 y al 10 acumularon 2.359–2.788 frente al objetivo temprano de 3.027. Empezaría probando un bono de 300 EXP por el primer miniboss y ayuda de hasta 30 % a los rezagados. Probar por separado el cambio diferido. El exceso del golpe que alcanza un nivel debe contabilizarse una sola vez. Al cambiar, conservar puntos de la etapa anterior y arrancar la barra siguiente vacía.

**CL y atributos.** CL 100 requiere 390.970 EXP. El objetivo de 30–50 horas representa 7.819–13.032 EXP/h antes de bonificaciones. Definir su origen antes de fijar un ritmo. Recomiendo hitos, tiempo activo y victoria, con liquidación única incluso al morir. A BL 99 el reparto propuesto da 538 puntos de atributo contando los iniciales. Al ensayar la nueva curva hay que recalibrar también HIT y FLEE, que hoy suman Base directamente, HP, SP, crecimiento de MATK y enemigos. Aumentar únicamente los niveles eliminaría parte del peligro.

**Cajas y cartas.** Con 28 almas por caja, 2.000 bajas al 5 % producen 3,57 cajas equivalentes de media. Con 2.720 bajas serían 4,86. Separar cofres gratuitos y cajas compradas al medirlo. La tasa para 3,5 cajas equivale a `98 / bajas medias`. Las probabilidades de carta tras 500 bajas de una especie coinciden con la propuesta, 13,93 % en Normal y 39,36 % en Abismo. Para una carta concreta al 0,03 % se esperan unas 3.333 bajas de esa especie. La meta de 1–3 horas requeriría unas 370–1.111 bajas de esa especie por partida de 20 minutos, sin contar preparación. El historial por especie importa más que el total.

## Orden de implementación y pruebas de salida

### 1. Proteger el progreso y preparar una familia piloto

1. Crear una migración pura desde `prontera-inventory-v1` hacia una clave v2 separada. Conservar v1 intacta, validar el nuevo perfil y recuperarlo si se vuelve a cargar. Probar primero con perfiles ficticios.
2. Separar cuenta y personaje. En cuenta quedan Zeny, almas, almacén, cartas, desbloqueos, garantía, logros y dificultades. En cada familia quedan CL, EXP, atributos iniciales y conjuntos. Cada objeto recibe un identificador estable, dueño opcional, origen y afijos vacíos.
3. Si varias familias usaban la misma pieza, conservar una instancia. Dar prioridad al personaje seleccionado si era compatible y dejar constancia del conflicto. Dar a las demás equipo inicial propio. Conservar refinados, cartas engarzadas, ranuras y calidad, incluso si el CL bloquea temporalmente mejoras futuras. Proponer +0 antes de CL 10 para objetos nuevos y validar el impacto en el inicio.
4. Conservar el sello de Hyper como derecho equivalente a Expanded sin duplicar premios. El cambio de nombre de Swordman a Swordsman solo afecta al texto visible.

**Criterio de salida.** Cargar dos veces produce el mismo resultado. No desaparecen recursos. Ninguna pieza se comparte entre familias. El equipo de una etapa solo se activa al alcanzarla. Una pieza recibida durante la expedición va a la mochila.

### 2. Probar Archer → Hunter → Sniper en Prontera Normal

- Separar los niveles y probar dos rutas, una que cambia a JL 10 y otra que espera hasta JL 20. En K mostrar puntos por etapa y permitir elegir directamente. Gastar primero el punto más antiguo compatible. Cada firma se entrega una vez y nunca consume un punto.
- Firmas iniciales de prueba en orden de evolución, Double Strafe, Falconry Mastery y True Sight. Comparar una ruta de halcón con una de trampas. En el prototipo el halcón ya puede atacar al aprender Falconry. En la propuesta el daño gratuito pasaría a Blitz Beat.
- Mantener dos flechas visibles para Double Strafe. Con 2,2 A totales a rango 1, cada una lleva 1,1 A antes de defensa. Storm Gust seguirá ofreciendo de una a cinco ráfagas. Repartir el total del rango entre las ráfagas para que el número de efectos no multiplique dos veces el poder. Documentar excepciones por golpe como Pierce.
- Registrar localmente a los minutos 2, 5, 10, 15 y 20 las bajas por especie, EXP, gasto de SP, habilidades, daño por fuente y recursos. Comparar con las metas en varias semillas. El registro se queda en el equipo.
- Mantener Prontera como región al cruzar de prt_fild08 a prt_fild07. Antes de habilitar el portal validar conectividad y colisiones. Reservar Mastering para el final y reasignar el primer encuentro. El temporizador extra comienza en el minuto 20.

**Criterio de salida.** Cambios disponibles alrededor de 3–5 y 9–13 minutos en la ruta temprana. BL medio 75–85 al final. K nunca pierde puntos y funciona incluso si quedan menos de tres opciones. El MVP no permite cultivar EXP indefinidamente.

### 3. Extender y cerrar el ciclo de equipo

Completar las otras tres familias y después introducir tipos de daño, límites de activaciones y defensas. Hacer que una activación secundaria no pueda generar otra. En F, decidir controles táctiles y teclado. Para Mammonite separar el saldo temporal antes de permitir gastar Zeny. Probar que Berserk bloquee toda curación. Después incorporar Payon y tres dificultades iniciales. Calibrar primero cada especie normal y aplicar la dificultad una sola vez.

Para fabricación, empezar con una base de arma y cuatro operaciones de objetos mágicos, convertir, añadir, volver a tirar y limpiar. Preservar el origen regional y las cartas al cambiar afijos. Conectar el bestiario al mismo cálculo de botín. Dejar Rare, Unique, los modos superiores y las zonas adicionales para después de validar el ciclo.

## Cómo reproducir la revisión

Desde la carpeta de datos, `node Survivors/tests.cjs` comprueba los componentes. `node Survivors/evaluar.cjs` verifica las tablas y calcula las metas. Con `--partidas` ejecuta las cuatro simulaciones de veinte minutos como máximo, sin prórroga. Con `--inicio` compara el Novice en movimiento y quieto en seis semillas. El laboratorio no se carga en la página y usa almacenamiento simulado.
