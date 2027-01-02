# Perfil, almacenamiento y economía

[Manual](../README.md) · [Índice de objetos y fuentes](REFERENCIA.md#equipo) · [Simulación](MOTOR.md)

## Límite de persistencia

[Aventuras y riesgo](AVENTURAS.md). En Fields se asegura cada ciclo completo antes de continuar. El servidor solo recibe el perfil protegido, sin enemigos ni reloj. En Tower el portal permite extraer y seguir conserva el riesgo. El registro local usa enteros bajo records. Los sufijos -floor, -cycles, -stages y -seconds distinguen métricas, además de las bajas. Las claves con endless- se separan del campo normal. No hay migración de fichas a producción en esta entrega.

El perfil de invitado se guarda en localStorage con JSON.stringify. Dos pestañas del invitado pueden sobrescribirse. Una sesión de [cuenta](CUENTAS.md) separa los cambios pendientes del invitado y comprueba la revisión del servidor antes de escribir. El perfil sigue siendo editable. La clasificación futura requerirá resultados verificados aparte.

| Clave | Contenido | Lectura y escritura |
| --- | --- | --- |
| prontera-backup-v2 | Perfil anterior a la última importación confirmada | [accounts.js](../accounts.js) |
| prontera-pending-… | Revisión de partida y perfil pendiente por proyecto y usuario | Se elimina después de confirmar el guardado o elegir la copia remota |
| prontera-inventory-v2 | Perfil JSON del invitado | [game.js](../game.js), inicio y saveInventory |
| prontera-inventory-v1 | Inventario antiguo | Alternativa solo si la clave v2 es nula o ausente |
| prontera-best | Récord numérico inicial | Si el número es verdadero se copia a records.prototype al cargar |
| prontera-player | JSON con volume, paused, mix, fx, ambience, shuffle, musicByArea, map, numbers, shake, brightness, skin | [music.js](../music.js) guarda volúmenes de efectos y ambiente de 0 a 1, orden, cambio de música por zona y ajustes de pantalla. |
| prontera-muted y prontera-music-off | Claves antiguas | Se ignoran al arrancar. La música usa 16 % por defecto y recuerda volumen y pausa. |

La aventura en memoria tiene sus propios contadores. Al volver a ciudad o recargar desaparecen Base, Job, habilidades, temporizadores, enemigos y objetos del suelo. Sí persisten EXP de personaje, profesiones disponibles, atributos de creación confirmados, posesiones, talentos y récords. Las opciones de audio y visualización se escriben por separado.

## Respaldo y recuperación

Antes de abrir una versión que cambie el formato, respaldar desde la versión anterior y el mismo navegador. En herramientas de desarrollo, sección de almacenamiento local, comprobar el origen y copiar los valores literales. Este fragmento de consola solo lee las seis claves. Guardar el JSON resultante en un archivo personal.

```js
JSON.stringify(Object.fromEntries([
  'prontera-inventory-v2', 'prontera-inventory-v1', 'prontera-best',
  'prontera-muted', 'prontera-player', 'prontera-music-off'
].map(k => [k, localStorage.getItem(k)])), null, 2)
```

El JSON exterior contiene cadenas ya serializadas. Para probar una restauración usar un perfil de navegador **aislado**, cerrar otras pestañas del juego, abrir el mismo origen y editar las entradas desde el inspector de almacenamiento. Para cada clave presente copiar el valor de cadena tras analizar el JSON exterior una vez, sin las comillas externas ni escapes extra. Un null representa ausencia. En una prueba de migración v1 debe faltar v2 en ese entorno. Recargar y comparar familia, EXP, monedas, cartas y cada UID. Conservar la copia original. Evitar borrar el almacenamiento global del navegador.

En file:// la asignación de almacenamiento puede variar al mover el HTML o cambiar de navegador. Un cambio a HTTP, otro puerto o un perfil privado puede mostrar otro inventario. Comprobar esto primero ante un reporte de progreso perdido.

## Perfil v2 mínimo real

Ejemplo obtenido en la VM de pruebas tras ejecutar initRoster con almacenamiento vacío. Los suministros adicionales se crean cuando se reciben.

```json
{
  "soul": 0,
  "iron": 0,
  "ore": 0,
  "zeny": 0,
  "storage": {},
  "gear": {
    "blade": {
      "id": "blade",
      "grade": 0,
      "plus": 0,
      "slot": false,
      "owner": "sword"
    },
    "shirt_sword": {
      "id": "shirt",
      "grade": 0,
      "plus": 0,
      "slot": false,
      "owner": "sword"
    }
  },
  "cards": {},
  "records": {},
  "bestiary": {},
  "characters": {
    "novice": {
      "xp": 0,
      "look": {
        "sex": "m",
        "hair": 1
      },
      "talents": {"hit":0,"force":0,"ward":0,"stride":0,"haste":0,"critical":0,"fortune":0,"wisdom":0,"reach":0,"reroll":0,"banish":0,"skip":0}
    },
    "thief": {
      "xp": 0,
      "look": {
        "sex": "m",
        "hair": 1
      },
      "talents": {"hit":0,"force":0,"ward":0,"stride":0,"haste":0,"critical":0,"fortune":0,"wisdom":0,"reach":0,"reroll":0,"banish":0,"skip":0}
    },
    "sword": {
      "xp": 0,
      "look": {
        "sex": "m",
        "hair": 1
      },
      "talents": {"hit":0,"force":0,"ward":0,"stride":0,"haste":0,"critical":0,"fortune":0,"wisdom":0,"reach":0,"reroll":0,"banish":0,"skip":0}
    },
    "archer": {
      "xp": 0,
      "look": {
        "sex": "m",
        "hair": 1
      },
      "talents": {"hit":0,"force":0,"ward":0,"stride":0,"haste":0,"critical":0,"fortune":0,"wisdom":0,"reach":0,"reroll":0,"banish":0,"skip":0}
    },
    "mage": {
      "xp": 0,
      "look": {
        "sex": "m",
        "hair": 1
      },
      "talents": {"hit":0,"force":0,"ward":0,"stride":0,"haste":0,"critical":0,"fortune":0,"wisdom":0,"reach":0,"reroll":0,"banish":0,"skip":0}
    }
  },
  "jobPeak": {},
  "baseProgress": {
    "archer": 0,
    "thief": 0,
    "mage": 0,
    "novice": 0
  },
  "hatKills": {
    "poring": 0,
    "roda_frog": 0,
    "smokie": 0,
    "pecopeco": 0,
    "ork_warrior": 0,
    "lunatic": 0,
    "spore": 0,
    "hornet": 0,
    "yoyo": 0,
    "bigfoot": 0,
    "creamy": 0,
    "mastering": 0,
    "kobold_1": 0,
    "orc_archer": 0,
    "elder_wilow": 0,
    "desert_wolf_b": 0
  },
  "questVersion": 2,
  "unlocked": [
    "sword",
    "knight"
  ],
  "selected": "sword",
  "initialStats": {},
  "phracon": 0,
  "emveretarcon": 0,
  "elunium": 0,
  "loadouts": {
    "sword": {
      "weapon": "blade",
      "body": "shirt_sword"
    },
    "knight": {}
  },
  "starters": {
    "sword": "shirt_sword"
  },
  "transfers": [],
  "cardSets": {
    "sword": {},
    "novice": {},
    "thief": {},
    "archer": {},
    "mage": {}
  },
  "version": 2
}
```

| Campo | Contrato |
| --- | --- |
| version | Número 2 tras initRoster. La migración también inspecciona la forma del objeto. |
| soul, zeny | Fichas de Kafra y Zeny. Se conservan las claves, los saldos y los costes anteriores. |
| Campos con ID de supplies | Cantidades en la raíz, por ejemplo iron, ore o jelly. Ausente equivale a cero para la lectura de existencias. Evitar colisión con nombres estructurales. |
| storage | Diccionario de cantidades en Kafra, por ID de suministro. |
| gear | UID → {id, grade, plus, slot, owner, origin?}. id referencia equipment. grade es 0 o 1, plus es 0…10, slot es booleano. Las piezas nuevas pueden carecer temporalmente de owner. |
| nextUid | Contador opcional para nombres repetidos como coat-2. No representa el total de piezas. |
| bestiary | ID de especie → true al verla en cámara o derrotarla. Los perfiles anteriores empiezan con el registro vacío. Las cartas obtenidas por otros medios se pueden consultar sin revelar el botín. |
| cards | ID de especie → 1 + nivel de la carta. Ausencia significa sin descubrir. |
| cardSets | Familia → posición → ID de especie. Cada especie se asigna una sola vez. |
| loadouts | ID de profesión → diccionario de posición → UID. Las etapas superiores superponen reservas a su línea base. |
| starters, transfers | UID de camisa inicial por familia y anotaciones de migración de piezas duplicadas {uid,from,to}. |
| hatKills | Bajas válidas por especie de hatHunts, con el tope del mayor encargo. Inicia en cero en perfiles anteriores. Los invocados no cuentan. |
| characters | Familia base → {xp, look, talents}. XP histórica conservada hasta el antiguo CL 100. Nivel jugable hasta 50, aspecto y rangos antiguos reservados para conciliación. |
| clRanks | Rangos activos por familia. Cada rango gasta un punto CL. Si se excede el presupuesto se restablece esa familia. Nunca descontar soul al asignar. |
| unlocked, selected | Lista de IDs habilitados con ancestros y familia base elegida. Desbloquear una evolución permite ascender durante la aventura. |
| initialStats | Familia → {str,agi,vit,int,dex,luck}. Al faltar, startingStats decide los valores. |
| characters[family].talents | Renovar, Excluir y Recuperar de 0 a 3. Nueve atributos de soulStats de 0 a 8. [Migración desde la cuenta](#desbloqueos-permanentes). |
| jobPeak | Mejor Job observado por ID de profesión desde el sprint 6. Se inicializa vacío en perfiles anteriores. Se conservan marcas históricas de Novice hasta 20 aunque el tope de la aventura sea 10. La etapa renacida permite guardar hasta 30. |
| questVersion | Revisión 2 de objetivos de clase. Es independiente de version del inventario. |
| baseProgress | ID de clase base con misión → contador entero entre 0 y baseQuests[id].goal. La propiedad unlocked determina si ya se reclamó. |
| records | Máximo de bajas por clave ruta-modo, por ejemplo campo-normal. prototype conserva el récord histórico. |

### Aspecto por familia

`initRoster` normaliza cada `characters[family].look` con [normalizeLook](../stylist.js). sex admite m o f. hair guarda el ID original del SPR dentro de salonFrames.cuts, independiente del orden del menú. Si faltan datos o llegan valores inválidos se conserva la EXP válida y se usa m y el primer corte en los campos afectados. La clave de almacenamiento sigue en v2.

El Estilista usa una copia. Solo Guardar aspecto escribe sobre career(profile,family).look, llama a saveInventory y actualiza el retrato. La prueba de profesiones usa una vista temporal y no concede el sello ni cambia los conjuntos de equipo.

## Carga y migración

Opciones → Borrar progreso solicita confirmación. resetProgress borra v1 y prontera-best, sustituye v2 por un perfil inicial y conserva preferencias de sonido y pantalla.

1. [emptyProfile y loadProfile](../adventure.js) crean el inventario inicial. game.js lee v2 o v1 con el operador de coalescencia nula. Un JSON v2 roto impide llegar a la alternativa v1. La lectura está protegida por try/catch.
2. loadProfile hace una mezcla superficial con los valores iniciales y mezcla gear un nivel adicional. Si falta storage, reinicia iron y ore y los vuelve a pasar por receive, sin límite de cantidad. Las pociones, manzanas, zanahorias y mieles antiguas de mochila y Kafra se convierten a Zeny a su precio de venta.
3. [initRoster](../progression.js) separa las [mejoras por familia](#desbloqueos-permanentes) y limita sus rangos y los contadores de misión. Si falta questVersion, las misiones base que cumplían priorGoal se llevan a la nueva meta para que el jugador pueda reclamarlas. El progreso parcial conserva su recuento. Normaliza la EXP de cada familia hasta characterXP(100). Canjea cada vale anterior por 65 fichas de Kafra y elimina vouchers y misses. La siguiente carga ya no repite ese abono. Asegura Warrior (sword) y Knight, conserva Novice en perfiles que ya lo tenían y en perfiles antiguos sin lista, filtra IDs desconocidos de unlocked, incorpora ancestros siguiendo from y reduce selected a su familia. Restaura initialStats si falta.
4. [ensureEquipment](../equipment.js) completa minerales, adapta el formato antiguo que usaba el modelo como clave, limita plus, normaliza grade y slot. Crea piezas iniciales y reservas por familia desbloqueada. Descarta referencias incompatibles, repetidas o mal colocadas del conjunto. Cuando dos familias reclaman el mismo UID, gana la seleccionada y se anota la transferencia. En perfiles anteriores a v2 completa arma y camisa de conjuntos base vacíos. Elimina escudos incompatibles y recalcula propietarios.
5. [initCards](../cards.js) migra la [colección](#colección-de-cartas). initRoster sella version=2. init guarda el resultado después de cargar las imágenes. Las claves históricas permanecen. La normalización posterior a la lectura ocurre fuera del catch inicial. No cubre cualquier JSON arbitrario ni arregla todas las referencias corruptas.

**Cuándo se guarda.** El arranque, recogidas, cambios confirmados de equipo o perfil, sorteos, ascensos, recuperación, salida y resultado llaman a saveInventory. gainCharacterXP y collectLoot marcan unsavedLoot. Las monedas, EXP y bajas de misiones se consolidan cada diez bajas y al recibir pagehide si siguen pendientes. Una terminación abrupta puede perder el último lote. Ante un error de escritura se desactiva persistent para la sesión y aparece saveWarning. Las opciones musicales manejan sus propios errores silenciosamente.

**Extender el esquema.** Mantener valores por omisión para perfiles anteriores. Para renombrar un ID persistente migrar todas sus referencias antes de validar, incluidas cartas insertadas, reservas y propietarios. Probar carga de un perfil limpio, uno con propiedades ausentes y uno con duplicados. Ejecutar dos veces la normalización y comprobar que no regala otro inicial, consume recursos ni duplica transferencias. Si se añade una versión nueva, actualizar lectura, escritura, respaldo y pruebas de regreso con copia. Evitar guardar Set, Map, funciones o referencias a hero en profile.

## De la baja a la mochila

En todos los tramos, `collectLoot` comprueba cada posición dispersada con `run.navigation.safePoint`. Si cae en agua, sobre un talud o dentro de un obstáculo, elige una posición transitable cercana. Se puede recoger botín sobre los puentes. El trazado, la navegación y los objetos del suelo solo existen durante la aventura. La generación de mapas no cambia los datos del perfil.

```text
damageMob → creditBaseQuests → baseProgress
          → earnExperience → gainCharacterXP
          → collectLoot → rollLoot → rollEquipment
                        → zeny y soul a profile
                        → run.drops → updateDrops → takeDrop
                                               ├─ receive → mochila y Kafra
                                               ├─ storeEquipment → gear[uid]
                                               └─ cards[especie]
```

[rollLoot](../adventure.js) usa dropRates de catalog.js. Las tiradas son independientes. Las invocaciones enemigas no dan premios. El factor d combina el tramo (1, 0,90, 0,79 o 0,70) y la mejora de botín (×1 a ×1,256). Para equipo común y minerales se aplica además el factor regional b de 1, 1,5, 1,7 o 1,9.

| Premio | Regla ordinaria | Excepciones |
| --- | --- | --- |
| Zeny | 1 + techo(Base / 5) | Élite sustituye 1 por 10. Jefe da 120 × etapa. |
| Ficha de Kafra | 5,5 % × tramo | Sin mejora de botín |
| Hierro y Oridecon | 0,6 % y 0,1 % × b × d | El jefe final garantiza Oridecon |
| Phracon, Emveretarcon y Elunium | 0,3 %, 0,15 % y 0,1 % × b × d | Elunium al 32 % en jefes |
| Equipo | 0,11 % × b × d | Élite 0,9 % × b × d, cacería 40 %, minijefe 45 % y jefe final 100 % |
| Carta | Comunes y élites 0,10 % × d | Mimic, líder de cacería y minijefe 0,08 % × d. MVP final 0,50 % × Botín, sin reducción por tramo. |
| Material común | 2,6 % × d | Élite 12 % × d, jefe 6 % fijo |
| Material exclusivo | 2,2 % × d en 18 especies | Élite 9 % × d, jefe 2 % fijo |
| Medallón y concentración | 0,15 % × d cada uno | Ambas piezas garantizadas en la cacería |
| Poción curativa | 0,8 % o 1,2 % si food es potion | 5 % para élites y ★, 0 % en jefes. La tercera baja con botín da roja salvo jefe. Sin factor de tramo ni Botín. |
| Miel | 0,8 % × d | Solo si food es honey |

En las dos últimas filas, aplicar el multiplicador de LUK efectiva de `rollLoot` a la probabilidad de caída. No cambia el grado ni el efecto de los objetos.

rollEquipment divide gearSources por equipment[id].rare tras la tirada de equipo. Si hay modelos de ambos grupos, la probabilidad condicional de una pieza rara es 6 % para comunes, 22 % para élites, 33 % para líderes de cacería y minijefes y 60 % para el jefe de ruta. Si solo hay un grupo se usa el disponible. La rareza es propia del modelo. El encuentro, el tramo y la región determinan la calidad de cada copia.

Los materiales exclusivos proceden de rewards.special y quedan fuera de las cajas. Steal tiene una tirada adicional de material común del 0,4 % × rango × d.

[drops.js](../drops.js) agrega materiales al derrotar un Mimic y también con una probabilidad del 0,4 % × d al llevar su carta +0, hasta 0,8 % × d en +100. Cada caída contiene kind (supply, gear, card), id, n, x, y, icon, name, color, route, boss y at. Se dispersa alrededor del enemigo, con límites de mapa. Tras 0,28 s entra si la distancia es como máximo (63 + gear.pickup) × (1 + soulBonus de reach) + 24 × rango aprendido de tf_pickstone + radio de Del Caminante. No hay caducidad por tiempo. updateDrops compacta el arreglo y guarda una vez por lote. run.loot contabiliza la aventura para el resumen.

Al cruzar de mapa o vencer, recoverDrops recoge equipo, cartas y materiales soltados por jefes, descarta el resto del suelo y guarda. Derrota y retirada conservan lo recogido. finish actualiza el récord tanto en victoria como derrota. La retirada omite finish. Los cofres de [world.js](../world.js) tienen su propio flujo de entrega.

### Suministros y curación

En la plaza, el HUD lee `profile.zeny` y `profile.soul`. En campo lee `run.loot`. El diccionario transitorio `run.loot.materials` suma cada suministro recogido por ID, incluido el de los cofres. Las cartas y el equipo usan listas independientes. El resumen agrupa las unidades de cada material. La mochila abierta con I es personal. Para transferir objetos se necesita abrirla o entrar al almacén hablando con Misty.

receive suma todo en la raíz del perfil, con una pila por tipo sin límites de peso ni espacios. Kafra conserva lo almacenado. bagTabs y storageTabs separan la mochila del almacén. inventorySlots y moveKafraBatch comparten storageType para los filtros de armas, armadura, accesorios, minerales y varios. Retirar categoría opera únicamente sobre el grupo visible. En ciudad, moveKafraBatch mueve Varios (sin consumibles) o equipo duplicado por modelo y calidad. Conserva al menos una copia y protege conjuntos, equipo inicial, refinado o con ranura. gear[uid].stored oculta la pieza hasta retirarla de Kafra. sortItems construye una vista por prioridad, ranura, rareza, nombre y calidad sin modificar los UID. bagOrder conserva el orden elegido por sesión. bagQuery se aplica a la pestaña visible y bloquea transferencias en lote para evitar mover piezas ocultas.

materialBalance(p,key) devuelve bag, stored y total. Solo los ID de supplies suman el almacén. spendMaterials valida el coste completo antes de descontar. Las entregas de oficio, los encargos de sombreros, el refinado y la apertura de ranuras usan esta operación. Se descuenta primero la mochila y después Kafra. El Zeny se cobra exclusivamente del saldo. Las ventas solo consideran la mochila.

manageSupply valida ID, entero positivo y existencias. En ciudad permite sell, deposit y withdraw. El retiro descuenta del almacén antes de volver a aplicar receive, así admite entrega parcial. En campo, takeDrop aplica la curación al recoger el objeto. Las pociones recuperan el 5/8/11/15 % del HP máximo multiplicado por (1 + 0,05 × rango de Recolector). Redondear una vez al final. La miel recupera 5 % de HP y 12 % de SP. Berserk bloquea la curación de HP. Los objetos de recuperación quedan fuera de recoverDrops.

## Colección de cartas

[collectCard](../cards.js) recibe las caídas y los sorteos. Guarda una entrada por especie entre 1 y 101. La primera adquisición desbloquea +0 y cada repetida sube un nivel hasta +100. El historial de la aventura cuenta las adquisiciones aunque se haya llegado al máximo. Ver [efectos y excepciones](../DISENO.md) y [posiciones](REFERENCIA.md).

Al cargar, initCards suma al progreso libre cada antigua carta engarzada una sola vez, mantiene la ranura y elimina el campo antiguo. Conserva las selecciones compatibles, con prioridad para la familia seleccionada. Una carta incompatible queda disponible para reasignar. Dos ejemplares de la misma especie producen una carta +1, aunque antes estuvieran en dos personajes. No se altera el inventario de piezas.

selectCard valida familia, posición, desbloqueo y ranura antes de liberar al propietario anterior. Retirar es gratis incluso si la carta está inactiva. activeCard comprueba el conjunto actual de la familia, incluidas las reservas al ascender. Una posición vacía o sin ranura conserva la elección sin otorgar estadísticas, afinidad, pareja ni habilidad.

## Equipo, cartas y herrero

Una copia obtenida por storeEquipment recibe el ID de modelo si está disponible o un UID con sufijo. Conserva la procedencia de la caída en origin, que puede ser campo, payon, morroc o geffen. Las cajas de campo usan la región de la aventura. Las cajas de ciudad asignan origin kafra y calidad I. Las piezas antiguas de grado 1 conservan ATQ y HP como calidad IV. legacyRing mantiene el SP original de los accesorios antiguos. Para la UI usar gearInfo(p,uid), para leer la ficha usar equipment[item.id]. El inventario permite reservar equipo en ciudad. modifyEquipment → equipBlock → equipGear → refreshOwners → saveGear. Al retirar, eliminar la posición del conjunto y recalcular propietarios. Guardar y refrescar atributos y HUD juntos.

En campo, bagOutfit muestra activeGear. modifyEquipment llama a changeFieldGear, que comprueba CL de salida, oficio y familia. Las piezas generales se guardan en la clase base y las exclusivas en el oficio requerido. Al reemplazar una pieza se eliminan las superposiciones activas de esa posición en el linaje actual. Las otras ramas conservan sus reservas propias. saveGear recalcula los atributos, elementos y habilidades de carta. Cambiar de arma cancela el ataque pendiente y syncSkills cancela los lanzamientos que ya no son válidos. La forja abre la ranura. La selección se hace desde I → Cartas.

- Las posiciones son weapon, shield, head, headMid, headBottom, body, cloak, feet, ring y ring2. Un accesorio de tipo ring cabe en ambas. Las armas que ocupan shield excluyen el escudo.
- `fitsJob` admite piezas generales y compara `requires.lineages` (o una sola raíz) con `lineage`. `gearTier` devuelve la primera etapa compatible. Una reserva específica puede ser de otra familia que la original del modelo. El UID solo puede pertenecer a una familia. outfit superpone conjuntos. activeGear hace el filtrado final por propietario, compatibilidad y CL, con posibles reemplazos iniciales. Una reserva y el equipo que da estadísticas pueden diferir.
- gearLevel usa run.startCL en campo para el perfil activo. El parámetro level heredado de equipGear no sustituye ese cálculo. plan permite reservar por adelantado. Una subida de CL en combate no activa la reserva hasta la próxima salida.
- pieceStats calcula ATK del arma más (quality − 1) y techo(plus × factor) con factores 1, 1,2, 1,6 y 2 por nivel de arma. Armaduras reciben 2 × (quality − 1) HP, 2 HP por plus y redondeo(2 × plus / 3) DEF. Los accesorios nuevos suman (quality − 1) SP.
- Los bonos adicionales sp, crit y pickup del modelo suman SP, puntos de crítico y radio base de recogida respectivamente. Mochila → Catálogo usa los modelos del equipo en profile.gear, incluidas las copias en almacén. Al vender la última se pierde la marca de posesión. Las fuentes por especie se filtran por profile.bestiary.
- gearModifiers aplica cardPowers solo para las cartas activas. El Set de especies permite comprobar parejas y habilidades. syncSkills actualiza los rangos prestados. El bono de pareja escala con la carta que declara pair.
- gearPrice da cero si la pieza es inicial o aparece en algún conjunto. En otro caso paga 100 + 40 × CL mínimo + 50 × (quality − 1) + 20 × plus. sellGear elimina la copia. El precio de suministros usa supplies[id].price.

### Refinado vigente

La ventana smithMenu cotiza una copia. El límite es +10 para piezas refinables, sin requisito de CL. smithCost y refineChance calculan la cotización. forge comprueba el límite y saldo. Un intento procesado devuelve true incluso si baja el refinado. Comparar plus antes y después.

| Tipo | Una unidad de | Zeny | Seguro hasta | Éxito posterior en orden hasta +10 |
| --- | --- | ---: | ---: | --- |
| Armadura | elunium | mínimo entre 2000 y 100 × CL de la pieza | +4 | 60, 40, 40, 20, 20, 10 % |
| Arma 1 | phracon | 25 | +7 | 60, 40, 20 % |
| Arma 2 | emveretarcon | 150 | +6 | 60, 40, 20, 20 % |
| Arma 3 | ore | 5000 | +5 | 60, 50, 20, 20, 20 % |
| Arma 4 | ore | 20000 | +4 | 60, 40, 40, 20, 20, 10 % |

El fallo consume el coste. En armas hay una segunda tirada del 20 % de rotura. breakWeapon retira la pieza de sus conjuntos y la elimina. La carta queda asignada al personaje. Las armas iniciales se reponen a +0. forge devuelve broken en ese caso. Los demás fallos restan un nivel. Accesorios sin refinado. Una ranura cuesta 6 iron y 2 ore. buyMineral vende Phracon por 100 y Emveretarcon por 600. craftHat usa hatRecipes para los 17 gorros y 5 accesorios de espalda. hasModel valida que no exista ninguna copia, incluso con sufijo o en almacén. El coste se valida con el total de mochila y Kafra.

## Pasaporte y expedición

El formato continúa en v2. `initRoster` llama a `initPassport` en [midgard.js](../midgard.js). Si falta el pasaporte, el contador empieza en cero aunque existan récords. `wins` representa las regiones terminadas en orden. El índice del destino debe ser menor o igual a `wins`. La selección y `start` comprueban el acceso. El informe solo registra victoria si se completaron los cuatro jefes en el tramo final con el MVP correspondiente. Reintentar conserva el destino. El título se deriva de cuatro victorias regionales.

- `passport.notice` y `news` permiten a Ur avisar una vez. `archive` guarda el estado (0 disponible al completar el pasaporte, 1 en curso, 2 cobrado), sellos únicos y líderes hasta seis. `oca` y `mystic` son cantidades. `choice` guarda las dos opciones ya sorteadas en Geffen hasta confirmar una. Al recargar, Ur recupera esa elección antes de permitir otra salida.
- `run.wings` cuenta las alas de esta aventura. Los consumibles solo viven en el campo. El perfil antiguo pierde `provisions` una vez y recupera el precio de cada unidad por encima de la primera muestra gratuita de su tipo.
- `makePrize` en [relics.js](../relics.js) resuelve la pieza al caer. La calidad y el afijo viajan juntos al inventario. Los valores del afijo quedan fijados en el objeto. Para retirar una oferta, poner su peso a cero y conservar el efecto. `gearModifiers` toma el mayor valor de cada efecto activo. Las cajas de campo usan la columna ordinaria del tramo. Forja de modelos y gacha de ciudad dan calidad I. Ninguna de esas cajas usa marcas.
- `shareWeapon` mueve un arma de base compatible en la plaza. Si se presta la inicial se crea como máximo una reserva por familia, con clave de familia y sufijo `Spare`. Se conserva la clave histórica `archerSpare`. Las reservas personales no se venden ni se prestan. Ver [migración y pruebas de 27](SPRINT_27.md).

Validar perfiles de prueba, probabilidades y equipos con `node viajes.cjs` y `node balance.cjs`. [Tablas generadas](REFERENCIA.md#los-caminos-de-midgard).

## Diario del aventurero

[journal.js](../journal.js) mantiene el catálogo y el estado del perfil. [town.js](../town.js) presenta las búsquedas y comprueba la cercanía a Boya. [menus.js](../menus.js) usa el mismo estado en el bestiario y el resumen.

1. Para añadir un encargo, define un ID estable en `orderBook` con título, tipo, meta y premio. Añádelo a la rotación de un puesto de `orderSlots`. Usa `item` con ID de material, `kill` con ID de especie, `area` para zonas distintas o `supply` para cofres de provisiones. Conserva los ID vigentes para respetar pedidos aceptados.
2. Para ajustar Zeny, cambia solo `prize.zeny`. Un material usa su ID de `supplies` dentro de `prize` y se acredita mediante `receive`. Otra clase de premio requiere icono, etiqueta y función de entrega en `orderPrizes`. El texto de objetivos sale de `orderText`. Regenera la [tabla de encargos](REFERENCIA.md#misiones-y-comercio) con `node docs/indice.cjs --actualizar`.
3. `initJournal` normaliza `journal.orders` por puesto al cargar un perfil v2. Guarda ID, aceptación, contador, zonas y hora de renovación en milisegundos. `creditOrder` acredita bajas, entradas en zona y cofres. La recolección consulta existencias reales en cada lectura. `settleOrder` vuelve a comprobar la oferta y el saldo, consume lo justo, rota y paga una sola vez. `orderDelay` son 30 minutos desde el cobro según el reloj del dispositivo. El tiempo ausente permite renovar una vez, sin acumular pagos.
4. `journal.materials` guarda ID de materiales recibidos que figuran en `rewards.misc` o `rewards.special`. Los perfiles antiguos parten de mochila y Kafra y ven un aviso una vez. Lo gastado antes de la actualización se registra cuando se vuelve a obtener. `journalSnapshot` captura el estado al salir y permite calcular el avance al regresar, incluso en una derrota.

## Desbloqueos permanentes

Las misiones de [catalog.js](../catalog.js) se registran automáticamente. Para clases base, creditBaseQuests recibe {route,mob} en damageMob antes de collectLoot, o {route,won:true} en finish al ganar. Se excluyen invocaciones, clases obtenidas y objetivos ya completos. Los contadores se comparten entre personajes y modos. Los récords antiguos solo reflejan máximos de bajas. Las nuevas misiones empiezan en cero.

Job Changer de Boya usa questState para mostrar el avance y completeQuest para reclamar. Una misión base lista no cobra nada. El desbloqueo añade el ID a unlocked, prepara el equipo inicial y permite elegir la clase en Personajes (P).

[town.js](../town.js) registra jobPeak en progress, comprueba el oficio anterior, máximo de Job y existencias en questState sin exigir acceso a una región y entrega el sello una sola vez en completeQuest. El sello de Super Novice y el ascenso con él requieren Job 10. Los demás encargos usan el récord exigido por guildQuests. Con el sello se asciende en partida en 15 o 20 para oficios ordinarios y en 40 para pasar de Super Novice a Expanded. Se descuenta primero mochila, luego Kafra. Si guildQuests incluye weapon, completeQuest crea una pieza y la reserva en el conjunto del oficio desbloqueado. [Tabla de misiones](REFERENCIA.md#misiones-y-comercio).

[progression.js](../progression.js) limita possibleJobs a Archer, Thief y Mage sin desbloquear ni misión lista, con cualquier pasaporte. Novice se reserva a su misión. El premio de carta entrega un OCA sin abrir. Las compras se hacen con Misty en Kafra. awardDraw cobra 65 fichas de Kafra en ciudad y da un premio por caja. draws.weights y draws.field contienen las probabilidades de [ambas tablas](REFERENCIA.md#misiones-y-comercio). Se usan 10.000 intervalos equiprobables. Si se agotan las clases disponibles, drawTable suma su peso al equipo raro. Las profesiones avanzadas quedan fuera del sorteo.

Sombrerería permite obtener 17 gorros mediante bajas acumuladas de la especie señalada y entrega de ingredientes de mochila y Kafra con Zeny. craftHat valida ambos requisitos. La mochila de Poring conserva su receta simple. La tabla de gacha raro incluye cuatro alas y tres gorros exclusivos (Angeling, Deviling y bruja). Ningún monstruo entrega alas equipables ni gorros directamente. El equipo ya obtenido se conserva.

Los modelos de drawGear.normal y drawGear.rare son independientes de los materiales de drawPools, que se usan para provisiones y Mimics. awardDraw usa storeEquipment y devuelve uid para las piezas. Los premios en dinero usan draws.coins o draws.fieldCoins. En el campo `rollDraw` sortea al abrir y `grantDraw` acredita al recoger. `takeTreasure` actualiza el resumen. `revealDraw` queda para Kafra.

**Kafra → Mejoras permanentes** es la primera opción de Misty. `buyTalent` cobra del saldo común y modifica solo `characters[family].talents`. `soulRank` busca la familia de la profesión, así que un ascenso conserva los rangos. Se mantiene la clave de guardado v2. Al cargar el formato compartido, `initRoster` copia los rangos a cada familia, incluso las que aún faltan por desbloquear, y elimina `profile.talents`. Si una familia ya tiene rangos propios, estos tienen prioridad. Con talentVersion 2 se convierte cada bono anterior al rango equivalente, redondeando hacia arriba. Si el coste acumulado anterior supera el nuevo se devuelve la diferencia, sin cobros adicionales. Las compras compartidas antiguas se compensan una vez y las de familia por separado. Al restaurar el perfil actualizado se conservan los rangos sin repetir compensaciones.

| Mejora | Por rango | Tope |
|---|---:|---:|
| Puntería | +1 HIT | +10 HIT |
| Daño y resistencia elemental, por separado | +0,7 % | +14 % |
| Movimiento y velocidad de ataque, por separado | +0,5 % | +10 % |
| Daño crítico y EXP Base y Job, por separado | +1 % | +20 % |
| Botín | +1,3 % relativo | +26 % |
| Recogida | +2,6 % | +52 % |

El rango n cuesta 10 + 4 × (n−1) fichas, hasta 20. Puntería cuesta 18 + 14 × (n−1), hasta 10. Renovar, Excluir y Recuperar empiezan con 2, 1 y 1 usos por aventura respectivamente. Cada herramienta admite tres compras de un uso adicional por 50, 100 y 150 fichas. [Coste acumulado y muestra regional](ECONOMIA.md).
