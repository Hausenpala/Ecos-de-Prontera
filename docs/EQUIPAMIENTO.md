# 18.6 · Equipamiento

## Elegir una pieza

- El modelo determina los atributos, el rasgo y las posiciones ocupadas. Un arma a dos manos ocupa también el escudo. En cabeza hay posición superior, media e inferior. Una pieza que ocupa varias posiciones cuenta una vez para atributos y carta. El personaje muestra una sola apariencia de cabeza, con prioridad para la superior.
- El nombre indica la calidad. ◆ identifica el afijo. En piezas nuevas la común no lleva afijo y las otras tres calidades aumentan su potencia. Entre los afijos compatibles se favorece la región de origen (70 % cuando hay candidatos). Las piezas anteriores mantienen sus bonificaciones y afijos históricos.
- El refinado potencia el rasgo del modelo en +4, +7, +9 y +10 (5 %, 10 %, 15 % y 20 % respectivamente). Los accesorios y las posiciones media e inferior quedan fuera de la forja de refinado. La protección consume un sello además del coste del intento y conserva la pieza y su nivel al fallar. Probabilidades de sello por guardián, MVP y rama del 6 %, 18 % y 4 %.

## Ampliación y pruebas

1. Registrar el modelo, la familia, la ocupación, los destinos y el rasgo en `catalog.js` y `armory.js`. Comprobar descripciones, icono, receta y pertenencia a un oficio. Usar `relics.js` para afijos y migración. No volver a sortear una pieza al cargar.
2. Resolver los efectos temporales por ejemplar en `gear-effects.js`. Los golpes secundarios no encadenan activaciones. Revisar límites por categoría, cartas y sustitución de piezas en `equipment.js` y `cards.js`.
3. Ejecutar `node armory.cjs` y `node tests.cjs`. Para comparar versiones usar `node armory.cjs --csv`. Son 189 combinaciones de oficio, configuración y progreso, cada una contra un objetivo y contra cuatro. El daño medido en 30 s sirve para comparar configuraciones. Falta contrastar el objetivo del 10–20 % de aporte secundario con partidas reales.
4. Ejecutar `node navegador.cjs --plaza --cartas --equipo` para probar servicios, mochila, forja y fallo protegido con un perfil temporal. Ejecutar `node navegador.cjs` para recorrer los 16 tramos y verificar la recogida tras el MVP. Regenerar las tablas con `node docs/indice.cjs --actualizar` y comprobar con `node docs/indice.cjs`.
