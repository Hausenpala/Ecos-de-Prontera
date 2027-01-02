# Sprint 18 · Tablas de balance

[Volver a Los caminos de Midgard](SPRINT_18.md) · [Catálogo actual](REFERENCIA.md)

Estas tablas contienen los valores iniciales de diseño. Cada fila es una opción independiente. Para crear un afijo, copiar una fila de la tabla C, cambiar el nombre, el origen, la pieza, la condición y sus cuatro valores. Para retirarlo de futuras partidas, quitar su fila y conservar los ejemplares ya encontrados. **El peso es relativo.** Dos opciones de peso 2 y una de peso 1 tienen probabilidades de 40 %, 40 % y 20 %. Al quitar una opción solo se redistribuyen los pesos de su grupo.

## A. Calidad de la pieza

Las cuatro calidades mejoran el ejemplar antes de refinarlo. Se usa la columna que corresponde a la pieza. El nivel de arma, el CL mínimo y la rareza ★ siguen perteneciendo al modelo.

| Calidad | Nombre | Arma · ATQ adicional | Protección · HP adicionales por pieza | Accesorio · SP adicionales |
|---|---|---:|---:|---:|
| I | Común | 0 | 0 | 0 |
| II | Escogida | 1 | 2 | 1 |
| III | Superior | 2 | 4 | 2 |
| IV | Magistral | 3 | 6 | 3 |

El ataque del arma ya contribuye a la magia de varas y grimorios. No añadir MATK por segunda vez. Protección incluye cabeza, cuerpo, escudo, capa y calzado. La calidad máxima conserva los +3 ATQ y +6 HP que hoy pueden aportar las piezas de fuera de Prontera. Las antiguas conservan sus valores sin generar afijos retroactivos.

| Región | Tramos I–II | Tramos III–IV | Minijefe o líder ★ | MVP final |
|---|---|---|---|---|
| Prontera | I | I 80 % · II 20 % | I 50 % · II 50 % | II |
| Payon | I 50 % · II 50 % | II 80 % · III 20 % | II 60 % · III 40 % | III |
| Morroc | II 50 % · III 50 % | III 90 % · IV 10 % | III 70 % · IV 30 % | IV |
| Geffen | III | III 65 % · IV 35 % | III 40 % · IV 60 % | IV · elegir 1 de 2 |

Usar la columna del encuentro cuando sea especial. Las dos primeras son para bajas normales y élites. Si se elige entre dos premios, quedarse con uno. La forja de modelos y el sorteo dan calidad I sin afijo regional. Los cofres de equipo siguen la calidad ordinaria de su tramo, sin afijo. Se mantienen los refines, las ranuras y las cartas.

## B. Aparición y tier del afijo

Únicamente en calzado, capas y accesorios. Los porcentajes se aplican después de conseguir una pieza compatible. Por ejemplo, el 30 % de una pieza de líder ★ con probabilidad de equipo del 40 % no equivale a 30 afijos por 100 líderes. Si todas sus piezas fueran compatibles, serían 12 por 100 antes de cualquier otro premio.

| Fuente | Probabilidad de afijo | Qué determina su tier |
|---|---:|---|
| Común · I–II | 0 % | Sin afijo |
| Común · III–IV | 10 % | Calidad de la pieza |
| Élite · I–II | 10 % | Calidad de la pieza |
| Élite · III–IV | 20 % | Calidad de la pieza |
| Líder ★ o minijefe | 30 % | Calidad de la pieza |
| MVP | 100 % | Calidad de la pieza |
| Marca de destreza pendiente | 100 % | Calidad de la pieza que recibe la marca |

La última fila asegura un afijo en la próxima pieza compatible de un enemigo, incluso en los tramos I–II. Si el MVP ya lo garantiza, se conserva la marca. La marca no genera otra tirada de equipo.

| Calidad de origen | T4 · inicial | T3 · mejorado | T2 · excepcional | T1 · máximo |
|---|---:|---:|---:|---:|
| I | 100 % | 0 % | 0 % | 0 % |
| II | 65 % | 35 % | 0 % | 0 % |
| III | 25 % | 55 % | 20 % | 0 % |
| IV | 0 % | 40 % | 50 % | 10 % |

Primero elegir la propiedad entre las de la región y la pieza según su peso. Después elegir su tier. Un afijo siempre conserva el mismo comportamiento. El tier solo cambia la magnitud indicada. La etiqueta visible combina ambas referencias, por ejemplo «T1 · máximo».

