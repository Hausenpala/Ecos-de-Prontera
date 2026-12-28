# Monstruos, amenazas y jefes

Piloto 18.1 aprobado en Puerta sur y extendido a las oleadas de los 16 tramos en `arenas`. Se adelantaron las composiciones de 18.2. 18.2 implementado en Prontera. El resto de las regiones conserva sus encuentros anteriores. La fuente de los parámetros, composiciones y combos es el manual v2 del jugador `Ragnarok_Survivor_Manual_Roles_Revamp(1).md`. Este plan registra decisiones y criterios de prueba. Las cifras del manual son puntos de partida.

## Decisiones del jugador

- Guardianes por tramo según la sección 7. Sortear al crear la aventura únicamente donde hay dos opciones. Mantener la elección durante el tramo y los cuatro finales fijos.
- Solo los eventos ★ con líderes derrotados cuentan para Thief y la comisión de Boya. Conservar el progreso guardado. Propuesta para Doble: un crédito al completar el evento con ambos líderes derrotados.
- En la categoría de álbum del premio garantizado, 95 % Old Card Album y 5 % Mystical Card Album. Por evento ganado equivalen a 9,5 % y 0,5 %. El álbum se recoge del suelo y se abre después desde la mochila.

## 18.1 · Primer tramo de Prontera

**Pregunta de juego.** ¿Se entiende por qué te alcanzaron y hacia dónde podías escapar? Poring persigue y golpea de cerca, Fabre ocupa camino y Lunatic anticipa el desplazamiento y salta. Una vez anunciado el salto, cambiar de dirección debe servir. Si falla, el enemigo queda expuesto. Mantener los números de equipo, la EXP y la densidad como referencia inicial.

### Implementación para probar

Las 28 especies comunes usan [perfiles de combate](../roles.js), incluidas las élites de oleada. Los guardianes, escoltas, invocaciones y Mimic conservan sus propios patrones. Puerta sur abre con un explorador de cada especie. El primer Lunatic puede saltar y después uno de cada dos recibe esa capacidad. Los porcentajes corresponden a la mezcla inicial.

| Especie | Frecuencia | Ataque | Aviso | Recuperación | Intervalo mínimo entre inicios |
|---|---:|---|---:|---:|---:|
| Poring | 55 % | Contacto ×1 | 0,25 s | 0,35 s | 1,4 s |
| Fabre | 25 % | Rodeo y frente fijo de 120° ×1,2 | 0,28 s | 0,55 s | 1,8 s |
| Lunatic | 20 % | Contacto ×1 | 0,30 s | 0,60 s | 1,8 s |
| Lunatic con salto | Dentro del 20 % | Caída ×1,4 | 0,71 s y 0,28 s de vuelo | 0,90 s | 5 s |

Los saltitos de locomoción son inofensivos. La cruz fija una caída que anticipa hasta 0,4 s de movimiento. El círculo incluye 12 px de margen para los pies. Se comprueban el trayecto y una salida caminable antes del aviso. El salto reserva 2 de 3 unidades y el contacto es individual. Durante el jefe se suspenden nuevos saltos. La esquiva de Destreza cuenta al salir caminando del salto anunciado. El cambio de color de Eclipse en Senda del trébol es visual y mantiene su sorteo.

Fabre elige un costado, anticipa la carrera y cierra la curva cerca del jugador. Ante un obstáculo sigue la ruta transitable. Lunatic conserva el área de impacto con menos relleno y sin destello final. Poring conserva su golpe.

En [patrones.js](../patrones.js), las cargas y los disparos barren el segmento de cada cuadro. Los apoyos verdes aceleran ataques o curan a un aliado común. La ralentización leve del 15 % cede ante la fuerte. Un 30 % de Poporings intenta dejar veneno al morir si hay permiso y salida. Los charcos comparten un intervalo de 0,87 s. Los especiales de oleada respetan el presupuesto de 3/4/5/6 y ceden el turno al jefe.

- `node piloto.cjs` comprueba perfiles, tiempos, alcance, impactos, interrupciones, permisos y recortes sobre datos aislados. `node geografia.cjs` verifica la navegación y los obstáculos en mapas generados.
- La prueba de juego queda a cargo del jugador. Comprobar que cruzar por detrás de Fabre evita el golpe, que el aviso de salto se lee bajo efectos y que hay escapatoria junto al río. Comparar ritmo de Job y fluidez.
- Opcionalmente, pegar [medir-roles.js](../recursos/medir-roles.js) en la consola durante cualquier tramo. Tras 30 s activos o al salir se informa de inicios, saltos, cancelaciones, intentos bloqueados, impactos potenciales, repeticiones, coste máximo al iniciar ataques de oleada, intervalos de cuadro y memoria JS si está disponible. La página no carga el medidor. Aún no hay mediciones de partida.

