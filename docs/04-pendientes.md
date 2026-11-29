# 04 — Pendientes y asuntos no resueltos

Este documento contiene únicamente asuntos abiertos. Las decisiones aprobadas se consultan en `03-decisiones-aprobadas.md`; no se vuelven a listar como pendientes. Las propuestas P-xx no son requisitos aprobados ni deben programarse hasta su resolución.

## Bloqueantes para cerrar el diseño funcional

- **P-04 — Alcance de trazabilidad en la primera versión:** decidir qué parte de lotes de materias primas, FEFO y consumo por lote se implementa inicialmente y qué queda para una fase posterior.
- **Recetas:** transcribir al repositorio el contenido literal de las recetas completas de los 14 sabores y los ingredientes adicionales desde los registros originales ya compartidos. No volver a solicitarlas al usuario; verificar su fidelidad con la información original disponible.
- **Rendimientos:** validar rendimiento real por sabor y tamaño de tanda.
- **Estados del pedido:** validar el flujo propuesto en `07-estados-del-pedido.md` con administración, preparación y distribución. La separación entre estados internos y estados comunicados al cliente ya está aprobada (D-055); falta cerrar el mapeo exacto.
- **Recorrido operativo:** realizar el recorrido en papel por módulo con los roles operativos, siguiendo un día real desde pedido hasta entrega (P-08). Es una actividad de validación, no una función del sistema.

## Importantes — decisiones y definiciones pendientes

- **P-03 — Stock estimado de materias primas:** decidir si se muestra una estimación basada en último conteo, recepciones y consumo estimado, claramente rotulada y fechada. No debe confundirse con stock físico.
- **P-05 — Edición simultánea:** definir el comportamiento cuando dos usuarios editan el mismo pedido; evitar que una edición sobrescriba silenciosamente otra.
- **P-06 — WhatsApp:** confirmar consentimiento del cliente, plantillas aprobadas y costos del proveedor antes de activar envíos automáticos.
- **P-07 — Permiso de grisines:** definir qué sucede con pedidos abiertos y con «Volver a pedir» cuando se retira la autorización de grisines a un cliente.
- **P-09 — Sugerencia de producción para mañana:** definir cómo calcular y rotular la sugerencia cuando se prepara entre las 12:00 y 13:00 y la jornada actual todavía no fue cerrada.
- **Incidencias de distribución:** completar catálogo de incidencias y procedimientos internos de resolución.
- **Reintentos de entrega:** definir cantidad máxima de reintentos y si existe un plazo máximo de permanencia en «Pendiente de entrega».
- **Cambios de modalidad/entrega parcial antes de disponibilidad completa:** confirmar si se admite alguna excepción al flujo de preparación completa de D-045; no asumirla.
- **Urgencias:** definir el detalle del registro y tratamiento de urgencias, manteniendo que deben registrarse en el sistema.
- **Unidades de compra:** confirmar equivalencias necesarias entre unidad de consumo y presentación de compra/recepción (por ejemplo, aceite en bidones/litros frente a gramos de receta). No asumir densidades.
- **Presentaciones:** confirmar cantidad exacta de malta por balde (dato aproximado: 15 kg), presentaciones exactas de otros condimentos e ingredientes y cantidades habituales de compra.
- **Proveedores:** completar datos reales de proveedores y sus materias primas asociadas.
- **Vida útil y vencimientos:** definir datos reales disponibles para materias primas y productos terminados.
- **Stock inicial:** realizar relevamiento físico inicial de productos terminados y materias primas.
- **Mínimos y alertas:** cargar los parámetros administrativos cuando estén definidos; el sistema ya debe permitir configurarlos.
- **Ubicaciones:** completar los sectores/ubicaciones de materias primas; registrar sector/ubicación, no pasillos.
- **Pérdidas y descartes de materias primas:** definir registro de mermas, vencidos y descartes.
- **Acceso de clientes:** elegir canal OTP (SMS o WhatsApp), tras comparar integraciones y costos.
- **Notificaciones:** definir proveedor de WhatsApp, integración, textos definitivos y comportamiento técnico de reintentos.
- **Impresión:** verificar modelo exacto de Xprinter, tamaño de etiqueta y conexión/servicio local; definir plantillas de etiquetas de pedidos surtidos y paquetes individuales.
- **Personas y roles actuales:** no usar nombres personales en la lógica. Si fuera necesario distinguir identidades operativas para el relevamiento, aclarar si Cate y Cati son la misma persona o dos personas; esto no bloquea el diseño de roles genéricos.

## Requisitos tecnológicos y no funcionales

- Selección de stack, arquitectura, hosting, base de datos, autenticación, seguridad, integraciones y despliegue: pendiente para la etapa tecnológica posterior a la aceptación global del diseño.
- Requisitos no funcionales iniciales: consultar `08-requisitos-no-funcionales.md`; faltan decisiones de detalle y validación.

## Propuestas cerradas — no reabrir

- **P-01:** resuelta por D-052 (devolución física y evaluación administrativa).
- **P-02:** resuelta por D-053 (asignación y reasignación administrativa de reservas).
- **Cancelación de pedidos:** resuelta por D-054.
- **Preparación parcial:** descartada por D-045.
