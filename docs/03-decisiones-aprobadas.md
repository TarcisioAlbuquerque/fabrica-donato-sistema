# 03 — Registro de decisiones aprobadas

Este registro reúne decisiones confirmadas. Los cambios futuros deben agregarse con fecha/versión y motivo; no borrar silenciosamente decisiones anteriores.

| ID | Decisión aprobada | Alcance / aclaración |
|---|---|---|
| D-001 | Relevamiento inicial y Documento Funcional v1.0 aprobados | No reabrir ni volver a pedir datos ya relevados sin una razón concreta. |
| D-002 | Repositorio exclusivo y privado para Donatto | No mezclar AURA ni otros proyectos. |
| D-003 | Sistema y app cliente íntegramente en español | Aplica a toda la interfaz y mensajes. |
| D-004 | Donatto se presenta principalmente como fábrica de talitas | Grisines solo para distribuidores específicos autorizados. |
| D-005 | Catálogo general oculta grisines | Permiso individual; ocultamiento en toda la interfaz y bloqueo backend. |
| D-006 | Talitas: cajas operativas de 50 paquetes, excepto Mix de semillas con 60 | Cantidad por caja configurable por administración para cada sabor/producto. Se admiten cajas y unidades sueltas combinadas. |
| D-007 | Grisines: cajas operativas de 55 paquetes, excepto Mix de semillas con 60 | Corrige el dato anterior de 50 paquetes por caja. Cantidad configurable por administración para cada sabor/producto. Solo siete sabores y clientes autorizados. |
| D-008 | No crear módulo financiero | Precios particulares y gestión financiera quedan con Vani. |
| D-009 | Producción diaria flexible | Combinar libremente cantidades de tandas por sabor; no limitar a combinaciones fijas. |
| D-010 | 2 recetas equivalen a 1 carro | Relación operativa usada para planificación. |
| D-011 | Rendimientos por tanda son estimaciones | 4≈2 cajas; 6≈3 cajas conservadoras (a veces 3–4); 8≈5 cajas. No son stock real ni garantías. |
| D-012 | Mínimos de productos terminados configurables por administración | Reemplaza la referencia anterior de mínimo fijo de 2 cajas por sabor. |
| D-013 | Corte de planificación del día siguiente: 12:00–13:00 | La masa se prepara el día anterior. |
| D-014 | Producción real se registra por conteo final de jornada | Cajas completas y paquetes sueltos por sabor. |
| D-015 | La producción en marcha no es inventario | Solo producción real terminada y registrada aumenta stock físico. |
| D-016 | Líquidos de recetas y cálculos en gramos | Agua, aceite y cualquier otro líquido; no asumir densidades ni conversiones. |
| D-017 | Separar receta base, ajuste de planificación y consumo real | Aplica especialmente a agua y levadura. |
| D-018 | Consumo estimado de materias primas no descuenta stock en esta etapa | Puede compararse con último conteo físico para alertar faltantes posibles. |
| D-019 | Sugerencias de compra con dos motivos | Cubrir producción planificada y reponer inventario/reserva. |
| D-020 | Las compras son sugerencias, no órdenes automáticas | Administración decide qué y cuánto comprar. |
| D-021 | Mini aplicación web para clientes integrada al sistema | Registro automático con teléfono verificado; canal OTP pendiente. |
| D-022 | Modificación administrativa directa de pedidos | Se notifica al cliente y se conserva historial; no requiere aceptación previa. |
| D-023 | «Volver a pedir» desde historial | Copia a nuevo carrito editable y genera un pedido independiente. |
| D-024 | WhatsApp con modalidad automática o revisión administrativa | Configurable globalmente o por tipo de notificación; registrar fallos y reintentos. |
| D-025 | Generar etiquetas sin imprimir automáticamente | Xprinter para etiquetas de cajas; impresora convencional para etiquetas de paquetes. |
| D-026 | Entregas completas o parciales | Mantener saldo pendiente cuando la entrega sea parcial. |
| D-027 | Cliente indica fecha deseada, Donatto confirma | No se considera fecha garantizada antes de confirmación. |
| D-028 | Panel administrativo en una pantalla por secciones | Pedidos, entregas/retiros, producción, inventario, notificaciones e incidencias. |
| D-029 | Roles funcionales con permisos configurables | No vincular lógica a nombres personales. |
| D-030 | Criterio inicial de mínimo uniforme de 1 kg por materia prima | Reemplazado por criterios configurables; se conserva solo como antecedente histórico. |
| D-031 | Los umbrales y criterios de reposición de materias primas son configurables | Administración define mínimos, márgenes, niveles de alerta y anticipación por ingrediente. Referencias como 1–1,5 kg o cobertura de 3–4 producciones son ejemplos, no reglas fijas. |
| D-032 | Seguimiento de sugerencias, compras y recepciones | Registrar compra y recepción; solo la entrada efectiva actualiza inventario. Se admiten recepciones parciales y diferencias. |
| D-033 | Inventario de producto terminado basado en paquete individual | Mostrar cajas cerradas, paquetes sueltos y total de paquetes; total = cajas × paquetes por caja + sueltos. |
| D-034 | Apertura de cajas actualiza presentación sin perder unidades | Retirar paquetes de una caja cerrada recalcula cajas cerradas y sueltos; pedidos y reservas se controlan por paquete. |
| D-035 | Cantidad por caja configurable por producto/sabor | Valores actuales: talitas 50 salvo Mix 60; grisines 55 salvo Mix 60. |
| D-036 | Producto terminado dañado se descarta directamente | No se aprovecha ni se reincorpora a producción. Registrar cantidad, producto/sabor, lote si existe, fecha, responsable y observaciones. |
| D-037 | Conteo físico y conciliación documentados | Contar cajas y sueltos, calcular paquetes, comparar, registrar motivo/responsable/fecha y conservar historial. Administración revisa/autoriza según permisos. Considerar movimientos durante el conteo. |
| D-038 | Panel de producción simple con producción actual y sugerencia para el día siguiente | No construir planificador avanzado de múltiples jornadas. Mostrar producción de hoy y sugerencia para mañana. |
| D-039 | Prioridades de sugerencia de producción | 1) faltantes de pedidos confirmados; 2) productos bajo mínimos configurados; 3) otras necesidades agregadas por administración. La decisión final es administrativa. |
| D-040 | La producción se cierra como una jornada completa | No finalizar sabores individualmente. Al cierre se registran resultados reales de todos los sabores y recién entonces se actualiza el inventario. |
| D-041 | Incorporar especialidades multidisciplinarias al desarrollo | Procesos industriales, producción, inventario/abastecimiento, UX/UI, arquitectura/desarrollo, seguridad y QA. Son roles de revisión, no una afirmación de contratación de personas. |
| D-042 | El diseño se acepta globalmente al finalizar el planeamiento | Continuar módulo por módulo sin exigir aprobación aislada de cada parámetro menor; conservar estados y decisiones. |

