# El diario del aventurero
## Sprint 17 · Diseño de experiencia y mecánicas

**Ecos de Prontera** · Documento de diseño de juego

> «Salí a buscar cinco Jellopy. Volví con tres, descubrí otra criatura que puede soltarlos y ya tengo una razón para volver a salir».

La experiencia que buscamos es que el jugador pueda contar una pequeña historia como esta incluso después de perder. En Prontera toma una decisión. Durante la aventura descubre algo útil. Al volver, decide qué hacer con lo que consiguió.

### Decisiones de diseño

| Acordado para el sprint | Propuesta para probar jugando |
|---|---|
| Boya ofrece Búsquedas y Misiones de personajes en apartados distintos. | Ofrecer tres trabajos simultáneos, uno por categoría, y alternar dos variantes en cada puesto. |
| Las búsquedas se aceptan con Boya. Cada puesto se renueva 30 minutos reales después del cobro, también con el juego cerrado. | Permitir aceptar las tres, mantenerlas entre aventuras y evaluar más adelante si hace falta permitir cambios de pedido. |
| Cada material se revela al obtenerlo en todas las especies conocidas que puedan soltarlo. Los demás materiales siguen ocultos. | Usar casillas individuales, un contador y una breve explicación en el bestiario. |
| La selección conserva la sorpresa de los encuentros y el resumen muestra lo conseguido. | Usar nombres geográficos en las postales y destacar lo que se puede entregar al regresar. |

Los nombres, cantidades, premios y diálogos son propuestas para la primera versión jugable. El tablón, el seguimiento en combate, el registro regional y los encuentros opcionales quedan como ideas de ampliación al final del documento.

## 1. El viaje empieza en Prontera

### Tres motivos para salir

**Quiero avanzar con mi personaje.** El jugador consulta cuánto le falta para desbloquear Archer o conseguir un sello. Su objetivo puede llevarle varias aventuras. Los avances siguen contando aunque prefiera ignorar los pedidos del gremio.

**Quiero hacer algo concreto en esta partida.** El jugador acepta una búsqueda corta. Puede completarla mientras avanza hacia una clase o elegirla para probar otra manera de recorrer el mapa.

**Quiero averiguar qué hay ahí.** El jugador elige el paisaje que más le llama la atención. Una especie nueva, un material pendiente o una zona sin visitar le dan motivos para desviarse.

Las tres motivaciones pueden coincidir en una misma salida. Si el jugador acepta una cacería de Hornet mientras trabaja para desbloquear Archer, una baja válida aporta a ambos objetivos. Elegir una búsqueda nunca supone renunciar al progreso de personaje.

### Un ejemplo completo

1. Mara llega a Prontera con Warrior. Habla con Boya, acepta «El primer pedido» y «Cartas de viaje». Deja libre la búsqueda de caza.
2. Elige Rush porque dispone de diez minutos. Entre las postales le atrae el río de Prontera. Conoce la duración y los nombres de los tramos. El encuentro final sigue siendo una sorpresa.
3. Ve un Poring y recoge su primer Jellopy. Al consultar el bestiario descubre que queda un material pendiente en esa ficha.
4. Alcanza la tercera zona y pierde. El resumen dice «Cartas de viaje lista para cobrar» y «El primer pedido · 3/5». También ve el nuevo material.
5. De regreso cobra el trabajo de exploración. Su puesto comienza la espera de 30 minutos. La recolección sigue en 3/5 y la caza continúa disponible.
6. Más tarde consigue dos Jellopy. Puede entregarlos por Zeny o guardarlos para un sello. El juego le muestra ambas posibilidades antes de gastar.

## 2. Postales de aventura

La primera decisión consiste en elegir un lugar y cuánto tiempo dedicarle. Mostrar una imagen reconocible de cada paisaje, dificultad, cuatro tramos y una descripción breve. La postal elegida se distingue mediante un marco y una marca visible.

