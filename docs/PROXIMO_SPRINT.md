# Próximo sprint · Identidad de profesiones y nuevos desafíos

## Estado del piloto

Las reglas de ritmo, formatos, Job y CL aplicadas están en [Aventuras](AVENTURAS.md). Este documento conserva las propuestas originales y el orden de las revisiones de habilidades y de la migración de producción.

[Backlog](../BACKLOG.md) · [Guía de archivos](GUIA_IA.md) · [Catálogo](CATALOGO_HABILIDADES.md) · [Decisiones por técnica](PROPUESTAS_HABILIDADES.md)

En `arenas` ya están activos el primer bloque de Rogue y Stalker, los proyectiles diferenciados, los dos puntos de Kafra por CL, la extracción de torre cada cinco pisos o con Ala de Mosca y el miedo como botín. El sello de acceso está aprobado para el bloque de torre.

## 1. Habilidades primero

Revisar las 321 técnicas de 37 oficios, incluidas las heredadas y las registradas en professions.js. Cruzar [diagnóstico](REVISION_HABILIDADES.md) y [efectos](EFECTOS_RO.md) con el código vigente. Registrar por ID si falta implementación, icono, animación, sonido o diferenciación mecánica. Una pasiva puede funcionar sin efecto propio. Priorizar lo que se confunde al jugar.

| Pasada | Qué distinguir | Alternativas de juego |
|---|---|---|
| Thief, Rogue, Stalker y Assassin | Intimidate en Q, Strips, cuchillo y emboscada. Aplicar el anexo del backlog | Aislar y debilitar a un rival o mantener presión con veneno y básicos |
| Ninja, Gunslinger y Archer | Kunai, shuriken, monedas, balas, flechas y halcón | Perforar filas, preparar trampas o gastar recursos en ráfaga |
| Swordsman y ramas | Lanza arrojada, barrido y escudo | Alcance y posición frente a aguante y contraataque |
| Merchant y ramas | Ácido, carro, homúnculo y explosiones | Control con mascota o químicos encadenados |
| Mage, Wizard y Sage | Separar viaje, impacto, estados y campos persistentes | Control territorial, ecos o gestión de SP |
| Bard, Dancer y ramas | Identificar pulso, área y Tarot en multitudes | Apoyo sostenido o interrupciones puntuales |
| Novice y ramas, Acolyte y ramas | Auditar herencia, curación y lectura de campos | Conservar combos y campos aprobados. Comparar daño, supervivencia y soporte |

Empezar por proyectiles genéricos en skills.js, disciplines.js y effects.js. Verificar el recurso local y el instante del impacto antes de alterar reglas. Usar hojas compactas. Probar teclado y toque, una criatura y una multitud. Una rama especializada puede repetir un patrón si cambia el coste, el blanco o las decisiones de posición.

Añadir a dps.cjs blanco móvil, grupo, curación efectiva sin exceso, tiempo sin SP, daño recibido y exposición. Comparar dos configuraciones por rama con presupuesto equivalente. Repetir High Priest con y sin Lex, contra vivos y no muertos, sobre los MVP actuales. Medir cuánto tiempo puede permanecer quieta dentro de Sanctuary antes de volver a reducir daño.

## 2. Director y decisiones de riesgo

Reutilizar sampleDirector en world.js y las fases de expedition.js. Hoy se alternan 19 s de exploración, 28 de avance y 16 de asedio. Elegir por semilla el perfil de asedio entre especies disponibles. Evitar repetir los dos últimos si hay alternativas. Cambiar los refuerzos nuevos, respetando enemigos estáticos, colisiones, presupuesto de ataques y al menos una salida transitable.

| Asedio | Formación piloto | Respuesta que recompensa |
|---|---|---|
| Estampida | Tanda breve de veloces desde un flanco, con menos cuerpos | Girar para esquivar o frenar el frente |
| Cerco | Dos grupos orbitan en sentidos opuestos con salida visible | Romper un costado antes del cierre |
| Muralla | Pocos resistentes delante y apoyos detrás | Flanquear o concentrar daño |
| Intercepción | Algunos móviles apuntan por delante del rumbo reciente | Cambiar de dirección o abrir paso a tiempo |

Repartir el presupuesto entre velocidad, resistencia y cantidad. Evitar otro asedio durante Infestación, Torre, encierro o jefe. Si el jugador está sobrepasado, reducir refuerzos.