| D-043 | Un pedido permanece «En preparación» hasta estar completo y físicamente armado | Si falta algún producto, incluso por estar pendiente de producción, no se marca «Listo». «Listo» solo indica que todos los productos y cantidades fueron preparados. |

| D-044 | La identificación de cajas por sabor durante producción/almacenamiento sigue siendo manual e independiente del sistema | No generar estas etiquetas desde la aplicación. Se mantiene separado el flujo de etiquetas de pedidos surtidos, que sí se generan desde el sistema y se imprimen manualmente con Xprinter. Las etiquetas individuales de paquetes usan impresora convencional. |

| D-045 | Los pedidos se preparan únicamente cuando están completos | No se inicia preparación física parcial. Si falta algún producto/cantidad, se espera hasta disponer de todo el pedido; luego se prepara completo y la persona responsable lo marca «Listo» al finalizar. No se requiere registrar separaciones parciales. |
| D-046 | La aplicación utiliza roles y permisos funcionales, no nombres personales | Los nombres mencionados durante el relevamiento solo identifican quién cumple una función actualmente. La lógica, interfaz y permisos del sistema deben referirse a funciones genéricas configurables. |

| D-047 | El cambio a «Listo» se comunica mediante el estado visible en el panel | No hace falta generar una notificación adicional a Administración/Ventas cuando la persona responsable termina la preparación y marca el pedido «Listo». |
| D-048 | Los pedidos «Listos» permanecen en fábrica hasta registrar su salida física | El pedido permanece en la sección «Listos» hasta que Lucas lo retira para reparto o el cliente lo retira en fábrica. «Listo» no equivale a «Entregado». Al registrar la salida se descuenta el stock físico y se libera la reserva por la cantidad efectivamente entregada; las entregas parciales conservan el saldo pendiente. |
| D-049 | Lucas selecciona pedidos listos para formar una ruta de reparto | Desde la sección «Pedidos listos», Lucas selecciona los pedidos que llevará a entregar y confirma la selección. El sistema genera una ruta con sus direcciones y permite abrirla en Google Maps. Los pedidos no seleccionados permanecen en «Listos». Confirmar la ruta no equivale a registrar la entrega al cliente. |
| D-050 | La ruta admite orden automático sugerido y orden manual | El sistema propone un orden de paradas que procure un recorrido corto y evite vueltas o retrocesos innecesarios. Lucas puede aceptar la propuesta o modificar manualmente el orden de las paradas antes de abrir la ruta en Google Maps. |

| D-051 | Los pedidos de reparto permanecen pendientes hasta la confirmación de entrega efectiva | Al retirar el pedido para reparto se registra la salida física, pero el estado queda «Pendiente de entrega». Lucas debe marcarlo «Entregado» cuando el cliente lo recibe. Si no se concreta la entrega, permanece pendiente; si es parcial, se conserva pendiente el saldo restante. |

| D-052 | Devolución física y evaluación administrativa de productos no entregados | Los productos no entregados regresan a fábrica. Administración evalúa si están aptos para volver al inventario disponible. Los dañados se descartan conforme a D-036; los incompletos o dudosos quedan bajo gestión interna y no se reincorporan automáticamente. |
| D-053 | Administración decide la asignación y reasignación de reservas | Administración determina qué pedidos reciben las unidades disponibles, puede reasignarlas entre pedidos o dejar pedidos esperando producción. No se impone una prioridad automática rígida por orden de confirmación. |
| D-054 | Tratamiento de productos al cancelar un pedido | Los productos completos, físicamente disponibles en fábrica y aptos vuelven al inventario disponible. Los dañados o incompletos quedan bajo gestión interna. Si el pedido salió de fábrica, debe regresar físicamente y ser evaluado antes de cualquier reingreso. |
| D-055 | Separación entre estados internos y estados comunicados al cliente | El sistema conserva estados internos detallados para la operación y presenta al cliente información sencilla sobre el avance. No todos los estados internos deben exponerse; la correspondencia exacta se define en el diseño de estados. |
| D-056 | Registro automático de fecha, hora y usuario responsable | Las acciones operativas relevantes registran automáticamente fecha/hora y usuario responsable, incluyendo cambios de pedido, reservas, cancelaciones, salida, entrega, devolución y disposición administrativa. |
