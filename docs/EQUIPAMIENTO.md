# Mochila y equipo

## 27 · Familias y armas

La ficha indica la clase que habilita la pieza. Sus evoluciones heredan el permiso. Una ficha que dice Hunter permite también Sniper. La búsqueda por clase usa los nombres que muestra la ficha. **Usable** exige oficio, CL, disponibilidad y manos libres ahora. En la plaza, abre **Otros conjuntos y reservas** para mover armas compatibles o retirar una reserva de otra rama. Las cartas siguen al personaje, el refinado y la ranura siguen al objeto.

[Alcance, oficios y fabricación](SPRINT_27.md) · [Tabla de los 140 modelos](REFERENCIA.md#equipo)

## Distribución

| Izquierda | Derecha |
| --- | --- |
| Cabeza alta | Cabeza media |
| Cabeza baja | Armadura |
| Arma | Escudo |
| Capa | Calzado |
| Accesorio I | Accesorio II |

Pulsa una casilla ocupada para inspeccionar la pieza y retirarla. También puedes arrastrarla a la bolsa. El herrero sigue mostrando el equipo puesto. Las piezas de otros personajes y las reservas están en «Otros conjuntos y reservas» en la plaza.

Las alas de Angeling azul y de hada usan la posición media. Las de ángel caído y Uriel usan media y baja. Al cargar una partida anterior se conserva el refinado. Si la cara ya está ocupada, las alas vuelven a la bolsa. Las cartas permanecen asignadas a su posición. Puedes usar una capa o mochila a la vez que las alas.

## Elegir una pieza

- El modelo determina los atributos, el rasgo y las posiciones ocupadas. Un arma a dos manos ocupa también el escudo. En cabeza hay posición superior, media e inferior. Una pieza que ocupa varias posiciones cuenta una vez para atributos y carta. El personaje muestra a la vez las piezas compatibles de cabeza y espalda.
- El nombre indica la calidad. ◆ identifica el afijo. En piezas nuevas la común no lleva afijo y las otras tres calidades aumentan su potencia. Entre los afijos compatibles se favorece la región de origen (70 % cuando hay candidatos). Las piezas anteriores mantienen sus bonificaciones y afijos históricos.
- El refinado potencia el rasgo del modelo en +4, +7, +9 y +10 (5 %, 10 %, 15 % y 20 % respectivamente). Los accesorios y las posiciones media e inferior quedan fuera de la forja de refinado. La protección consume un sello además del coste del intento y conserva la pieza y su nivel al fallar. Probabilidades de sello por guardián, MVP y rama del 6 %, 18 % y 4 %.

## Ajuste de combate

El eco del grimorio y del aro arcano pasa del 35 % al 60 % de ATQ mágico cada cinco lanzamientos. Alcanza al blanco y hasta tres vecinos en un radio de 85 px. Los impactos secundarios no activan otro eco. En el ensayo de cuatro enemigos, los 42 conjuntos Reaper intermedios y avanzados promediaron un 10,3 % de daño secundario, con un rango de 5 a 12,4 %. Son mediciones sintéticas. Los objetivos de tiempos de combate y la experiencia en Clásico y Rush quedan para la prueba del jugador.

## Ampliación y pruebas

1. Registrar el modelo, la familia, la ocupación, los destinos y el rasgo en `catalog.js` y `armory.js`. Comprobar descripciones, icono, receta y pertenencia a un oficio. Usar `relics.js` para afijos y migración. No volver a sortear una pieza al cargar.
2. Resolver los efectos temporales por ejemplar en `gear-effects.js`. Los golpes secundarios no encadenan activaciones. Revisar límites por categoría, cartas y sustitución de piezas en `equipment.js` y `cards.js`.
3. Ejecutar `node armory.cjs` y `node tests.cjs`. Para comparar versiones usar `node armory.cjs --csv`. Son 333 combinaciones de oficio, configuración y progreso, cada una contra un objetivo y contra cuatro. El daño medido en 30 s sirve para comparar configuraciones. Falta contrastar el objetivo del 10–20 % de aporte secundario con partidas reales.
4. Ejecutar `node navegador.cjs --plaza --cartas --equipo` para probar servicios, mochila, forja y fallo protegido con un perfil temporal. Ejecutar `node navegador.cjs` para recorrer los 16 tramos y verificar la recogida tras el MVP. Regenerar las tablas con `node docs/indice.cjs --actualizar` y comprobar con `node docs/indice.cjs`.