```text
Elige tu aventura                                   Warrior
[✓ Prontera I]   [ Payon II ]   [ Morroc III ]   [ Geffen IV ]
  paisaje          paisaje         paisaje          paisaje

Campos de Prontera                                 4 tramos
Al sur de las murallas, el camino real atraviesa praderas y
riberas. Los viajeros se orientan siguiendo el curso del río.

I Puerta sur    II Senda del trébol    III Colina del alba    IV Camino real

[ Clásico · 20 min ]    [✓ Rush · 10 min ]
2:30 por tramo · EXP Base y Job ×2 · Récord de 628 bajas
[ Volver ]                               [ Comenzar aventura ]
```

Los 628 enemigos son un récord ilustrativo. Cada modo muestra su propia marca. Cuando todavía no hay récord, dejar ese espacio libre. En teléfono, las cuatro postales se agrupan de dos en dos y los botones de modo e inicio siguen al alcance aunque el jugador recorra la descripción.

### Cuatro destinos, cuatro promesas

| Región | Descripción pública | Zonas I → IV en la selección |
|---|---|---|
| Campos de Prontera | Al sur de las murallas, el camino real atraviesa praderas y riberas. Los viajeros se orientan siguiendo el curso del río. | Puerta sur → Senda del trébol → Colina del alba → Camino real |
| Bosque de Payon | Los senderos se estrechan bajo los sauces. En el interior del bosque, las copas apenas dejan pasar la luz. | Linde del bosque → Sendero de sauces → Paso de montaña → Corazón del bosque |
| Desierto de Morroc | Las caravanas cruzan un mar de arena entre paredes de piedra. Al atardecer, el viento borra las huellas del camino. | Ruta de las caravanas → Mar de arena → Garganta de piedra → Cuenca de las dunas |
| Tierras de Geffen | Más allá de la ciudad de los magos, un camino fronterizo une la llanura con una antigua aldea entre los árboles. | Llanura occidental → Paso fronterizo → Bosque antiguo → Aldea del lindero |

### Qué reservamos para el campo

La selección evita nombres, retratos y listas de posibles rivales. También evita las siluetas reconocibles y recomendaciones como «Lleva resistencia al fuego», que podrían anticipar un combate. «Guarida de Eddga» pasa a presentarse como «Corazón del bosque» y «Nido de Phreeoni» como «Cuenca de las dunas».

La postal conserva sus nombres geográficos en visitas posteriores. Dentro de la aventura se mantienen los avisos de peligro, los nombres de los encuentros y las señales de combate. El jugador puede ser sorprendido por lo que encuentra y seguir teniendo tiempo para reaccionar.


## 3. Boya, la encargada del gremio

Boya es la persona que ya atiende el puesto **Job Changer** de Prontera. Para alguien que llega por primera vez, el rótulo «Boya · Clases y encargos» explica sus dos funciones. «Job Changer» puede mantenerse como identificación secundaria para quienes ya conocen el servicio.

> **Boya** — «¿Buscas trabajo o quieres aprender un oficio? Tengo pedidos de la ciudad y también puedo ayudarte a entrar en un gremio».

Conservar el acceso al personaje actual en la parte superior. Debajo, presentar dos pestañas. La primera visita abre Búsquedas. Si el jugador está consultando un sello y vuelve del bestiario, debe encontrar el mismo sello a la vista.

| | Búsquedas | Misiones de personajes |
|---|---|---|
| Pregunta del jugador | ¿Qué puedo hacer hoy? | ¿Cómo desbloqueo esta profesión? |
| Inicio | Elijo y acepto con Boya. | Mi progreso de clase cuenta desde que empiezo a jugar. |
| Horizonte | Una o varias salidas. | Una meta de progreso permanente. |
| Beneficio | Premio pequeño en Zeny. | Personaje, sello y arma cuando corresponda. |
| Al completar | Cobro y el puesto se renueva en 30 minutos. | Reclamo una vez y conservo el desbloqueo. |
| Si lo ignoro | Puedo seguir jugando sin penalización. | Mis avances válidos siguen contando. |

### 3.1 Búsquedas

Cada tarjeta debe permitir decidir en pocos segundos si vale la pena tomar el trabajo. La voz del solicitante da contexto. La línea de objetivo indica qué cuenta. El premio y el botón dejan claro qué recibe el jugador y qué acción va a realizar.

