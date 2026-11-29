# 03 — Registro de decisiones aprobadas

Este registro es la fuente única de IDs de decisión. Antes de crear una decisión, buscar el asunto y sus equivalentes en este documento. No borrar decisiones anteriores: conservar el ID y marcar su estado como Vigente, Reemplazada o Fusionada, indicando el ID que la sustituye o absorbe. Las propuestas no aprobadas se registran como P-xx y nunca se tratan como requisitos implementables.

**Criterio de confirmación:** «Confirmado por el usuario» indica confirmación explícita del usuario; no equivale a validación independiente por un rol operativo. La validación operativa pendiente se conserva como tal.

| ID | Estado | Decisión aprobada | Alcance / aclaración | Confirmación |
|---|---|---|---|
| D-001 | Vigente | Relevamiento inicial y Documento Funcional v1.0 aprobados | No reabrir ni volver a pedir datos ya relevados sin una razón concreta. | Confirmado por el usuario |
| D-002 | Vigente | Repositorio exclusivo y privado para Donatto | No mezclar AURA ni otros proyectos. | Confirmado por el usuario |
| D-003 | Vigente | Sistema y app cliente íntegramente en español | Aplica a toda la interfaz y mensajes. | Confirmado por el usuario |
| D-004 | Vigente | Donatto se presenta principalmente como fábrica de talitas | Grisines solo para distribuidores específicos autorizados. | Confirmado por el usuario |
| D-005 | Vigente | Catálogo general oculta grisines | Permiso individual; ocultamiento en toda la interfaz y bloqueo backend. | Confirmado por el usuario |
| D-006 | Vigente | Talitas: cajas operativas de 50 paquetes, excepto Mix de semillas con 60 | Cantidad por caja configurable por administración para cada sabor/producto. Se admiten cajas y unidades sueltas combinadas. | Confirmado por el usuario |
| D-007 | Vigente | Grisines: cajas operativas de 55 paquetes, excepto Mix de semillas con 60 | Corrige el dato anterior de 50 paquetes por caja. Cantidad configurable por administración para cada sabor/producto. Solo siete sabores y clientes autorizados. | Confirmado por el usuario |
| D-008 | Vigente | No crear módulo financiero | Precios particulares y gestión financiera quedan con administración/finanzas. | Confirmado por el usuario |
| D-009 | Vigente | Producción diaria flexible | Combinar libremente cantidades de tandas por sabor; no limitar a combinaciones fijas. | Confirmado por el usuario |
| D-010 | Vigente | 2 recetas equivalen a 1 carro | Relación operativa usada para planificación. | Confirmado por el usuario |
| D-011 | Vigente | Rendimientos por tanda son estimaciones | 4≈2 cajas; 6≈3 cajas conservadoras (a veces 3–4); 8≈5 cajas. No son stock real ni garantías. | Confirmado por el usuario |
| D-012 | Vigente | Mínimos de productos terminados configurables por administración | Reemplaza la referencia anterior de mínimo fijo de 2 cajas por sabor. | Confirmado por el usuario |
| D-013 | Vigente | Corte de planificación del día siguiente: 12:00–13:00 | La masa se prepara el día anterior. | Confirmado por el usuario |
| D-014 | Vigente | Producción real se registra por conteo final de jornada | Cajas completas y paquetes sueltos por sabor. | Confirmado por el usuario |
| D-015 | Vigente | La producción en marcha no es inventario | Solo producción real terminada y registrada aumenta stock físico. | Confirmado por el usuario |
| D-016 | Vigente | Líquidos de recetas y cálculos en gramos | Agua, aceite y cualquier otro líquido; no asumir densidades ni conversiones. | Confirmado por el usuario |
| D-017 | Vigente | Separar receta base, ajuste de planificación y consumo real | Aplica especialmente a agua y levadura. | Confirmado por el usuario |
| D-018 | Vigente | Consumo estimado de materias primas no descuenta stock en esta etapa | Puede compararse con último conteo físico para alertar faltantes posibles. | Confirmado por el usuario |
| D-019 | Vigente | Sugerencias de compra con dos motivos | Cubrir producción planificada y reponer inventario/reserva. | Confirmado por el usuario |
| D-020 | Vigente | Las compras son sugerencias, no órdenes automáticas | Administración decide qué y cuánto comprar. | Confirmado por el usuario |
| D-021 | Vigente | Mini aplicación web para clientes integrada al sistema | Registro automático con teléfono verificado; canal OTP pendiente. | Confirmado por el usuario |
| D-022 | Vigente | Modificación administrativa directa de pedidos | Se notifica al cliente y se conserva historial; no requiere aceptación previa. | Confirmado por el usuario |
| D-023 | Vigente | «Volver a pedir» desde historial | Copia a nuevo carrito editable y genera un pedido independiente. | Confirmado por el usuario |
| D-024 | Vigente | WhatsApp con modalidad automática o revisión administrativa | Configurable globalmente o por tipo de notificación; registrar fallos y reintentos. | Confirmado por el usuario |
| D-025 | Vigente | Generar etiquetas sin imprimir automáticamente | Xprinter para etiquetas de cajas; impresora convencional para etiquetas de paquetes. | Confirmado por el usuario |
| D-026 | Vigente | Entregas completas o parciales | Mantener saldo pendiente cuando la entrega sea parcial. | Confirmado por el usuario |
| D-027 | Vigente | Cliente indica fecha deseada, Donatto confirma | No se considera fecha garantizada antes de confirmación. | Confirmado por el usuario |
| D-028 | Vigente | Panel administrativo en una pantalla por secciones | Pedidos, entregas/retiros, producción, inventario, notificaciones e incidencias. | Confirmado por el usuario |
| D-029 | Fusionada en D-046 | Roles funcionales con permisos configurables | No vincular lógica a nombres personales. | Confirmado por el usuario |
| D-030 | Reemplazada por D-031 | Criterio inicial de mínimo uniforme de 1 kg por materia prima | Reemplazado por criterios configurables; se conserva solo como antecedente histórico. | Confirmado por el usuario |
| D-031 | Vigente | Los umbrales y criterios de reposición de materias primas son configurables | Administración define mínimos, márgenes, niveles de alerta y anticipación por ingrediente. Referencias como 1–1,5 kg o cobertura de 3–4 producciones son ejemplos, no reglas fijas. | Confirmado por el usuario |
| D-032 | Vigente | Seguimiento de sugerencias, compras y recepciones | Registrar compra y recepción; solo la entrada efectiva actualiza inventario. Se admiten recepciones parciales y diferencias. | Confirmado por el usuario |
| D-033 | Vigente | Inventario de producto terminado basado en paquete individual | Mostrar cajas cerradas, paquetes sueltos y total de paquetes; total = cajas × paquetes por caja + sueltos. | Confirmado por el usuario |
| D-034 | Vigente | Apertura de cajas actualiza presentación sin perder unidades | Retirar paquetes de una caja cerrada recalcula cajas cerradas y sueltos; pedidos y reservas se controlan por paquete. | Confirmado por el usuario |
| D-035 | Vigente | Cantidad por caja configurable por producto/sabor | Valores actuales: talitas 50 salvo Mix 60; grisines 55 salvo Mix 60. | Confirmado por el usuario |
| D-036 | Vigente | Producto terminado dañado se descarta directamente | No se aprovecha ni se reincorpora a producción. Registrar cantidad, producto/sabor, lote si existe, fecha, responsable y observaciones. | Confirmado por el usuario |
| D-037 | Vigente | Conteo físico y conciliación documentados | Contar cajas y sueltos, calcular paquetes, comparar, registrar motivo/responsable/fecha y conservar historial. Administración revisa/autoriza según permisos. Considerar movimientos durante el conteo. | Confirmado por el usuario |
| D-038 | Vigente | Panel de producción simple con producción actual y sugerencia para el día siguiente | No construir planificador avanzado de múltiples jornadas. Mostrar producción de hoy y sugerencia para mañana. | Confirmado por el usuario |
| D-039 | Vigente | Prioridades de sugerencia de producción | 1) faltantes de pedidos confirmados; 2) productos bajo mínimos configurados; 3) otras necesidades agregadas por administración. La decisión final es administrativa. | Confirmado por el usuario |
| D-040 | Vigente | La producción se cierra como una jornada completa | No finalizar sabores individualmente. Al cierre se registran resultados reales de todos los sabores y recién entonces se actualiza el inventario. | Confirmado por el usuario |
| D-041 | Vigente | Incorporar especialidades multidisciplinarias al desarrollo | Procesos industriales, producción, inventario/abastecimiento, UX/UI, arquitectura/desarrollo, seguridad y QA. Son roles de revisión, no una afirmación de contratación de personas. | Confirmado por el usuario |
| D-042 | Vigente | El diseño se acepta globalmente al finalizar el planeamiento | Continuar módulo por módulo sin exigir aprobación aislada de cada parámetro menor; conservar estados y decisiones. | Confirmado por el usuario |

