# Una mochila para todos los personajes

**Ecos de Prontera · Propuesta de diseño tras el sprint 18**

Revisión de `arenas` · `5c72978` · Sin implementar. Las cinco maquetas usan ejemplos ficticios independientes y recursos del proyecto.

[Equipo](#1-equipo) · [Calidad](#2-calidad) · [Venta](#3-venta) · [Materiales](#4-materiales-y-cartas) · [Kafra](#5-kafra-y-las-partidas-existentes) · [Pruebas](#6-prioridades-y-pruebas)

**Recomendación. Retirar el almacén de Kafra como lugar separado.** Todo lo que conservas cabe en la mochila del perfil. Al pulsar **I**, lo primero que ves son las piezas libres que puede aprovechar tu personaje. Al volver a Prontera puedes revisar y vender los sobrantes en una operación. Misty mantiene **Mejoras permanentes**, **Gacha** e **Introducción**.

Hoy mandar algo al almacén sirve sobre todo para quitarlo de la vista y evitar venderlo. Como la mochila no tiene límite, el traslado no recupera espacio. Boya, Alora y la forja ya cuentan los dos saldos. En cambio, hay que retirar una pieza antes de usarla y cambiar de pantalla para recuperar lo que se acaba de guardar. La propuesta cubre esas dos necesidades con **filtros** y **Proteger de venta**. No hace falta crear otra pestaña de objetos apartados.

## Qué hace lenta la interfaz actual

| Momento | Lo que pasa hoy | Decisión de diseño |
|---|---|---|
| Abrir I después de una salida | «Todo» empieza por el propio conjunto. Se repite en el maniquí y desplaza las alternativas. | Abrir Equipo. Mostrar lo puesto una vez, arriba. Dedicar la lista a las alternativas. |
| Ver la pantalla de la captura | «Varios» vacío conserva 24 huecos, el botón de traslado, una explicación de duplicados y el maniquí. | Una frase de estado y una salida útil. Quitar las acciones que no tienen objeto. |
| Encontrar dos piezas iguales | La marca E solo identifica el conjunto que se está viendo. Para distinguir dueño, reserva o incompatibilidad hay que abrir fichas. | Identificar el estado y el personaje en la fila. Agrupar solo copias equivalentes. |
| Decidir qué vale la pena | I–IV, +n, ◆, ★ y CL responden preguntas distintas. El afijo más fuerte usa el número menor. | Nombre de calidad y efecto concreto. Comparar el cambio en el conjunto completo. |
| Vender 12 piezas | Cada pieza exige abrir o seleccionar, pedir venta y confirmar. La selección salta al siguiente objeto. | Selección explícita, suma visible y una confirmación para el lote. |
| Intentar vender un básico | El botón desaparece y el jugador tiene que adivinar por qué. | Un motivo breve y una vía de resolución cuando exista. |

## 1. Equipo

![Mochila del Mage con el equipo activo arriba y las Botas comparadas con las Sandalias](mochila-ux.png)

**I o Alt + E → Equipo · Materiales · Cartas.** Se elimina «Todo» como mezcla de objetos con acciones incompatibles. El catálogo queda en Equipo. El bestiario se abre desde el material o la carta. **Vender…** aparece en Prontera desde Equipo y Materiales. La salida de una subvista restaura búsqueda, posición de desplazamiento y ejemplar seleccionado.

### Qué aparece al abrir

- **En uso** muestra las ocho posiciones activas. Pulsar una filtra por esa posición y muestra la pieza actual, incluso si la lista está vacía. Pulsar de nuevo quita el filtro. **Ver conjunto y reservas** abre el maniquí, las bonificaciones activas y lo previsto para otro CL u oficio. Se conserva el arrastre como atajo. Pulsar una fila solo compara.
- **Para mí**, activo de entrada, incluye las piezas libres que puedo equipar ahora y después las que puedo reservar en mi familia desbloqueada. Una reserva posible dice «Reservar · Wizard» o «Desde CL 15». Desmarcarlo revela también el botín libre de otros oficios.
- **Mostrar equipados y reservas (12)**, apagado de entrada, añade las piezas comprometidas de todos los personajes, incluidos los propios. Es independiente de «Para mí», que filtra las piezas libres. El número cuenta ejemplares distintos que se añadirían con la búsqueda y la posición actuales. Cada fila añadida dice, por ejemplo, «Equipado · Archer» o «Reservado · Wizard · CL 15». No se cambia la propiedad al visualizar.
- **Equipo inicial de respaldo** reúne al pie las piezas iniciales libres en una sección plegada. Una búsqueda por nombre también las encuentra. Las que están en uso o reservadas siguen la regla anterior.
- **En campo** se abre Equipo con las alternativas utilizables por el oficio actual y el CL de salida. Se puede cambiar equipo y gestionar cartas. Se ocultan venta, transferencias entre personajes y creación de reservas. Mostrar lo asignado permite inspeccionarlo. Se conserva el repliegue al equipo inicial cuando una reserva todavía no se activa.

**Orden inteligente.** Primero la posición elegida, si la hay. Entre las piezas visibles, primero las utilizables, luego las reservables y al final las incompatibles o asignadas que se hayan pedido. Dentro de cada grupo, ordenar por posición, modelo, calidad descendente y refinado. Ofrecer también nombre, calidad, CL mínimo y cantidad. Buscar por modelo, posición, propietario, oficio o afijo, sin exigir tildes. En Filtros se puede limitar a protegidas, con ranura, con afijo o utilizables ahora. El orden se conserva durante la sesión. Al cambiar de personaje se recupera la vista inicial.

**Si parece faltar algo**, mostrar un acceso directo sin alterar la búsqueda. Por ejemplo, «Hay 2 coincidencias equipadas por otros personajes · Mostrar» o «3 piezas para otros oficios · Ver todas». Si no hay coincidencias, ofrecer **Quitar filtros**. Si se acaba de equipar la última pieza, mantener visible el resultado en la posición y ofrecer **Ver conjunto**. No seleccionar ni ejecutar una acción sobre la siguiente fila.

### Cómo leer una colección grande

Una fila por variante. En la primera línea van icono, nombre, refinado si existe y cantidad de copias iguales. En la segunda, calidad con nombre y el afijo si lo hay. A la derecha va el dato que permite decidir, con prioridad para dueño o reserva, después requisito pendiente y finalmente posición. La procedencia, los atributos completos y el precio quedan en la ficha. El candado tiene una etiqueta accesible y se distingue de la estrella de rareza.

Por ejemplo, colapsar veinte Botas comunes idénticas en **Botas ×20**. Mantener separadas unas **Botas +2**, unas **Botas · Del Zorro** y las que usa Archer. Agrupar solo si coinciden calidad, origen, atributos reales, refinado, ranura, afijo completo, protección y estado de uso. Desplegar el grupo permite proteger o equipar un ejemplar concreto. Si se equipa uno, el grupo baja a ×19 y la pieza pasa a la franja superior. La cantidad no reemplaza el refinado.

Al volver de una aventura, **Revisar botín** abre la misma lista limitada a lo que acaba de recogerse. Si ya había 18 Botas y llegaron 2, mostrar «2 nuevas de 20». El filtro dura hasta la siguiente salida o hasta cerrar la sesión. Si se pasa a vender desde ahí, solo se pueden marcar las dos nuevas. El cálculo de las copias que se conservan considera la colección completa.

### Qué se puede hacer con una pieza

| Estado del ejemplar | Acción o explicación |
|---|---|
| Libre y compatible | **Equipar**. Para accesorios, elegir I o II si ambas posiciones están ocupadas. **Proteger de venta** está en la ficha. |
| Libre de otro oficio | «Requiere Archer». Se puede vender si es botín normal. La incompatibilidad con Mage por sí sola no bloquea la venta. |
| En uso o en otra rama de una familia | «Lo lleva Thief · Desequípalo con Thief para venderlo». Si hay más asignaciones, listarlas. Ninguna venta quita equipo. |
| Reservada | «Reservada para Wizard · CL 15». Permitir **Cancelar reserva** desde su conjunto en ciudad. Mostrar qué se lleva mientras tanto. |
| Arma o camisa inicial, o arco de respaldo de Archer | «Equipo inicial · No se puede vender». La restricción identifica ese ejemplar. Un Arco largo obtenido como botín puede venderse aunque tenga el mismo nombre. |
| Arco largo o Stiletto transferible | Conservar las excepciones de Novice con Archer y Thief. Mostrar **Transferir a…** solo si procede, con origen, destino y reemplazo real antes de aceptar. El arco de respaldo queda en Archer. |
| Protegida por el jugador | «Protegida · Quitar protección». Se puede equipar y comparar. El candado afecta tanto la venta individual como la colectiva. |

La forja necesita ver lo que llevas puesto. En ella, mostrar primero **En uso por este personaje**, después piezas libres y, bajo el mismo control opcional, las de otros personajes. El catálogo sigue contando todos los modelos obtenidos, independientemente del filtro de la mochila.

## 2. Calidad

![Guía de calidad contextual para unas Botas superiores con el bono de cuatro HP destacado](calidades-ux.png)

**La calidad pertenece a la copia.** Una pieza de CL 1 puede ser magistral y una de CL 15 puede ser común. El CL indica cuándo puedes ponértela. El nivel de arma interviene en la forja. La estrella distingue modelos raros. El +2 es refinado. Un diamante indica un afijo. Ninguno de esos datos por sí solo mide cuánto mejora tu conjunto.

| Calidad | Arma | Cabeza, cuerpo, escudo, capa y calzado | Accesorio nuevo | Aumento del precio frente a I |
|---|---:|---:|---:|---:|
| Común (I) | Base | Base | Base | 0 z |
| Escogida (II) | +1 ATQ | +2 HP | +1 SP | 50 z |
| Superior (III) | +2 ATQ | +4 HP | +2 SP | 100 z |
| Magistral (IV) | +3 ATQ | +6 HP | +3 SP | 150 z |

Al tocar la calidad en la ficha, abrir la guía sobre la fila y la columna relevantes. Para piezas antiguas, mostrar siempre las estadísticas reales. Algunos accesorios migrados conservan su SP original. No prometerles +3 SP por mostrar IV.

**Comparar antes de cambiar.** En la maqueta, unas Botas superiores tienen 3 DEF, 4 HP y 1 AGI. Las Sandalias comunes tienen 1 DEF y 4 SP. El cambio aporta 2 DEF, 4 HP y 1 AGI, cuesta 4 SP y deja inactiva la carta Spore +0 por falta de ranura. Se pierden además 2 VIT. La carta sigue asignada a la posición. Mostrar también la pérdida del escudo al usar dos manos y las dos comparaciones si hay dos accesorios.

**Afijos.** Priorizar «Del Zorro · +7 FLEE al esquivar» y dejar «Excepcional (T2) · 3 s · espera 6 s» en el detalle. T4, T3, T2 y T1 equivalen a inicial, mejorado, excepcional y máximo. Si otra pieza ya da +9 por el mismo efecto, indicar «Se mantiene +9 FLEE». Evitar sumar los dos o pintar de verde todo lo que diga IV. Usar la misma comparación en la elección de Geffen, antes de cobrar una sola pieza.

### Por qué pueden verse tantos extremos

Distribución vigente **entre las piezas que ya cayeron**. Los encuentros especiales sustituyen la columna del tramo. No son probabilidades de conseguir equipo por baja.

| Región | Tramos 1 y 2 | Tramos 3 y 4 | Minijefe o líder ★ | MVP final |
|---|---|---|---|---|
| Prontera | I 100 % | I 80 % · II 20 % | I 50 % · II 50 % | II |
| Payon | I 50 % · II 50 % | II 80 % · III 20 % | II 60 % · III 40 % | III |
| Morroc | II 50 % · III 50 % | III 90 % · IV 10 % | III 70 % · IV 30 % | IV |
| Geffen | III 100 % | III 65 % · IV 35 % | III 40 % · IV 60 % | IV, elegir 1 de 2 |

Hay tres motivos para que la colección acumulada se vea distinta del botín nuevo. La conversión de piezas antiguas sin calidad asigna **I o IV** según el grado anterior. El gacha de ciudad entrega equipo I. Y las visitas a Prontera y a los MVP de Morroc o Geffen favorecen extremos distintos. Los cofres de equipo del campo usan su región y tramo. El orden actual también coloca las mejores calidades primero dentro de un mismo modelo.

**Decisión de balance.** Mantener las tasas en la primera prueba. Separar en el resumen de aventura «Equipo recogido» por calidad, con acceso a las piezas de esa salida al regresar a la plaza. Comparar perfiles nuevos y migrados, por región, fuente y tramo. Si apenas se ve II incluso entre las piezas ordinarias de los tramos finales de Payon, revisar generación, recogida y guardado antes de cambiar tasas. Si aparece pero nadie la elige, probar primero si se entiende el bono y si llega a tiempo para reemplazar la anterior. Sin datos de la partida concreta no se puede atribuir la mezcla observada a una sola causa.

## 3. Venta

![Revisión de doce piezas repetidas agrupadas en cuatro filas, con precio y saldo final](venta-ux.png)

**Recorrido rápido en Prontera.** Desde la mochila, **Vender… → Repetidas I–II (12) → Vender 12 por 2.290 z**. Tres pulsaciones con una pausa para revisar el total. La tercera es la confirmación. Entrar a Vender no marca nada. El botón de confirmación ocupa un lugar distinto al de selección para evitar una venta por doble toque.

La vista de venta incluye botín libre de todos los oficios. Indica «Todos los oficios» si al entrar estaba activo «Para mí». Las pestañas **Equipo** y **Materiales** se venden por separado. Se conserva el filtro de búsqueda que se muestre explícitamente. **Ver excluidas** explica qué quedó fuera y por qué, agrupando por motivo sin duplicar recuentos.

### Dos formas de limpiar la mochila

| Necesidad | Flujo |
|---|---|
| «Me sobran muchas copias» | **Repetidas I–II** filtra y marca automáticamente solo los excedentes simples. El número anticipa cuántas se venderían. Si no hay, indica «No hay copias sobrantes». |
| «Quiero vender todo el equipo de CL bajo, incluso modelos distintos» | Elegir **CL mínimo → Hasta 5** u otro valor, quizá **Calidad → Común y Escogida**, y pulsar **Marcar visibles**. Mostrar cuántas piezas se conservarán por seguridad. Para incluir ejemplares únicos simples, habilitar **Incluir últimas copias** y revisar el resumen destacado antes de vender. |
| «Quiero vender una pieza concreta» | Buscar, marcar la fila y revisar el precio. Si es especial, abrir su ficha y usar la venta individual con el nombre, las mejoras que se perderán y el precio. |
| «Quiero vender parte de una pila» | En Materiales, elegir unidades con −, +, entrada numérica o **Máx.**. Mostrar cuánto quedará y qué objetivos quedan incompletos. |

**Qué significa repetida.** Agrupar solo ejemplares libres con el mismo modelo, calidad, estadísticas efectivas, procedencia y precio. Para la selección rápida deben ser corrientes, +0, sin afijo, sin ranura y sin protección. Conservar una copia libre por grupo y dos si ocupa Accesorio I o II. Ejemplo con siete Sandalias comunes simples, marcar seis. Una copia equipada, una inicial o una con afijo jamás justifica vender la última libre. Desplegar la fila permite bajar la cantidad o desmarcarla.

**Qué queda fuera.** Los básicos iniciales, piezas asignadas, reservas y candados bloquean cualquier venta. Rareza ★, afijo, refinado, ranura, calidad III o IV y piezas heredadas con estadísticas especiales quedan fuera del marcado masivo. Se admite revisión individual cuando la venta está permitida. El atajo opcional para últimas copias solo afecta a piezas simples I–II. Una recompensa pendiente de Geffen todavía no pertenece a la mochila.

**Alcance y confirmación.** «Visibles» significa todos los resultados del filtro, incluso los que requieren desplazamiento. Mostrar la cantidad exacta. Cambiar de filtro, pestaña o búsqueda limpia la selección y lo anuncia. Reordenar mantiene los ejemplares. Antes de cobrar, comprobar cantidades, identidad, precio y protecciones. Si algo cambió, renovar el resumen sin vender nada. Atrás o Esc cancela. Tras vender, informar «Vendiste 12 piezas · +2.290 z · Saldo 4.770 z», actualizar la lista y dejar la selección vacía.

### Comprobación de la maqueta

La tarifa vigente es 100 z + 40 por CL mínimo + 50 por salto de calidad sobre I + 20 por refinado. Un afijo potente o una ranura no añade precio. Esa es otra razón para excluir esas piezas de la selección automática.

| Grupo en venta | Unidades | Precio unitario | Subtotal |
|---|---:|---:|---:|
| Sandalias · Común · CL 1 | 6 | 140 z | 840 z |
| Escudo de mano · Común · CL 3 | 3 | 220 z | 660 z |
| Botas · Común · CL 4 | 2 | 260 z | 520 z |
| Zapatos de cuero · Escogida · CL 3 | 1 | 270 z | 270 z |
| **Total** | **12** | | **2.290 z** |

## 4. Materiales y cartas

![Materiales con una sola cantidad por objeto y dos usos que compiten por los mismos Jellopy](materiales-ux.png)

**Materiales** reemplaza a «Varios». Una fila por tipo con icono, nombre, cantidad total y uso prioritario. Encargos activos primero, después sellos, recetas pendientes, minerales y demás materiales. Filtros por **En pedidos**, **Forja** y **Sombrerería**. Buscar «Wizard» encuentra ingredientes de su sello. «Ver en el bestiario» respeta los descubrimientos y vuelve a la misma fila.

**Evitar la doble promesa.** Ocho Jellopy alcanzan para entregar cinco a Boya o usar cinco en el Gorro de Poring. Faltan dos para ambos. Alora exige también otros ingredientes, Zeny y su objetivo de cacería. Mostrar el avance de este ingrediente sin declarar lista la receta completa. La forja muestra «Hierro 6/6 · Oridecon 2/2» para una ranura. Desaparece el desglose por ubicación.

**Vender materiales.** Empezar con una unidad. Nunca incluir materiales en el atajo de equipo. En venta múltiple, sumar las necesidades de los encargos aceptados de recolección por material y ofrecer **Marcar excedentes** solo por encima de esa cantidad. Las recetas o sellos posibles se muestran como usos, sin reservar automáticamente todo el inventario. Si una venta manual impediría completar un encargo activo, identificarlo y pedir confirmación específica. Si no hay dinero ni cantidades que mostrar, omitir la barra de venta.

**Cartas** conserva su mesa por posición, estado activo o inactivo, asignación por familia y los dos álbumes. Una carta repetida aumenta el rango hasta +100. No entra en las pilas de venta. Los álbumes se abren aquí y conservan su regla de máximo. Pociones, miel, hierbas y alas de mosca permanecen en la aventura. Las marcas de destreza y la elección de Geffen mantienen su propio ciclo.

### Pantallas estrechas

![Dos ejemplos móviles independientes, transferencia de un arco y revisión de venta de tres Jellopy](gestion-ux.png)

A la izquierda, Novice consulta equipo asignado. A la derecha, vender tres de ocho Jellopy conserva el pedido de cinco. En móvil, usar una columna, ficha bajo la selección y resumen de venta fijo al pie sin cubrir la última fila. El conjunto se abre desde su enlace. Permitir que los filtros ocupen dos líneas y usar controles táctiles de al menos 44 px. En PC, Tab recorre controles, Espacio marca y Esc retrocede un nivel. En ambos, indicar estados con texto además de color y mantener las etiquetas en las cuatro apariencias.

## 5. Kafra y las partidas existentes

Misty conserva su papel en la plaza. **Mejoras permanentes** sigue primero y aclara qué personaje recibe el beneficio y cuántas fichas comparte la cuenta. **Gacha** muestra coste y probabilidades. **Introducción** explica I, las reservas y la venta. Volver cierra el servicio y lleva a Prontera. Se retiran las dos entradas de almacén y cualquier instrucción sobre depositar, retirar o enviar excedentes. Abrir I cerca de Misty funciona igual que en cualquier otra calle.

**Qué se pierde al retirar el almacén.** Una pieza apartada quedará disponible en campo. Es un cambio deliberado en la preparación de la aventura. Para conservar la intención de quien la guardó, aparece protegida contra ventas y se puede localizar con **Filtros → Protegidas**. No se equipa automáticamente. Si la lista se alarga, se agrupan copias idénticas y se filtra por posición. No se obliga al jugador a clasificar cada hallazgo al recogerlo.

**Condiciones para una futura implementación**

1. Conservar una copia recuperable antes de la conversión. Validar el perfil completo. Para cada material válido sumar una única vez la mochila y el almacén. Con 3 y 5 se obtienen 8, también después de recargar, importar o sincronizar. Conservar los datos desconocidos para revisión.
2. Reintegrar cada pieza guardada con su identificador original y protección de venta. No recrearla ni volver a sortearla. Respetar origen, calidad, estadísticas heredadas, mejora, ranura, afijo, conjuntos, reservas, cartas, álbumes, pasaporte, premio pendiente, monedas, misiones y descubrimientos. La conversión no cuenta como botín nuevo.
3. El formato v2 de archivo y nube exige el campo `storage`. Mantenerlo vacío por compatibilidad después de consolidar las cantidades y retirar la marca `stored` de las piezas integradas. Registrar la conversión junto con el resultado en una única operación. Si falla la validación, conservar el original. No sumar saldos de versiones en conflicto. Probar clientes antiguos antes de habilitar escritura cruzada.
4. Mostrar una sola vez un resumen con cifras reales, por ejemplo «Reunimos tus materiales y protegimos 6 piezas que guardabas en Kafra · Ver piezas». La persona puede quitar la protección cuando quiera. Se elimina la división de saldos en Boya, forja, Alora, diario, ayuda y textos de cuenta o reinicio.

## 6. Prioridades y pruebas

| Orden | Decisión que hay que validar | Criterio de aceptación propuesto |
|---|---|---|
| 1 · Visibilidad | Abrir con Mage y varios personajes equipados. | La lista inicial no repite lo puesto. Un toque revela dueños y reservas. Buscar una pieza oculta explica dónde está. |
| 2 · Venta | Limpiar una mochila con las 12 copias de la maqueta, dos accesorios iguales y una pieza con afijo. | Tres pulsaciones desde Equipo para vender las 12. Quedan los dos accesorios y el afijo. Cancelar, filtrar o tocar dos veces no genera una segunda venta. |
| 3 · Comparación | Elegir entre unas Botas III con afijo y otras IV sin ranura. | Antes de equipar, el jugador identifica el bono, el afijo efectivo y la carta afectada. Distingue CL bajo de calidad baja. |
| 4 · Inventario único | Abrir una partida con objetos guardados y una elección pendiente. Probar archivo, recarga y segundo dispositivo. | Mismos totales y ejemplares. Encargos y forja descuentan una sola vez. Las piezas antes guardadas están protegidas y el premio solo se cobra una vez. |
| 5 · Escala y acceso | Revisar con 0, 30 y 300 piezas, en móvil de 360 px y PC, con las cuatro apariencias. | Sin filas de huecos vacíos ni desplazamiento horizontal. Las cantidades, el motivo de bloqueo y el botón final se leen completos. |

**Alcance de la revisión.** Se contrastaron la captura, la [guía vigente](../DISENO.md#mochila-y-almacén), [los cambios del sprint 18](RETOMAR_18.md), las [tablas](REFERENCIA.md#los-caminos-de-midgard), las reglas de [inventario](../inventory.js), [equipo y precios](../equipment.js), [botín](../relics.js), [cofres](../drops.js), [servicios](../menus.js), [encargos](../journal.js) y [perfiles](../profiles.js). Se comprobaron las distribuciones y el ejemplo de venta con las funciones actuales. Los flujos, el número objetivo de pulsaciones y las maquetas son propuestas pendientes de prueba con jugadores.
