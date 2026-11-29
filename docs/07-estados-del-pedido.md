# 07 — Estados del pedido (PROPUESTA)

**Estado del documento:** propuesta de diseño, no decisión aprobada. Se construye a partir de decisiones vigentes. La correspondencia definitiva entre estados internos y estados comunicados al cliente permanece pendiente (D-055).

## Estados propuestos

| Estado interno propuesto | Estado visible al cliente propuesto | Cuándo se utiliza | Efecto en stock y reserva |
|---|---|---|---|
| Recibido | Recibido | El cliente envió el pedido. | Ninguno. |
| En revisión | En revisión | Administración revisa el pedido y el sistema muestra disponibilidad, faltantes y necesidad de producción. | Ninguno. |
| Confirmado | Confirmado | Administración confirma comercialmente el pedido. | Se asignan/reservan las unidades que administración determine (D-053); los faltantes quedan identificados. |
| Esperando producción | Confirmado | Pedido confirmado con faltantes que deben producirse. No se prepara mientras esté incompleto (D-045). | Las reservas asignadas se mantienen; no se descuenta stock físico. |
| En preparación | En preparación | El pedido completo está disponible y se inicia su armado íntegro. | Sin cambio de stock físico; continúa reservado. |
| Listo | Listo | Pedido completamente armado y todavía en fábrica. | No descuenta stock físico. |
| Pendiente de entrega | En camino / Pendiente de entrega | El pedido salió físicamente con distribución, pero el cliente aún no confirmó recepción. | Descuenta stock físico y libera reserva por lo que salió. |
| Entrega parcial registrada | Entrega parcial | El cliente recibió solo una parte. | La parte entregada ya salió del stock; el saldo no entregado sigue pendiente. |
| Entregado | Entregado | El cliente recibió la totalidad y se registró. | Sin nuevo movimiento por la cantidad ya salida. |
| Cancelado | Cancelado | Administración cancela el pedido conforme a D-054. | Se libera la reserva. Productos físicamente devueltos se evalúan antes de volver a stock. |

**Importante:** los nombres de la columna «visible al cliente» son una propuesta inicial, no un mapeo aprobado. En particular, «En camino» no está confirmado como texto final. El cliente no debe ver «Esperando producción» como estado interno.

## Flujo propuesto

```text
Recibido → En revisión → Confirmado
Confirmado → Esperando producción (si hay faltantes)
Confirmado → En preparación (si todo está disponible y asignado)
Esperando producción → En preparación (cuando el pedido completo está disponible)
En preparación → Listo
Listo → Pendiente de entrega (salida física con distribución)
Listo → Entregado (retiro efectivo en fábrica por el cliente)
Pendiente de entrega → Entregado (entrega completa registrada)
Pendiente de entrega → Entrega parcial registrada (entrega parcial registrada)
Entrega parcial registrada → Pendiente de entrega (saldo pendiente para otro intento)
Entrega parcial registrada → Entregado (cuando se entrega el saldo)
Estados cancelables → Cancelado (según D-054 y con registro de devolución/evaluación si ya hubo salida)
```

## Reglas ya aprobadas que condicionan el flujo

1. Un pedido solo pasa a preparación cuando están disponibles todos sus productos y cantidades; no hay preparación física parcial (D-045).
2. «Listo» significa armado completo, no entregado (D-047, D-048).
3. El stock físico disminuye en la salida física, no al marcar «Listo» (D-048).
4. Distribución selecciona los pedidos listos que llevará; los no seleccionados permanecen en «Listos» (D-049).
5. La ruta puede ordenarse mediante sugerencia del sistema o manualmente antes de abrir Google Maps (D-050).
6. El pedido de reparto queda pendiente hasta registrar la entrega efectiva (D-051).
7. Los productos no entregados regresan físicamente y administración evalúa su aptitud antes de reincorporarlos (D-052).
8. Administración decide la asignación y reasignación de reservas (D-053).
9. La cancelación libera la reserva; el producto apto y completo solo vuelve a disponible si está físicamente en fábrica y fue evaluado conforme a D-054.
10. Las acciones relevantes registran automáticamente fecha, hora y usuario responsable (D-056).

## Asuntos todavía no definidos

- Confirmar los textos exactos que verá el cliente y la correspondencia de cada estado interno (D-055).
- Definir el límite de reintentos de entrega y el plazo máximo de permanencia en «Pendiente de entrega».
- Completar el catálogo de incidencias de distribución y sus procedimientos.
- Definir qué excepciones, si las hubiera, se permiten para cambiar modalidad o tratar una entrega parcial antes de completar el pedido; no asumir excepciones a D-045.
- Confirmar si se necesita un estado separado «En camino» visible al cliente o si se utiliza «Pendiente de entrega».

## Referencias

D-022, D-026, D-045, D-047, D-048, D-049, D-050, D-051, D-052, D-053, D-054, D-055 y D-056.