| D-043 | Reemplazada por D-045 | Un pedido permanece «En preparación» hasta estar completo y físicamente armado | Si falta algún producto, incluso por estar pendiente de producción, no se marca «Listo». «Listo» solo indica que todos los productos y cantidades fueron preparados. | Confirmado por el usuario |

| D-044 | Vigente | La identificación de cajas por sabor durante producción/almacenamiento sigue siendo manual e independiente del sistema | No generar estas etiquetas desde la aplicación. Se mantiene separado el flujo de etiquetas de pedidos surtidos, que sí se generan desde el sistema y se imprimen manualmente con Xprinter. Las etiquetas individuales de paquetes usan impresora convencional. | Confirmado por el usuario |

| D-045 | Vigente | Los pedidos se preparan únicamente cuando están completos | No se inicia preparación física parcial. Si falta algún producto/cantidad, se espera hasta disponer de todo el pedido; luego se prepara completo y la persona responsable lo marca «Listo» al finalizar. No se requiere registrar separaciones parciales. | Confirmado por el usuario |
| D-046 | Vigente | La aplicación utiliza roles y permisos funcionales, no nombres personales | Los nombres mencionados durante el relevamiento solo identifican quién cumple una función actualmente. La lógica, interfaz y permisos del sistema deben referirse a funciones genéricas configurables. | Confirmado por el usuario |