```text
Boya · Clases y encargos                         Warrior
[ Búsquedas ]                   [ Misiones de personajes ]
Aceptadas 1 de 3 · Elige las que quieras. Vuelve aquí a cobrar.

RECOLECCIÓN · El primer pedido                   Disponible
«Tengo que preparar cinco muestras para el gremio».
Entrega 5 Jellopy · Mochila 2 · Kafra 1 · Faltan 2
Premio 60 Zeny                                    [Aceptar]

CAZA · Una molestia alada                         En curso
«La guardia necesita ayuda con los Hornet».
Derrota a 20 Hornet · 12 de 20
Premio 100 Zeny                                   Faltan 8

EXPLORACIÓN · Cartas de viaje                     En espera
Pedido entregado · Recibiste 120 Zeny
Nueva búsqueda en 18 min 42 s
```

En una tarjeta lista, destacar «✓ Lista para entregar» y sustituir el progreso pendiente por «Cobrar 100 Zeny» o «Entregar 5 Jellopy». Mostrar los estados en palabras además del color. En pantalla pequeña conservar juntos el objetivo, el premio y la acción.

### 3.2 Misiones de personajes

Dividir esta pestaña en **Desbloquear personajes** y **Conseguir sellos**. Mostrar primero los objetivos que ya se pueden reclamar, después los que están en curso. Dejar los completados disponibles para consulta. El temporizador y los cupos de Búsquedas nunca aparecen aquí.

| Personaje | Texto de la misión | Qué aprende el jugador |
|---|---|---|
| Archer | Derrota a 350 Hornet o Creamy en total en Campos de Prontera. | Puede combinar ambas especies. Prontera es una condición obligatoria. |
| Thief | Derrota a 7 líderes de cacería ★ en cualquier región. | Las bajas comunes del grupo no cuentan. |
| Mage | Derrota a 900 enemigos en Bosque de Payon. | Todas las especies válidas de esa región aportan. |
| Novice | Completa dos aventuras en Campos de Prontera. | Hace falta vencer al final de la ruta. Llegar al tramo IV es insuficiente. |

En la caza de Archer se conserva «Campos de Prontera» y se retira la recomendación de ir a Colina del ángel. La primera información evita perder progreso por una condición desconocida. La segunda resolvería la búsqueda por adelantado.

El perfil conserva los avances entre Clásico y Rush y al cambiar de personaje. Las invocaciones de los jefes quedan fuera de las cacerías. Warrior y su sello inicial de Knight continúan disponibles desde el principio.

### 3.3 Cómo explicar un sello

> **El encargo de Tozel · Super Novice**<br>
> Boya — «Tozel quiere comprobar que sabes prepararte antes de salir. Trae el pedido completo y te entregaré su sello».<br>
> Novice desbloqueado ✓ · Mejor Job de Novice 10/10 ✓

| Material | Total / pedido | Mochila | Kafra | Estado |
|---|---:|---:|---:|---|
| Jellopy | 8/10 | 6 | 2 | Faltan 2 |
| Pelusa | 8/8 | 8 | 0 | Completo |
| Jellopy grande | 4/6 | 1 | 3 | Faltan 2 |
| Pata palmeada | 5/4 | 4 | 1 | Completo |

Las existencias del ejemplo son ficticias. La recompensa es el **sello de Super Novice**. Boya podría decir «Te faltan dos Jellopy y dos Jellopy grandes. Ya conté lo que guardaste en Kafra».

En cada sello, mostrar por separado el mejor Job conseguido con el oficio anterior y el Job necesario para ascender durante la aventura. Al conseguir un sello, explicar cuándo se podrá usar y mencionar el arma si está incluida. Un ejemplo de cierre sería «El sello es tuyo. En tu próxima aventura podrás ascender desde Novice al llegar a Job 10».

## 4. Los tres puestos de Búsquedas

### El ritmo de renovación

