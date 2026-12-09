# 09 — Arquitectura técnica inicial

**Estado:** base de implementación en la rama `implementation/foundation`. Esta arquitectura convierte la decisión de comenzar a implementar en una primera base ejecutable; los secretos y servicios externos deben configurarse antes de operar con datos reales.

## Stack inicial

- Next.js App Router + React + TypeScript para panel administrativo y futura aplicación de clientes.
- Supabase PostgreSQL como base transaccional.
- Supabase Auth para identidad y sesiones; canal OTP definitivo (SMS o WhatsApp) pendiente de P-06/P-07 de acceso.
- Supabase Row Level Security (RLS) como segunda barrera de autorización, además de permisos verificados en servidor.
- Hosting Node compatible con Next.js; proveedor y entorno de producción a definir.
- Integraciones WhatsApp, Xprinter y Google Maps desacopladas para activarlas solo después de validar credenciales, costos y dispositivos.

## Principios de arquitectura

1. PostgreSQL es la fuente de verdad de pedidos, inventario y producción.
2. Los movimientos físicos y eventos operativos son inmutables: corregir con un nuevo movimiento vinculado, nunca borrar el historial.
3. La unidad base del inventario terminado es el paquete individual.
4. Las cajas conservan una equivalencia configurable por producto/sabor. Cada renglón de pedido guarda una fotografía de esa equivalencia (`units_per_box_snapshot`) para que cambiar la configuración futura no modifique pedidos históricos.
5. Las estimaciones de producción y materias primas nunca modifican saldos físicos.
6. La confirmación de pedido puede reservar unidades, pero solo la salida física reduce el inventario.
7. El cierre de producción es atómico por jornada: todos los resultados reales se registran juntos.
8. La autorización de grisines se comprueba en servidor en cada lectura y escritura; ocultar el catálogo en la interfaz no es suficiente.
9. Todas las acciones críticas guardan actor y fecha/hora.
10. Los cálculos de disponibilidad, reservas, salidas, devoluciones y cierre de jornada deben implementarse como transacciones PostgreSQL/RPC para evitar carreras y duplicaciones.

## Dominios de datos creados

- Identidad y permisos: `profiles`.
- Catálogo: `products`.
- Clientes y direcciones: `customers`, `customer_addresses`.
- Existencias y trazabilidad: `inventory_balances`, `inventory_movements`.
- Pedidos: `orders`, `order_items`, `order_events`, `order_item_reservations`.
- Producción: `production_days`, `production_items`.
- Materias primas y recetas versionadas: `raw_materials`, `recipes`, `recipe_items`.
- Auditoría: `audit_log`.

## Modelo de cantidades de pedidos

Cada renglón conserva:
- cajas solicitadas;
- equivalencia de paquetes por caja vigente al crear/modificar el pedido;
- paquetes sueltos;
- total calculado = cajas × equivalencia guardada + sueltos.

La existencia física se mantiene en cajas cerradas y paquetes sueltos. La cantidad total de paquetes se calcula usando la equivalencia vigente del producto. Toda apertura de caja o movimiento debe actualizar el saldo y crear su movimiento dentro de una única transacción.

## Límites de esta primera entrega

La rama contiene una interfaz inicial, configuración Next.js/Supabase, acceso administrativo con sesión validada, políticas RLS por rol, funciones transaccionales iniciales de inventario, recepción/confirmación de pedidos y asignación administrativa de reservas, libro de movimientos inmutable, auditoría automática y verificaciones estructurales SQL. **Todavía no es un sistema listo para producción**: faltan ejecutar build y pruebas en CI, probar RLS con usuarios reales de cada rol, flujos transaccionales de pedidos/reservas/cierre de jornada, pantallas conectadas a datos, carga de recetas completas, inventario inicial, integración OTP cliente, WhatsApp, impresión, respaldos y despliegue.

No introducir datos de clientes, usuarios ni existencias ficticias. No exponer el sistema públicamente antes de completar autenticación y políticas RLS.

## Puesta en marcha local

1. Instalar Node.js LTS y dependencias: `npm install`.
2. Crear un proyecto Supabase nuevo para Donatto.
3. Copiar `.env.example` a `.env.local` y completar URL y clave pública del proyecto.
4. Aplicar `supabase/migrations/0001_initial_schema.sql` desde Supabase SQL Editor o Supabase CLI.
5. Ejecutar `npm run dev`.
6. Aplicar las migraciones `0002_security_and_inventory.sql` y `0003_audit_triggers.sql`; ejecutar `supabase/tests/security_smoke.sql`.
7. Crear el primer usuario administrador mediante el procedimiento seguro de `11-seguridad-y-acceso.md`.
8. Completar pruebas funcionales por rol y restauración de backups antes de cargar datos reales.

## Variables

- `NEXT_PUBLIC_SUPABASE_URL`: URL del proyecto.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: clave pública/anon.
- `SUPABASE_SERVICE_ROLE_KEY`: solo para tareas de servidor controladas; nunca exponerla en componentes cliente ni en variables `NEXT_PUBLIC_*`.

## Decisiones pendientes preservadas

No se fija todavía proveedor OTP, proveedor WhatsApp, servicio de impresión, hosting final, modo offline, estrategia FEFO/lotes de materias primas ni políticas de retención/recuperación. Consultar `04-pendientes.md` y `08-requisitos-no-funcionales.md`.
