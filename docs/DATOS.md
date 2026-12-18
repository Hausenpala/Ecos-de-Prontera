# Perfil, almacenamiento y economía

[Manual](../README.md) · [Índice de objetos y fuentes](REFERENCIA.md#equipo) · [Simulación](MOTOR.md)

## Límite de persistencia

La única base de datos es localStorage del navegador. Cada guardado de inventario serializa **todo profile** con JSON.stringify y setItem síncrono. No hay servidor, transacciones entre claves, bloqueo entre pestañas, sistema de cuentas ni reanudación de la aventura. Dos pestañas pueden sobrescribirse. El perfil es editable por el jugador. No considerarlo una fuente confiable para una futura clasificación compartida.

| Clave | Contenido | Lectura y escritura |
| --- | --- | --- |
| prontera-inventory-v2 | Perfil JSON vigente | [game.js](../game.js), inicio y saveInventory |
| prontera-inventory-v1 | Inventario antiguo | Alternativa solo si la clave v2 es nula o ausente |
| prontera-best | Récord numérico inicial | Si el número es verdadero se copia a records.prototype al cargar |
| prontera-muted | Texto 1 o 0 | Silencio general mediante toggleSound |
| prontera-player | JSON con file, volume, fx, paused, shuffle, auto, map, numbers, shake, brightness | [music.js](../music.js), inicialización de radio y persist. Volúmenes 0…1, brillo 60…140 |
| prontera-music-off | Texto 1 para pausa | Compatibilidad cuando falta paused en preferencias |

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
    "training": {
      "plus": 0,
      "slot": false,
      "card": null,
      "id": "training",
      "grade": 0,
      "owner": "novice"
    },
    "shirt": {
      "plus": 0,
      "slot": false,
      "card": null,
      "id": "shirt",
      "grade": 0,
      "owner": "novice"
    }
  },
  "cards": {},
  "records": {},
  "talents": {
    "reroll": 0,
    "banish": 0,
    "skip": 0
  },
  "characters": {
    "novice": {
      "xp": 0
    },
    "sword": {
      "xp": 0
    },
    "archer": {
      "xp": 0
    },
    "mage": {
      "xp": 0
    }
  },
  "jobPeak": {},
  "vouchers": 0,
  "unlocked": [
    "novice"
  ],
  "selected": "novice",
  "initialStats": {},
  "misses": 0,
  "phracon": 0,
  "emveretarcon": 0,
  "elunium": 0,
  "loadouts": {
    "novice": {
      "weapon": "training",
      "body": "shirt"
    }
  },
  "starters": {
    "novice": "shirt"
  },
  "transfers": [],
  "version": 2
}
```

| Campo | Contrato |
| --- | --- |
| version | Número 2 tras initRoster. La migración también inspecciona la forma del objeto. |
| soul, zeny | Saldos automáticos. No ocupan mochila. |
| Campos con ID de supplies | Cantidades en la raíz, por ejemplo potion, ore o jelly. Ausente equivale a cero para la lectura de existencias. Evitar colisión con nombres estructurales. |
| storage | Diccionario de cantidades en Kafra, por ID de suministro. |
| gear | UID → {id, grade, plus, slot, card, owner, origin?}. id referencia equipment. grade es 0 o 1, plus es 0…10, slot es booleano. card es ID de monstruo o null. Las piezas nuevas pueden carecer temporalmente de owner. |
| nextUid | Contador opcional para nombres repetidos como coat-2. No representa el total de piezas. |
| bestiary | ID de especie → true al verla en cámara o derrotarla. Los perfiles anteriores empiezan con el registro vacío. Las cartas obtenidas por otros medios se pueden consultar sin revelar el botín. |
| cards | ID de especie → cantidad de cartas **libres**. Las insertadas se encuentran en gear[uid].card. |
| loadouts | ID de profesión → diccionario de posición → UID. Las etapas superiores superponen reservas a su línea base. |
| starters, transfers | UID de camisa inicial por familia y anotaciones de migración de piezas duplicadas {uid,from,to}. |
| characters | Familia base → {xp} acumulada. El nivel se deriva mediante characterLevel. |
| unlocked, selected | Lista de IDs habilitados con ancestros y familia base elegida. Desbloquear una evolución permite ascender durante la aventura. |
| initialStats | Familia → {str,agi,vit,int,dex,luck}. Al faltar, startingStats decide los valores. |
| talents | Rangos permanentes de reroll, banish y skip, cada uno de 0 a 2. |
| jobPeak | Mejor Job observado por ID de profesión desde el sprint 6. Se inicializa vacío en perfiles anteriores. |
| misses, vouchers | Sorteos sin profesión que cuentan para garantía y vales de desbloqueo disponibles. |
| records | Máximo de bajas por clave ruta-modo, por ejemplo campo-normal. prototype conserva el récord histórico. |

## Carga y migración

Opciones → Borrar progreso solicita confirmación. resetProgress borra v1 y prontera-best, sustituye v2 por un perfil inicial y conserva preferencias de sonido y pantalla.

1. [emptyProfile y loadProfile](../adventure.js) crean el inventario inicial. game.js lee v2 o v1 con el operador de coalescencia nula. Un JSON v2 roto impide llegar a la alternativa v1. La lectura está protegida por try/catch.
2. loadProfile hace una mezcla superficial con los valores iniciales y mezcla gear un nivel adicional. Si falta storage, reinicia iron y ore y los vuelve a pasar por receive, sin límite de cantidad. Las pociones, manzanas, zanahorias y mieles antiguas de mochila y Kafra se convierten a Zeny a su precio de venta.
3. [initRoster](../progression.js) limita talentos, normaliza XP de cada familia hasta characterXP(100), vales y garantía. Asegura novice, filtra IDs desconocidos de unlocked, incorpora ancestros siguiendo from y reduce selected a su familia. Restaura initialStats si falta.
4. [ensureEquipment](../equipment.js) completa minerales, adapta el formato antiguo que usaba el modelo como clave, limita plus, normaliza grade y garantiza slot si hay carta. Crea piezas iniciales y reservas por familia desbloqueada. Descarta referencias incompatibles, repetidas o mal colocadas del conjunto. Cuando dos familias reclaman el mismo UID, gana la seleccionada y se anota la transferencia. En perfiles anteriores a v2 completa arma y camisa de conjuntos base vacíos. Elimina escudos incompatibles y recalcula propietarios.
5. initRoster sella version=2. init guarda el resultado después de cargar las imágenes. Las claves históricas permanecen. La normalización posterior a la lectura ocurre fuera del catch inicial. No cubre cualquier JSON arbitrario ni arregla todas las referencias corruptas.

**Cuándo se guarda.** El arranque, recogidas, cambios confirmados de equipo o perfil, sorteos, ascensos, recuperación, salida y resultado llaman a saveInventory. gainCharacterXP y collectLoot marcan unsavedLoot. Las monedas y EXP se consolidan cada diez bajas y al recibir pagehide si siguen pendientes. Una terminación abrupta puede perder el último lote. Ante un error de escritura se desactiva persistent para la sesión y aparece saveWarning. Las opciones musicales manejan sus propios errores silenciosamente.

**Extender el esquema.** Mantener valores por omisión para perfiles anteriores. Para renombrar un ID persistente migrar todas sus referencias antes de validar, incluidas cartas insertadas, reservas y propietarios. Probar carga de un perfil limpio, uno con propiedades ausentes y uno con duplicados. Ejecutar dos veces la normalización y comprobar que no regala otro inicial, consume recursos ni duplica transferencias. Si se añade una versión nueva, actualizar lectura, escritura, respaldo y pruebas de regreso con copia. Evitar guardar Set, Map, funciones o referencias a hero en profile.

## De la baja a la mochila

```text
damageMob → earnExperience → gainCharacterXP
          → collectLoot → rollLoot → rollEquipment
                        → zeny y soul a profile
                        → run.drops → updateDrops → takeDrop
                                               ├─ receive → mochila y Kafra
                                               ├─ storeEquipment → gear[uid]
                                               └─ cards[especie]