Favorecer la aparición de eventos durante exploración. Si se obtiene uno en un pico, reservar una sola oferta para la bajada de presión, dejando tiempo para completarla. Ignorarla conserva el descanso. Aceptarla cambia ese respiro por riesgo y botín. Mantener el reloj creciente, la permanencia hasta el jefe y unas 3–4 ofertas por tramo. Validar con 10.000 semillas por modo y medir pausas reales, ofertas tardías y picos simultáneos.

## 3. Un piloto por formato

Conciliar la infraestructura de rutas, guardados y victoria de la copia local Ecos de Prontera del sprint 28 con los tres tramos de Survivors. Separar objetivo, transición, extracción y victoria. Las cuatro regiones anteriores conservan su pasaporte. Reutilizar [los enemigos y materiales previstos](RUTAS_POST_GEFFEN.md). Verificar hojas disponibles antes de habilitar cada encuentro.

| Piloto | Progreso y cierre | Qué pone a prueba |
|---|---|---|
| Byalan, revisión de la propuesta de Izlude | Tres pisos por objetivos tras Geffen. Fauna submarina y profundidades pendientes | Guardia frontal, Hydra fija y cargas laterales. No exigir materiales nuevos a clases antiguas |
| Cueva de Payon | Desvío tras Payon. Dos pisos sin cuenta atrás. Buscar la salida, derrotar al guardián y avanzar al piso del jefe final | Navegación, cruces y grupos mixtos de vivos y no muertos. Evitar que quedarse quieto produzca botín ilimitado |
| Sala de MVP del gremio | Tras Geffen. 5 min de cuenta regresiva, dos MVP patrullando sectores separados y grupos locales. Reponer al derrotado lejos del jugador | Aislar un jefe o atraer dos para ganar tiempo. Contar MVP vencidos y cobrar al terminar el reloj sin otorgar victorias regionales repetidas |

Extraer conserva el botín. La muerte afecta únicamente esa expedición. Separar récords por formato. El modo infinito y las clasificaciones siguen en el bloque online.

## 4. CL y Kafra

CL por familia hasta 50. El presupuesto es 2 × CL con 2 puntos iniciales y un máximo de 100. Mantener la curva hasta CL 18, máximo requisito actual del equipo. Después aplicar el 45 % al incremento de EXP acumulada sobre ese umbral.

| Variante | EXP acumulada al tope | Aventuras orientativas |
|---|---:|---:|
| CL 100 y un punto cada dos niveles | 390.970 | 181 |
| CL 50 sin tocar la curva | 110.243 | 51 |
| CL 50 con pendiente reducida tras CL 18 | 58.629 | 28 |

Referencia de 900 segundos acreditados, 1.140 bajas totales, dos guardianes y un MVP, sin recuperación de CL. Son 2.170 EXP por aventura. La actividad real, los jefes y las extracciones cambian el resultado. Contrastar con partidas reales. Comparar inversión ofensiva, utilidad y defensa en dps.cjs. El ensayo de DPS anterior asignaba la mitad de puntos por CL, por lo que hay que repetirlo.

### Migración al publicar en main

La decisión final de [temporada 1](CUENTAS.md#temporada-1) reemplaza el cálculo histórico propuesto debajo. Se acordó una compensación fija por cuenta.

1. Ensayar con copias de perfiles nuevos, antiguos y compartidos, locales y sincronizados. Respaldar la versión previa. No tocar cuentas durante la planificación.
2. Leer la EXP histórica antes de imponer topes. Recalcular CL por familia sin reducir el acceso al equipo. Preservar el excedente en el respaldo. Mantener Base y Job por separado.
3. Reconstruir el coste de rangos por familia con los precios de cada escalón en progression.js. Tratar aparte los perfiles heredados con rangos compartidos. Conciliar devoluciones previas para no multiplicar un mismo pago. Si falta historial, documentar la compensación calculada antes de activarla.
4. En una operación versionada, acreditar las Kafra Coins al saldo de la cuenta, reiniciar los rangos comprados a cero y asignar a cada familia los puntos libres de su CL. Conservar equipo, cartas y desbloqueos.
5. Verificar recarga, reintento, dos dispositivos y restauración de copia antigua. Impedir el doble cobro y las escrituras desde clientes anteriores. Mostrar un resumen único de fichas devueltas y puntos disponibles. Definir redistribución y usos futuros de las monedas antes del despliegue.
