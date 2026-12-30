# Después de Geffen · Diseño 22.1

Propuesta sin activar. Sustituye el borrador de rutas del sprint 22. Mantiene la exploración libre, los eventos opcionales y las reglas de extracción. El jugador debe poder salir con cualquier familia que ya tenga.

## Progresión

Geffen IV → Izlude → Alberta → Aldebaran. Vencer al MVP abre la región siguiente para todos los personajes. Una extracción conserva el botín recogido y deja la ruta pendiente. Cada región tiene tres etapas de seis minutos de exploración en Clásico, más los combates de jefe. Dos guardianes y un MVP. El objetivo obligatorio siempre es sobrevivir y derrotar al jefe. No hay entregas, escoltas, acertijos ni medidores adicionales.

En el primer ajuste medir el peligro en relación con Geffen IV, usando el mismo personaje al mismo nivel y equipo. El primer tramo de Izlude mantiene la presión de Geffen IV con menos enemigos simultáneos al empezar desde nivel bajo. Los primeros 45 segundos presentan una sola amenaza especial. Las etapas restantes mezclan lo aprendido. No aplicar la misma subida de vida a todos los enemigos.

| Región y etapa | Enemigos y decisión durante el combate | Guardián o MVP propuesto |
|---|---|---|
| Izlude I · Bajamar | Marina se acerca en grupos blandos. Vadon gira despacio y protege el frente. Rodear al segundo o despejar la primera línea. | Cornutus se encierra antes de contraatacar. |
| Izlude II · Arrecife | Hydra permanece fija y dispara burbujas espaciadas. Sword Fish carga en línea recta. Elegir por qué costado salir. | Merman alterna una estocada larga con dos cortas. |
| Izlude III · Fosa | Obeaune protege a una sola criatura. Marc aguanta daño físico. Atacar a la protectora o separar al grupo. | Kraken golpea carriles alternos. Entre golpes quedan corredores para llegar al cuerpo. |
| Alberta I · Marisma | Crab aguanta de frente. Alligator espera y acelera al acercarse. Mantener una salida lateral. | Anolian se lanza, falla y tarda en girar. |
| Alberta II · Muelles | Pirate Skeleton fija al jugador mientras el arquero esqueleto dispara flechas desde atrás. Romper la formación. | Penomena lanza una ráfaga en abanico y queda expuesto. |
| Alberta III · Astillero | Whisper entra por los lados con alta evasión y poca vida. Los piratas forman una línea lenta. | Drake intercala disparos con embestidas. Los disparos dejan huecos para acercarse. |
| Aldebaran I · Plaza | Clock protege a un compañero cercano. Rideword intercepta en diagonal y retrocede. Separarlos. | Ancient Mimic castiga caminar en línea recta. |
| Aldebaran II · Talleres | Bathory prepara una maldición breve. Alarm se detiene antes de un golpe de área. Silenciar a una o esquivar al otro. | Owl Duke alterna un ataque radial corto y un cono largo. |
| Aldebaran III · Campanario | Wind Ghost dispara al último lugar ocupado. Alarm bloquea el paso. Cambiar de dirección entre salvas. | Time Holder repite su último golpe una vez con retraso, en el mismo lugar señalado. |

Los nombres de zonas, conductas y rangos de jefe son propuestas para este juego. Se comprobaron pares SPR y ACT en los directorios locales de monstruos. El arquero usa `p_archer_skeleton` y el jefe final `timeholder`. Antes de exportar comprobar direcciones, recortes, escala y memoria. Empezar con Kraken a escala acotada y sin entidades adicionales para los tentáculos.

## Cómo se enfrentan las profesiones actuales