### Criterios para ampliar el motor

1. Separar especie, rol y tipo de encuentro. Una misma especie puede ser común, escolta, élite o guardián sin cambiar de ID, bestiario ni carta. Usar los doce roles del manual como plantillas. Hornet es un interceptador con carga recta y los flanqueadores son variantes de movimiento. Registrar velocidad, geometría, tiempos, daño, elemento, número de impactos, coste y escolta en cada perfil.
2. En [enemies.js](../enemies.js) sustituir gradualmente el turno global de lanzamiento por permisos simultáneos. Cada ataque pasa por posicionamiento, aviso, ejecución y recuperación. Fijar destino al empezar el aviso. Resolver una sola vez por ejecución salvo pulsos previstos. Los golpes básicos tienen turno individual y desfase inicial de 0–1 s. Mientras se espera permiso se puede caminar y golpear de cerca.
3. Usar una velocidad base estable como referencia, sin escalar con el equipo del jugador. Definir un radio físico de los pies coherente con [navigation.js](../navigation.js). Hoy la comprobación de peligro usa un punto. Compartir geometría entre dibujo, colisión, esquiva de Destreza y aterrizaje del ala. En círculos dar al menos (radio + radio del jugador) / velocidad base + 0,25 s. Si la única salida acaba en un árbol, río, borde u otra amenaza, cambiar la orientación, retrasar o cancelar antes de anunciar.
4. Reservar 3/4/5/6 unidades simultáneas en Prontera/Payon/Morroc/Geffen, desde el aviso hasta desaparecer. Una carga vale 2, un proyectil individual, zona o aura vale 1 y un combo mayor reserva 3. Sus subataques usan esa reserva, respetando los topes físicos de la sección 2. Evitar que un combo espere indefinidamente. Antes de iniciarlo, dejar terminar especiales activos y restringir los nuevos. Los avisos ya dibujados mantienen su promesa.
5. En [game.js](../game.js) separar el relleno de suelo y el contorno de peligro. Dibujar el contorno por encima de los efectos aliados. Conservar las animaciones de los enemigos. Las zonas solapadas comparten intervalo de daño y prevalece la ralentización o aura más fuerte. Al morir, cancelar el ataque y liberar permisos. Los charcos de muerte de Poporing y Poison Spore son efectos independientes con aviso, permiso y caducidad propios.

Desde el primer piloto, contar permisos, impactos por ejecución, ataques descartados, tiempos de cuadro y memoria en herramientas locales separadas de la versión jugable. Comprobar interrupciones, congelación, muerte durante el aviso y cambios de tramo. Un enemigo reutilizado fuera de cámara no puede estar ejecutando un ataque. Con hasta 400 enemigos, evaluar rutas de escape solo para ataques candidatos y usar las celdas de proximidad para buscar aliados. Evitar recorrer toda la horda por cada enemigo en cada cuadro.

## 18.2 · Prontera completa

Las listas de [oleadas.js](../oleadas.js) ya cubren los ocho comunes de Prontera y los disponibles en las demás regiones. Las ventanas de 30 s alternan énfasis sin sustituir enemigos vivos. Desde el tramo II se sortea un 80 % local y un 20 % de las tablas previas de la región. Al integrar especies en 18.4, actualizar esos pesos provisionales sin alterar las cartas ni los botines de guardián.

| Región | I | II | III | IV |
| --- | --- | --- | --- | --- |
| Prontera | Toad / Mastering | Eclipse / Dragon Fly | Angeling / Deviling | King Poring |
| Payon | Vagabond Wolf | Choco | Cat O’ Nine Tail | Eddga |
| Morroc | Desert Wolf élite | Maya | Ancient Mummy / Scorpion King | Phreeoni |
| Geffen | Kobold Leader | High Orc élite | Orc Hero | Orc Lord |

Las cuatro regiones están activas en `arenas`. Los básicos conservan alcance, animación y tiempos sin indicadores de suelo en los 16 tramos.

Los ocho perfiles de Prontera ya funcionan en oleadas. Roda Frog dispara una burbuja, Rocker acelera aliados, Creamy se reposiciona, Hornet continúa de largo al fallar y Poporing puede dejar veneno. Cada tramo enseña a responder a una combinación distinta. Los seis guardianes tienen dos barras, una pausa de 0,4 s entre técnicas y una recuperación de 1,7 s después del combo.

