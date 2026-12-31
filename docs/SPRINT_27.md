# Sprint 27 · Armas compartidas y fabricación

[Equipo](EQUIPAMIENTO.md) · [Tabla completa](REFERENCIA.md#equipo) · [Encargos](REFERENCIA.md#misiones-y-comercio) · [Backlog](../BACKLOG.md)

Implementación en `arenas`. La ficha indica la raíz de la rama. Si dice Hunter, también sirve a Sniper. Si dice Archer, incluye las ramas de Hunter, Bard y Dancer. Las bonificaciones, ranuras, calidad y afijo pertenecen a la pieza. La carta sigue al personaje.

## Compatibilidad y fuentes

La referencia es la base pre-Renewal de RateMyServer. El catálogo de este juego conserva sus niveles de personaje, valores, fuentes de botín y profesiones propias.

| Familia | Opciones que conviene probar |
|---|---|
| Swordsman | [Sable](https://ratemyserver.net/index.php?page=item_db&item_id=1126) y escudo, espadón, Battle Axe o [lanza](https://ratemyserver.net/index.php?page=item_db&item_id=1410). [Full Plate](https://ratemyserver.net/index.php?page=item_db&item_id=2316) para ambas ramas. [Cross Shield](https://ratemyserver.net/index.php?page=item_db&item_id=2130) desde Crusader. |
| Thief | Espadas de una mano, hacha, dagas y [Gakkung](https://ratemyserver.net/index.php?page=item_db&item_id=1714). Rogue puede jugar a distancia. Katar y [Daga del asesino](https://ratemyserver.net/index.php?page=item_db&item_id=1232) requieren Assassin. |
| Archer | [Stiletto](https://ratemyserver.net/index.php?page=item_db&item_id=1217) y escudo o arco. Arco élfico y Arco orco se reservan para Hunter, siguiendo el ejemplo de [Luna Bow](https://ratemyserver.net/index.php?page=item_db&item_id=1723). Instrumentos para Bard, látigos para Dancer. |
| Mage | Daga, vara o [Vara del superviviente](https://ratemyserver.net/index.php?page=item_db&item_id=1617). Sage puede usar los dos libros y combinar básicos con Auto Spell. |
| Acolyte | [Maza](https://ratemyserver.net/index.php?page=item_db&item_id=1506) o [báculo](https://ratemyserver.net/index.php?page=item_db&item_id=1607). [Nudillos](https://ratemyserver.net/index.php?page=item_db&item_id=1803) para Monk y Priest. [Bible](https://ratemyserver.net/index.php?page=item_db&item_id=1551) y Grimorio para Priest y Sage. |
| Merchant | Daga, [espada](https://ratemyserver.net/index.php?page=item_db&item_id=1101), maza o [Battle Axe](https://ratemyserver.net/index.php?page=item_db&item_id=1351). Las ramas de Blacksmith y Alchemist conservan la posibilidad de llevar escudo con una mano. |
| Novice | Dagas comunes, Sable inicial, mazas, hacha y Arco largo. Super Novice conserva las varas y la Katana. Huuma y armas de fuego se reservan respectivamente para Ninja y Gunslinger. |

**Adaptaciones.** La herencia de una clase base es completa. Incluye por ejemplo los arcos comunes de Thief al pasar a Assassin y el equipo de Novice al pasar a Ninja o Gunslinger. Se mantiene el acceso anterior de Novice a Gladius y de Super Novice a Katana. La [Manzana del arquero](https://ratemyserver.net/index.php?page=item_db&item_id=2285) excluye solo al Novice inicial. Usar un arma de otra familia no concede sus técnicas.

## Ritmo y distancia

| Arma | Alcance base, px | Intervalo relativo |
|---|---:|---:|
| Daga | 47 | ×0,87 |
| Espada de una mano | 60 | ×1 |
| Espadón y hacha de dos manos | 76 | ×1,16 |
| Lanza | 82 | ×1,13 |
| Katar | 70 | ×0,95 |

La distancia se mide hasta el borde del enemigo. El intervalo multiplica el tiempo entre ataques básicos. Menor implica más ataques. La AGI, los rasgos, los efectos y las maestrías modifican el resultado que aparece en Atributos. Las distancias de los hechizos conservan su propia regla. Vulture’s Eye no aumenta el alcance de la Katana. Los arcos de Thief parten del alcance de Archer. Snake Eyes solo amplía el alcance de armas de fuego. Sharp Shooting exige arco y Sonic Blow requiere daga o katar.

## Taller y recompensas

- **Sombrerería.** Gorro de cachorro para enemigos comunes, Casco de hojas para defensa de área, Sombrero de plumas para frecuencia, Sombrero de mago para ahorro de SP, Turbante de serpiente para veneno cada cinco básicos y Gorra de la guardia para castigar durante la preparación. El taller muestra los requisitos exactos. Cross Shield cae de High Orc y Orc Hero.
- **Afijos.** Feroz mejora básicos a 32 px o menos. Certero mejora el último cuarto del alcance. Austero reduce SP, Tóxico aumenta el daño contra envenenados, Robusto mitiga golpes fuertes y Oportunista premia golpear durante la preparación. Se conservan los afijos antiguos. [Pesos y valores](REFERENCIA.md).
- **Boya.** Cada uno de los seis pedidos paga Zeny y materiales. Recolección entrega plumas o caparazón, Caza da polvo de mariposa o Phracon y Exploración da Elunium o hierro. Cada puesto conserva su propia espera de 30 minutos tras el cobro.

## Implementación y migración

1. Definir el modelo y sus fuentes en `catalog.js` o `armory.js`. `modelAccess` contiene las raíces compartidas. Sin fila específica, se usa `job` o acceso general. `fitsJob` valida, `gearJobs` presenta, `gearTier` determina dónde guardar y `plannedBranches` ofrece las reservas válidas. Mantener una sola raíz por rama.
2. `shareWeapon` mueve el ejemplar de una familia base a otra desde la plaza. El dueño anterior recibe su inicial o una reserva personal protegida. Las reservas avanzadas se retiran antes de transferir. Si una pieza se vuelve más general, las reservas anteriores siguen siendo retirables. La Daga del asesino que llevara Thief se guarda para Assassin solo si está desbloqueado y su espacio está libre. En cualquier otro caso vuelve a la mochila sin perder mejoras.
3. Ajustar alcance e intervalo en `meleeProfiles`. `statsFor` aplica modificadores. Selección de blancos y barrido consumen el mismo alcance efectivo. Comprobar también `weaponNeeded` y los permisos de `disciplines.js`.
4. Para más sombreros, usar los pares SPR/ACT y el BMP local. Ejecutar `node recursos/profesiones.cjs --taller` y repetir con `--verificar`. Registrar coste en `regionalHats` y efectos en `intrinsic`. Actualizar el índice con `node docs/indice.cjs --actualizar`.

## Comprobaciones locales

- `node sprint27.cjs` recorre 37 oficios × 140 modelos, ejecuta 477 ataques básicos y consulta 11.181 requisitos de habilidades según el arma. Valida los préstamos, el guardado, las recetas y el cobro único. `node oficios.cjs` prueba técnicas por separado y `node armory.cjs` contrasta 333 configuraciones.
- `node navegador.cjs --equipo27` prueba Usable, las reservas de Priest y Monk, los préstamos y las vistas previas. Tamaños de 1366 × 768, 390 × 844, 844 × 390 y 320 × 568. Los perfiles son temporales.
- `node evaluar.cjs --inicio --partidas` fija las armas por familia. El criterio anterior de elegir siempre el CL más alto sustituyó el arco de Novice por una maza sin cambiar su inversión en DEX. Ahora conserva el arco. Thief usa Damascus hasta obtener el katar de Assassin.
- Ruta automática de Prontera, semilla 2177, con equipo fijo. Guardianes y MVP derrotados de cuatro posibles por Archer 4, Novice 3, Mage y Merchant 2, Acolyte 1, Swordsman y Thief 0. La simulación sigue una trayectoria fija sin buscar el cuerpo a cuerpo. Contrastar el alcance en una partida manual antes de ajustar daño o vida.

**Prueba personal breve.** Usar el mismo personaje, AGI y objetivo. Acercarse con una Stiletto hasta que golpee, separarse un poco y probar un Sable, luego una Claymore. Comparar el ritmo en Atributos y comprobar que se libera el escudo al volver a una mano.