```

[rollLoot](../adventure.js) y rollEquipment aceptan una fuente de azar inyectable. Los chequeos son independientes, una baja puede dar varios premios. El factor b se obtiene de regions[mob.route].loot. Vale 1 en Prontera, 1,5 en Payon, 1,7 en Morroc y 1,9 en Geffen.

| Premio | Regla ordinaria | Excepciones |
| --- | --- | --- |
| Zeny | 2 + techo(base del enemigo / 3) | Élite sustituye 2 por 15. Jefe da 180 × etapa. |
| Alma | 15 % | Una unidad por acierto |
| Hierro y ore | 1,6 % × b y 0,35 % × b | Jefe garantiza ore |
| Phracon, Emveretarcon, Elunium | 0,9 %, 0,4 %, 0,35 %, cada una × b | Jefe garantiza Elunium |
| Equipo | 0,3 % × b, selección uniforme de gearSources | Jefe intenta siempre si hay modelos. Fuera de Prontera se crea con grade 1. |
| Carta | 0,03 % de la especie | Misma tirada para jefes |
| Material y recuperación | 6,9 % para misc, 1,6 % para food si existe | Élite y jefe garantizan misc |
| Medallón de autoridad | 0,4 % | Movimiento ×1,25 durante 20 s |
| Poción de concentración | 0,4 % | Intervalo de ataque ×0,90 durante 30 s |
| Poción | 1,2 % | 10 % élite, garantizada en jefe y en la tercera baja |

El líder de cacería garantiza los dos potenciadores y una pieza de su tabla. Los potenciadores se activan en el suelo. Cada nueva copia renueva la duración desde run.time y los dos efectos pueden coexistir. La caducidad en updateSkills recalcula atributos. Steal añade otra tirada de material de la especie con probabilidad de 2 % por rango.

[drops.js](../drops.js) agrega materiales al derrotar un Mimic y también con una probabilidad del 2 % al llevar su carta. Cada caída contiene kind (supply, gear, card), id, n, x, y, icon, name, color, route, boss y at. Se dispersa alrededor del enemigo, con límites de mapa. Tras 0,28 s entra si la distancia es como máximo 63 + 24 × rango aprendido de tf_pickstone. No hay caducidad por tiempo. updateDrops compacta el arreglo y guarda una vez por lote. run.loot contabiliza la aventura para el resumen.

Al cruzar de mapa o vencer, recoverDrops recoge equipo, cartas y materiales soltados por jefes, descarta el resto del suelo y guarda. Derrota y retirada conservan lo recogido. finish actualiza el récord tanto en victoria como derrota. La retirada omite finish. Los cofres de [world.js](../world.js) tienen su propio flujo de entrega.

### Suministros y curación

receive suma todo en la raíz del perfil, con una pila por tipo sin límites de peso ni espacios. Kafra conserva lo almacenado. En ciudad, moveKafraBatch mueve Varios (sin consumibles) o equipo duplicado por modelo y calidad. Conserva al menos una copia y protege conjuntos, equipo inicial, refinado o con ranura. gear[uid].stored oculta la pieza hasta retirarla de Kafra. Ordenar cambia la vista por tipo y nombre durante la sesión.

manageSupply valida ID, entero positivo y existencias. En ciudad permite sell, deposit y withdraw. El retiro descuenta del almacén antes de volver a aplicar receive, así admite entrega parcial. En campo, takeDrop aplica la curación al recoger el objeto. La poción roja recupera 25 % del HP máximo más 3 % por rango de Recolector, la miel recupera 25 HP y 16 SP. Berserk bloquea la curación de HP. Los objetos de recuperación quedan fuera de recoverDrops.

## Equipo, cartas y herrero

Una copia obtenida por storeEquipment recibe el ID de modelo si está disponible o un UID con sufijo. Conserva la procedencia de la caída en origin, que puede ser campo, payon, morroc o geffen. Las piezas antiguas de grado 1 sin procedencia muestran Payon. Para la UI usar gearInfo(p,uid), para leer la ficha usar equipment[item.id]. El inventario permite reservar equipo en ciudad. modifyEquipment → equipBlock → equipGear → refreshOwners → saveGear. Al retirar, eliminar la posición del conjunto y recalcular propietarios. Guardar y refrescar atributos y HUD juntos.

- Las posiciones son weapon, shield, head, body, cloak, feet, ring y ring2. Un accesorio de tipo ring cabe en ambas. Arco, espada a dos manos y lanza excluyen escudo.
- fitsJob permite una pieza sin restricción o con profesión presente en lineage. El UID solo puede pertenecer a una familia. outfit superpone conjuntos. activeGear hace el filtrado final por propietario, compatibilidad y CL, con posibles reemplazos iniciales. Una reserva y el equipo que da estadísticas pueden diferir.
- gearLevel usa run.startCL en campo para el perfil activo. El parámetro level heredado de equipGear no sustituye ese cálculo. plan permite reservar por adelantado. Una subida de CL en combate no activa la reserva hasta la próxima salida.
- pieceStats calcula ATK del arma más 3 por grado y techo(plus × factor) con factores 1, 1,2, 1,6 y 2 por nivel de arma. Armaduras reciben 6 HP por grado, 2 HP por plus y redondeo(2 × plus / 3) DEF. Accesorios quedan fuera de esa mejora.
- gearModifiers suma efectos por pieza y guarda las identidades de cartas en un Set para efectos por presencia y parejas. No deducir que todos los bonos repetidos se anulan. syncSkills aplica los rangos prestados. Insertar mueve una unidad libre a item.card. Retirar hace la operación inversa, conserva la ranura y devuelve la carta.
- gearPrice da cero si la pieza es inicial, tiene carta o aparece en algún conjunto. En otro caso paga 100 + 40 × CL mínimo + 150 × grado + 20 × plus. sellGear elimina la copia. El precio de suministros usa supplies[id].price.

### Refinado vigente

La ventana smithMenu cotiza una copia. El límite es +10 para piezas refinables, sin requisito de CL. smithCost y refineChance calculan la cotización. forge comprueba el límite y saldo. Un intento procesado devuelve true incluso si baja el refinado. Comparar plus antes y después.

| Tipo | Una unidad de | Zeny | Seguro hasta | Éxito posterior en orden hasta +10 |
| --- | --- | ---: | ---: | --- |
| Armadura | elunium | mínimo entre 2000 y 100 × CL de la pieza | +4 | 60, 40, 40, 20, 20, 10 % |
| Arma 1 | phracon | 25 | +7 | 60, 40, 20 % |
| Arma 2 | emveretarcon | 150 | +6 | 60, 40, 20, 20 % |
| Arma 3 | ore | 5000 | +5 | 60, 50, 20, 20, 20 % |
| Arma 4 | ore | 20000 | +4 | 60, 40, 40, 20, 20, 10 % |

El fallo consume el coste. En armas hay una segunda tirada del 20 % de rotura. breakWeapon devuelve la carta, retira la copia de sus conjuntos y la elimina. Las armas iniciales se reponen a +0. forge devuelve broken en ese caso. Los demás fallos restan un nivel. Accesorios sin refinado. Una ranura cuesta 6 iron y 2 ore. buyMineral vende Phracon por 100 y Emveretarcon por 600. craftHat usa hatRecipes para bunny y sporehat. Verificar materiales en mochila, ya que canPay lee campos del perfil y no busca en storage.

## Desbloqueos permanentes

[progression.js](../progression.js) limita possibleJobs a bases pendientes. redeemJob admite un vale o 60 almas. La primera etapa entrega un vale si faltan más bases que vales disponibles. Al completar las bases, cada vale excedente puede convertirse en 28 almas. Los sellos previos siguen vigentes.

[town.js](../town.js) registra jobPeak en progress, comprueba el oficio anterior, máximo de Job y existencias en questState y entrega el sello una sola vez en completeQuest. Se descuenta primero mochila, luego Kafra. Si guildQuests incluye weapon, completeQuest crea una pieza y la reserva en el conjunto del oficio desbloqueado. [Tabla de misiones](REFERENCIA.md#misiones-y-comercio).

awardDraw cobra 28 almas salvo tirada gratuita y añade 50 zeny. Los pesos son materiales 47 %, refinamiento 32 %, profesión 20 % y carta 1 %. Tras cuatro fallos con candidatos, la quinta tirada garantiza profesión. Sin candidatos, ese 20 % pasa a refinamiento. El sorteo gratuito también pasa por awardDraw. revealDraw presenta el resultado. Las mejoras de Renovar, Excluir y Saltar cuestan 60 y luego 120 almas por talento. Sus usos se inicializan de nuevo en cada aventura.
