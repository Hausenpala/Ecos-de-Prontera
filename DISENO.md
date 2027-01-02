# Ecos de Prontera · Guía de diseño

## Rutas y equilibrio vigentes

[Procedimientos de desarrollo](docs/FLUJOS.md). El mapa puede ser variable o una proyección preparada desde el cliente. En ambos casos el movimiento, los enemigos y los objetivos leen una sola superficie de navegación. Byalan reemplaza al campo experimental de Izlude. Ver [reglas de acceso y avance](docs/AVENTURAS.md) y [recetas de escenarios](docs/MAPAS.md).

El [informe de aventuras](docs/AVENTURAS.md) precisa las reglas de campo, continuidad, pisos, recompensas y CL. Las notas de sprints previos sirven de historial. El Director decide intensidad y EXP. El Orquestador decide objetivo, victoria, siguiente tramo y extracción.

Vigente en arenas. [Ritmo, control y topes](docs/AVENTURAS.md#ritmo-y-control). Cada campo tiene dos guardianes regionales distintos y su MVP propio. El gremio ofrece tres dominios y extracción entre duelos. El director usa distancia caminable y dirección para formar [campamentos](docs/AVENTURAS.md#campamentos-y-densidad).

La rama Mage castea y camina más despacio al conjurar en movimiento. Free Cast mitiga ese coste. Los atributos ofensivos altos tienen rendimiento decreciente en Media y Difícil.

Migración cruza el mapa en seis carriles escalonados. Intercepta a tres antes de que escapen. El Merchant itinerante puede ofrecer una Yggdrasil Berry en los tramos II y III. La compra consume la baya al instante, restaura HP y SP y cuesta 5.000 Zeny. Primero se gasta lo ganado en la salida y después el saldo anterior.

Priest y High Priest hacen un 15 % menos de daño con técnicas y curan un 10 % menos. Sanctuary gana un 10 % de daño y curación sobre sus valores anteriores. Los ataques básicos conservan su potencia.

[Manual de ingeniería](README.md) · [Índice de código y contenido](docs/REFERENCIA.md)

[Iniciar juego](index.html) · [Archivo de recursos](ASSETS.md) · [Evaluación del diseño propuesto](PLAN.md) · [Pruebas y próximos ajustes](BACKLOG.md)

## Reservas y encuentros en prueba

La barra distingue entre el orden de lanzamiento y la reserva de SP. Un clic derecho marca o libera una automática. El número y el borde discontinuo indican prioridad. El jugador puede guardar SP para una técnica de coste alto y usar el excedente en su rotación normal.

Al acercarse el jefe quedan libres de avisos nuevos los últimos 30 s de Clásico o 18 s de Rush. Maldición propone cazar al portador para romper la ralentización. Warp Portal separa sus guardias en dos rondas. Phreeoni puede atraer al personaje en su fase final. El centro del remolino añade un golpe de riesgo una vez por campo.

El herrero tiene su propio filtro Usable. La EXP de Job de las profesiones trascendidas se reduce un 8 % desde el ascenso. Ver [valores del piloto](docs/COMBATE.md#reservas-de-sp-y-encuentros).

## Qué se intenta conseguir

Una aventura de veinte minutos debe dejar tres decisiones claras. En Prontera eliges un personaje y preparas su equipo. En el campo decides qué habilidades combinar y cuándo gastar SP. Al ver un cofre, evalúas si vale la pena cruzar un grupo o conservar una salida para el próximo jefe. Un buen equipo amplía las posibilidades de la siguiente partida.

Se conservan las identidades de los oficios, el coste creciente de los atributos, la dependencia del arma y los requisitos entre habilidades. Los niveles, los árboles y las oleadas están comprimidos para una sesión individual. Los números siguientes son reglas del prototipo.

## Guía rápida

| Tecla o acción | Uso |
|---|---|
| Clic o toque en Prontera | Caminar al suelo indicado o acercarse a un NPC. |
| Espacio, Enter, clic o toque de cerca | Hablar con el NPC. El botón Hablar muestra su nombre y oficio. |
| P en Prontera | Elegir personaje y consultar sus evoluciones. |
| C | Redistribuir los 48 puntos iniciales de cada clase en la ciudad. En el campo, asignar los que ganas con Base. |
| K | Consultar el árbol, requisitos y coste de SP. Retomar un cambio de oficio aplazado. |
| 1, 2, 3 en la elección | Aprender o mejorar una de las opciones ofrecidas. Las habilidades automáticas se pueden encender y apagar desde la barra o desde K. |
| I o Alt + E | Abrir la mochila, el equipo y el catálogo de modelos. Seleccionar o arrastrar una pieza. En Prontera se puede reservar para cuando cumplas el nivel. |
| V | Bestiario y botín por especie. |
| R | Viajar al siguiente tramo tras vencer al minijefe. |
| WASD, flechas o arrastre | Moverse en ocho direcciones, sin dash. El ataque básico es automático y gratuito. Mantiene su ritmo al usar habilidades y durante el casteo. Sigue las flechas doradas del radar hasta los rombos de los cofres. |
| F | Gasta un ala de mosca recogida en esta aventura. |
| Q o icono con Q | Usar Play Dead o Berserk si lo aprendiste. La acción interrumpe el lanzamiento actual. |
| Esc | Pausa o volver. Desde el árbol, vuelve a la misma oferta si hay una elección pendiente. |
| U | Cuenta y progreso en la plaza. |
| O, B, N y M | Opciones de juego y sonido, pausa musical, siguiente pista y silencio general. |

### Plaza de Prontera

Camina por las calles entre los jardines y los mercados. Toca al personaje o su nombre para acercarte. Al llegar, vuelve a tocarlo o usa **Hablar**. También puedes moverte con WASD, flechas o arrastre. La fuente, los bancos, los faroles y los puestos bloquean el paso. Los vecinos que pasean te dejan pasar.

| Dónde | A quién buscar | Servicio |
|---|---|---|
| Paseo sur, entre los estandartes | **Ur** | Preparar una aventura y elegir región y modo |
| Paseo sur, lado este | **Boya** | Job Changer · Cambiar personaje, aceptar búsquedas y reclamar clases y sellos |
| A la izquierda de la fuente | **Misty** | Kafra, almacén, introducción, gacha y mejoras permanentes |
| A la derecha de la fuente | **Hollgrehenn** | Refinar y abrir una ranura por pieza |
| Mercado oeste | **Príncipe Shammi** | Cambiar peinado y sexo gratis |
| Mercado este | **Alora** | Encargos de gorros y catálogo de accesorios de espalda |

La barra conserva las acciones personales. El minimapa señala los puestos y el destino. La interacción de los servicios exige estar a 64 unidades o menos y tener el paso libre. **Reintentar** en el resultado de una aventura sigue disponible.

### Estilista

Visita al Príncipe Shammi en el mercado oeste. Elige Hombre o Mujer y uno de ocho peinados. Gira el modelo, activa **Ver equipo** y prueba cómo se verá al evolucionar. Puedes ver profesiones que todavía no tienes. Guardar aspecto afecta solo a la familia seleccionada en P y sus evoluciones. Cancelar o Esc descarta los cambios. El aspecto es cosmético y se puede cambiar tantas veces como quieras.

### Mochila y almacén

> **Propuesta posterior al sprint 18, pendiente de implementación.** [Una mochila compartida, comparación de piezas y venta en lote](docs/INVENTARIO_KAFRA.md). Incluye cinco maquetas y el análisis de calidades. Las reglas de esta sección describen la versión jugable actual.

En **I** el orden inteligente pone primero tu conjunto, luego lo que puedes equipar, las reservas, las cartas y los materiales de encargos. Las piezas de otras profesiones quedan al final. Puedes ordenar también por nombre, cantidad o tipo y buscar por nombre, ranura, profesión o destino de un material. Borra el filtro para recuperar las acciones en lote.

Durante la aventura puedes cambiar de equipo con **I**. El cambio se guarda en tu conjunto. En **I → Cartas** elige una posición para ver las cartas compatibles. Puedes equipar, mover o retirar gratis, también durante la aventura. La pieza necesita una ranura para equipar. Hollgrehenn puede abrirla por 6 de hierro y 2 de Oridecon.

La selección pertenece al personaje y se mantiene al evolucionar. Si cambias a una pieza sin ranura, la carta queda inactiva hasta recuperar una ranura en esa posición. **Mover de…** retira la asignación anterior, incluso si estaba inactiva.

La primera carta de cada especie desbloquea su efecto base (+0). Cada repetida añade un nivel y aumenta el bono numérico un 1 % del valor inicial. Wolf pasa del 8 % al 8,08 % en +1 y al 16 % en +100. Al llegar al máximo se detiene la mejora.

Las habilidades y la inmunidad conservan su función. Cada diez niveles, Envenom y Magnum Break suman 0,2 puntos de daño físico porcentual, Hiding aporta 0,1 puntos de esquiva perfecta, Detoxify da 2 HP y Eddga da 1 HP. [Posiciones y efectos por especie](docs/REFERENCIA.md).

Habla con Misty y elige **Guardar desde la mochila** para depositar objetos. Elige **Almacén de Kafra** para retirar una unidad, una pila, una categoría o todo el almacén. El equipo guardado debe retirarse para usarlo. Job Changer, la Sombrerería y la forja muestran las existencias en ambos sitios. Cuando confirmas una operación, se usan primero tus materiales y después los de Kafra.

### Opciones y música local

En O → Apariencia elige **Basic Skin** (inicial), **Clásica compacta** (iconos y paneles reducidos), **Ecos de Prontera** o **Noche**. El cambio se ve en el momento y queda guardado. Noche oscurece los menús y el HUD sin alterar el brillo del mapa.

En **O** o en Pausa → Opciones puedes elegir brillo de 60 % a 140 %, minimapa, números de daño y vibración de cámara. Se conservan en este navegador. El brillo afecta al escenario y a los personajes, sin alterar los menús.

La música por zona viene activada para perfiles nuevos. Puedes cambiarla en **O**. Una pista ajena a la lista desactiva la selección automática. Al volver del campo se reinicia **Theme of Prontera** y se respetan el volumen, la pausa y el silencio. En modo automático, las listas cambian con fundidos y **N** avanza en la selección actual.

| Entorno | Selección |
|---|---|
| Plaza | 08 Theme of Prontera · 04 I miss you · 154 Eclage · 101 AbSolitude |
| Preparación con Ur | 01 Title · 83 Sleepless |
| Campos de Prontera | 12 Streamside · 03 Peaceful Forest · 128 Splendide Dreams · 07 Wind of Tragedy |
| Bosque de Payon | 14 Theme of Payon · 105 Rose of Sharon · 47 Welcome Mr. Hwang · 20 Ancient Groover · 99 Uncanny Lake |
| Desierto de Morroc | 11 Theme of Morroc · 38 Hamatan · 106 Sleeping Volcano · 46 An Ant-lion's Pit |
| Tierras de Geffen | 13 Theme of Geffen · 125 Forbidden Anguish · 162 Dark Light · 44 TeMP it Up · 48 Help Yourself |
| Combate intenso | 89 We have Lee but you don't have · 164 From the Grave · 86 Steel Me |
| Jefes | 07 Wind of Tragedy · 159 Judgement · 85 Dancing Christmas in the 13th Month · 66 Wanna Be Free!! |
| Derrota | 61 Zingaro |

Al abrir el juego suena **08 · Theme of Prontera** al 16 %. Si el navegador bloquea la reproducción automática, pulsa una tecla o haz clic. Haz clic sobre el título o el engranaje para buscar entre las 174 pistas por título o número, saltar a un punto, activar el orden aleatorio y ajustar los volúmenes por separado. La pista, el volumen musical, la pausa y el silencio se reinician al recargar. Se conservan los volúmenes de efectos y ambiente, la selección por zona y el modo aleatorio. Los botones de transporte funcionan sin abrir el menú. Al ocultar la pestaña, la reproducción se suspende. Al añadir MP3 en `Survivors/BGM`, regenerar la lista con `node Survivors/indexar-bgm.cjs` desde data.

### Monedas y guardado

El indicador **Saldo** muestra Zeny y fichas de Kafra en Prontera. **Ganado** cuenta solo lo obtenido en la aventura. En pausa y al finalizar puedes desplegar los materiales, cartas y piezas recogidos. Las fichas conservan el saldo y los precios de las antiguas almas.

En **Cuenta (U)**, desde Prontera, puedes mover el perfil completo por archivo o entrar a una cuenta si el servicio está configurado. La copia inicial deja intacto al invitado. Los cambios simultáneos requieren elegir una versión. La aventura en memoria, el audio, la pantalla y las barras son de cada dispositivo. Tras entrar se muestran las novedades. La plaza muestra un apodo público editable para cada cuenta y un seudónimo para cada invitado. Cerrar sesión o salir del juego vuelve a la portada. El juego guarda los cambios pendientes cada cinco segundos sin alterar el riesgo de la expedición. [Flujo y límites](docs/CUENTAS.md).

Abre el HTML sin servidor y conserva la misma ruta y navegador. El juego lee una vez el perfil anterior `prontera-inventory-v1` y conserva esa copia. Las partidas nuevas usan `prontera-inventory-v2`. Se mantienen las fichas de Kafra, Zeny, materiales, cartas, equipo, clases, sellos y récords. Cada vale anterior se convierte una sola vez en 65 fichas de Kafra. El antiguo sello Hyper da acceso a Expanded Super Novice. La clave interna sigue siendo `hyper`.

### Niveles y equipo

- **CL 1–50** pertenece a cada familia y se guarda al ganar experiencia, incluso al perder la aventura. Se obtiene por tiempo de combate activo, bajas e hitos. La curva acumulada hasta 18 es `redondear(100 × (CL−1)^1,8)`. Después se abona el 45 % del incremento anterior como coste. Cada CL da un punto, incluido el primero. El personaje rezagado recibe hasta un 50 % adicional según la diferencia con el más avanzado al salir.
- **BL 1–99** corresponde a la aventura. Da puntos de atributo. El equipo se puede cambiar en Prontera y en el campo según tu CL y oficio. Al salir queda fijado el CL de acceso para esa partida. Las reservas de un oficio avanzado se activan al evolucionar.
- **JL** corresponde al oficio actual. Novice alcanza 10, Super Novice 40, los demás oficios iniciales y la segunda etapa llegan a 20, y la tercera etapa a 30. Empieza de nuevo en 1 al evolucionar. La experiencia de Job sobrante se reinicia. Conservas las técnicas elegidas y sus rangos. Al regresar a la ciudad se reinician BL, JL, habilidades y atributos de la salida.
- Cada pieza equipada pertenece a una sola familia. En ciudad puedes mover el Stiletto entre Thief y Novice, y el Arco largo entre Archer y Novice, también para sus evoluciones. La mochila indica quién lo lleva. El oficio anterior recupera su arma inicial. Para las otras piezas, retíralas primero con su dueño. Si dos familias compartían una pieza en v1, tiene prioridad la seleccionada y la otra recibe equipo básico cuando lo necesita. Consulta el detalle de las reasignaciones en la mochila (I).

## Los caminos de Midgard

El pasaporte avanza por perfil y sirve en Clásico y Rush. Al recibir la actualización, todos vuelven a partir desde Prontera una vez y conservan sus pertenencias, récords y profesiones. La primera victoria sobre el MVP final abre el siguiente destino. Reintentar conserva la región actual.

**Personajes y sellos.** El pasaporte abre rutas. Boya acepta los ingredientes que ya tienes, incluidos los de Kafra, aunque la región donde suelen caer siga cerrada. Solo comprueba que tengas la profesión anterior, el récord de Job y los materiales pedidos. Por ejemplo, un Mage que llegó a Job 17 puede obtener Wizard con todos sus materiales aunque todavía no tenga acceso a Payon.

**Equipo.** La calidad va de común a magistral. Los afijos van de T4 a T1, su mejor versión. Funciona el más potente de cada nombre en cualquier región. Prontera favorece la recogida, el SP y el movimiento. Payon aporta precisión y evasión. Morroc premia veneno, críticos y contraataques. Geffen favorece el combate sostenido y permite elegir una de dos piezas al vencer. [Tablas de botín](docs/REFERENCIA.md#los-caminos-de-midgard).

**Álbumes.** En Mochila → Cartas, el Old Card Album entrega una carta común global. El Mystical Card Album elige entre minijefe (90 %) y MVP (10 %). Se excluyen las cartas a +100. Si todas alcanzaron el máximo, conservas el álbum. Recibir una carta no descubre su especie. Completar Geffen por primera vez da el título Viajero de Midgard y un OCA. Para obtener el místico garantizado, acepta El archivo de Boya y vuelve a vencer a los cuatro MVP y a seis líderes ★ en cualquier orden.

**Consumibles de campo.** Se obtienen de monstruos y cofres durante la aventura. Las pociones roja, naranja, amarilla y blanca curan 5, 8, 11 y 15 % del HP máximo al recogerlas. La miel recupera 5 % de HP y 12 % de SP. La hierba verde solo cura veneno. Si la curación o el antídoto no sirven todavía, quedan en el suelo hasta cambiar de tramo. Los consumibles no pasan a la mochila ni a la siguiente aventura.

**Ala de mosca.** Empiezas con cero y conservas las recogidas entre tramos. F gasta una, interrumpe el lanzamiento y concede 0,4 s de protección. El destino se busca dentro del mismo tramo, cerca de enemigos y fuera de ataques anunciados. Si falta presión, se reubican enemigos comunes alejados conservando su estado. Sin destino válido conservas la carga.

## Invocaciones y economía

La [tabla de Kachua de RO LATAM](https://ro.gnjoyamericas.com/es/news/probability/34) sirve de referencia para combinar un premio fijo con uno aleatorio. La [edición de iRO](https://renewal.playragnarok.com/news/eventdetail.aspx?id=2039&p=1) incluye premios de refinamiento y álbumes de cartas. Aquí se juega con fichas de Kafra obtenidas en el campo. El precio y los porcentajes se eligieron para este juego.

Los personajes nuevos salen como **Warrior** (sword) y tienen Knight desbloqueado desde el inicio. El ascenso ocurre en partida desde Job 15, salvo Novice que cambia en 10. Novice es una opción de dificultad alta con un inicio restringido y potencial al evolucionar. Los perfiles existentes conservan sus desbloqueos.

| Caja | Zeny | Equipo normal | Equipo raro | Clase base | Old Card Album |
| --- | --- | --- | --- | --- | --- |
| Kafra · 65 fichas de Kafra | 50 % | 41,7 % | 8 % | 0,2 % | 0,1 % |
| Caja de campo | 60 % | 36,9 % | 3 % | 0,06 % | 0,04 % |

Cada caja contiene un premio. Cuando sale dinero, Kafra entrega 1.800, 2.500 o 4.000 Zeny. La caja gratuita del campo entrega 400, 600 o 1.000. Cada cantidad y cada modelo dentro de su categoría son equiprobables. Se pueden repetir piezas. Los cofres de provisiones siguen dando materiales y minerales.

Las tiradas son independientes. Participan Archer, Thief y Mage desde el inicio. Novice requiere dos victorias en cualquier región. Se excluyen las clases disponibles y las que ya puedes reclamar en Job Changer. Al agotar las candidatas la probabilidad pasa al equipo raro. La vía segura para las clases es completar objetivos en Job Changer.

La tasa de fichas de Kafra parte en 5,5 %, las cartas comunes en 0,10 % y el equipo en 0,11 % para bajas normales o 0,9 % para élites. Los tres tramos aplican factores de 1, 0,90 y 0,70 para compensar el aumento de densidad. Las élites comparten la tasa de carta común. Para Mimic, líderes de cacería y minijefes la base es 0,08 %. El MVP final tiene una tirada al 0,50 % sin reducción por tramo. Botín mejora todas las tasas de carta. Con 1.500 bajas repartidas por igual, la esperanza es de unas 70 fichas de Kafra. El equipo y los minerales tienen además un factor regional. Hay 18 materiales ligados a especies concretas. Ver [probabilidades y excepciones](docs/DATOS.md#de-la-baja-a-la-mochila).

- En **Mochila → Todo o Equipo**, marca **Usable** para mostrar solo las piezas que puedes equipar ahora. Respeta oficio, CL, propietario y armas de dos manos. En campo cuenta el CL al salir. Desmarca el filtro para preparar reservas y mover objetos en lote. En la forja, **Ordenar** alterna entre Inteligente, Tipo, Refinado de mayor a menor y Nombre. Mantiene seleccionada la misma pieza.
- La mochila no tiene límite de peso ni espacio. Los materiales se apilan por tipo. La forja permite +10 desde CL 1. Las mejoras antiguas se conservan. El 20 % de los fallos en armas rompe la pieza y conserva la selección de carta. Los demás fallos restan un nivel. El arma inicial se repone sin mejoras. Véanse [refinamiento clásico](https://irowiki.org/classic/Refinement_System) y [peso](https://irowiki.org/wiki/Weight_Limit).

### Colección y equipo

En **Mochila → Catálogo de equipo** se pueden comparar 81 modelos y filtrar por ranura, rareza, gacha o piezas que faltan. Cuenta los modelos de la mochila y del almacén, incluidos los equipados. Descubrir una especie en el bestiario revela sus fuentes de equipo. Al vender la última copia deja de figurar como poseída.

En la Sombrerería de Alora hay 17 encargos de gorros por cacería y materiales. Las bajas cuentan automáticamente entre partidas. En el gacha raro se consiguen los otros tres gorros (Angeling, Deviling y bruja) y los cuatro pares de alas. Puedes verlos con Alora antes de obtenerlos. La mochila de Poring sigue siendo fabricable. Los monstruos ya no sueltan gorros ni alas. Los jefes tienen un 6 % de dar su material común y un 2 % de dar su material exclusivo si tienen uno.

Los líderes de cacería dan equipo el 40 % de las veces, los minijefes el 45 % y los jefes finales siempre. Si la especie ofrece piezas de ambas rarezas, la probabilidad de raro dentro de la tirada de equipo es del 6 % para enemigos comunes, 22 % para élites, 33 % para cacerías y minijefes y 60 % para jefes finales.

### Objetos en el suelo y curación

La EXP, las fichas de Kafra y el Zeny se acreditan al derrotar al enemigo. Los materiales, los potenciadores, las pociones, las piezas y las cartas caen al suelo. Tras un rebote de 0,28 s se recogen en un radio de 63 unidades. Permanecen en ese mapa. El radar marca equipo normal en dorado, raro en violeta y cartas en rosa. El viaje manual y la victoria recuperan todas las cartas, piezas y premios de jefe que faltan. La derrota o retirada conserva solo lo recogido.

La tercera baja con botín da una roja salvo si es un jefe. Los jefes mantienen la recuperación directa. Las pociones rojas, naranjas, amarillas y blancas curan 5, 8, 11 y 15 % del HP máximo. Recolector multiplica su efecto un 5 % por rango. La miel restaura 5 % de HP y 12 % de SP. Si no sirven en ese momento, se quedan en el suelo. Las pociones de ataque reducen el intervalo de básicos durante 30 s y los medallones aceleran el movimiento durante 20 s. Cada familia conserva su efecto más fuerte. Uno igual renueva el tiempo y uno inferior espera en el suelo.

## Evolución durante la partida

### Búsquedas y descubrimientos

Con Ur eliges un destino por su paisaje y sus zonas. Los avisos de enemigos aparecen durante la aventura. Con **Boya → Búsquedas** puedes elegir un encargo de recolección, otro de caza y otro de exploración, en cualquier combinación. Todos los del piloto se pueden cumplir en Prontera.

- **Recolección** cuenta lo que ya tienes. Boya usa primero la mochila y luego Kafra. Si esos materiales sirven para otra entrega, puedes revisar cuánto quedará y cancelar.
- **Caza** cuenta las bajas normales y de élite de la especie pedida desde que aceptas. Las invocaciones quedan fuera.
- **Exploración** cuenta zonas distintas o cofres de provisiones según el pedido. Repetir una zona, abrir una caja de sorteo o encontrar un Mimic no suma al objetivo correspondiente.

Puedes cambiar de personaje o perder una aventura sin perder el avance. Cada puesto ofrece otro pedido 30 minutos después de cobrar, aunque cierres el juego. Los encargos aceptados duran hasta la entrega.

**Bestiario (V)** recuerda cada material obtenido y lo muestra en todas las especies conocidas que pueden soltarlo. Los demás quedan ocultos. Al volver verás los descubrimientos, las búsquedas y las clases o sellos que puedes reclamar.

### Misiones de personajes

Las misiones de clase se registran desde la primera baja y se reclaman con **Boya en Job Changer**. Se puede usar cualquier personaje en Clásico o Rush. Las bajas se acumulan entre partidas. Las invocaciones de los jefes quedan excluidas.

| Clase | Objetivo |
| --- | --- |
| Archer | Derrotar 350 Hornet o Creamy en total. |
| Thief | Vencer a siete líderes de cacería (★ violeta) en cualquier región. |
| Mage | Derrotar 900 enemigos en cualquier región. |
| Novice | Completar dos aventuras en cualquier región. |

Las profesiones avanzadas se consiguen mediante búsquedas de materiales. Knight es el sello inicial de Warrior. Boya separa lo que llevas, lo guardado y lo que falta. Para investigar el origen de los materiales, consulta el bestiario. [Rutas y estimaciones](docs/ECONOMIA.md).

Job Changer registra automáticamente tu récord de Job por oficio a partir de esta versión. Para conseguir un sello entrega materiales de la mochila y de Kafra. Super Novice exige Job 10 de Novice. El resto de la primera etapa avanzada exige un récord de Job 17 y la última exige Job 20 en la profesión anterior. Knight es la excepción inicial. [Tabla de misiones](docs/REFERENCIA.md#misiones-y-comercio). Las búsquedas se adaptaron a los objetos locales tomando como referencia las misiones de [Super Novice](https://ratemyserver.net/quest_db.php?qid=60025&type=60000), [Knight](https://ratemyserver.net/quest_db.php?qid=60010&type=60000), [Hunter](https://ratemyserver.net/quest_db.php?qid=60014&type=60000) y [Wizard](https://ratemyserver.net/quest_db.php?qid=60013&type=60000).

Con el sello, Novice puede ascender al llegar a su tope de Job 10. En los demás oficios con ascenso, puedes aceptar el cambio en Job 15 o aplazarlo y sumar hasta cinco puntos más antes de Job 20. No se piden atributos. Recuperas SP y recibes la habilidad de firma de rango 1 sin gastar puntos ni exigir requisitos adicionales.

| Familia | Firma inicial | Primer cambio | Segundo cambio disponible |
|---|---|---|---|
| Novice | Basic Skill | Super Novice · Heal | Expanded Super Novice · Sanctuary |
| Thief | Double Attack | Assassin · Sonic Blow | Assassin Cross · Soul Breaker |
| Warrior | Bash | Knight · Bowling Bash o Pierce con lanza | Lord Knight · Aura Blade |
| Archer | Double Strafe | Hunter · Falconry Mastery | Sniper · True Sight |
| Archer | Double Strafe | Bard · Musical Strike + Poem of Bragi | Clown · Arrow Vulcan |
| Archer | Double Strafe | Dancer · Throw Arrow + Fortune’s Kiss | Gypsy · Arrow Vulcan |
| Mage | Fire Bolt | Wizard · Jupitel Thunder | High Wizard · Amplify Magic Power |
| Mage | Fire Bolt | Sage · Auto Spell | Professor · Double Casting |

**Tres caminos para Archer.** Hunter conserva el arco y el halcón. Bard recibe un violín que ataca a distancia. Dancer recibe un látigo que barre un arco corto. Los tres usan DEX y conservan sus técnicas de Archer. Job Changer reserva cada arma para su rama. Puedes encontrar otro violín en Rocker, otro látigo en Yoyo o Scorpion, el arpa rara en Vocal o Mimic y el látigo raro en Orc Lady o Phreeoni. El traje corresponde al oficio. Puedes elegir la cabeza y el peinado en el Estilista para cualquiera de las tres rutas.

**Actuaciones ♫.** Al ascender recibes una técnica ofensiva y un aura. El círculo de notas te sigue. Cada aura consume SP cada tres segundos mientras siga activada, incluso al desplazarte sin enemigos. En K ves el coste total y puedes apagar cada una. También puedes usar la barra. Si se agotan los SP, la actuación se reanuda cuando vuelves a tener suficiente.

- Bard acelera lanzamientos y recargas con Bragi. Aprende a mejorar la velocidad de ataque y la recuperación de HP. Dissonance pulsa a tu alrededor y Clown puede añadir pulsos con Encore.
- Dancer aumenta los críticos con Fortune’s Kiss. Humming mejora la precisión y Service for You ayuda a mantener los SP. Gypsy añade protección, control y Tarot Card of Fate.
- Clown y Gypsy reciben Arrow Vulcan. Lanza nueve flechas separadas, prioriza a los jefes y requiere instrumento o látigo. Revisa el arma indicada al ascender si perdiste una en la forja.

Las técnicas se adaptan al combate individual. Referencias de [Bragi](https://ratemyserver.net/index.php?page=skill_db&skid=321), [Dancer](https://ratemyserver.net/index.php?jid=20&page=skill_db) y [Arrow Vulcan](https://ratemyserver.net/index.php?page=skill_db&re=1&skid=394).

**Dos caminos para Mage.** Puedes obtener ambos sellos en Job Changer. En cada aventura eliges una rama. Wizard se especializa en áreas de daño. Sage se mueve mientras lanza conjuros, recupera SP con ataques básicos y controla terrenos. El herbario de Juno exige haber alcanzado Job 17 con Mage y entrega un Grimorio de Juno para Sage y Professor. También puedes encontrar el libro en Elder Willow. La tesis de los elementos exige Job 20 con Sage. Revisa los materiales y sus ubicaciones en J.

### Puntos y selección de habilidades

Cada nivel ganado de Job da un punto. Empiezas en 1 y puedes ganar 9, 19 o 29 puntos según el tope. El último nivel también entrega uno. Normalmente eliges entre hasta cuatro opciones. La LUK efectiva aumenta la posibilidad de una quinta si quedan técnicas disponibles. También favorece encontrar pociones curativas y miel en las bajas. Las opciones respetan los requisitos de arma, rangos y oficio. Novice siempre suma un rango. En los demás oficios una elección aporta +1, +2 o +3 rangos según el marco gris, azul o dorado, hasta el máximo de la técnica. Si cruzas varios hitos de golpe, las elecciones se resuelven antes del cambio de oficio. El árbol K permite consultar requisitos y alternar las técnicas automáticas. Volver a la oferta conserva las opciones.

- Puedes aprender cualquier cantidad de habilidades compatibles. Las firmas siguen siendo gratuitas.
- Cada salida empieza con dos usos de **Renovar** para renovar la oferta, una **Exclusión** para sustituir una técnica nueva y quitarla del resto de la partida, y un **Salto** que sacrifica esa elección y recupera 25 % de HP y SP. Si se excluye un requisito se bloquea su rama. Si faltan alternativas, una renovación mantiene las opciones imprescindibles.
- En Prontera, habla con **Misty → Mejoras permanentes**, primera opción de Kafra. Las fichas se comparten. Cada compra beneficia al personaje elegido y a sus evoluciones. Los rangos de cuenta anteriores pasan a todos los personajes.
- Los nueve [atributos permanentes](docs/DATOS.md#desbloqueos-permanentes) se compran por personaje. Las mejoras porcentuales tienen 20 rangos desde 10 fichas, con un aumento de 4 por compra. EXP Base y Job da +1 % por rango. Puntería otorga +1 HIT por rango hasta +10, desde 18 fichas y con aumentos de 14. Renovar, Excluir y Saltar admiten tres compras de un uso por 50, 100 y 150 fichas. Los usos se comparten entre etapas y se recuperan al salir de nuevo.
- Cada nivel ganado de Job aporta 0,4 % de daño y cada tres niveles se gana 1 HIT. Los bonos se conservan al ascender. En C se consultan alcance, esquiva perfecta y crítico perfecto.
- Los golpes básicos cuerpo a cuerpo anuncian su arco 115 ms antes del impacto. Las armas de dos manos tienen mayor radio. A partir de rango 2, Bash salpica, Double Strafe atraviesa y Fire Bolt salta a enemigos cercanos. Los dos últimos añaden otro objetivo a rango 4.
- Novice se centra en sobrevivir hasta el cambio con Basic Skill (+2 VIT y +4 % de ATQ y MATK por rango) y First Aid. Basic Skill empieza en rango 1 gratis. Gastar ocho puntos en ella permite llegar a su máximo de 9 y todavía queda uno para First Aid. También se puede priorizar la curación hasta rango 5. Las cartas pueden conceder técnicas adicionales.
- [Thief](https://ratemyserver.net/index.php?jid=6&page=skill_db) escala con STR y AGI. En Job Changer puedes conseguir un katar para Assassin. [Sonic Blow](https://ratemyserver.net/index.php?page=skill_db&skid=136) da ocho golpes y permite usar daga en esta adaptación. [Assassin Cross](https://ratemyserver.net/index.php?jid=4013&page=skill_db) puede combinar daño físico y mágico o especializarse en katar.

| Línea | Básicas | Avanzadas |
|---|---|---|
| Thief | Double Attack, Improve Dodge, Steal, Hiding, Envenom, Detoxify, Recolector, Throw Stone y Rebote | Assassin incorpora Sonic Blow, Katar Mastery, Grimtooth, Enchant Poison, Venom Dust, Venom Knife y Cloaking. Assassin Cross añade Soul Breaker, Enchant Deadly Poison, Meteor Assault y Advanced Katar Mastery. |
| Novice | Basic Skill y First Aid | Super aprende Play Dead, Increase HP Recovery, Heal, Blessing, Increase AGI, Fire Bolt, Cold Bolt, Increase SP Recovery y Holy Light. Expanded añade Sanctuary, Double Bowling Bash, Meteor Storm Buster, Jack Frost Nova, Fire Ball y Energy Coat. |
| Warrior | Bash, Sword Mastery, Magnum Break, Provoke, Endure, Fatal Blow, Two-Handed Sword Mastery, Increase HP Recovery | Bowling Bash, Pierce, Brandish Spear, Auto Counter, Two-Hand Quicken, Spear Mastery, Spear Boomerang |
| Archer | Double Strafe, Owl's Eye, Arrow Shower, Vulture's Eye, Improve Concentration, Charge Arrow, Arrow Crafting, Phantasmic Arrow | Falconry Mastery, Blitz Beat, Steel Crow, Land Mine, Claymore Trap, Ankle Snare, Freezing Trap |
| Mage | Fire Bolt, Cold Bolt, Lightning Bolt, Thunderstorm, Fire Ball, Napalm Beat, Increase SP Recovery, Energy Coat | Jupitel Thunder, Lord of Vermilion, Storm Gust, Meteor Storm, Quagmire, Fire Wall, Safety Wall |
| Mage → Sage | Las mismas técnicas de Mage | Auto Spell, Free Cast, Magic Rod, Spell Breaker, Volcano, Deluge y Violent Gale. Cada terreno requiere su Bolt de fuego, agua o viento. |

### Habilidades de la tercera etapa

- **Lord Knight** gana Aura Blade para sus ataques básicos. Concentration cambia defensa por precisión y ataque. Spiral Pierce requiere Pierce 2 y reparte el daño en cinco golpes. Head Crush causa sangrado y Joint Beat ralentiza. Berserk se usa con Q o su icono, dura seis segundos y cuesta 20 % del SP máximo. Aumenta la velocidad de ataque y el ATQ. Durante el efecto se pierde un 2 % de HP máximo por segundo, se bloquean las curaciones y solo se pueden iniciar ataques básicos.
- **Sniper** recibe True Sight. Falcon Assault requiere Blitz Beat 2 y prioriza jefes y élites. Sharp Shooting atraviesa hasta ocho enemigos y Wind Walk aumenta velocidad y esquiva. Las trampas aprendidas siguen funcionando, con un máximo de cuatro colocadas.
- **Professor** recibe Double Casting. Puede repetir Fire, Cold o Lightning Bolt sin coste adicional de SP. Memorize acelera los lanzamientos, Wall of Fog protege dentro de la niebla y Spider Web inmoviliza al grupo.
- **High Wizard** recibe Amplify Magic Power. La carga se consume en el siguiente hechizo ofensivo y se aplica a todo el lanzamiento. Napalm Vulcan requiere Napalm Beat 2. Gravitation Field requiere Quagmire 1. Ganbantein disipa una zona cercana de aceite, veneno o niebla.

**Ruta de relámpago.** Lightning Bolt 2 permite aprender Thunderstorm. Wizard recibe Jupitel Thunder al evolucionar. Con Jupitel Thunder 2 y Thunderstorm 1 se habilita Lord of Vermilion. Conservas todas las técnicas y puedes cambiar su automatización desde K. Las cartas también abren alternativas.

| Carta o combinación | Efecto base en la aventura |
|---|---|
| Poison Spore | Concede Envenom 1 o mejora en un rango el aprendido, hasta el máximo. |
| Poporing | Habilita Detoxify contra veneno o lentitud. [Referencia de la carta](https://ragnarokclassic.com/item/4033). |
| Mastering + Poring o Eclipse + Lunatic | Cada pareja completa da 18 de FLEE. |
| Eddga | Endure permanente e inmunidad a ralentización a cambio de 20 % de HP. |
| Mimic | 0,4 % base de obtener materiales adicionales por baja. |

### Cambios de combate y exploración

- Los enemigos tienen velocidad, preparación del golpe y recuperación diferenciadas en `enemyBook`. Por ejemplo, Fabre avanza a 36 unidades/s, Poring a 53, Lunatic a 101 y Hornet a 139 antes de variantes. Los intervalos de ataque toman como referencia los [datos de rAthena pre-renewal](https://github.com/rathena/rathena/blob/master/db/pre-re/mob_db.yml). Los tiempos de anticipación y movimiento se ajustaron para este campo.
- El Novice empieza con 12 HP base menos, 24 unidades menos de alcance con arco, 0,23 s extra entre ataques antes de modificadores y menor regeneración. La diferencia se reduce hasta desaparecer en Base 15 o al cambiar de oficio. Cada entrega de atributos recupera 5 % de HP. Envenom sube de dos a tres pulsos en rango 3 y gana radio por rango.
- El reloj del combate separa las flechas de Double Strafe, los Bolt, Blitz Beat, los impactos físicos y la caída de meteoritos. Los menús detienen este reloj y el cambio de zona limpia los impactos pendientes. Storm Gust requiere Cold Bolt 2 y genera una ráfaga por rango, de una a cinco. Reparte entre ellas el daño total de 320–480 % de MATK. Jupitel Thunder distribuye 280–440 % entre tres a siete golpes. Double Strafe reparte 220–300 % de ATQ entre dos flechas.
- La cámara de campo se alejó ligeramente. El radar cubre 795 unidades desde el personaje. Mantiene la dirección de los jefes. Las flechas de cofres llegan hasta 1150 unidades.

### Atributos, experiencia y daño

- EXP Base acumulada de nivel n igual a `redondear(10 × (n−1)^2,2)`. EXP Job acumulada igual a `redondear(40 × etapa × (n−1)^1,6)`, con factores 1, 1,25 y 1,5. Las bajas conceden EXP de forma automática. El valor por especie se ajusta según el tramo. El primer miniboss otorga 300 EXP Job extra. Los multiplicadores de EXP son 1,35 en Clásico y 2,25 en Rush.
- Al subir de Base n a n+1 ganas `3 + piso(n/5)` puntos. El coste por atributo es `2 + piso((valor−1)/10)`. De 1 a 99 ganas 1225, más 48 de creación. Cada atributo llega a 99 antes de equipo y habilidades. Dos atributos al máximo cuestan 1256 y dejan 17 puntos si los otros cuatro están en 1. Para esa distribución conviene preparar los 48 iniciales en Prontera. En C se pueden aplicar hasta diez subidas por clic. [Tabla clásica de iRO](https://irowiki.org/classic/Stats#Leveling_Up).
- La curación y el sonido mantienen los hitos cada cinco niveles y en Base 99. La evolución de oficio conserva el presupuesto de Base durante la misma aventura. El cambio a la tercera etapa no implica renacer desde Base 1.
- Para calcular ATQ y MATK se usa el valor completo del atributo principal hasta 40. Sobre ese umbral se usa `40 + 0,68 × (valor − 40)`. HIT, ASPD, SP y casteo conservan el valor completo.
- **Daño físico.** DEX eleva el mínimo y STR aumenta el máximo. Con arco, instrumento y látigo, DEX sigue siendo el atributo principal y STR añade un cuarto de punto al máximo por unidad. El refinado es fijo. El crítico toma el máximo, ignora DEF y tiene multiplicador base de 1,4. [Fórmulas](docs/COMBATE.md#ataques-del-personaje).
- **Magia.** INT eleva el máximo y cada nivel de Job ganado añade al mínimo el 0,25 % del máximo, sin sobrepasarlo. Se conservan los niveles ganados en oficios anteriores. Vara y grimorio amplifican ambos extremos. MDEF reduce la magia y el casteo se multiplica por `máx(0,2, 1 − DEX/150)`.
- **Lectura.** C muestra el básico y el crítico. K y las ofertas muestran el daño por impacto principal antes de defensa, elemento o crítico. Cada golpe de una ráfaga tira por separado.
- **Congelación.** Frost Joke, Jack Frost Nova, Freezing Trap y Storm Gust inmovilizan e interrumpen al enemigo. El siguiente golpe que cause daño rompe el bloque. El hielo dura menos en élites y minijefes. MVP, muertos vivientes y enemigos con Endure son inmunes. Cold Bolt ralentiza.
- **Ritmo.** AGI acelera los básicos y reduce hasta 20 % la recarga de ataques físicos. DEX reduce el casteo y hasta 32 % la recarga mágica. En C puedes ver ambos valores y los bonos por decena. Cada 10 STR amplían el arco de golpe 5°, cada 10 AGI dan 2 de alcance y cada 10 LUK dan 1 % de Perfect Dodge.
- **Resistencia.** VIT aporta DEF e INT aporta MDEF en porcentajes. La protección tras recibir un golpe dura 0,16 s. Los enemigos comunes empiezan antes el golpe a corta distancia y vuelven a comprobar el alcance al impactar. El aviso ×2 anticipa un segundo golpe esquivable 0,19 s después del primero. Tras un aturdimiento tienes dos segundos de protección ante otra interrupción de ese tipo. Puedes seguir moviéndote al recibir daño. King Poring lanza una salva en abanico que pasa de cinco a siete proyectiles al empezar la segunda barra.

## Propiedades y cacerías

La [tabla elemental clásica](https://ratemyserver.net/index.php?page=misc_table_attr) usa nivel 1 para armaduras. Para monstruos de grado superior se aplica la mitad de la diferencia con la resistencia de su grado original, con un mínimo de cero en la tabla de origen. King Poring conserva Agua. Usa fuego contra Tierra, viento contra Agua y sagrado contra los muertos vivientes. Las absorciones pasan a inmunidad. La ficha de cada carta indica si altera el arma o la armadura. El bestiario (V) muestra debilidades y resistencias y el panel C resume las propiedades activas.

La ★ violeta señala una cacería opcional de Dead Branch. Vocal, Vagabond Wolf, Desert Wolf y Kobold Leader pueden aparecer con cuatro escoltas de la región. Tras derrotar al líder puedes encontrar otro, hasta tres apariciones por expedición entre regiones abiertas, con posibles repeticiones si hay pocas disponibles. Cada líder deja dos potenciadores y tiene un 40 % de probabilidad de soltar equipo. Solo el jefe del reloj abre el Warp.

Al llegar no hay cofres. El primero puede aparecer entre los segundos 33 y 57 en Clásico, y entre 19,8 y 34,2 en Rush. Los cofres siguen donde aparecieron hasta que los abras o cambies de tramo. El contador ◆ incluye los que están fuera del alcance del radar.

## Mapas y presión

[Atlas de los 16 sectores](recursos/tramos.html) · [Población por tramo](docs/REFERENCIA.md#regiones)

**Un río en tres tramos.** En Puerta sur (Prontera I) el puente puede ser de piedra o madera. En Sendero de sauces (Payon II) es de piedra. Ambos cauces pueden aparecer al este o al oeste. Bosque del héroe (Geffen III) reserva el oeste a los riscos y sitúa el puente de madera al este. Cambian el cauce, la posición y la inclinación entre aventuras. Las huellas se desvanecen cerca de los accesos. Los otros trece tramos quedan sin cruce fluvial.

El trazado permanece estable durante la aventura. En **Esc** puedes consultar la semilla para reproducirlo en el [atlas](recursos/tramos.html). El personaje y los enemigos cruzan por el tablero y rodean los taludes, los pozos y los obstáculos sólidos. La tierra, los fósiles planos y las piedras pequeñas de decoración permiten el paso. El agua y los riscos mantienen las reglas de los ataques a distancia. Se conserva la curva de EXP del sprint 2.5. [Proceso de creación y comprobación](docs/RIBERAS.md).

| Región | Jefes en orden |
| --- | --- |
| Prontera | Tres de Mastering, Toad, Eclipse, Dragon Fly, Angeling y Deviling → King Poring |
| Payon | Tres de Poison Spore, Choco, Elder Willow, Savage, Bigfoot y Cat o' Nine Tails → Eddga |
| Morroc | Peco Peco, Sandman, Golem, [Phreeoni](https://ratemyserver.net/index.php?mob_id=1159&page=re_mob_db) |
| Geffen | Orc Lady, High Orc, Orc Hero, [Orc Lord](https://ratemyserver.net/mapinfo.php?map=gef_fild10&re_mob=0) |

En Prontera se sortea uno de dos guardianes por terreno. En Payon el guardián depende del terreno elegido. El reloj anuncia el resultado de cada tramo. El MVP siempre es el de la región. La ★ violeta sigue marcando la cacería independiente.

La barra dorada contiene el 55 % de la vida y la roja el resto. Al romper la primera, el jefe interrumpe su ataque y prepara otro patrón. En la segunda golpea un 12 % más fuerte. Las ondas dejan un hueco, los saltos anuncian su aterrizaje y los barridos se pueden esquivar por el flanco. El reloj muestra los segundos restantes de los estados negativos. [Detalles del piloto](docs/COMBATE.md#piloto-de-prontera-y-payon).

Los itinerarios y la fuerza de las criaturas se adaptan a una partida corta. En Morroc los cactus, las rocas y las palmeras recortan las rutas de escape. En Geffen hay más árboles y más presión de las oleadas. La ★ violeta no sustituye a los jefes de tramo.

Cada tramo tiene 5 minutos en Clásico y 3 minutos en Rush. El reloj se detiene al aparecer el jefe. Tras los dos guardianes hay 30 segundos de aventura para recoger botín antes de viajar. Pulsa R o Warp listo para adelantar el viaje. Los menús pausan la cuenta. Ya no aparecen refuerzos. El viaje inicia un reloj nuevo. El tiempo total incluye los jefes y la espera. Al terminar aparece un recuento de bajas por especie y luego el resumen.

Prontera prueba arenas cerradas de 4990 × 3912, un 35 % más por dimensión que las de Payon, Morroc y Geffen. Los enemigos comunes que dejas muy atrás pueden volver a entrar por delante sin recuperar vida. Las patrullas se distribuyen con separación mínima. Solo tres exploradores comunes empiezan dentro del radio de alerta. La densidad crece en cada tramo siguiendo la secuencia 1→3, 3→5 y 5→6. El ritmo recorre la misma curva en Clásico y Rush. Ver [tabla de presión](docs/COMBATE.md#escalado-y-densidad).

Fácil, Media y Difícil comparten la [tabla por tramo](docs/COMBATE.md#escalado-y-densidad). En catalog.js, challenges fija los factores de dificultad y pressure reúne los límites y ajustes del director.

☠ señala la amenaza. Empiezas con dos especies. Al 10, 25, 40, 60 y 80 % del tiempo de exploración aumenta la amenaza. Las criaturas que siguen en pie ganan vida, precisión y evasión. Las escoltas, las invocaciones y los jefes tienen su propia selección.

La resistencia conserva la progresión de la ruta. Con p igual a la fracción de tiempo transcurrida, la vida común antes de multiplicadores es `HP de especie + 46 × p^1,34 + 35 × t²`, donde `t = máx(0, 2p − 1)`. En Prontera el factor parte en 1 y sube a 1,045 y después a 1,135. En Payon es 1,34, en Morroc 1,51 y en Geffen 1,68. Las variantes resistentes multiplican por `1,55 + 0,45 × t` y los élites por `2,4 + 0,6 × t`. Los jefes parten de 410, 1220 y 4140 HP antes de los factores del mapa.

Los cofres aparecen durante la exploración. Puede haber hasta cinco. El 73 % ofrece suministros, el 9 % un sorteo gratuito y el 18 % un Mimic. Los suministros dejan materiales, una miel y una poción de grado variable, con posibilidades independientes de hierba verde (20 %) y ala (4 %). También el premio del sorteo cae al suelo. Camina sobre él para recibirlo antes de dejar el tramo. El Mimic suelta su tesoro al morir.

Las amenazas combinan ataques cercanos, habilidades rápidas, lanzamientos anunciados y patrones de área. Se busca que el jugador pueda reconocer el peligro y dejarse una ruta de escape. Fichas consultadas de [Elder Willow](https://ratemyserver.net/index.php?m_id=1033&m_name=Elder+Willow&page=mob_skill_analysis), [Eddga](https://ratemyserver.net/index.php?m_id=1115&m_name=Eddga&page=mob_skill_analysis) y [King Poring](https://ratemyserver.net/index.php?m_id=3810&m_name=King+Poring&page=re_mob_skill_analysis).

## Cómo ampliar el contenido

| Para modificar | Dónde empezar | Qué revisar |
|---|---|---|
| Clases y sorteos | [catalog.js](catalog.js) y [progression.js](progression.js) | En `jobs` se definen familia, predecesor, alcance, ritmo, HP y SP. `gates` define los requisitos de cada destino y `from` indica el origen. Para el sorteo, mantener la suma de `draws.weights` en 100 y definir cantidades en `drawPools`. |
| Habilidades | [skills.js](skills.js) | Definir la activa o pasiva, incluirla en `paths`, declarar requisitos en `need` y firmas en `signatures`. Añadir icono y comprobar que exista una secuencia alcanzable desde Job 1. |
| Monstruos | [catalog.js](catalog.js) y [enemies.js](enemies.js) | Usar la misma clave en `monsters`, `enemyBook`, `rewards`, `cardTable` y el mapa de `regions`. Asociar animaciones y revisar alcance, intervalo, daño y avisos. |
| Equipo | [catalog.js](catalog.js), [equipment.js](equipment.js) e [inventory.js](inventory.js) | Añadir un modelo en `equipment` con `place`, nivel CL `min`, restricción `job` y atributos. En armas incluir `type`, `weapon` y `attack`. Añadir icono y origen en `extraDrops`. Conservar claves de piezas que existen en guardados. |
| Economía y daño | [adventure.js](adventure.js), [drops.js](drops.js) y [game.js](game.js) | Costes, estadísticas, mochila, botín, tiradas de daño y ciclo de partida. |
| Ritmo, mapas y sonido | [world.js](world.js), [enemies.js](enemies.js) [effects.js](effects.js) y [music.js](music.js) | Revisar patrullas, jefes, cofres, transición, pistas y efectos. Al añadir un mapa, actualizar también el itinerario y la carga de recursos. |

Ejecutar `node Survivors/tests.cjs` desde la carpeta de datos con un perfil simulado. Si cambia la cantidad de clases, habilidades o especies, actualizar también las expectativas en [tests.cjs](tests.cjs).
