# 10 — Plan de implementación

## Entrega 0 — Fundamento (iniciada)
- [x] Crear rama de implementación separada.
- [x] Crear estructura Next.js/TypeScript.
- [x] Preparar cliente Supabase.
- [x] Crear panel visual inicial en español.
- [x] Crear esquema inicial de dominios y catálogo.
- [ ] Verificar instalación/build en entorno con Node.
- [ ] Configurar proyecto Supabase dedicado.

## Entrega 1 — Seguridad y acceso
- [x] Definir permisos iniciales por rol funcional (personalización granular pendiente).
- [x] Implementar políticas RLS explícitas para cada tabla.
- [x] Implementar middleware, validación de sesión y acceso administrativo con contraseña.
- [x] Documentar alta segura del primer administrador desde Supabase Dashboard/SQL Editor.
- [ ] Ejecutar pruebas de aislamiento por rol y autorización de grisines (prueba estructural SQL creada; falta ejecutarla y completar pruebas funcionales).
- [ ] No habilitar acceso cliente hasta aprobar OTP y controles de sesión.

## Entrega 2 — Inventario terminado
- [x] Implementar primitiva transaccional de movimientos y apertura de cajas; [ ] completar flujos de reserva, salida y devolución conectados a pedidos.
- [x] Conteo inicial y ajustes físicos desde pantalla protegida por rol.
- [x] Bloqueo de fila para evitar carreras en movimientos de stock.
- [ ] Pruebas concurrentes reales en Supabase.
- [ ] Completar flujos de descartes/devoluciones/ajustes; [x] agregar auditoría automática e inmutabilidad del libro mayor.
- [ ] Configuración de mínimos y alertas.
- [ ] Pruebas: cajas/sueltos, reservas, salida parcial, cancelación y devolución.

## Entrega 2.5 — Clientes
- [x] Consulta y alta inicial de clientes.
- [x] Alta de múltiples direcciones.
- [x] Permiso de grisines concedido/retirado solo por Administración y validado en base de datos.
- [ ] Edición completa, inactivación administrativa y vinculación segura con cuentas OTP.

## Entrega 3 — Pedidos
- [x] Alta interna de pedidos con validación de cliente, dirección, catálogo, equivalencia de caja y autorización de grisines.
- [x] Pantalla inicial de pedidos, consulta de renglones y estados.
- [x] Pantalla inicial de pedidos con detalle de renglones y confirmación comercial.
- [x] Confirmación comercial separada de la reserva física.
- [ ] Modificación administrativa de pedidos con historial y control de versión (P-05).
- [x] Asignación y reasignación administrativa de reservas parciales con movimientos atómicos.
- [x] Panel administrativo para asignar cantidades reservadas por producto.
- [x] Cancelación administrativa con liberación atómica de reservas; bloquear cancelación de pedidos que ya salieron de fábrica.
- [ ] Pruebas de concurrencia y recorrido completo de cancelación con devolución física.
- [ ] Bloqueo de preparación hasta disponibilidad completa (D-045).
- [ ] Estados internos y estados cliente separados; validar mapeo de D-055.
- [ ] Etiquetas generadas para revisión e impresión manual.

## Entrega 4 — Producción
- [ ] Planificación flexible de tandas por sabor.
- [ ] Motor de recetas versionadas y escalado x6 ÷ 6 × tandas.
- [ ] Mantener receta base, ajuste planificado y consumo real separados.
- [ ] Sugerencias priorizadas por faltantes confirmados, mínimos y necesidades administrativas.
- [ ] Cierre atómico de jornada con cajas y sueltos reales.
- [ ] Transcribir recetas existentes desde las fuentes originales; no volver a solicitarlas.
- [ ] Validar rendimientos reales por sabor.

## Entrega 5 — Materias primas y abastecimiento
- [ ] Recepciones, proveedores, lotes y vencimientos.
- [ ] Unidades de consumo y compra separadas; equivalencias solo confirmadas.
- [ ] Umbrales configurables y sugerencias de compra no automáticas.
- [ ] Definir alcance inicial de FEFO y trazabilidad (P-04).

## Entrega 6 — Preparación, distribución y devoluciones
- [ ] Cola de pedidos completos listos para preparación.
- [ ] Selección de pedidos para ruta.
- [ ] Orden sugerido y orden manual de paradas.
- [ ] Registro de salida, entrega total/parcial, incidencia y devolución física.
- [ ] Integración con Google Maps después de validar el flujo.

## Entrega 7 — Aplicación de clientes
- [ ] Registro OTP y sesión persistente.
- [ ] Catálogo de talitas y catálogo condicional de grisines.
- [ ] Carrito con cajas + sueltos y direcciones guardadas.
- [ ] Envío, historial y volver a pedir.
- [ ] Estados de cliente y notificaciones.
- [ ] Pruebas de autorización de grisines en frontend y backend.

## Entrega 8 — Integraciones, validación y despliegue
- [ ] WhatsApp automático/manual según configuración y consentimiento.
- [ ] Xprinter: validar modelo, etiqueta y servicio local.
- [ ] Backups y restauración probada.
- [ ] Pruebas integrales con roles operativos en un día real.
- [ ] Carga de saldos físicos iniciales con conteo autorizado.
- [ ] Despliegue privado, monitoreo y capacitación.

## Criterio de salida a producción

No considerar el sistema operativo hasta completar autenticación, RLS, operaciones críticas transaccionales, pruebas de inventario, respaldo/restauración, carga inicial verificada y aceptación del recorrido operativo. El panel visual por sí solo no constituye una versión productiva.
