# 06 — Glosario

Define cada término una sola vez. Los términos marcados **[A CONFIRMAR]** no están definidos en las fuentes y no deben completarse por suposición.

| Término | Definición | Fuente |
|---|---|---|
| **Receta base (x6)** | Cantidades de ingredientes de la masa para seis tandas. | `01` |
| **Tanda** | Una sexta parte de la receta base x6. En la planificación, «producción de 4, 6 u 8» significa 4, 6 u 8 tandas, no cajas. Escalado: cantidades de receta x6 ÷ 6 × tandas deseadas. | `01` |
| **Carro** | 2 tandas. 4 tandas = 2 carros; 6 = 3; 8 = 4. | `01`, D-010 |
| **Jornada de producción** | Producción completa del día, con varios sabores, que se cierra en un único acto. | D-040 |
| **Producción planificada/en marcha** | Cantidades previstas o en proceso durante la jornada. Nunca son stock físico. | D-015 |
| **Producción real** | Resultado contado al cierre de jornada (cajas cerradas y paquetes sueltos por sabor). Es lo que aumenta el stock físico. | D-014, D-040 |
| **Rendimiento estimado** | Cajas orientativas por cantidad de tandas. No es garantía ni stock. | D-011 |
| **Paquete** | Unidad individual de producto. Talitas: aproximadamente 160 g; grisines: aproximadamente 140 g. Unidad base de inventario, pedidos y reservas. | `01`, D-033 |
| **Caja operativa** | Agrupación de paquetes; la cantidad es configurable por producto/sabor. Valores actuales: talitas 50 salvo Mix de semillas 60; grisines 55 salvo Mix de semillas 60. | D-006, D-007, D-035 |
| **Sueltos** | Paquetes fuera de una caja cerrada. | D-033 |
| **Stock físico** | Paquetes realmente existentes en fábrica. Solo cambia por movimientos reales registrados. | `02 §4` |
| **Reservado** | Cantidad asignada a pedidos confirmados. No es salida física. | `02 §4`, D-053 |
| **Disponible** | Stock físico menos unidades reservadas. | `02 §4` |
| **Pedido «Listo»** | Pedido completo, físicamente preparado y aún en fábrica. No equivale a «Entregado». | D-045, D-048 |
| **Salida física** | Momento en que el pedido sale efectivamente de fábrica, retirado por distribución o por el cliente. Descuenta stock físico y libera la reserva por la cantidad que sale. | D-048 |
| **Pendiente de entrega** | Pedido que salió de fábrica para reparto y aún no tiene registrada la recepción del cliente. | D-051 |
| **Entrega parcial** | Entrega de una parte del pedido; el saldo restante continúa pendiente. No implica que el pedido completo esté entregado. | D-026, D-051 |
| **Entregado** | El cliente recibió todo lo pedido y la entrega quedó registrada. | D-051 |
| **Pedido surtido** | Pedido con cantidades de distintos sabores. El sistema genera sus etiquetas de pedido. | D-044 |
| **Materia prima** | Ingredientes de las recetas: harina, aceite, sal, malta, agua, levadura, semillas, condimentos, etc. | `01` |
| **Unidad de consumo / unidad de compra** | Se distinguen siempre. No se convierten sin equivalencia confirmada. Los líquidos usados en recetas/cálculos se expresan en gramos. | D-016 |
| **Rol** | Función configurable del sistema (administración/ventas, inventario, producción, preparación de pedidos, distribución/entregas). Las personas no forman parte de la lógica. | D-046 |
| **Lote** | Identificador de una producción para trazabilidad. Formato del identificador: **[A CONFIRMAR]**. | `02 §4` |
| **«Producción» sin especificar** | Puede referirse a una tanda o a una jornada. En documentos nuevos usar «tanda» o «jornada». La expresión «cobertura de 3–4 producciones» requiere confirmar si refiere a jornadas o tandas. | `01`, D-031 |
| **Mix de semillas** | Sabor con 60 paquetes por caja tanto en talitas como en grisines, según configuración operativa actual. | D-006, D-007 |
| **Estados internos / estados del cliente** | Los estados internos reflejan el detalle operativo; al cliente se le muestra una versión simplificada. La correspondencia exacta permanece pendiente de validación. | D-055, `07` |