Cada puesto ofrece una búsqueda a la vez. La propuesta inicial permite aceptar las tres, incluso en momentos distintos. **Los 30 minutos empiezan cuando el jugador cobra.** Se cuentan en tiempo real, aunque cierre el juego. Las búsquedas aceptadas no vencen. Así, una persona que solo juega una aventura corta puede continuar mañana.

| Momento | Qué ve el jugador | Qué puede decidir |
|---|---|---|
| Disponible | Descripción, objetivo y premio. | Aceptar o dejar el trabajo para después. |
| En curso | Avance y cantidad pendiente. | Continuar en otra salida o dedicar la partida a otra meta. |
| Lista | Marca de verificación y recompensa. | Cobrar en Boya o reservar los objetos para otro uso. |
| En espera | Recibo del pago y tiempo restante. | Hacer otro trabajo o marcharse. |
| Renovada | Otro pedido de la misma categoría. | Leerlo y decidir si quiere aceptarlo. |

**Ejemplo.** Cobras recolección a las 18:05 y caza a las 18:17. Cierras el juego a las 18:20. Cuando vuelves a las 18:40 ya hay otro pedido de recolección, a caza le quedan siete minutos y la exploración aceptada sigue donde la dejaste. Si regresas dos días después, hay una oferta por puesto. El gremio no acumula recompensas por tiempo ausente.

**Si un pedido deja de interesar.** Como opción de diseño propongo «Cambiar búsqueda» con confirmación. Perderías el avance de esa búsqueda, conservarías los materiales y esperarías 30 minutos para otra oferta del mismo tipo, sin recibir premio. Esta excepción al ciclo de cobro queda para evaluar si en las primeras partidas se siente que un puesto está atrapado. El piloto inicial solo renueva al cobrar.

### Seis búsquedas para empezar

Cada categoría alterna dos pedidos. Los tres A forman la primera oferta. Al cobrar uno se prepara su variante B. Así es posible reconocer qué tipo de trabajo ofrece cada puesto sin tener que repetir inmediatamente el mismo objetivo.

| Puesto | Título y voz del solicitante | Objetivo | Premio sugerido |
|---|---|---|---:|
| Recolección A | **El primer pedido** · Comerciante «Tengo que preparar cinco muestras para el gremio. ¿Me ayudas?» | Entrega 5 Jellopy. | 60 Zeny |
| Recolección B | **Forro para las botas** · Sastre «Las botas nuevas rozan el talón. Con un poco de pelusa quedarán listas». | Entrega 4 Pelusas. | 70 Zeny |
| Caza A | **Una molestia alada** · Guardia «Ya van tres viajeros que regresan cubiertos de picaduras. Necesito ayuda con los Hornet». | Derrota a 20 Hornet. | 100 Zeny |
| Caza B | **Huerto en peligro** · Hortelana «Los Lunatic se comieron las hojas tiernas. Ayúdame a salvar la próxima cosecha». | Derrota a 25 Lunatic. | 100 Zeny |
| Exploración A | **Cartas de viaje** · Cartógrafo «Me faltan apuntes de tres lugares distintos. Anota cada tramo que recorras». | Visita 3 zonas distintas en una o más aventuras. | 120 Zeny |
| Exploración B | **Inventario de campo** · Exploradora «Quiero comprobar cómo llegan las provisiones. Revisa dos cofres de suministros». | Abre 2 cofres de provisiones. | 100 Zeny |

### Qué cuenta en cada búsqueda

**Recolección.** Cuentan los materiales que ya tienes en mochila y Kafra, incluso antes de aceptar. Un pedido puede quedar listo al instante. Aceptarlo y entregarlo son decisiones distintas. Solo se consume la cantidad indicada, primero de la mochila y después de Kafra. Por ejemplo, con tres Jellopy en mochila y cinco en Kafra, entregar cinco deja tres en Kafra.

Si gastas parte de esos objetos en una receta o sello, la tarjeta vuelve a mostrar el faltante. Antes de entregar, Boya advierte cuando hay otro uso conocido. «Si entregas los cinco Jellopy te quedarán tres. También los necesitas para el encargo de Tozel». El jugador mantiene la última palabra.

