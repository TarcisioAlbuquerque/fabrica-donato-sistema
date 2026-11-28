# Demo de presentación — Donatto

Demo interactiva de la operación de Fábrica Donatto. Esta carpeta está separada de la documentación funcional y no contiene conexión con datos reales.

## Ejecutar localmente

```bash
cd demo
npm install
npm run dev
```

Para generar una versión de presentación:

```bash
npm run build
npm run preview
```

## Recorrido disponible

- Portal de cliente: catálogo de talitas, cantidades por cajas y sueltos, modalidad entrega/retiro y envío de pedido de muestra.
- Resumen administrativo y gestión de pedidos.
- Preparación: marcar pedidos completos como «Listo».
- Producción: planificación ilustrativa y cierre simulado de jornada.
- Inventario: cajas, paquetes sueltos, reservas y disponibilidad con datos ficticios.
- Entregas: selección de pedidos listos, orden sugerido y apertura de Google Maps.
- Materias primas: consumo estimado y sugerencias de compra ilustrativas.

## Límites de esta demo

- Todos los datos son ficticios.
- Las acciones son simulaciones locales en el navegador.
- No hay base de datos, cuentas reales ni sincronización entre dispositivos.
- No hay integración real de WhatsApp, OTP ni impresoras.
- No se registran pagos, cobros, deudas ni precios.
- No modifica inventario ni información operativa real.
- La ruta de mapa es ilustrativa; la optimización real de recorridos deberá implementarse en el sistema definitivo.

Esta demo sirve para presentar y validar visualmente el flujo antes de desarrollar el sistema de producción.
