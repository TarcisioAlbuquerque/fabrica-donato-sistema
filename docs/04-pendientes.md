# 04 — Pendientes y asuntos no resueltos

Este documento evita convertir hipótesis en requisitos. Los temas listados no están definidos todavía o requieren datos reales para configuración. Los criterios generales de configuración administrativa ya están definidos; no hace falta fijar ahora los valores concretos.

## Materias primas y abastecimiento
- Confirmar equivalencias de compra/recepción para líquidos cuando sea necesario (por ejemplo, cómo relacionar gramos de consumo con bidones o litros); nunca asumir densidad.
- Confirmar cantidad exacta de malta por balde (dato informado: aproximadamente 15 kg).
- Definir presentaciones exactas de los demás condimentos e ingredientes variables.
- Definir unidades de compra y cantidades exactas de todas las materias primas.
- Confirmar las equivalencias de unidades necesarias para calcular cobertura de ingredientes principales cuando la compra/recepción se expresa en presentaciones distintas de la unidad de consumo; no asumir conversiones.
- Cargar posteriormente los mínimos, márgenes de seguridad, niveles de alerta y anticipación de reposición configurados por administración para cada ingrediente.
- Definir datos reales de vida útil, lotes y vencimientos disponibles por materia prima.
- Completar datos de proveedores.

## Recetas y rendimientos
- Consolidar en el repositorio el detalle literal de las recetas completas de los 14 sabores y sus ingredientes adicionales desde la información ya aportada en el relevamiento original; no volver a solicitar al usuario que las envíe.
- Validar rendimientos reales por sabor y tamaño de tanda.
- Definir datos de vida útil y vencimiento de productos terminados con información real.

## Pedidos y preparación
- Preparación parcial descartada: se espera hasta disponer del pedido completo, se prepara todo junto y se marca «Listo» al finalizar. Esta decisión ya está confirmada.
- Flujo posterior a «Listo» confirmado: el pedido permanece en la sección «Listos» hasta que Lucas lo retire para reparto o el cliente lo retire en fábrica. La salida física se registra en ese momento; no confundir «Listo» con «Entregado».
- Selección de pedidos para rutas confirmada: Lucas selecciona desde «Pedidos listos» los pedidos que llevará, confirma y el sistema genera una ruta abrible en Google Maps. Los pedidos no seleccionados siguen en «Listos».
- Orden de ruta confirmado: el sistema propone automáticamente un recorrido corto y evita vueltas innecesarias; Lucas también puede ordenar manualmente las paradas antes de abrir la ruta en Google Maps.
- Definir detalles de urgencias y el flujo exacto de registro, manteniendo la decisión confirmada de que deben registrarse en el sistema.
- Definir el límite de reintentos de entrega y si habrá un plazo máximo para mantener un pedido en «Pendiente de entrega».
- Completar el catálogo de incidencias de distribución y sus procedimientos internos de resolución. Las reglas de devolución física y evaluación administrativa ya están aprobadas (D-052).

## Aplicación cliente y comunicaciones
- Elegir canal de OTP: SMS o WhatsApp, tras comparar integraciones y costos.
- Definir proveedor e integración de WhatsApp y comportamiento técnico de los reintentos.
- Definir textos definitivos de notificaciones. La notificación interna adicional al marcar un pedido «Listo» no se requiere; alcanza con actualizar y mostrar el estado en el panel.

## Equipos e impresión
- Verificar modelo exacto de Xprinter.
- Confirmar tamaño de etiqueta adhesiva.
- Definir conexión y servicio local de impresión.
- Definir la plantilla de las etiquetas de pedidos surtidos para Xprinter y la de etiquetas individuales de paquetes para impresora convencional. La identificación de cajas por sabor durante producción/almacenamiento es manual e independiente del sistema, por lo que queda fuera del desarrollo de plantillas de la aplicación.

## Inventario y operación
- Realizar relevamiento de stock físico inicial de productos terminados y materias primas.
- Cargar parámetros administrativos de mínimos y alertas cuando se disponga de los datos.
- Definir detalle de sectores/ubicaciones de materias primas.
- Definir el límite de reintentos de entrega y el plazo máximo de permanencia en «Pendiente de entrega».
- Completar el catálogo de incidencias de distribución y sus procedimientos internos. Las reglas de devolución física y evaluación administrativa ya están confirmadas (D-052).

## Tecnología e implementación
- Selección de stack, arquitectura, hosting, base de datos, autenticación, seguridad, integraciones y despliegue: pendiente para una fase posterior al diseño funcional.
- No comenzar implementación hasta que el diseño funcional integral esté revisado y aceptado.


## Estados del pedido
- Definir la correspondencia exacta entre los estados internos y los estados simplificados que verá el cliente. La separación de ambos niveles ya está aprobada (D-055).