## C. Catálogo editable de afijos

**Una propiedad por pieza.** El origen determina dónde encontrarla. Su efecto funciona en cualquier mapa. «Todas» significa cualquiera de las tres posiciones admitidas. Elegir solo entre filas compatibles. Si desaparece la última opción de una combinación, la pieza conserva su calidad y queda sin afijo. Antes de aprobar un cambio, comprobar que todas las regiones tienen al menos una opción para cada posición.

| Nombre | Origen | Posición | Peso | Estadística y activación | T4 | T3 | T2 | T1 | Límite |
|---|---|---|---:|---|---:|---:|---:|---:|---|
| Del Caminante | Prontera | Todas | 3 | Radio de recogida adicional, en unidades | 6 | 9 | 12 | 15 | Permanente |
| Del Aprendiz | Prontera | Capa y accesorio | 2 | SP recuperados al derrotar 15 enemigos | 1 | 2 | 3 | 4 | Una vez cada 5 s |
| De la Liebre | Prontera | Calzado | 2 | Movimiento tras esquiva limpia, en % | 4 | 6 | 8 | 10 | 2 s · espera 6 s |
| Del Zorro | Payon | Todas | 3 | FLEE tras esquiva limpia, en puntos | 3 | 5 | 7 | 9 | 3 s · espera 6 s |
| Del Sauce | Payon | Capa y accesorio | 2 | SP al completar un lanzamiento con casteo | 1 | 2 | 3 | 4 | Una vez cada 6 s |
| Del Halcón | Payon | Calzado y accesorio | 2 | HIT adicional mientras llevas 3 s sin recibir un golpe enemigo | 2 | 4 | 6 | 8 | Termina al recibir un golpe |
| Del Escorpión | Morroc | Todas | 3 | Daño contra objetivos envenenados, en % | 3 | 5 | 7 | 9 | Solo contra el afectado |
| De la Caravana | Morroc | Calzado y capa | 2 | Daño del siguiente básico tras esquiva limpia, en % | 8 | 12 | 16 | 20 | Caduca en 3 s · espera 5 s |
| Del Espejismo | Morroc | Accesorio | 2 | Crítico del siguiente básico tras esquiva limpia, en puntos porcentuales | 3 | 5 | 7 | 9 | Caduca en 3 s · espera 5 s |
| Del Centinela | Geffen | Todas | 3 | Reducción de daño de élites y jefes, en % | 2 | 3 | 4 | 5 | Sin reducción de daño propio |
| Del Duelista | Geffen | Capa y accesorio | 2 | Daño de habilidad contra el mismo blanco tras 3 básicos consecutivos, en % | 3 | 5 | 7 | 9 | Una habilidad en 4 s · espera 6 s |
| Del Vigía | Geffen | Calzado | 2 | Reducción del intervalo de básicos tras esquiva limpia, en % | 2 | 3 | 4 | 5 | 3 s · espera 8 s |

### Límites entre sistemas

| Estadística | Tope adicional del sprint | Qué se protege |
|---|---|---|
| Efectos repetidos | Solo el tier más fuerte de cada nombre | Dos piezas iguales no duplican el premio. |
| Movimiento temporal | +25 % entre medallón y afijos | Los efectos de clase mantienen sus reglas. |
| Intervalo de básicos | −15 % entre poción y afijos, respetando el mínimo global de 0,20 s | Distinguir intervalo de velocidad de ataque. |
| Daño condicional | +12 % acumulado de afijos sobre una habilidad, +25 % sobre un básico | Evitar multiplicaciones entre afijos. Respetar el máximo actual de crítico de 75 %. |
| Progreso permanente | Sin afijos de EXP, CL, fichas, probabilidad de carta o rareza | La elección de una pieza de combate no sacrifica el progreso de la cuenta. |

**Ejemplo para crear otra propiedad.** «Del Roble» de Payon, capa, peso 1, +2/3/4/5 MDEF durante 3 s tras una esquiva limpia, espera 8 s. Si se incorpora, la capa de Payon tendrá tres opciones con pesos 3, 2 y 1. Esta fila de ejemplo queda fuera de la selección inicial.

## D. Cartas y álbumes

### Old Card Album · una carta común global

