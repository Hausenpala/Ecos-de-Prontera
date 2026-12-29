# Sprint 20 · Identidad de habilidades y fluidez

## Diseño y referencia

Objetivo del jugador en una horda, reconocer qué se lanzó, desde dónde, cuándo alcanza y cuánto dura. Un mismo reloj de combate gobierna preparación, viaje, impacto y persistencia. El sonido distingue las técnicas incluso fuera del centro. Conservar el daño total al repartirlo en golpes y evitar multiplicar los efectos de equipo.

| Técnica | Decisión para Ecos |
| --- | --- |
| [Fire Bolt](https://ratemyserver.net/index.php?page=skill_db&skid=19), [Cold Bolt](https://ratemyserver.net/index.php?page=skill_db&skid=14) y [Lightning Bolt](https://ratemyserver.net/index.php?page=skill_db&skid=20) | Fuego y hielo descienden por golpe. Mantener el rayo. Dar margen al casteo inicial y separar golpes y audio. |
| [Stone Curse](https://ratemyserver.net/index.php?page=skill_db&skid=16) | Estado de petrificación sin daño ni activaciones ofensivas. Aplicar resistencia de control. |
| [Earth Spike](https://ratemyserver.net/index.php?page=skill_db&skid=90) | Espinas desde el suelo, una por rango. Mantener su acceso actual en Mage. |
| [Fire Ball](https://ratemyserver.net/index.php?page=skill_db&skid=17) y [Napalm Beat](https://ratemyserver.net/index.php?page=skill_db&skid=11) | Bola visible con explosión al llegar. Golpes espectrales breves para Napalm. |
| [Storm Gust](https://ratemyserver.net/index.php?page=skill_db&skid=89) | Usar la referencia Renewal de 4,5 s y diez pulsos cada 0,45 s en una ventisca fija. Separar tiempo de campo, congelación y recarga. |
| [Sonic Blow](https://ratemyserver.net/index.php?page=skill_db&skid=136) | Ocho impactos, sello de la secuencia local y sonido específico. |
| Arqueros | Flechas orientadas, rectilíneas y esquivables para Kobold y Orc Archer. Diferenciar burbujas y flechas de jugador. |

## Orden de trabajo y aceptación

1. Revisar el coste compartido de animación, sonido y casteo. Comparar reposo, jugador, enemigos e invocación con pocos actores. Toad es un caso de reproducción. Medir intervalos y evitar filtros o decodificación repetida. Verificar limpieza en transiciones.
2. Extraer recursos locales y usar los datos de rAthena como referencia de mecánicas. Mantener los archivos de consulta fuera del despliegue.
3. Dar una técnica de firma gratuita al inicio y en cada ascenso, visible incluso si es pasiva. Ampliar la barra tras nueve técnicas con Alt y número y conservar toque y ratón.
4. Añadir «Obtenido» de más reciente a más antiguo en los selectores de objetos. Conservar antigüedad al equipar, mover o refinar. Usar orden estable para guardados sin historial.
5. Comprobar combate, interfaz, rendimiento y guardado antes de integrar en main. Verificar que producción sirve el cambio.

## Revisión de balance

Se revisaron las 198 activas. La preparación de los conjuros conserva un 20 % fijo y acelera el resto con DEX y los bonos. Los combos y las defensas reactivas conservan respuesta inmediata. Los tiempos individuales están en la [referencia](REFERENCIA.md). Se ajustaron la preparación de ataques pesados y la recarga de desarmes, marcas y ataques que cubren muchos blancos. Las minas físicas, Venom Dust y cuatro técnicas musicales ahora recargan como ataques físicos.

- Se corrigió un valor de impactos ausente en doce técnicas de Ninja y Gunslinger. La prueba de oficios exige que las técnicas ofensivas activas hagan daño en una muestra estándar. Auto Counter requiere recibir un golpe y se comprueba por separado.
- Comprobación de rotación de 30 s por etapa a 60 pasos por segundo, Base 45, Job 15, tres ataques disponibles hasta rango 3, firmas heredadas, arma de la rama y un Poring inmóvil a 45 unidades con vida ampliada. Los 37 perfiles causaron daño. Mage pasó el 74 % de los pasos preparando hechizos frente a 57 % de Wizard. Esta muestra aísla los tiempos de las técnicas, sin estimar la dificultad de un mapa o de un MVP.

## Resultado y mantenimiento

- El cliente ya entregaba una firma al comenzar y al ascender. K ahora muestra el nombre, incluso si es pasiva. El ataque básico sigue independiente. Los hechizos iniciales de Mage tienen preparación más larga. Las nuevas filas usan Alt y Mayús con los números. En modo F1–F9 los modificadores usan números para evitar Alt + F4.
- El orden Obtenido usa un contador del perfil para las piezas y la última recepción de cada pila o carta. Los objetos anteriores sin historial quedan después, con desempate por nombre. No se inventan fechas.
- La lista local de efectos en luafiles514 sirve de índice parcial. Se contrastaron skill.cpp y battle.cpp de rAthena para separar reglas de combate y presentación. Las capas myul de sonicblow.str, nieve y remolino de stormgust.str, y la piedra de stonecurse.str se combinan con recortes locales. Color, trayectorias, espina y tiempos están adaptados al juego. No se usa el fantasma de la tormenta. La pose [Hurt del ACT](https://github.com/adsonpleal/ragassets) dura 105 ms cuando un impacto resta HP. No cancela la acción.
- En modo campo se reutiliza una hoja por personaje. Se reemplaza al cambiar de profesión. El círculo usa 32 fases compartidas. Para animaciones futuras evitar alternar atlas completos de miles de píxeles durante el combate. El cambio reduce transferencias al dibujar. Los atlas del salón continúan disponibles para previsualizaciones.
- Prueba local de navegador acelerado en RTX 4080 a 1920 × 1080 con perfil temporal. Reproducir con Mage → Wizard, Toad, ocho escoltas, varias técnicas de área y seis cargas de Prontera con semillas 1–6. Medir 125 cuadros por carga descartando los primeros 11. Antes, cinco recorridos dieron un percentil 95 de 40 ms y los picos se concentraron en salon2. Tras compactar, 10,1 ms en los seis, máximo 10,2 ms en la muestra. No incluye tiempos de carga. La hoja de Wizard midió 1018 × 450.
- Verificar con `node tests.cjs`, `node oficios.cjs`, `node balance.cjs`, `node piloto.cjs`, `node viajes.cjs`, `node armory.cjs` y `node navegador.cjs`. El sonido y las sensaciones de juego requieren evaluación del jugador.