| D-047 | Vigente | El cambio a «Listo» se comunica mediante el estado visible en el panel | No hace falta generar una notificación adicional a Administración/Ventas cuando la persona responsable termina la preparación y marca el pedido «Listo». | Confirmado por el usuario |
| D-048 | Vigente | Los pedidos «Listos» permanecen en fábrica hasta registrar su salida física | El pedido permanece en la sección «Listos» hasta que distribución lo retira para reparto o el cliente lo retira en fábrica. «Listo» no equivale a «Entregado». Al registrar la salida se descuenta el stock físico y se libera la reserva por la cantidad efectivamente entregada; las entregas parciales conservan el saldo pendiente. | Confirmado por el usuario |
| D-049 | Vigente | Distribución selecciona pedidos listos para formar una ruta de reparto | Desde la sección «Pedidos listos», la persona responsable de distribución selecciona los pedidos que llevará a entregar y confirma la selección. El sistema genera una ruta con sus direcciones y permite abrirla en Google Maps. Los pedidos no seleccionados permanecen en «Listos». Confirmar la ruta no equivale a registrar la entrega al cliente. | Confirmado por el usuario |
| D-050 | Vigente | La ruta admite orden automático sugerido y orden manual | El sistema propone un orden de paradas que procure un recorrido corto y evite vueltas o retrocesos innecesarios. la persona responsable de distribución puede aceptar la propuesta o modificar manualmente el orden de las paradas antes de abrir la ruta en Google Maps. | Confirmado por el usuario |

| D-051 | Vigente | Los pedidos de reparto permanecen pendientes hasta la confirmación de entrega efectiva | Al retirar el pedido para reparto se registra la salida física, pero el estado queda «Pendiente de entrega». la persona responsable de distribución debe marcarlo «Entregado» cuando el cliente lo recibe. Si no se concreta la entrega, permanece pendiente; si es parcial, se conserva pendiente el saldo restante. | Confirmado por el usuario |

