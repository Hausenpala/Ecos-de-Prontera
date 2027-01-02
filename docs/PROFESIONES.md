# Sprint 19 · Profesiones y habilidades

[Procedimiento para añadir una clase](CONTENIDO.md#profesiones) · [Técnicas y efectos](CONTENIDO.md#habilidades)

El catálogo incluye 321 técnicas para 37 etapas. Este sprint reúne los antiguos 19, 20 y 21. Los encargos y sellos se reclaman en el Job Changer. El cambio de oficio ocurre dentro de la aventura y conserva las técnicas aprendidas.

| Familia | Caminos disponibles |
| --- | --- |
| Swordsman | Knight → Lord Knight · Crusader → Paladin |
| Mage | Wizard → High Wizard · Sage → Professor |
| Archer | Hunter → Sniper · Bard → Clown · Dancer → Gypsy |
| Thief | Assassin → Assassin Cross · Rogue → Stalker |
| Merchant | Blacksmith → Whitesmith · Alchemist → Creator |
| Acolyte | Priest → High Priest · Monk → Champion |
| Novice | Super Novice → Expanded Super Novice · Ninja · Gunslinger |

## Para jugar

- Merchant se abre con 150 bajas de Lunatic o Poring y Acolyte con 125 de Poring o Fabre. El contador empieza con la misión disponible. El carro se carga con golpes y bajas. Las monedas de Gunslinger, las esferas de Monk y la concentración de Ninja viven en la aventura. Las técnicas dejan intacto el Zeny de la cuenta.
- Novice recibe First Aid al salir. Basic Skill progresa de 0 a 9 automáticamente. En Job 10 se elige obligatoriamente entre las ramas desbloqueadas. Sin sellos continúa como Novice.
- Super Novice tiene 39 elecciones y cambia a Expanded en Job 40 si está desbloqueado. En K se agrupan las técnicas de las seis primeras clases. Los oficios ordinarios cambian en 15 y 20. Cerrar una oferta anticipada obliga a esperar la siguiente. En el último nivel se puede retomar desde K.
- Las etapas terminales llegan a 30. Las profesiones trascendidas reciben el 92 % de EXP de Job. Expanded, Ninja y Gunslinger conservan el 75 %. Recuperar consume una carga y el punto en curso para restablecer HP y SP al máximo.
- **Clic derecho en la barra** o **Reservar SP** en **K** para apartar el coste de hasta tres automáticas. La primera tiene prioridad. Repite para quitarla. Desactivarla pausa su reserva y conserva el número. El orden de lanzamiento se cambia arrastrando y se mantiene aparte.
- Puedes mantener dos auras. Se pagan cada tres segundos con SP libre. Si cambias el equipo, conservas el rango de las técnicas. Vuelven a funcionar al cumplir su requisito.
- Con **Plagiarism**, elige una técnica de las tres propuestas en **K** para esa aventura. Empieza en rango 1, llega como máximo a 3 y aplica un 80 % de potencia base. Con **Call Homunculus**, cambia entre Amistr, Filir, Vanilmirth y Lif. Con **Divine Overflow**, elige barrera o pulso.
- Para probar, compara un ascenso temprano y otro tardío, cambia el arma de Gunslinger y cruza un portal con un homúnculo o campos activos. Revisa si se entiende cuándo un ataque espera SP, una carga o el arma adecuada.

## Mantenimiento y comprobaciones

[Registro de profesiones](../catalog.js) · [Catálogo adicional](../professions.js) · [Recursos y patrones](../disciplines.js) · [Elecciones y rotación](../skills.js) · [Sprites](../ASSETS.md#cuerpos-y-peinados)

Los identificadores existentes se conservan. Para añadir una etapa, registrar la familia, el antecesor, la firma, el encargo y las armas. Comprobar su apertura de habilidades, requisitos y clips. Las habilidades previas siguen en skills.js. Los patrones compartidos registran las nuevas en el mismo catálogo. Los efectos diferidos guardan el lanzamiento para evitar activar varias veces el equipo con un solo ataque. Moving Guard acorta el aturdimiento durante la recuperación del básico, ya que el personaje carece de un impulso de retroceso general.

Desde la carpeta del juego, con perfiles ficticios y sin abrir el navegador.

- `node oficios.cjs` comprueba registros, iconos, requisitos, rangos 1, 3 y máximo, SP y ejecuciones aisladas. Por defecto simula el tipo de arma necesario y precarga recursos.
- `node oficios.cjs --job=gunslinger --skill=gs_rapid --rank=3 --weapon=revolver --target=king` equipa un arma y mide un lanzamiento en ocho segundos. Omitir `--target=king` usa cinco objetivos. La salida recoge impactos, cobertura, daño, SP, control y tiempo de campos o mejoras. La muestra mide una ejecución aislada. Para evaluar pasivas, rotación, supervivencia y tiempos de derrota hacen falta partidas completas.
- `node tests.cjs`, `node balance.cjs`, `node piloto.cjs`, `node viajes.cjs` y `node armory.cjs` cubren regresiones, viajes y equipo. `node docs/indice.cjs --actualizar` regenera la [referencia](REFERENCIA.md).

Quedan para validación en partida el ritmo de Job, las combinaciones por rama, los recursos visuales en movimiento y los tiempos contra jefes. El apoyo se aplica al propio jugador y a aliados compatibles si existen. Las cuentas conectadas siguen siendo presencia, sin combate cooperativo.
