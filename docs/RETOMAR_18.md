# Sprint 18 · Los caminos de Midgard

18.4a Payon publicado en `main` (`e651007`). 18.4b Morroc en `arenas`. Queda la [prueba del jugador](../BACKLOG.md) en los cuatro tramos de Morroc, incluido Warp, curación y premio final. Seguir con Geffen en [18.4c](PLAN_COMBATE.md#184--regiones-y-recursos) y después balance en 18.5. Mantener `main` en Payon hasta nueva aprobación.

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