| Región de la especie | Probabilidad | Especies elegibles en el catálogo actual |
|---|---:|---:|
| Prontera | 50 % | 7 |
| Payon | 30 % | 7 |
| Morroc | 15 % | 5 |
| Geffen | 5 % | 5 |

| Nivel de la especie en el bestiario | Peso por especie dentro de su región |
|---|---:|
| 1–10 | 5 |
| 11–20 | 3 |
| 21–30 | 2 |
| 31 o más | 1 |

Los pesos de nivel solo compiten dentro de la región seleccionada. Una especie que también ocupa el puesto de minijefe se reserva para el álbum místico. Peco Peco, Sandman, Orc Lady y High Orc tienen ese doble papel. La regla afecta a los álbumes, no a sus caídas directas.

**Distribución resultante con el catálogo actual y sin cartas al máximo.** Dividir el peso individual por la suma regional y multiplicar por la probabilidad de región. Los pesos exactos suman el 100 %. Las cifras mostradas suman 100,003 % por el redondeo a tres decimales.

| Región | Especie | Nivel | Peso | Probabilidad por OCA |
|---|---|---:|---:|---:|
| Prontera | Poring | 1 | 5 | 7,576 % |
| Prontera | Fabre | 2 | 5 | 7,576 % |
| Prontera | Lunatic | 3 | 5 | 7,576 % |
| Prontera | Roda Frog | 5 | 5 | 7,576 % |
| Prontera | Hornet | 8 | 5 | 7,576 % |
| Prontera | Rocker | 9 | 5 | 7,576 % |
| Prontera | Creamy | 16 | 3 | 4,545 % |
| Payon | Willow | 4 | 5 | 7,143 % |
| Payon | Poporing | 14 | 3 | 4,286 % |
| Payon | Zombie | 15 | 3 | 4,286 % |
| Payon | Spore | 16 | 3 | 4,286 % |
| Payon | Smokie | 18 | 3 | 4,286 % |
| Payon | Yoyo | 21 | 2 | 2,857 % |
| Payon | Wolf | 25 | 2 | 2,857 % |
| Morroc | Picky | 3 | 5 | 4,412 % |
| Morroc | Baby Desert Wolf | 9 | 5 | 4,412 % |
| Morroc | Muka | 17 | 3 | 2,647 % |
| Morroc | Scorpion | 24 | 2 | 1,765 % |
| Morroc | Hode | 26 | 2 | 1,765 % |
| Geffen | Orc Baby | 21 | 2 | 1,111 % |
| Geffen | Orc Warrior | 24 | 2 | 1,111 % |
| Geffen | Orc Zombie | 24 | 2 | 1,111 % |
| Geffen | Kobold | 27 | 2 | 1,111 % |
| Geffen | Orc Archer | 39 | 1 | 0,556 % |

### Mystical Card Album · una carta especial global

| Grupo | Probabilidad | Cantidad | Probabilidad individual |
|---|---:|---:|---:|
| Minijefes de tramo | 90 % | 18 | 5 % |
| MVP finales | 10 % | 4 | 2,5 % |

Dentro de cada grupo las especies son equiprobables. Los cuatro líderes ★ y Mimic conservan sus cartas de encuentro directo. En ambos álbumes se excluyen cartas a +100, redistribuyendo dentro del grupo o región. Si se agota un grupo, repartir su probabilidad proporcionalmente entre los que quedan. Con todo al máximo, conservar el álbum cerrado.

### Obtención de álbumes

| Fuente | OCA | Místico | Regla |
|---|---:|---:|---|
| King Poring | 2 % | 0 % | Por victoria |
| Eddga | 4 % | 0 % | Por victoria |
| Phreeoni | 6 % | 0 % | Por victoria |
| Orc Lord | 8 % | 0,5 % | Un único sorteo de álbum, premios excluyentes |
| Primera vuelta de las cuatro regiones | 100 % | 0 % | OCA del pasaporte en lugar del sorteo de álbum de esa primera victoria en Geffen |
| El archivo de Boya | 0 % | 100 % | Una vez por perfil al completar la comisión posterior al pasaporte |
| Gacha de Kafra | 0,10 % | 0 % | El OCA ocupa el premio anterior de carta |
| Caja de campo | 0,04 % | 0 % | El OCA ocupa el premio anterior de carta |