| Familia | Ventaja buscada | Alternativa si falta daño o equipo |
|---|---|---|
| Swordman | Knight abre espacio entre piratas. Crusader aprovecha grupos de muertos vivientes. | Atacar después de una carga. Las ventanas de Kraken y Drake deben admitir un golpe cuerpo a cuerpo y retirada. |
| Thief | Assassin persigue al soporte. Rogue separa a la primera línea y reduce defensa. | Whisper tiene poca vida. Debe poder morir con daño físico sin exigir críticos ni veneno. |
| Archer | Hunter elimina Hydra desde fuera del grupo. Bard y Dancer aprovechan objetivos agrupados. | Rodear a Vadon. Limitar arqueros simultáneos para poder detenerse a atacar. |
| Mage | El viento favorece en arrecifes. Wizard castiga grupos y Sage alterna elementos. | Mezclar blancos neutrales y débiles. Conservar ventanas para un casteo inicial incluso sin DEX alta. |
| Merchant | Blacksmith busca blancos pesados tras sus ataques. Alchemist controla las entradas laterales. | Ningún jefe requiere gastar Zeny, una mascota o una receta concreta. |
| Acolyte | Priest destaca contra piratas y sostiene el combate. Monk concentra golpes tras una apertura. | Los guardianes deben poder vencerse sin depender de daño sagrado ni de una sola ráfaga. |
| Novice | Super Novice alterna ataques y magia. Ninja sale de líneas de tiro. Gunslinger aprovecha pasillos. | Garantizar una salida caminable a velocidad normal, sin alas ni desplazamientos de clase. |

## Profesiones y materiales

Mantener las metas de las clases base, el Job previo y las recetas actuales de [catalog.js](../catalog.js). La apertura de mapas solo regula el acceso a fuentes de materiales. Si los materiales llegaron por una caja, el Job Changer debe aceptarlos. Las rutas nuevas ofrecen fuentes alternativas para desarrollar otros personajes tras superar Geffen.

| Región | Materiales candidatos | Para qué sirven en las recetas actuales |
|---|---|---|
| Izlude | Caparazón endurecido de Vadon o Cornutus y Mucosidad de Marina. | Crusader y Monk usan caparazones. Assassin, Sage y Alchemist usan mucosidad. |
| Alberta | Diente de muerto de Pirate Skeleton y Hierro de restos de equipo en cofres. | El diente apoya Assassin Cross, High Priest y Stalker. El hierro sirve para Blacksmith, Ninja y Gunslinger. |
| Aldebaran | Pluma de Owl Duke y Oridecon ocasional de guardianes. | Pluma para Priest y Sniper. Oridecon para varias ramas renacidas. No confundir Pluma con Pluma de Peco Peco. |

Mantener las fuentes específicas de Morroc y Geffen. Conservar su valor limitando el aporte secundario de materiales antiguos por minuto a menos de lo que entrega la región de origen. Para premiar dificultad, probar una mayor probabilidad de piezas con afijo en los guardianes y reservar objetos propios para una revisión posterior. No añadir recetas, trabajos, cartas ni recompensas a los álbumes sin probar antes la distribución.

## Comprobaciones antes de implementar

- [midgard.js](../midgard.js) presupone cuatro regiones y un jefe en el índice 3. Separar la frontera de rutas del hito de Geffen y calcular el cierre según la cantidad de etapas. Conservar la elección pendiente de Geffen y los cuatro sellos originales de Boya, incluso al conseguir una quinta victoria.
- Revisar duración, amenaza, vida, botín, experiencia y presentación del HUD para tres etapas. Repartir la curva de progreso en 18 minutos. Antes del primer guardián debe existir al menos una elección útil por familia. No exigir llegar al jefe con un renacido.
- Probar cada ruta con una especialización física, una mágica y una de apoyo, y después con las siete familias. Contrastar tiempo para derrotar enemigos resistentes, daño recibido, eficacia de ataques básicos, controles consecutivos y equipo por minuto. Si una familia queda bloqueada, ajustar la mezcla de enemigos o su ventana de ataque antes de tocar todos los trabajos.

## Dungeons · ideas para más adelante

Podrían ser desvíos opcionales de etapas conocidas que expliquen un detalle del mapa. En Izlude, seguir los restos de un barco hasta la bodega. En Alberta, buscar el último manifiesto de Drake. En Aldebaran, descubrir por qué suena una campana con el reloj detenido. Reservar para esas incursiones los objetivos especiales. No se fijan aún requisitos, eventos ni botín.