| D-052 | Vigente | Devolución física y evaluación administrativa de productos no entregados | Los productos no entregados regresan a fábrica. Administración evalúa si están aptos para volver al inventario disponible. Los dañados se descartan conforme a D-036; los incompletos o dudosos quedan bajo gestión interna y no se reincorporan automáticamente. | Confirmado por el usuario |
| D-053 | Vigente | Administración decide la asignación y reasignación de reservas | Administración determina qué pedidos reciben las unidades disponibles, puede reasignarlas entre pedidos o dejar pedidos esperando producción. No se impone una prioridad automática rígida por orden de confirmación. | Confirmado por el usuario |
| D-054 | Vigente | Tratamiento de productos al cancelar un pedido | Los productos completos, físicamente disponibles en fábrica y aptos vuelven al inventario disponible. Los dañados o incompletos quedan bajo gestión interna. Si el pedido salió de fábrica, debe regresar físicamente y ser evaluado antes de cualquier reingreso. | Confirmado por el usuario |
| D-055 | Vigente | Separación entre estados internos y estados comunicados al cliente | El sistema conserva estados internos detallados para la operación y presenta al cliente información sencilla sobre el avance. No todos los estados internos deben exponerse; la correspondencia exacta se define en el diseño de estados. | Confirmado por el usuario |
| D-056 | Vigente | Registro automático de fecha, hora y usuario responsable | Las acciones operativas relevantes registran automáticamente fecha/hora y usuario responsable, incluyendo cambios de pedido, reservas, cancelaciones, salida, entrega, devolución y disposición administrativa. | Confirmado por el usuario |


## B. Propuestas pendientes de validación (NO aprobadas)

Las propuestas no son decisiones ni requisitos implementables. Se mantienen con IDs P-xx hasta que el usuario las confirme. P-01 y P-02 están resueltas por D-052 y D-053; el tratamiento de cancelaciones está resuelto por D-054. No reabrirlas ni crear IDs duplicados.

| ID | Estado | Propuesta | Motivo / relación con decisiones | Validar con |
|---|---|---|---|---|
| P-03 | Pendiente | Mostrar un stock estimado de materias primas calculado a partir del último conteo, recepciones y consumo estimado, siempre rotulado como estimado y con fecha del último conteo. | D-018 no descuenta consumo estimado del stock físico; una estimación no debe presentarse como inventario real. | Administración + inventario |
| P-04 | Pendiente | Definir el alcance de la primera versión y de una fase posterior para trazabilidad por lote de materias primas, FEFO y consumo por lote. | El Documento Funcional describe estas capacidades, pero su alcance inicial no está decidido. | Administración |
| P-05 | Pendiente | Definir protección ante edición simultánea de un mismo pedido; avisar si el pedido cambió desde que un usuario lo abrió y evitar sobrescrituras. | Evitar pérdida de cambios cuando trabajan varios usuarios. | Administración |
| P-06 | Pendiente | Antes de activar mensajes automáticos de WhatsApp, confirmar consentimiento del cliente, plantillas aprobadas y costo por mensaje del proveedor. | Condiciona la implementación de la modalidad automática de D-024. | Administración |
| P-07 | Pendiente | Definir qué sucede con pedidos abiertos y con «Volver a pedir» si se retira a un cliente el permiso de grisines. | D-005 define ocultamiento y bloqueo de catálogo, pero no el tratamiento de pedidos en curso. | Administración |
| P-08 | Pendiente | Realizar un recorrido en papel por módulo con el rol operativo, siguiendo un día real desde pedido hasta producción, preparación y entrega. | Actividad de validación previa a la aceptación global del diseño (D-042); no es una función de software. | Roles operativos |
| P-09 | Pendiente | Definir cómo calcular y rotular la sugerencia de producción para mañana cuando el corte de 12:00–13:00 ocurre antes del cierre de la jornada actual. | D-013 y D-040 se solapan temporalmente. | Producción + administración |

## C. Regla para nuevas decisiones

Antes de crear un ID nuevo, buscar el tema y sus sinónimos en este registro. Si ya existe, actualizar la decisión existente o crear una nueva solo si modifica/reemplaza explícitamente otra, indicando los IDs afectados. Los asuntos no aprobados permanecen como P-xx. No reutilizar IDs ni convertir propuestas en decisiones sin confirmación explícita.
