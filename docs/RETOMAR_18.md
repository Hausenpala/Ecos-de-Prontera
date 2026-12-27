# Sprint 18 · Punto de reanudación

**Estado parcial en `arenas`.** Partimos de `01187aa`. Continuar aquí antes de iniciar el sprint 19. No publicar en main. El jugador se reserva las pruebas de jugabilidad.

## Primero

1. Trabajar en la copia `Ecos de Prontera`, rama `arenas`. Leer íntegros `../Survivors/docs/SPRINT_18.md` y `../Survivors/docs/SPRINT_18_TABLAS.md`. Son los originales locales del usuario, fuera de Git. Sus decisiones sustituyen las propuestas anteriores del backlog. Conservar además `SPRINT_17.md` y los cambios ajenos en `navegador.cjs`, `rendimiento.cjs` y `supabase/.temp/`.
2. Revisar `git diff 01187aa..HEAD --stat`. Los módulos nuevos ya están incluidos en `index.html`. El perfil sigue en v2. En la primera carga solo queda abierta Prontera, incluso para veteranos. Conservar todo lo conseguido y persistir victorias posteriores. No inferirlas de récords. Usar perfiles ficticios para comprobar datos, sin cargar el perfil real.
3. La copia de juego `Survivors` queda deliberadamente en 01187aa durante esta pausa para evitar activar la migración a medias. Al terminar el sprint, comprobar cambios locales y sincronizar por avance rápido de `arenas` conservando los tres documentos locales.

## Trabajo ya escrito, pendiente de validar

- `midgard.js` gestiona el pasaporte compartido, puertas por profesión, álbumes globales, título, comisión y premios. Conectado a Ur y al resumen en `menus.js`, a Boya en `town.js`, a Cartas en `cards.js` y al sorteo e inicio de perfil en `progression.js`. `world.js` limita las tres cacerías de la expedición a líderes de regiones abiertas.
- `relics.js` contiene probabilidades, doce afijos, calidad por encuentro, elección en Geffen, marcas y activaciones. `equipment.js`, `inventory.js`, `drops.js`, `game.js`, `skills.js` y `enemies.js` integran guardado, equipo compartido, pelea y avisos. La calidad nueva es `quality` de 1 a 4. Conservar los valores antiguos de `grade` y el SP previo de los accesorios.
- `provisions.js` y `adventure.js` contienen grados, curación, potenciadores, provisiones, ala y controles. `travel.css` contiene las vistas nuevas. Q habilidad, F ala, E provisión, Alt+E mochila, R Warp. Hay diez iconos extraídos de los recursos del jugador con `node recursos/profesiones.cjs --viaje`.

## Pendientes por orden

1. Revisar integridad del guardado. Probar con datos ficticios migración idempotente, importación y formato de cuentas, victorias en ambos modos, comisión única, premio de Geffen pendiente al recargar y cartas +100. Verificar que reintento, derrota y retirada respeten las reglas. En `awardDraw` contemplar llamadas de herramientas sin `run` al calcular la calidad de caja gratuita.
2. **Orc Lord aún no ofrece capas, accesorios ni calzado.** Incorporar una opción compatible de Geffen a `extraDrops.orc_lord` de `catalog.js` y verificar las dos opciones distintas, una universal o de la familia. Revisar transferencia de Arco largo y Stiletto con reposición de arma inicial, comparación de ambos accesorios y aviso de carta inactiva. Mejorar la presentación de calidad y afijo en la lista y el informe.
3. Revisar esquiva limpia por aviso, desplazamiento forzado, Play Dead, ala, cambios de mapa, marca sobrante y tope de una. Revisar Veneno, Duelista y bonificaciones al cambiar piezas. El prototipo considera al objetivo envenenado 2 s tras daño de veneno y usa 320 unidades para la azul automática y medio segundo de margen para verde. Son decisiones provisionales. Verificar que la tercera baja sustituya la tirada y que no se consuman objetos sin efecto.
4. Revisar estados de UI en móvil y escritorio, especialmente selección de ruta cerrada, botones táctiles, confirmación de premio, descripción del sello de Lord Knight y resumen de la comisión. Quitar el botón de cierre inoperante del premio obligatorio. Revisar contraste del sello violeta y señales de grado. Mantener textos breves y evitar anticipar jefes.
5. Actualizar `tests.cjs` y `balance.cjs`. Todavía esperan Novice en gacha, regiones abiertas, carta directa, grados binarios, cacerías por tramo y curación antigua. Ajustar perfiles de prueba, no debilitar restricciones reales. Añadir verificaciones aisladas de tablas, límites y migración. Importar `require('./tests.cjs')` carga los datos sin jugar. El usuario prueba las partidas. No lanzar simulaciones de juego ni herramientas de navegador sin que las solicite.
6. Actualizar `DISENO.md`, `README.md`, `ASSETS.md`, `docs/DATOS.md`, economía, controles y tabla de recompensas. Regenerar `node docs/indice.cjs --actualizar` y comprobar `node docs/indice.cjs`. Cerrar los puntos del backlog solo al verificarlos. Dejar dificultad superior, transferir afijos, conjuntos y oficios nuevos para más adelante.

## Comprobaciones realizadas antes de pausar

Sintaxis de los JS y CJS modificados y reproducción de los diez iconos con `node recursos/profesiones.cjs --viaje --verificar`. Carga de módulos, ida y vuelta de un perfil nuevo en memoria y suma de pesos regionales del OCA (33, 21, 17 y 9). Faltan las verificaciones integrales. No se ejecutaron partidas del sprint 18.