| Tramo | Primer candidato | Segundo candidato |
|---|---|---|
| I | Toad deja charcos en los flancos y anticipa la salida con un salto. | Mastering invoca y absorbe Porings. Recupera hasta el 3 % de su barra y potencia el salto. |
| II | Eclipse enlaza dos saltos laterales y uno predictivo. | Dragon Fly atraviesa la formación con un picado tras las pasadas paralelas. |
| III | Angeling combina anillo y cruz. Sus escoltas con + pueden curarlo. | Deviling cierra los laterales y dispara en espiral dejando huecos. |

King Poring conserva su vida total en una barra. Al 65 % y 30 % se protege 0,5 s, limpia sus ataques y cambia de repertorio. Solo su derrota final concede el premio.

1. **Rebote real.** Saltos, ondas con abertura, Porings y salva de gelatina.
2. **Banquete real.** Durante 3,2 s el autoataque prioriza hasta tres Porings con ◆ dentro de alcance. Cada superviviente suma 0,12 al factor del siguiente salto, de 1,40 hasta 1,76.
3. **Furia real.** Tres saltos seguidos, ondas consecutivas y gelatina que ralentiza. Tras cada combo queda 2 s expuesto.

Pendiente de la prueba del jugador en Clásico y Rush. Mantener los tiempos de referencia de 18.5 hasta medir las partidas.

## 18.3 · Dead Branch y objetivos

Implementado en [ramas.js](../ramas.js). Una ★ por tramo. Acercarse durante 1 s confirma la activación. Mostrar objetivo y progreso. El reloj continúa. En Clásico, activar entre 45 y 200 s y cerrar al segundo 250. En Rush, cada tramo dura 150 s. Activar entre 22,5 y 85 s y cerrar al 125 para reservar hasta 40 s de evento y 25 s libres antes del guardián. Mantener tiempos de aviso y movimiento.

- Pesos iniciales de élite, horda, doble, portales y tesoro: 35, 25, 15, 15 y 8. Normalizar sobre 98 mientras Bloody Branch esté pendiente. Excluir al guardián sorteado y cualquier combinación incompatible. Si no queda variante válida, redistribuir su peso.
- La horda usa tres oleadas. Doble alterna ataques mayores. Cada portal admite seis invocaciones vivas como máximo. Tesoro da 25 s para perseguir. Limitar escoltas e invocaciones dentro del presupuesto de población. Evitar recompensas repetidas de invocaciones, créditos por desaparición y pagos dobles al resolver.
- Un premio principal por éxito, con 35 % equipo, 25 % refinamiento, 20 % material de misión local, 10 % álbum y 10 % EXP o consumibles. Preservar el botín físico de [drops.js](../drops.js). Una rama nunca abre destinos. Al terminar o abandonar, retirar unidades, peligros y objetivos del evento sin borrar lo ya ganado.
- Los portales usan el recurso de casteo y son objetivos de básicos, áreas y habilidades. Los ataques de prioridad conservan sus excepciones. El tesoro emplea un Poring con cambio de tono en Prontera y Mimic en otras regiones. Suelta monedas al huir. Los materiales se eligen entre los pedidos de oficio y los recursos de la región. El último 10 % entrega consumibles.
- Morroc usa Andre para la horda y sortea la élite entre Desert Wolf, Ancient Mummy y Scorpion King. Geffen usa Kobold Archer en la dupla. Doble concede un único crédito tras ambas bajas. Los cinco tipos se cierran a los 40 s como máximo, el tesoro a los 25 s. Los miembros de la rama no entregan botín ordinario.

## 18.4 · Regiones y recursos

**Payon implementado en 18.4a.** Vagabond Wolf llama lobos que flanquean antes de la carga. Choco sana a un Yoyo y recupera hasta 2 % con apoyo cercano. Cat O’ Nine Tail enlaza apariciones, línea fija y Mammonite. Eddga usa garras y salto, dos focos de fuego con embestida y una secuencia final con 2,4 s de recuperación. Probar el Warp, los pasos entre incendios y la entrega única al vencer.

Se reutilizan los recursos locales. Savage, Poison Spore, Elder Willow y Bigfoot pasan a oleadas con vida y EXP estimadas para comunes. Los álbumes conservan sus grupos históricos. El primer tramo conserva la mezcla de Willow, Zombie y Spore. En el tercero aparecen los cuatro perfiles nuevos con Wolf.

**Morroc implementado en 18.4b.** Los huevos eclosionan en Andre sin otorgar bajas. Vitata cura a la colonia. Desert Wolf encadena saltos, Maya llama hormigas y el tercer guardián se fija por semilla. Phreeoni alterna lengua, cráter, zonas de arena y curación interrumpible. Probar los cuatro tramos, el Warp, la interrupción y el premio único.