**Caza.** El conteo empieza al aceptar. Cuentan los ejemplares comunes y de élite de la especie solicitada en cualquier región, salvo invocaciones. Una criatura con varias fases cuenta una vez al derrotarla. Se puede perder una aventura y volver con la cacería completa. Los excedentes no se transfieren al pedido siguiente.

**Exploración.** Para Cartas de viaje, entrar en tres zonas diferentes es suficiente. Visitar Puerta sur tres veces cuenta como una sola zona. Visitar Puerta sur y Senda del trébol en una partida y llegar a Colina del alba en otra completa el trabajo. Para Inventario de campo cuentan los cofres que entregan provisiones. Una caja de sorteo o una emboscada de Mimic no cuentan como suministros.

### Valor de las recompensas

La propuesta usa exclusivamente Zeny. Un jugador que quiere sellos o mejoras de Kafra puede ignorar estos trabajos sin perder acceso a ellos. Vender cinco Jellopy entrega 15 Zeny. El pedido paga 60, una diferencia de 45. Vender cuatro Pelusas entrega 24 y el gremio paga 70. Ambas primas son parecidas.

Completar los tres pedidos iniciales aporta 280 Zeny brutos. Los tres siguientes aportan 270. Como referencia, los cuatro jefes de una ruta completa entregan en conjunto 1.200 Zeny. Si los jugadores dejan de explorar para esperar frente a Boya, revisar el atractivo de los premios y la variedad de trabajos antes de introducir más monedas o restricciones.


## 5. El bestiario como memoria del jugador

**Ver una criatura descubre la especie. Obtener un material descubre ese material.** Cuando ambas cosas han ocurrido, el bestiario muestra la relación entre ellas. El orden de los dos hallazgos es indiferente.

### La primera ficha de Poring

```text
PORING                           Materiales · 0 de 2
◇ Sin descubrir                  ◇ Sin descubrir

Después de recoger Jellopy       Materiales · 1 de 2
✓ Jellopy                        ◇ Sin descubrir

Después de recoger ambos         Materiales · 2 de 2
✓ Jellopy                        ✓ Jellopy grande · Exclusivo
```

Cada material pendiente tiene un espacio propio. Usar un rombo neutro, un marco punteado y «Sin descubrir». Evitar siluetas, colores de rareza y distintivos del material oculto. Cuando se revela, reemplazar el rombo por el icono real y el nombre. La fracción de hallazgos permite distinguir una ficha terminada de otra con algo pendiente.

> **Ayuda del bestiario** — «Al conseguir un material, descubrirás qué criaturas conocidas pueden soltarlo. Cada rombo indica que aún queda algo por encontrar».

### Qué pasa en situaciones concretas

| Experiencia | Resultado esperado |
|---|---|
| Ya viste un Poring y un Mastering. Consigues tu primer Jellopy. | Se revela Jellopy en ambas fichas. Jellopy grande permanece oculto en Poring. |
| Consigues un material en un cofre antes de ver a su criatura. | Conservas el hallazgo. Al conocer a la criatura se muestra la relación de inmediato. |
| Ves un objeto en el suelo y pierdes antes de recogerlo. | Sigue pendiente si el objeto no llegó a tus pertenencias. |
| El traslado entre zonas recupera un objeto que dejó un jefe. | Si recibes el material, se revela igual que al recogerlo con el personaje. |
| Vendes o entregas la última unidad. | El conocimiento permanece aunque el saldo sea cero. |
| Una misión solicita un material desconocido. | Conoces el nombre solicitado. La ficha mantiene oculto qué criatura lo entrega hasta que lo obtengas. |
| Una criatura puede entregar comida, equipo, cartas y dos materiales. | El contador de materiales solo incluye esos dos. El resto del bestiario conserva sus reglas actuales. |

La ficha indica qué puede entregar una criatura. No afirma que hayas conseguido el objeto de esa criatura en particular. Las especies sin conocer no revelan su lista de materiales ni el número de huecos.

### Dónde investigar

La propuesta concentra las pistas de procedencia en el bestiario. Boya explica los requisitos. La mochila y Kafra muestran existencias y usos. La forja indica el coste de cada receta. En esos lugares se ofrece una invitación discreta a consultar el bestiario, sin listas de monstruos y ubicaciones que resuelvan el pedido.

