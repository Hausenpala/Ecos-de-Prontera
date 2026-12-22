# Cuentas y presencia en Prontera

[Manual](../README.md) · [Datos persistentes](DATOS.md) · [Pruebas pendientes](../BACKLOG.md#sprint-10--cuentas-y-presencia)

## Cambio de dispositivo

Abre **Opciones → Cuenta y progreso** en la plaza. Elige una de estas vías.

- **Por archivo**. Pulsa **Descargar copia**, lleva el JSON al otro dispositivo y usa **Abrir archivo** desde el perfil local. Comprueba clase, CL, Zeny, piezas y cartas. **Usar este perfil** guarda primero el anterior en ese navegador. **Copia anterior** permite recuperarlo. Esta copia rota en cada importación. Guarda tus archivos en privado.
- **Por cuenta**, cuando el servicio esté conectado. Empieza en el equipo que tiene tu progreso. Crea la cuenta y confirma el correo si se solicita. En el primer acceso se copia el perfil de ese dispositivo si la cuenta está vacía. Cuando ya hay progreso se abre el de la cuenta. El invitado local se conserva aparte. Antes de pasar al otro equipo vuelve a Prontera, pulsa **Sincronizar** y verifica la versión. En el otro juego entra con la misma cuenta o pulsa **Sincronizar** si ya estaba abierta.

Se traslada el perfil v2 con sus personajes, experiencia de personaje, mejoras, aspecto, clases, atributos iniciales, misiones, cartas, equipo, materiales, almacén y récords. Una aventura en curso permanece en memoria. El dispositivo conserva su audio, pantalla y disposición de atajos. La sesión de cuenta termina al cerrar o recargar la página. **Cerrar sesión** vuelve al invitado sin borrar su partida. El borrado de progreso solo se ofrece al invitado.

## Sincronización y conflictos

[saveInventory](../game.js) conserva la ruta local del invitado. Con cuenta, [accounts.js](../accounts.js) guarda primero una copia pendiente por proyecto y usuario en este navegador. Se agrupan escrituras durante 1,5 s en ciudad o 12 s en campo. El cambio de zona, el regreso a la pestaña y la reconexión también intentan sincronizar. Sin red, vuelve a entrar desde el navegador que tiene los cambios. No borres sus datos antes de confirmar la subida. En navegadores con Web Locks se impide abrir dos veces la misma cuenta en pestañas del mismo origen.

Cada escritura envía la revisión leída. La revisión 0 solo permite crear. El servidor modifica una sola fila si coincide la revisión. Una colisión detiene los envíos automáticos. Descarga la copia local antes de elegir **Usar la nube** o **Conservar este dispositivo**. La segunda opción vuelve a comprobar la revisión al guardar. No se suman inventarios ni se fusionan saldos. Si un envío se completó pero se perdió la respuesta puede solicitarse una comparación adicional.

[restoreProfile](../profiles.js) comprueba la versión, identificadores, referencias de equipamiento, saldos y atributos, y normaliza una copia. El archivo contiene solo el perfil, un identificador del juego y la versión del formato. El límite de entrada para archivos es 900 KiB. La base limita el JSON almacenado a 1 MiB. El perfil es editable por el jugador y no acredita resultados para una futura ladder.

## Quién aparece

Solo cuentan las cuentas autenticadas con actividad durante los últimos 90 segundos. La pestaña visible informa cada 30 segundos y al cambiar de zona. Cada usuario cuenta una vez y aparece en aventura si al menos una sesión está en campo. El apodo de la sesión más reciente se publica únicamente si el jugador lo activa y pulsa **Aplicar**. Desmarcar la casilla y aplicar retira ese apodo. Se admiten 3 a 20 letras, números y guiones. Se muestran hasta 50 apodos. No son identificadores únicos. La respuesta no incluye correos ni identificadores de los demás usuarios. Las entradas vencidas se eliminan con la siguiente llamada de presencia.

## Activación en arenas

La rama `arenas` apunta a [ecos-de-prontera-arenas](https://supabase.com/dashboard/project/yoxdayzrtpkrodnciagb) de Hausen Palace, en São Paulo. Es un proyecto de pruebas independiente. La migración `cuentas` ya está aplicada (versión remota `20261222222408`). Reserva esta configuración para pruebas y usa perfiles de muestra.

**Comprobaciones del piloto**. Auth admite altas por correo y requiere confirmación. La API rechazó las tres llamadas sin sesión con HTTP 401. En la base remota se probaron dos identidades y tres sesiones simuladas dentro de una transacción que se revirtió. Quedan por comprobar la entrega del correo, el [regreso tras la confirmación](https://supabase.com/dashboard/project/yoxdayzrtpkrodnciagb/auth/url-configuration) y el uso desde dos dispositivos reales.

**Permisos**. El asesor de Supabase [advierte sobre las tres funciones con `SECURITY DEFINER`](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable). El permiso de ejecución para cuentas autenticadas es intencional. Las funciones identifican al jugador con `auth.uid()`, fijan `search_path` vacío y limitan la presencia pública a totales y apodos voluntarios. Las tablas privadas tienen RLS sin políticas de acceso directo. Mantener esa separación al modificar las funciones.

### Configurar otro proyecto de pruebas

1. Elegir un proyecto de pruebas de Supabase. Comprobar que su esquema esté separado de producción. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) sirve los archivos del cliente.
2. Aplicar una vez la [migración](../supabase/migrations/202612190001_cuentas.sql) en ese proyecto. La Data API debe exponer las funciones del esquema public. Las tablas quedan en ecos_private con RLS y sin acceso directo para anon o authenticated. Las tres [funciones](https://supabase.com/docs/guides/database/functions) usan la identidad de Auth y la presencia distingue dispositivos por [sesión](https://supabase.com/docs/guides/auth/sessions).
3. Comprobar el proveedor de [correo y contraseña](https://supabase.com/docs/guides/auth/passwords), el enlace de confirmación y la URL de regreso. El servicio de correo predeterminado se limita al equipo del proyecto. Configurar [SMTP](https://supabase.com/docs/guides/auth/auth-smtp) antes de probar confirmaciones con jugadores externos.
4. En [online-config.js](../online-config.js) asignar la URL HTTPS del proyecto sin barra final y su [clave publicable](https://supabase.com/docs/guides/api/api-keys) con prefijo `sb_publishable_`. Mantener fuera del repositorio contraseñas, claves secretas, credenciales de base y service_role. Sin configuración el panel funciona por archivo. El cliente oficial de Supabase 2.121.0 se carga desde [vendor](../vendor/supabase-2.121.0.js) solo al usar la cuenta. [Licencia](../vendor/supabase.LICENSE).
5. Validar dos usuarios reales en dispositivos distintos. Confirmar que un tercero sin sesión no obtiene datos, que una segunda sesión de la misma cuenta no duplica el contador y que la caducidad funciona al cerrar la pestaña. Verificar la entrada y la salida con red intermitente.

## Repetir las pruebas desde el repositorio

| Comando | Alcance |
| --- | --- |
| `node tests.cjs` | Perfil mixto de versiones previas, equipo refinado, CL, materiales, cartas, referencias y formato inválido. |
| `node navegador.cjs --cuentas` | Edge o Chrome temporal, cliente oficial con transporte simulado, importación, copia anterior, privacidad, conflicto, reconexión y tres tamaños. |
| `node supabase/pruebas.cjs` | PostgreSQL en memoria. Requiere @electric-sql/pglite 0.6.4 disponible en Node o la variable ECOS_PGLITE apuntando a su carpeta. Ejecuta el SQL real con identidades y sesiones de prueba. |

Las pruebas locales no envían correos ni modifican proyectos externos. El alta y el acceso remoto necesitan una prueba adicional contra el proyecto elegido.
