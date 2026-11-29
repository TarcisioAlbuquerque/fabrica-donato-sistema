# 08 — Requisitos no funcionales

**Estado:** catálogo inicial de aspectos que el diseño debe contemplar. Los detalles técnicos, niveles de servicio y parámetros concretos permanecen pendientes; este documento no selecciona tecnologías ni implica que ya estén implementados.

## 1. Respaldo y recuperación

- Definir una política de copias de seguridad de la base de datos y archivos necesarios.
- Definir frecuencia, retención, ubicación protegida y responsables de supervisión.
- Documentar un procedimiento probado de restauración y recuperación ante pérdida o corrupción de datos.
- Definir objetivos de recuperación (tiempo máximo tolerable y pérdida máxima de datos) con administración antes de la implementación.

## 2. Continuidad operativa y conectividad

- Evaluar qué funciones deben seguir disponibles si falla internet en la fábrica.
- Definir qué datos y operaciones, si corresponde, pueden guardarse temporalmente y sincronizarse luego.
- Evitar que una operación offline genere duplicaciones, reservas inconsistentes o movimientos de stock contradictorios.
- No asumir que el sistema funcionará offline hasta diseñar y validar ese comportamiento.

## 3. Protección de datos personales y acceso

- Proteger teléfonos, nombres, direcciones y demás datos de clientes.
- Aplicar permisos por rol y usuario, siguiendo D-046.
- Limitar el acceso a la información necesaria para cada función.
- Definir almacenamiento seguro de credenciales, sesiones y códigos OTP.
- Definir plazos de conservación y eliminación de datos personales, junto con obligaciones aplicables, antes de implementar.
- Registrar accesos y acciones administrativas relevantes según el alcance de auditoría.

## 4. Auditoría e historial

- Conservar el historial de cambios relevantes en pedidos, reservas, cancelaciones, salidas, entregas, devoluciones, inventario y configuración.
- Registrar automáticamente fecha, hora y usuario responsable en las acciones incluidas en D-056.
- Evitar la eliminación silenciosa de movimientos; las correcciones deben quedar trazadas.
- Definir qué eventos se auditan, quién puede consultarlos y cuánto tiempo se conservan.

## 5. Dispositivos y experiencia de uso

- El panel administrativo debe poder utilizarse desde computadora y celular.
- La vista de distribución debe ser usable desde un dispositivo móvil.
- La aplicación cliente debe ser responsive.
- Verificar compatibilidad real con las computadoras, teléfonos, navegadores e impresoras utilizados en la fábrica antes de cerrar la implementación.

## 6. Rendimiento y confiabilidad

- Definir tiempos de respuesta aceptables para operaciones habituales.
- Evitar que fallos parciales en notificaciones o integraciones impidan registrar el pedido o el movimiento operativo principal.
- Registrar errores de integración y permitir revisión/reintento cuando corresponda.
- Diseñar operaciones críticas de stock y reservas para evitar duplicación de movimientos ante reintentos.

## 7. Pendientes de definición

- Frecuencia y retención de respaldos; objetivos de recuperación.
- Alcance real del funcionamiento sin internet.
- Plazos de conservación de datos personales y registros de auditoría.
- Dispositivos y navegadores mínimos soportados.
- Umbrales de rendimiento y disponibilidad.
- Política de gestión de incidentes y recuperación.