Esto protege el descubrimiento y permite usar el conocimiento adquirido. La persona que vuelve después de varios días puede consultar lo aprendido, sin tener que memorizar qué enemigo entregaba cada cosa.

### Quienes ya estaban jugando

Conservar todas las especies conocidas y reconocer los materiales que el jugador tenga en mochila o Kafra. Los perfiles antiguos no permiten saber con certeza qué materiales se gastaron antes del cambio. La propuesta es informar una vez de esa limitación y revelar los que falten al volver a obtenerlos.

> «Ya registramos los materiales de tu mochila y Kafra. Si gastaste alguno antes de esta actualización, vuelve a recogerlo para anotarlo en el bestiario».

## 6. El regreso a Prontera

Al terminar, conservar primero el recuento de enemigos derrotados. Integrar los nuevos avances en el resumen que aparece después. El jugador debería poder contestar tres preguntas con una mirada. **¿Qué descubrí? ¿Qué avancé? ¿Qué puedo cobrar?**

```text
Fin de la aventura · Campos de Prontera · Rush
Warrior · Base 24 · Job 13                  06:12 · 427 bajas
[Progreso de CL y botín actuales]

Descubrimientos de esta salida
1 especie nueva · Fabre
2 materiales nuevos · Jellopy, Pelusa

En Boya · 1 búsqueda lista
✓ El primer pedido                     Entregar 5 Jellopy
  Una molestia alada                   12/20 (+7)
  Cartas de viaje                      2/3 zonas (+1)

Misiones de personajes · Archer disponible para reclamar
[ Reintentar ]                         [ Volver a Prontera ]
```

Ejemplo de derrota con progreso acumulado de Archer en aventuras anteriores. El jugador puede reintentar de inmediato o volver a Prontera. El aviso de una entrega lista no obliga a regresar.

- **Descubrimientos.** Mostrar únicamente novedades de esa salida. Si Jellopy aparece en tres fichas nuevas, sigue siendo un solo hallazgo. Si la lista es extensa, mostrar tres nombres y permitir ver los demás.
- **Búsquedas.** Ordenar primero las listas para cobrar. En las demás distinguir el avance total de lo que se consiguió en la última partida. Dejar fuera las ofertas sin aceptar y los tiempos de espera.
- **Personajes.** Distinguir «Puedes reclamar Archer» de «Archer desbloqueado». Al reunir los requisitos de un sello, indicar que debe entregarse en Boya.
- **Sin novedades.** Conservar el resumen habitual, sin filas vacías ni mensajes que hagan sentir que la partida fue inútil.
- **En el teléfono.** Priorizar arriba lo que se puede cobrar y mantener fáciles de encontrar Reintentar y Volver a Prontera. El detalle del botín puede ocupar una sección desplegable.

### Voz de Boya según el momento

| Momento | Frase sugerida |
|---|---|
| Aceptar una búsqueda | «Te anoto en el pedido. Puedes hacer varias salidas si lo necesitas». |
| Falta un material | «Nos falta una Pelusa. Ya conté las que dejaste en Kafra». |
| Cacería cumplida | «La guardia recibió tu informe. Aquí tienes los 100 Zeny». |
| Los tres puestos están en espera | «Por ahora estamos al día. El próximo pedido llegará en 8 minutos». |
| Hay una misión de personaje lista | «Antes de irte, revisa tus misiones de personajes. Ya puedes reclamar Archer». |

## 7. Qué observar en las primeras partidas

Las siguientes situaciones sirven para conversar sobre la experiencia con jugadores nuevos y veteranos. Conviene observar primero y preguntar después, sin explicarles de antemano dónde está cada opción.

