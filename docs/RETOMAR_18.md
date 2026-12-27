# Sprint 18 · Los caminos de Midgard

Implementación en `arenas`, desde `01187aa` y el avance `51d2874`. Queda la [prueba del jugador](../BACKLOG.md#sprint-18--regiones-clases-y-valor-del-botín). Mantener `main` sin cambios hasta su aprobación. Antes de Acolyte se prioriza el [rediseño de monstruos y jefes](PLAN_COMBATE.md), con 18.1 extendido a las oleadas de los 16 tramos. 18.2 implementado en Prontera, pendientes la prueba del jugador y el ajuste de dificultad. Ver [guardianes y tres fases de King Poring](PLAN_COMBATE.md#182--prontera-completa). 18.3 integrado en `arenas`. Probar los cinco eventos y los avisos suavizados. 18.4a integrado en Payon. Pendiente prueba de jugabilidad, Warp y premio final. Seguir con Morroc y luego Geffen en [18.4](PLAN_COMBATE.md#184--regiones-y-recursos).

## Dónde continuar

- [Diseño](../DISENO.md#los-caminos-de-midgard) y [tablas vigentes](REFERENCIA.md#los-caminos-de-midgard). Los originales del jugador siguen fuera de Git en `../Survivors/docs/SPRINT_18.md` y `../Survivors/docs/SPRINT_18_TABLAS.md`.
- `midgard.js` gestiona el pasaporte, la comisión y los álbumes. Al migrar un perfil v2 se abre solo Prontera una vez. Conservar las victorias posteriores, sin deducirlas de los récords.
- El pasaporte limita solo los destinos. `questState` permite cobrar sellos con oficio, Job y materiales de cualquier origen. `possibleJobs` permite Mage desde el inicio. `luckCurve` en `adventure.js` rige el cupo extra por elección y la caída de pociones y miel.
- `relics.js` gestiona calidad, afijos, marcas y premio pendiente. Mantener `grade` del equipo antiguo y `quality` de las piezas nuevas. Orc Lord puede soltar Muffler, Critical Ring y Boots. Si Archer comparte su arco inicial, dispone de un arma de reserva.
- `provisions.js` y `adventure.js` gestionan los consumibles del campo. Q habilidad, F ala, Alt+E mochila y R Warp. La corrección del jugador sustituye la tienda y las cargas iniciales del documento original. `drops.js` dispersa el contenido de los cofres en el mapa.
- Ajustes a evaluar en partida. Escorpión considera 2 s de veneno tras el daño. Las tasas base por baja son 0,06 % para el ala y 0,2 % para la hierba verde. Los cofres de suministros usan 4 % y 20 %, respectivamente.

## Verificación sin iniciar aventuras

Desde la raíz del repositorio, ejecutar `node viajes.cjs` para perfiles ficticios, premios y componentes, `node balance.cjs` para tablas y probabilidades, `node recursos/profesiones.cjs --viaje --verificar` para los nueve iconos y `node docs/indice.cjs` para la referencia. Si cambian las tablas, regenerar con `node docs/indice.cjs --actualizar`.

Quedan sin ejecutar las partidas, la revisión visual y el traslado real entre dispositivos. El jugador se encarga de estas pruebas. Evitar sobrescribir sus documentos locales al sincronizar `Survivors`.