**Geffen implementado en 18.4c.** Kobold Leader coordina flancos y High Orc enlaza escudo, carga y contraataque. Orc Hero propone un duelo. Orc Lord depende de sus arqueros para ampliar Cold Bolt. Validar los huecos, el cambio de fase y la elección de botín.

Criterio de integración por región. Payon combina ocultación, control y curación. Eddga debe dejar un corredor entre los focos de fuego. Morroc introduce colonia, emboscadas y ruinas. Phreeoni permite interrumpir la curación. Geffen diferencia el duelo con Orc Hero del ejército de Orc Lord. Usar las composiciones y secuencias de las secciones 4–10. En cada región, antes de ampliar el catálogo de la siguiente, validar los cuatro tramos, el Warp y que el MVP entregue el progreso y los premios una sola vez.

Inventario preliminar en `sprite/Monstruos y Pjs`. De 25 claves nuevas de Morroc y Geffen, 21 tienen par SPR/ACT homónimo. Dos candidatos usan nombres distintos, `piere` y `steel_chocho`. Morroc usa `mutant_verit` para Verit y una variante de `scorpion` para Scorpion King. Validar visualmente escala, pies, direcciones, ataque y caída antes de aceptar cualquier equivalencia. Para el Poring dorado revisar la paleta de su familia. Poison Toad tiene par propio. Conciliar la clave de Elder Willow con `elder_wilow` en los guardados. Evitar dibujos de sustitución.

Registrar datos locales, recompensas, cartas y sprites por especie. Marcar las estadísticas adaptadas como estimaciones. Desacoplar los grupos de álbumes del listado de guardianes para que cambiar a Bigfoot, Golem o High Orc de función no altere las cartas por accidente. Revisar materiales de sellos, encargos, cacerías, descubrimientos y partidas anteriores. Cargar solo las hojas necesarias para cada región.

## 18.5 · Criterios de balance

Comparar mismos perfiles y semillas contra la referencia. Ajustar vida con el daño efectivo medido por segundo y el tiempo objetivo, sin adaptarla al equipo que lleva cada jugador. El progreso debe seguir acortando peleas. Registrar tiempo total y atacable, daño por habilidad, SP, impactos, recuperaciones, causa de muerte y rendimiento con hordas. Usar el daño normal ya mitigado como referencia sin descontar la defensa dos veces.

| Encuentro | Tiempo de referencia | Daño de ataque mayor sobre HP de referencia |
| --- | --- | --- |
| Élite | 15–30 s | 8–15 % |
| Guardián | 30–50 s | 12–20 % |
| Final | 45–90 s | 15–25 % |

King Poring tiene objetivos propios según avance: 75–100 s inicial, 45–65 s con equipo básico, 25–45 s en tercera profesión y 10–20 s en farmeo avanzado. Revisar melee y distancia, Clásico y Rush, Job 20 de Knight, EXP de Kafra y acumulación de premios. Las partidas y la aprobación de dificultad quedan para el jugador.

## Equipo y hechizos para después

Propuesta, sin cambiar el botín durante el rediseño. Usar el nombre para la calidad y una línea separada con ◆ y el efecto para el afijo especial. Permitir filtrar por afijo y comparar valores finales, también al elegir en Geffen. Sin texto sobre cómo se calcula la calidad. Un nombre como «Pendiente magistral de sabio» se entiende aunque no lleve un afijo especial.

Ensayo inicial para piezas con atributos: repartir un máximo de dos puntos adicionales entre sus atributos originales. Superior añade uno, magistral dos. Con varios atributos, el segundo punto mejora otro atributo. Para valores grandes como ATQ, HP o SP, probar 0/5/10/15 % sobre la base del modelo redondeando una vez. Escogida conserva una mejora secundaria pequeña si el valor se redondea a cero. Sustituir el bono fijo previo, preservar la utilidad de modelos sin atributos y evitar multiplicar cartas, refino, afijos, críticos o porcentajes. Mantener probabilidades de caída. Comparar un conjunto completo contra otro idéntico común y revisar los saltos por decena antes de aprobar.

Ejemplo para el pendiente de +2 INT: común +2 INT, escogido +2 INT y +1 SP como desempate, superior +3 INT, magistral +4 INT. Si se conserva el SP de desempate en las dos calidades mayores, mantenerlo en +1. Probar un límite inicial del 10 % de aumento de daño sostenido entre conjuntos completos de igual modelo, refino, cartas y afijos, comprobando también la supervivencia. Si se supera, reducir antes el presupuesto de atributos que la frecuencia del botín.

Revisar luego los sprites de hechizos, la postura de casteo y el círculo sobre la unidad o sobre el punto de suelo fijado, según la habilidad. Conservar la prioridad visual del peligro.
