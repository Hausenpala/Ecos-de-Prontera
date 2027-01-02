# Cuentas y presencia en Prontera

[Manual](../README.md) · [Datos persistentes](DATOS.md) · [Pruebas pendientes](../BACKLOG.md#sprint-10--cuentas-y-presencia)

## Temporada 1

Una única migración en Supabase toma una copia privada de cada cuenta registrada, incluso si aún no hay perfil. Se reinician EXP de CL, inversiones de Kafra, marcas de mapas y pasaporte. Se conservan personajes, clases, equipo, cartas, saldos, álbumes y materiales. Se añaden 2.000 fichas, 30 Oridecon y 30 Elunium por cuenta. Se excluyen invitados y altas posteriores.

Ensayar con `node supabase/temporada.cjs` y el mismo PostgreSQL local que usa pruebas.cjs. La migración se aplica una sola vez tras publicar el cliente. La existencia de la copia impide repetir el abono. La RPC exige una revisión actual y la señal del cliente nuevo para modificar perfiles reiniciados. La señal se descarta antes de guardar. El cliente archiva las colas anteriores por cuenta y carga primero la versión de la nube.

Recuperación administrativa por cuenta desde ecos_private.season_one_backup. Antes de restaurar, respaldar también la revisión actual, conciliar las ganancias posteriores y exigir que su revisión no haya cambiado. Restaurar incrementando la revisión y manteniendo la marca de temporada. Nunca publicar las copias en el repositorio.

## Inicio y salida en 22.1

Al entrar con cuenta o invitado aparecen las notas de versión. Para volver a leerlas en la plaza, usa **Opciones → Novedades**. **Cerrar sesión** y **Salir del juego** regresan al título. Desde el campo se pide confirmar el abandono y se muestra lo que está en riesgo. Salir de una partida en curso conserva solo la parte asegurada. Extraer primero conserva todo lo recogido. Al reabrir o recargar se vuelve al título.

## Cambio de dispositivo

La portada permite entrar, crear una cuenta o jugar con el perfil invitado local. En la plaza, abre **Cuenta (U)** en la barra personal. También puedes entrar desde **Opciones → Cuenta y progreso**. El número indica las conexiones visibles, agrupadas por navegador. Un signo de exclamación avisa de un problema de guardado. Elige una de estas vías.

- **Por archivo**. Pulsa **Descargar copia**, lleva el JSON al otro dispositivo y usa **Abrir archivo** desde el perfil local. Comprueba clase, CL, Zeny, piezas y cartas. **Usar este perfil** guarda primero el anterior en ese navegador. **Copia anterior** permite recuperarlo. Esta copia rota en cada importación. Guarda tus archivos en privado.
- **Por cuenta**. Empieza en el equipo que tiene tu progreso. Elige un usuario o correo y una contraseña de al menos ocho caracteres. Pulsa **Crear cuenta** y comprueba el mensaje de creación y sincronización en Novedades. No se envían correos. Conserva tu contraseña y una copia de respaldo. Si dejaste pendiente el registro del piloto anterior, crea la cuenta una vez con el nuevo sistema. En el primer acceso se copia el perfil de ese dispositivo si la cuenta está vacía. Cuando ya hay progreso se abre el de la cuenta. El invitado local se conserva aparte. Antes de pasar al otro equipo vuelve a Prontera, pulsa **Sincronizar** y verifica la versión. En el otro juego entra con la misma cuenta o pulsa **Sincronizar** si ya estaba abierta.

Se traslada el perfil v2 con sus personajes, experiencia de personaje, mejoras, aspecto, clases, atributos iniciales, misiones, cartas, equipo, materiales, almacén y récords. Una aventura en curso permanece en memoria. El dispositivo conserva su audio, pantalla y disposición de atajos. La sesión de cuenta termina al cerrar o recargar la página. **Cerrar sesión** devuelve al título sin borrar al invitado. El borrado de progreso solo se ofrece al invitado.

## Sincronización y conflictos

El juego comprueba cada cinco segundos si hay cambios sin guardar. Agrupa bajas, monedas y materiales. Equipo, cartas, álbumes, premios y liquidación se guardan de inmediato. Al ocultar la pestaña o salir se intenta completar el guardado y el envío pendiente. Una petición de red puede quedar interrumpida al cerrar el navegador. No se reanuda la posición dentro del mapa.

[saveInventory](../game.js) conserva la ruta local del invitado. Con cuenta, [accounts.js](../accounts.js) guarda primero una copia pendiente por proyecto y usuario en este navegador. Se agrupan escrituras durante 1,5 s en ciudad o 12 s en campo. El cambio de zona, el regreso a la pestaña y la reconexión también intentan sincronizar. Sin red, vuelve a entrar desde el navegador que tiene los cambios. No borres sus datos antes de confirmar la subida. En navegadores con Web Locks se impide abrir dos veces la misma cuenta en pestañas del mismo origen.

Cada escritura envía la revisión leída. La revisión 0 solo permite crear. El servidor modifica una sola fila si coincide la revisión. Una colisión detiene los envíos automáticos. Descarga la copia local antes de elegir **Usar la nube** o **Conservar este dispositivo**. La segunda opción vuelve a comprobar la revisión al guardar. No se suman inventarios ni se fusionan saldos. Si un envío se completó pero se perdió la respuesta puede solicitarse una comparación adicional.

[restoreProfile](../profiles.js) comprueba la versión, identificadores, referencias de equipamiento, saldos y atributos, y normaliza una copia. El archivo contiene solo el perfil, un identificador del juego y la versión del formato. El límite de entrada para archivos es 900 KiB. La base limita el JSON almacenado a 1 MiB. El perfil es editable por el jugador y no acredita resultados para una futura ladder.

## Quién aparece

El apodo se guarda como `publicName` en el perfil. Usa el nombre de cuenta de 3 a 20 caracteres si es compatible. Los correos y nombres incompatibles reciben un nombre de juego generado, sin mostrar ninguna parte del correo. El apodo puede editarse desde **Opciones → Cuenta y progreso → Apodo público**. Se sincroniza como el resto del perfil y no cambia las credenciales. El invitado conserva su seudónimo aleatorio durante la sesión.

La sala pública `ecos-plaza-v1` usa [Presence de Supabase](https://supabase.com/docs/guides/realtime/presence). Al entrar se comunica el apodo y si se está en aventura. La clave de agrupación es aleatoria, local al navegador y se renueva al abrir en otro día. Varias pestañas de ese perfil cuentan una vez, varios dispositivos pueden contar por separado. Se retira la presencia al ocultar la página. El invitado recibe un seudónimo temporal y conserva su partida en este navegador, independiente del seudónimo. No se publica el usuario de acceso, el correo ni el guardado. El contador es orientativo y admite clientes modificados. No usarlo como prueba para clasificaciones.

Si la sala no está disponible, los usuarios con cuenta reciben el recuento anterior por RPC. En este respaldo solo cuentan las cuentas autenticadas con actividad durante los últimos 90 segundos. La pestaña visible informa cada 30 segundos y al cambiar de zona. Cada usuario cuenta una vez y aparece en aventura si al menos una sesión está en campo. Se muestra el apodo de la sesión más reciente. Se admiten 3 a 20 letras, números y guiones. Se muestran hasta 50 apodos. No son identificadores únicos. La respuesta no incluye correos ni identificadores de los demás usuarios. Las entradas vencidas se eliminan con la siguiente llamada de presencia.

## Activación en arenas

`main` y `arenas` comparten [ecos-de-prontera-arenas](https://supabase.com/dashboard/project/yoxdayzrtpkrodnciagb). Los perfiles son reales. Usa cuentas desechables para pruebas.

**Registro**. El navegador normaliza el identificador y obtiene un SHA-256 para formar un identificador interno en `@players.ecos.invalid`. La función `crear-cuenta` utiliza [createUser](https://supabase.com/docs/reference/javascript/auth-admin-createuser) del lado del servidor con `email_confirm` solo para ese identificador interno. El correo escrito sirve de nombre, sin acreditar propiedad de un buzón. La contraseña se gestiona en Auth. El cliente inicia sesión con contraseña y solo anuncia el guardado tras recibir la revisión.

**Permisos**. El asesor de Supabase [advierte sobre las tres funciones con `SECURITY DEFINER`](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable). El permiso de ejecución para cuentas autenticadas es intencional. Las funciones identifican al jugador con `auth.uid()`, fijan `search_path` vacío y limitan la presencia pública a totales y apodos voluntarios. Las tablas privadas tienen RLS sin políticas de acceso directo. Mantener esa separación al modificar las funciones.

### Configurar otro proyecto de pruebas

1. Para reproducir la instalación en otro proyecto, elegir una base aislada.
2. Aplicar una vez la [migración](../supabase/migrations/202612190001_cuentas.sql) en ese proyecto. La Data API debe exponer las funciones del esquema public. Las tablas quedan en ecos_private con RLS y sin acceso directo para anon o authenticated. Las tres [funciones](https://supabase.com/docs/guides/database/functions) usan la identidad de Auth y la presencia distingue dispositivos por [sesión](https://supabase.com/docs/guides/auth/sessions).
3. Habilitar el proveedor de contraseña. Aplicar [el límite de altas](../supabase/migrations/20261222230211_limite_altas_ecos.sql) y desplegar [crear-cuenta](../supabase/functions/crear-cuenta/index.ts) con la [configuración](../supabase/config.toml). Esta función previa al inicio de sesión valida la clave publicable. Solo el servicio consume el límite compartido de 30 solicitudes por minuto y 300 por hora. No requiere SMTP.
4. En [online-config.js](../online-config.js) asignar la URL HTTPS del proyecto sin barra final y su [clave publicable](https://supabase.com/docs/guides/api/api-keys) con prefijo `sb_publishable_`. Mantener fuera del repositorio contraseñas, claves secretas, credenciales de base y service_role. Sin configuración el panel funciona por archivo. El cliente oficial de Supabase 2.121.0 se carga desde [vendor](../vendor/supabase-2.121.0.js) solo al usar la cuenta. [Licencia](../vendor/supabase.LICENSE).
5. Validar dos usuarios reales en dispositivos distintos. Confirmar que un tercero sin sesión no obtiene datos, que una segunda sesión de la misma cuenta no duplica el contador y que la caducidad funciona al cerrar la pestaña. Verificar la entrada y la salida con red intermitente.

## Repetir las pruebas desde el repositorio

| Comando | Alcance |
| --- | --- |
| `node tests.cjs` | Perfil mixto de versiones previas, equipo refinado, CL, materiales, cartas, referencias y formato inválido. |
| `node navegador.cjs --cuentas` | Edge o Chrome temporal, cliente oficial con transporte simulado, importación, copia anterior, privacidad, conflicto, reconexión y tres tamaños. |
| `node supabase/pruebas.cjs` | PostgreSQL en memoria. Requiere @electric-sql/pglite 0.6.4 disponible en Node o la variable ECOS_PGLITE apuntando a su carpeta. Ejecuta el SQL real con identidades y sesiones de prueba. |

Las pruebas locales no envían correos ni modifican proyectos externos. En Supabase se verificaron el alta sin correo, el rechazo de duplicados y la recuperación de progreso en una segunda sesión con una cuenta desechable.

## Compatibilidad entre versiones

Pages reconoce Cross Shield y seis sombreros de la beta. Ante EXP nula se recupera el CL mínimo demostrado por puntos nuevos, con mínimo 1. Las compras antiguas no acreditan CL. La reparación puntual conserva respaldo privado. Se impide subir EXP inválida. Probar con `node aventuras.cjs` y `node supabase/navegador.cjs`. Actualizar los dos lectores antes de compartir nuevos objetos.