Se mantiene la tirada directa de carta de la criatura. Las probabilidades de álbum no reciben el bono de Botín. Las cifras corresponden a una victoria en cualquiera de los dos modos. Comparar las oportunidades por hora entre Rush y Clásico antes de aumentar las tasas.

## E. Consumibles del campo

### Frecuencia de recuperación de HP

Una sola posibilidad de poción curativa por baja. Elegir después su color. Los porcentajes son finales para esta familia, sin bonificación de Botín. La tercera baja da una roja en lugar del sorteo. Si esa baja es un jefe, prevalece la regla de jefe.

| Fuente | Probabilidad de una poción | Distribución de colores |
|---|---:|---|
| Común corriente | 0,8 % | Según tramo |
| Especie que ya ofrecía roja adicional | 1,2 % en total | Según tramo |
| Élite o líder ★ | 5 % en total | Según tramo |
| Minijefe o MVP | 0 % adicional | Conserva recuperación directa y restauración de SP al vencer |
| Cofre de provisiones | Sin tirada nueva | Conserva su curación existente |

| Grado | Poción | Curación sobre HP máximo | Ataque · nombre | Reducción del intervalo | Medallón de autoridad | Movimiento |
|---|---|---:|---|---:|---|---:|
| 1 | Roja | 5 % | Concentración | 5 % | Bronce | +10 % |
| 2 | Naranja | 8 % | Despertar | 8 % | Plata | +15 % |
| 3 | Amarilla | 11 % | Furia | 10 % | Oro | +20 % |
| 4 | Blanca | 15 % | Furia superior | 12 % | Alado | +25 % |

| Tramo | Grado 1 | Grado 2 | Grado 3 | Grado 4 | Curación media por poción sin Recolector |
|---|---:|---:|---:|---:|---:|
| I | 85 % | 13 % | 2 % | 0 % | 5,51 % |
| II | 75 % | 19 % | 5 % | 1 % | 5,97 % |
| III | 65 % | 23 % | 10 % | 2 % | 6,49 % |
| IV | 55 % | 27 % | 14 % | 4 % | 7,05 % |

La tabla de grados se usa de forma independiente para cada familia. El color de curación indica potencia. Los potenciadores de ataque muestran dos espadas y los medallones un ala con una a cuatro marcas. El grado no depende solo del color.

| Familia | Frecuencia | Duración y convivencia |
|---|---|---|
| Poción de ataque | 0,15 % base por baja ordinaria | 30 s. Menor intervalo significa más básicos. |
| Medallón de autoridad | 0,15 % base por baja ordinaria | 20 s. Mantiene siempre el mismo efecto de movimiento. |
| Líder ★ | Un potenciador de cada familia garantizado | Grado mínimo 2. Si sale grado 1, subir a 2. Sustituye las tiradas normales. |
| Miel | 0,8 % base en especies que ya la entregan | Recupera 5 % de HP y 12 % de SP. Sin grados durante este sprint. |

En las tasas base de ataque, medallón y miel conservar los ajustes actuales de tramo y Botín. La misma familia nunca acumula potencia. Un grado superior reemplaza y reinicia la duración. Uno igual renueva el tiempo. Uno inferior queda en el suelo mientras siga activo el superior y se puede recoger después, hasta cambiar de tramo.

### Ejemplos para leer el balance

- En 1.000 bajas ordinarias de tramo I, sin contar entregas garantizadas, se esperan 8 pociones. Si se recogen todas con suficiente vida perdida, aportan en promedio 44,08 % de una barra completa antes del redondeo. El valor anterior era 12 rojas de 20 %, es decir, 240 %. Es una reducción fuerte y deliberada del botín curativo. No representa la curación total de la partida.
- Con 200 HP máximos, una roja cura 10 HP y una blanca 30 HP. Recolector añade 5 % relativo de curación por rango, hasta +25 %. Con cinco rangos serían 12,5 y 37,5 HP antes de redondear. Redondear una vez al entero más próximo al final. El radio de recogida de Recolector se conserva.
- Con un intervalo de 1 s, Furia superior lo lleva a 0,88 s. Con el Vigía T1 activo, el límite conjunto lo deja en 0,85 s. El mínimo absoluto de 0,20 s se mantiene.
- Si el primer tramo se vuelve demasiado punitivo, probar 1 % en vez de 0,8 % de poción común antes de cambiar daños, vida y regeneración simultáneamente.