| Situación | Pregunta al jugador | Señal para revisar el diseño |
|---|---|---|
| Primera visita a Boya | «¿Dónde buscarías una profesión nueva? ¿Y un trabajo corto?» | Cree que debe completar los tres pedidos para desbloquear una clase. |
| Una búsqueda aceptada y otra disponible | «¿Cuál de las dos estás haciendo?» | Espera que ambas avancen o piensa que aceptar una cancela la otra. |
| Cobro y renovación | «¿Qué crees que pasará cuando llegue a cero?» | Cree que perderá el progreso de un pedido activo o que debe dejar abierto el juego. |
| Primer material de Poring | «¿Qué significa ese rombo? ¿Queda algo por conseguir?» | Confunde el hueco con una imagen rota, una carta o un objeto agotado. |
| Material compartido con un sello | «¿Qué te quedará si entregas el pedido?» | Gasta los materiales sin entender el efecto sobre su otra meta. |
| Derrota con una búsqueda lista | «¿Qué te llevas de esta partida y qué harías ahora?» | Cree que perdió el encargo, que ya recibió el premio o que debe ganar para cobrarlo. |
| Elección de ruta en móvil | «Elige Rush y dime cuánto dura y qué sabes del destino». | No encuentra el modo, necesita conocer al jefe para decidir o no ve el inicio. |

**Criterio para ajustar el piloto.** Comparar cuántas salidas cuesta cada trabajo en Clásico y Rush con Warrior inicial. La caza debería aportar avances visibles en una salida corta. La exploración debería incentivar llegar a otra zona o desviarse por provisiones. Si una categoría queda detenida varias partidas por azar, probar una meta menor o ampliar el objetivo antes de dar ubicaciones exactas. Repetir la experiencia con un perfil veterano para observar cuánto se resuelve solo con el almacén.

## 8. Ampliaciones para más adelante

Estas ideas quedan fuera del sprint 17. Cada una responde a una situación que podría aparecer al jugar el piloto.

### Tablón de la plaza

Si los jugadores pasan de largo frente a Boya, colocar un tablón con tres notas del gremio. Desde lejos se vería un sello de entrega pendiente. Al acercarse se podrían leer los encargos y conocer al solicitante. Boya seguiría siendo quien registra las búsquedas y paga. El tablón reflejaría los mismos trabajos y plazos.

### Una búsqueda favorita durante el combate

Si el jugador olvida su objetivo, permitir fijar una sola búsqueda. En una esquina aparecería «Una molestia alada · 12/20». Al terminar, cambiaría a «✓ Vuelve a Boya». Las otras búsquedas seguirían avanzando. En móvil podría plegarse en un pequeño icono. Evitar flechas de procedencia y avisos repetidos por cada baja.

### Diario regional y sellos de viaje

Si las personas quieren saber qué queda por descubrir después de terminar una ruta, convertir las postales en páginas de viaje. Cada una mostraría zonas visitadas, especies vistas y materiales hallados entre las especies conocidas. La primera victoria dejaría un sello de tinta en la postal. Un encuentro desconocido conservaría el misterio. Visitar cuatro zonas y vencer al guardián serían logros diferentes.

### Campamento abandonado

Si los tramos largos ofrecen pocas decisiones de movimiento, probar un campamento reconocible por una fogata y una tienda. El jugador decide si se desvía mientras la presión de enemigos continúa. Una visita permite elegir entre recuperar algo de vida o de SP. Al utilizarlo, la fogata se apaga. No debería ser obligatorio para sobrevivir ni aparecer como destino permanente del radar.

### Historias breves de los habitantes

Si los jugadores recuerdan a los solicitantes, enlazar dos o tres pedidos. Por ejemplo, después de entregar Pelusa al sastre, un viajero agradece las botas nuevas y pide ayuda para recorrer tres zonas. El premio final podría ser un título cosmético. Evitar que estas historias bloqueen oficios o regiones.

### Compatibilidad con el futuro de las regiones

Cuando se incorpore la progresión regional del sprint 18, Boya debería ofrecer únicamente búsquedas que se puedan terminar en destinos disponibles. Los seis trabajos iniciales están pensados para poder hacerse desde Prontera. Las misiones de personajes pueden anticipar una meta futura siempre que distingan claramente qué requisito aún no está al alcance del jugador.

---

**Idea rectora** · Al volver a Prontera, el jugador debería saber qué consiguió, qué le falta y qué le gustaría intentar por voluntad propia.
