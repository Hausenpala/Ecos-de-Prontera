# Sprint 22 · Viajes y encuentros

## Plan y criterios de aceptación

1. Separar la navegación del radar. Mapa del tramo con Tab, pestaña de menús personales bajo el estado y barra de técnicas adaptable. Comprobar teclado, toque y resoluciones pequeñas.
2. Reemplazar las rondas excluyentes por probabilidad acumulativa independiente del render. Medir la distribución en ambos modos y conservar las ofertas hasta el jefe. Revisar botín y plazos.
3. Reducir coste de render de señales y actores, actualizar objetivos de Migración, Infestación, Acolytes y Endless Tower. Verificar limpieza, cantidades y premios.
4. Variar defensa, evasión y vida según especie. Revisar fases del rey y ataques sagrados mediante las fuentes locales y la ficha del juego de referencia.
5. Añadir portada, modo invitado, sincronización y presencia sin publicar guardados. Probar perfiles simulados sin afectar jugadores.
6. Revisar iconos y presentación pendiente. Proponer tres rutas de tres tramos. Ejecutar regresión, navegador y carga, documentar resultados.


## Funcionamiento en arenas

- **Tab** o el botón del radar abre una vista pausada del terreno completo. Reutiliza el fondo del tramo y las copas, marca jugador, encuentros, viajeros, rama, portal, jefe y cofres detectados a 1150 unidades. **T** muestra los objetivos disponibles o acepta uno cerca de su origen. Se conserva el radar y se puede plegar la pestaña bajo Información básica.
- El director hace una tirada por segundo simulado con probabilidad acumulativa (`soft pity`). Cada fallo aumenta la siguiente probabilidad en `0,00026 × (300 / segundos del tramo)²`. El éxito reinicia la racha. Completar una actividad no cambia el reloj. La rama ocupa una de las dos primeras apariciones si hay un sitio apto. Sin límite de ofertas, con un desafío de menú activo a la vez. El refugio aparta temporalmente la región y suspende las tiradas. Al llegar el jefe expiran ofertas, rama y retos en curso.
- El Acolyte aparece por separado una vez, entre el 18 % y el 43 % del tramo. A 96 unidades lanza durante 25 s una bendición (82 %), dos (15 %) o las tres (3 %), sin repetir. Angelus reduce 16 % el daño, Increase AGI añade 15 % de velocidad y Blessing suma 12 % de daño. Se ve la duración en el HUD.
- Infestación pide 50, 100 y 150 bajas en 135 s. Máximo de 32 invasores simultáneos dentro del límite del mapa. Se incorporan hasta cinco cada 150 ms con 32 % de la vida normal y sin botín o EXP individual. Se suspenden los refuerzos ordinarios durante las oleadas. El tiempo disponible nunca supera lo que falta para el jefe.
- Endless Tower usa un radio de 440 y cinco tandas de 4, 7, 10, 13 y 16 en hasta 150 s. Un premio en el suelo por ronda. La última trae Mastering y Porings, Vagabond Wolf y lobos, Ancient Mummy y momias o Kobold Leader y kobolds. El líder no abre el portal regional. Se puede salir del círculo entre rondas y recoger los premios ya ganados.
- Migración envía seis viajeros por rutas guardadas hacia el borde. Interceptar tres en hasta 26 s. El radar indica en turquesa a los que quedan, incluso fuera de su radio.
- Butterfly Wing solo en cofres (3,5 %), eventos de combate o carrera y ramas (4,5 %), o jefes de tramo (35 %). Los eventos que entregan un cofre usan solo la tirada del cofre. Merchant recupera HP y SP por 80 Zeny del viaje. La roja suma 10 % relativo en las bajas normales sin desplazar otros colores ni cambiar cofres o la ayuda de la tercera baja.
- La [portada](CUENTAS.md) conserva el guardado anterior. Title usa la pista 01 al interactuar y respeta silencio. Invitado y cuenta se guardan por separado. Los contadores de presencia son orientativos.

## Combate

