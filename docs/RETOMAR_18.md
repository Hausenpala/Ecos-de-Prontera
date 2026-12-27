# Sprint 18 · Los caminos de Midgard

Implementación en `arenas`, desde `01187aa` y el avance `51d2874`. Queda la [prueba del jugador](../BACKLOG.md#sprint-18--regiones-clases-y-valor-del-botín). Mantener `main` sin cambios hasta su aprobación. El siguiente sprint previsto es Acolyte.

## Dónde continuar

- [Diseño](../DISENO.md#los-caminos-de-midgard) y [tablas vigentes](REFERENCIA.md#los-caminos-de-midgard). Los originales del jugador siguen fuera de Git en `../Survivors/docs/SPRINT_18.md` y `../Survivors/docs/SPRINT_18_TABLAS.md`.
- `midgard.js` gestiona el pasaporte, la comisión y los álbumes. Al migrar un perfil v2 se abre solo Prontera una vez. Conservar las victorias posteriores, sin deducirlas de los récords.
- `relics.js` gestiona calidad, afijos, marcas y premio pendiente. Mantener `grade` del equipo antiguo y `quality` de las piezas nuevas. Orc Lord puede soltar Muffler, Critical Ring y Boots. Si Archer comparte su arco inicial, dispone de un arma de reserva.
- `provisions.js` y `adventure.js` gestionan la preparación y los controles. Q habilidad, F ala, E provisión, Alt+E mochila y R Warp.
- Ajustes a evaluar en partida. Escorpión considera 2 s de veneno tras el daño. La azul automática usa 320 unidades y la verde deja un margen de 0,5 s.

## Verificación sin iniciar aventuras

Desde la raíz del repositorio, ejecutar `node viajes.cjs` para perfiles ficticios, premios y componentes, `node balance.cjs` para tablas y probabilidades, `node recursos/profesiones.cjs --viaje --verificar` para los diez iconos y `node docs/indice.cjs` para la referencia. Si cambian las tablas, regenerar con `node docs/indice.cjs --actualizar`.

Quedan sin ejecutar las partidas, la revisión visual y el traslado real entre dispositivos. El jugador se encarga de estas pruebas. Evitar sobrescribir sus documentos locales al sincronizar `Survivors`.
