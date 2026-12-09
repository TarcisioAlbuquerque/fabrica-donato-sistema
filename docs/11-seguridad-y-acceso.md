# 11 — Seguridad, acceso y protección de datos

**Estado:** primera capa implementada en la rama `implementation/foundation`. Requiere aplicar las migraciones y realizar pruebas en un proyecto Supabase dedicado antes de usar datos reales.

## Controles incorporados

- Acceso administrativo con correo y contraseña; no existe registro público.
- Middleware que valida la sesión con Supabase Auth en cada solicitud protegida.
- La aplicación falla de forma cerrada: sin configuración de Auth no muestra el panel.
- Una cuenta autenticada necesita un perfil activo y un rol distinto de `pending`.
- RLS activado y políticas explícitas por tabla.
- Los permisos se verifican en PostgreSQL, no solo ocultando botones o pantallas.
- El permiso de grisines solo puede concederlo o retirarlo Administración; el trigger de base de datos bloquea intentos de otros roles.
- La creación interna de pedidos verifica la autorización de grisines en el servidor. El catálogo del portal de clientes se implementará por separado.
- Las escrituras directas al saldo y al libro de movimientos están revocadas para usuarios autenticados; el cambio de stock se hace mediante una función transaccional.
- La recepción de pedidos, confirmación comercial y asignación/reasignación administrativa de reservas se ejecutan mediante RPC validadas; no se permite escribir directamente pedidos ni sus eventos.
- El movimiento de inventario y el saldo se actualizan en una única transacción con bloqueo de fila.
- No se permite que el stock físico ni las reservas queden negativos, ni que las reservas superen el stock físico.
- Apertura de caja transforma cajas cerradas en paquetes sueltos sin cambiar el total de unidades.
- Movimientos y auditoría son inmutables; las correcciones se registran como nuevos movimientos.
- No se incluyen datos personales, usuarios, contraseñas ni saldos iniciales ficticios.

## Roles iniciales

Los roles de esta primera versión son perfiles funcionales: `admin`, `sales`, `inventory`, `production`, `preparation` y `distribution`. No se vinculan a nombres personales. El rol `pending` no tiene permisos operativos.

La matriz inicial está expresada en las políticas de `0002_security_and_inventory.sql`. Antes de ampliar o restringir accesos, contrastarla con D-046 y validar con administración. La configuración granular por persona y los permisos personalizados quedan como una mejora posterior; no se debe asumir que el nombre del rol por sí solo resuelve todas las necesidades de la fábrica.

## Alta segura del primer administrador

1. Crear el proyecto Supabase privado para Donatto y aplicar las migraciones en orden.
2. En Supabase Dashboard → Authentication, invitar el correo del administrador. No habilitar el registro público.
3. Confirmar el UUID del usuario desde Authentication → Users.
4. En SQL Editor, ejecutar el siguiente comando sustituyendo los valores por datos verificados:

```sql
insert into public.profiles (id, full_name, role, is_active)
values ('UUID_REAL_DEL_USUARIO', 'Nombre del administrador', 'admin', true);
```

5. Invitar al resto del personal y crear cada perfil con el rol aprobado. Nunca permitir que el usuario elija su propio rol.
6. Revisar permisos, cerrar sesión y comprobar que cada cuenta solo pueda acceder a las funciones autorizadas.

Este procedimiento requiere una persona con acceso administrativo al proyecto Supabase. No existe una ruta pública para autoasignarse el rol de administrador.

## Secretos y configuración

- `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` pueden estar en el cliente; RLS debe proteger los datos.
- `SUPABASE_SERVICE_ROLE_KEY` nunca debe tener prefijo `NEXT_PUBLIC_`, incluirse en el navegador, subirse al repositorio ni compartirse por chat.
- Usar variables de entorno protegidas en el proveedor de hosting.
- No almacenar contraseñas ni códigos OTP en tablas propias.
- Activar MFA para las cuentas administradoras cuando el proveedor y el flujo de operación estén configurados.
- Limitar los orígenes permitidos, revisar políticas de contraseña y configurar protección contra intentos repetidos en Supabase Auth.

## Pruebas obligatorias antes de datos reales

- Usuario anónimo: no puede leer tablas ni abrir páginas internas.
- Usuario autenticado sin perfil o con rol `pending`: solo ve la pantalla de acceso pendiente.
- Personal de ventas: no puede modificar recetas, perfiles ni saldos físicos.
- Producción: puede consultar inventario y operar producción, pero no administrar usuarios.
- Inventario: puede hacer ajustes autorizados mediante la función transaccional.
- Distribución: no puede cambiar recetas ni administrar perfiles.
- Ningún usuario puede actualizar o borrar movimientos históricos.
- No se puede sacar más stock del disponible ni reservar por encima de la existencia.
- Dos operaciones concurrentes sobre el mismo producto no pueden producir saldos negativos.

## Límites conocidos

- El acceso cliente por teléfono/OTP aún no está habilitado.
- La recepción/confirmación de pedidos y asignación administrativa de reservas ya tienen funciones iniciales; siguen pendientes cancelación y liberación de reservas, preparación, salida/entrega, devolución y cierre atómico de producción.
- La función de inventario es una primera primitiva; cada flujo debe invocarla con deltas correctos y validaciones de negocio.
- No se han ejecutado pruebas SQL ni una compilación de la aplicación en este entorno.
- Política de backups, restauración, retención de datos, monitoreo y respuesta a incidentes sigue pendiente de configuración.
- No introducir datos reales hasta que las pruebas de RLS y la restauración de backups estén verificadas.