[Tabla por especie](REFERENCIA.md#enemigos). Tras escalar por tramo se distinguen presas débiles, enjambres ágiles, cuerpos resistentes, caparazones y resistencia mágica. La pupa conserva el porcentaje de vida al triplicar HP, con DEF 42, MDEF 12 y FLEE 0. Al abrirse usa la ficha de Creamy. Wolf recibe ×4 HP, los guardianes y líderes de rama ×3 y Vagabond Wolf ×4,5. El rey inicia sus secuencias con saltos y descansa hasta 0,52 s entre combos.

[Grand Cross en RateMyServer](https://ratemyserver.net/index.php?page=skill_db&skid=254) y las referencias locales de rAthena (`skill.cpp` y `battle.cpp`) orientan el cruce de 29 celdas, daño sagrado híbrido, casteo base de 3 s y bloqueo posterior de 1 s. Pulsos a 0, 0,32 y 0,64 s, con objetivos recalculados en cada pulso. Para autocast se exigen más de 25 % HP al comenzar. Paga 20 % de HP actual al soltar y 2 % del daño efectivo a enemigos, limitado a 2 % del HP máximo por pulso antes de Faith. Faith reduce ese retroceso 20 % por rango. El coste nunca baja de 1 HP restante.

Holy Cross muestra las dos estrellas. Shield Charge aplica impactos durante el vuelo y Shield Boomerang vuelve al lanzador. Heaven’s Drive reparte espinas desde el suelo. El [catálogo](REFERENCIA.md#revisión-visual-de-habilidades) compara el contenido de los PNG y separa técnicas por patrón para la siguiente revisión. Compartir icono no determina si una habilidad necesita arte nuevo.

## Tres rutas en estudio

Cada ruta dura tres tramos de seis minutos. Solo son conceptos. Falta acordar el orden de desbloqueo, las recompensas y los recursos disponibles.

| Ruta | Primer tramo | Segundo tramo | Tercer tramo |
|---|---|---|---|
| Izlude, arrecife sumergido | Bucear entre bolsas de aire y recuperar tres brújulas | Activar compuertas para desviar corrientes y abrir atajos | Interrumpir el canto de la guardiana apagando los corales que la protegen |
| Alberta, ruta mercante | Elegir entre escoltar carga pesada o varios envíos rápidos | Defender el carro y decidir cuándo parar a reparar | Llevar la carga al muelle mientras el capitán pirata bloquea rutas alternas |
| Aldebaran, torre del reloj | Recuperar engranajes siguiendo las campanadas | Sincronizar dos mecanismos en ventanas de tiempo sucesivas | Invertir el péndulo para exponer al relojero y esquivar sus ataques repetidos |

## Verificación local

Desde la raíz del repositorio, ejecutar `node sprint22.cjs`, `node sprint21.cjs`, `node tests.cjs`, `node navegador.cjs --encuentros`, `node navegador.cjs --cuentas`, `node navegador.cjs --plaza` y `node navegador.cjs`. El control de cuentas y la sala usan datos simulados. Para separar calentamiento, mapa vacío y tres NPC, usar `node navegador.cjs --encuentros --rendimiento --muestra`. Esta última opción comprueba también el acceso desde la portada.

- 10 000 tramos simulados por modo con semilla fija dieron 3,5262 apariciones en 150 s y 3,5038 en 300 s, incluida la rama y sin contar al Acolyte. Se comprobaron cantidades, retirada del minijefe, viajeros, transformación y pulsos.
- Navegador con perfil temporal. 16 tramos, cuenta simulada y disposición de 24 técnicas desde 320 × 568 hasta 1366 × 768, incluido 844 × 390 horizontal.
- RTX 4080 con aceleración. Una muestra aislada midió 30,1 ms al cargar. Con tres NPC y sus señales, p95 de 10,1 ms y 0 de 180 intervalos sobre 25 ms, igual al mapa sin eventos. En prueba separada de 320 enemigos y efectos a 1080p, p95 de trabajo 4,1 ms, con un pico de 240,1 ms en calentamiento. Falta validar en el equipo de trabajo, móviles y con jugadores reales.
