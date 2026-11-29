# 02 — Documento funcional

## Estado
Documento Funcional v1.1 — revisión y consolidación de la base v1.0 aprobada (D-001). Esta revisión incorpora decisiones posteriores y corrige referencias documentales sin reabrir las decisiones aprobadas. Los asuntos no resueltos se mantienen en `04-pendientes.md`. El diseño detallado completo todavía debe revisarse y aceptarse como conjunto.

## 1. Aplicación web para clientes
Se construirá una mini aplicación web responsive, integrada con el mismo sistema y base de datos.

### Acceso y registro
- El cliente nuevo llega por contacto con administración/ventas y recibe un enlace para realizar pedidos.
- Acceso mediante teléfono verificado con código OTP por SMS o WhatsApp; el canal exacto queda pendiente de evaluación.
- La sesión debe persistir en el dispositivo y no solicitar código en cada visita; podrá cerrarse, expirar o requerir nueva verificación por seguridad.
- El registro es automático para cualquier cliente con teléfono verificado; no requiere aprobación administrativa.
- El permiso de grisines es independiente del registro.

### Perfil y direcciones
Guardar nombre y apellido, nombre del comercio si corresponde, teléfono verificado, localidad y direcciones. El cliente puede guardar varias direcciones y elegir una al realizar cada pedido; agregar direcciones adicionales es opcional.

### Catálogo
- Mostrar nombre y presentación, sin cantidades disponibles, stock ni estados de disponibilidad.
- Talitas visibles para todos los clientes registrados.
- Grisines solo para clientes autorizados, ocultos por completo para los demás y bloqueados también en backend.
- El catálogo de grisines incluye solo los siete sabores autorizados detallados en el relevamiento.

### Carrito y pedido
- Elegir sabores y cantidades.
- Permitir cajas completas y unidades sueltas en el mismo pedido.
- Cantidades ingresadas directamente en campos numéricos; no depender exclusivamente de controles +/-.
- Mantener la selección al navegar.
- Mostrar total de paquetes por sabor; no mostrar importes ni cálculos financieros.
- Permitir revisar, modificar, agregar o eliminar productos antes de enviar.
- La cantidad de paquetes por caja se configura por producto y sabor desde administración. Valores operativos actuales: talitas, 50 paquetes por caja excepto Mix de semillas, 60; grisines, 55 paquetes por caja excepto Mix de semillas, 60.
- Elegir entrega o retiro en fábrica.
- Indicar dirección y fecha deseada. La fecha queda sujeta a confirmación de Donatto.
- Pantalla final con resumen de productos, modalidad, dirección y fecha deseada antes de enviar.

### Envío e historial
- Enviar genera ID de pedido y lo ingresa al sistema en estado pendiente de revisión.
- La notificación de recepción no equivale a confirmación comercial.
- El cliente consulta el historial y una representación sencilla del avance del pedido. La aplicación mantiene por separado los estados internos detallados para el control operativo y los estados comunicados al cliente; no es obligatorio exponer al cliente cada estado interno. La correspondencia exacta entre ambos niveles se documenta como propuesta en `07-estados-del-pedido.md` y permanece pendiente de validación.
- «Volver a pedir» copia productos y cantidades de un pedido anterior a un carrito nuevo editable; el nuevo pedido es independiente y sigue el flujo normal.

### Modificaciones de pedidos
Decisión aprobada: administración puede modificar cantidades y/o fecha y confirmar directamente los cambios, sin requerir aceptación previa del cliente. Se conserva el pedido original, los cambios, quién los realizó y cuándo. El cliente ve el pedido actualizado y su historial.

### Notificaciones
Se admiten dos modalidades de WhatsApp:
1. Automática: el sistema envía el mensaje automáticamente.
2. Revisión administrativa: el sistema prepara el mensaje y administración lo revisa, modifica y envía manualmente.

La modalidad puede configurarse globalmente o por tipo de notificación. Ejemplos: recibido automático, confirmado manual, modificado manual, listo automático y entrega automática. Registrar fallos y permitir reintento/intervención.

## 2. Panel administrativo
Panel principal en una sola pantalla, organizado por secciones:
- Pedidos nuevos, confirmados, en preparación y listos.
- Entregas pendientes y retiros.
- Producción pendiente, en marcha y registrada.
- Inventario de productos terminados y materias primas, con alertas.
- Notificaciones, incidencias y atención.
- Accesos a módulos.

Roles funcionales: administración/ventas, inventario, producción, preparación de pedidos y distribución/entregas. Los permisos se asignan por rol y administración puede personalizarlos por usuario. No vincular la lógica a nombres personales. Usuarios iniciales informados: tres usuarios con rol de administración y una persona con funciones de preparación de pedidos/actualización de stock.

El sistema debe funcionar en celular y computadora.

## 3. Gestión administrativa de pedidos
Mostrar ID, cliente/comercio, productos/sabores/cantidades, modalidad, dirección, fecha deseada, estado e historial de modificaciones. Acciones: confirmar, modificar y cancelar.

Al abrir un pedido nuevo, el sistema verifica inventario y muestra disponible, faltante y necesidad de producción. Esta verificación no confirma automáticamente el pedido: la decisión final es de administración.

## 4. Reglas de inventario de producto terminado

### Unidad de control y presentación
- La unidad base de inventario es el paquete individual.
- El sistema debe mostrar simultáneamente cajas cerradas, paquetes sueltos y total de paquetes, incluyendo los que están dentro de cajas cerradas.
- Fórmula: total de paquetes = (cajas cerradas × paquetes por caja configurados) + paquetes sueltos.
- Al abrir una caja para retirar unidades, recalcular cajas cerradas, paquetes sueltos y total.
- La cantidad de paquetes por caja se configura desde administración para cada producto/sabor, no queda codificada como regla inmutable.
- Valores operativos actuales: talitas, 50 por caja excepto Mix de semillas, 60; grisines, 55 por caja excepto Mix de semillas, 60.
- La misma unidad individual debe usarse en pedidos, reservas, preparación, entregas y conteos, aunque la interfaz también muestre cajas.

### Stock y reservas
Definiciones:
- Stock físico: cantidad realmente existente en fábrica, expresada en paquetes individuales y visualizada también en cajas cerradas/sueltos.
- Reservado: cantidad asignada a pedidos confirmados.
- Disponible = físico − reservado.

Movimientos:
- Al confirmar un pedido: identificar las cantidades disponibles y faltantes; la confirmación no descuenta stock físico.
- La asignación de las unidades disponibles a los pedidos queda bajo decisión de administración. Administración puede asignarlas, reasignarlas entre pedidos o decidir que un pedido espere producción. No se aplica una prioridad automática rígida por orden de confirmación.
- Faltantes: quedan identificados como pendientes de producción.
- Al registrar la producción real y cerrar la jornada: aumentar stock físico con las cantidades efectivamente contadas.
- Al marcar pedido «Listo»: no disminuir stock físico; permanece reservado en fábrica.
- Al entregar o retirar físicamente: disminuir stock físico y liberar la reserva correspondiente.
- Cancelación: liberar la asignación/reserva del pedido. Los productos completos, físicamente disponibles en fábrica y en condiciones aptas vuelven al inventario disponible. Los productos dañados o incompletos no se reincorporan automáticamente: quedan bajo gestión y resolución interna. Si el pedido ya había salido de fábrica, primero debe regresar físicamente y pasar por la evaluación administrativa.
- Modificación: recalcular las cantidades asignadas y registrar historial.
- Entrega parcial: registrar únicamente lo efectivamente entregado como entrega al cliente; el saldo no entregado permanece pendiente. Los productos no entregados regresan físicamente a fábrica. Administración evalúa si están completos y aptos para volver al inventario disponible; los dañados se descartan y los incompletos o dudosos quedan bajo gestión interna, sin reincorporación automática.
- No contar estimaciones ni producción en marcha como stock.

### Descartes y ajustes
- Los productos terminados dañados se descartan directamente; no se aprovechan ni se reincorporan a producción. Los productos incompletos o con alguna condición dudosa quedan bajo evaluación y resolución interna, sin volver al inventario disponible hasta que administración determine su disposición.
- El descarte registra producto/sabor, cantidad en paquetes individuales, lote si está identificado, fecha, responsable y observaciones opcionales.
- El sistema actualiza cajas cerradas, paquetes sueltos y total según corresponda, y conserva el historial.
- Otros movimientos extraordinarios deben quedar identificados por motivo, cantidad, fecha, responsable y lote cuando corresponda. No eliminar movimientos anteriores: corregir mediante un nuevo registro vinculado.

### Conteo físico y conciliación
- Permitir conteos por todos los productos o por productos/sabores seleccionados.
- Registrar cajas cerradas y paquetes sueltos; calcular automáticamente el total individual.
- Comparar el conteo físico con el stock del sistema y mostrar diferencias.
- Registrar motivo, responsable, fecha/hora, cantidades anteriores y nuevas.
- Administración podrá revisar y autorizar ajustes según permisos configurables.
- Considerar los movimientos ocurridos durante el conteo para que la conciliación no genere diferencias incorrectas.

### Lotes y vencimientos
Cada producción tendrá lote y datos de trazabilidad. El sistema deberá poder relacionar lotes terminados con las materias primas utilizadas cuando esa información esté disponible. Los controles concretos de vida útil y vencimiento se mantienen sujetos a completar datos reales.

### Mínimos y alertas
Los mínimos de productos terminados, umbrales, márgenes y anticipación de alertas serán configurables por administración. La referencia anterior de un mínimo fijo de dos cajas por sabor no debe tratarse como regla universal obligatoria.

## 5. Planificación y registro de producción

### Planificación y sugerencias
- La planificación del día siguiente debe quedar definida entre las 12:00 y las 13:00 del día anterior, por la preparación anticipada de masa.
- La pantalla principal de producción debe ser sencilla y reunir en una misma vista la producción de hoy (cantidades planificadas/en marcha) y la sugerencia para la próxima producción del día siguiente.
- No se requiere un planificador avanzado de múltiples jornadas.
- El sistema sugiere producción considerando: faltantes de pedidos confirmados; productos por debajo de los mínimos configurados; producción en marcha como contexto/proyección, nunca como stock; y otras necesidades que administración quiera agregar.
- Las prioridades sugeridas son: 1) cubrir faltantes de pedidos confirmados; 2) reponer productos por debajo de mínimos configurados; 3) otras producciones decididas por administración.
- Administración puede aceptar, modificar, agregar o quitar sabores y cantidades, y dejar necesidades pendientes.
- La planificación admite múltiples sabores y cantidades de tandas libremente combinables, sin listas cerradas ni límites artificiales.
- Mostrar rendimiento estimado y materias primas necesarias por sabor/producción y consolidadas.
- Las estimaciones históricas/orientativas conocidas son: 4 recetas ≈ 2 cajas; 6 recetas ≈ 3 cajas como estimación conservadora (a veces 3–4); 8 recetas ≈ 5 cajas. No son garantías ni inventario real; validar por sabor con rendimientos reales.

### Producción como jornada completa
- La producción diaria se gestiona como un conjunto/jornada con varios sabores, no como producciones que se finalizan individualmente por sabor.
- No habrá una acción para finalizar cada sabor por separado.
- Durante la jornada se muestran los sabores y cantidades en marcha, sin aumentar el stock físico.
- Al terminar la producción del día, el responsable cierra la jornada completa.
- En ese cierre registra los resultados reales de todos los sabores: cajas cerradas y paquetes sueltos por sabor.
- Solo al confirmar el cierre completo se registra la producción real y se actualiza el inventario físico de todos los sabores.
- Conservar historial de la jornada y trazabilidad de lotes.

### Rendimiento y consumos
Separar siempre:
- Rendimiento estimado.
- Producción planificada/en marcha.
- Producción real terminada y registrada.

Para materias primas, diferenciar consumo teórico de receta, consumo ajustado específicamente para esa planificación (por ejemplo, agua y levadura por clima/humedad) y consumo real registrado al finalizar. Los ajustes puntuales no modifican la receta base ni futuras planificaciones.

## 6. Materias primas y abastecimiento
- Calcular consumo estimado a partir de recetas y planificación, consolidado por ingrediente y con desglose por sabor/producción.
- Todos los líquidos de recetas y cálculos de producción se expresan en gramos.
- Separar unidad de consumo de presentación de compra/recepción.
- No asumir conversiones masa-volumen ni densidades sin equivalencias confirmadas.
- Para agua y levadura mantener receta base, ajuste puntual de planificación por clima/humedad y consumo real registrado como valores separados.
- Los ajustes de una producción no modifican la receta base ni futuras planificaciones.
- Queso rallado: estimación promedio de 900 g por carro, variable; 2 recetas por carro.
- El consumo estimado no descuenta automáticamente el inventario de materias primas en esta etapa. Puede compararse con el último conteo físico para señalar faltantes posibles.
- Las materias primas tienen stock mínimo, márgenes de seguridad, niveles de alerta y anticipación de reposición configurables por administración, individualmente según corresponda.
- Las referencias operativas compartidas (por ejemplo, cobertura de varias producciones, bolsas, baldes o cantidades de condimentos) son ejemplos de funcionamiento actual, no reglas fijas ni valores predeterminados obligatorios.
- El sistema debe sugerir compras por dos motivos: cubrir producción planificada y reponer inventario/reserva.
- Fórmula general de sugerencia consolidada: consumo previsto de producción + stock mínimo/reserva objetivo − último stock físico registrado. Si el resultado es positivo, puede sugerirse esa necesidad; el cálculo debe respetar unidades compatibles y no inventar conversiones. Evitar duplicar necesidades.
- Si no hay producción planificada, se considera la necesidad de reposición respecto del mínimo configurado.
- La sugerencia no modifica el inventario ni genera órdenes automáticas. Administración decide qué comprar y puede ajustar cantidades.

## 7. Compras, recepción y trazabilidad de materias primas

El alcance de trazabilidad por lote, FEFO y consumo por lote para la primera versión frente a fases posteriores continúa pendiente (P-04). No se debe interpretar esta sección como aprobación de todas esas capacidades para la primera versión.
- Administración puede registrar proveedor, materia prima, presentación, cantidad comprada, fecha y comprobante opcional.
- Una compra puede recibirse en varias entregas; permitir recepciones parciales y diferencias entre cantidad comprada y recibida.
- En cada recepción registrar cantidad efectivamente recibida, fecha de recepción, fecha de fabricación y vencimiento cuando estén disponibles, lote del proveedor y observaciones/diferencias.
- Una misma materia prima puede tener más de un proveedor.
- El inventario se actualiza únicamente con cantidades efectivamente recibidas y registradas; una sugerencia o compra no aumenta stock.
- Conservar historial de sugerencia, compra y recepción.
- Mantener lotes de materias primas y su cantidad restante conocida, vinculando proveedor y fechas.
- Relacionar, cuando sea posible, lotes de materias primas con jornadas/lotes de producción y productos terminados.
- Alertas de vencimiento configurables.
- Sugerir uso del lote con vencimiento más próximo (FEFO), sin imponer consumo automático si la operación requiere otra cosa.
- Comparar consumo teórico, consumo ajustado y consumo real; registrar diferencias y observaciones.
- El consumo real registrado no modifica automáticamente las recetas originales. Las recetas solo cambian mediante modificación administrativa.

## 8. Preparación y etiquetas

Los estados y sus transiciones se detallan en `07-estados-del-pedido.md`.

### Preparación de pedidos
- El panel administrativo tendrá una sección de pedidos para preparar.
- La persona responsable revisa cada pedido y prepara los productos y cantidades indicados.
- No se inicia el armado físico parcial. Si falta algún producto o cantidad, incluso si está pendiente de producción del mismo día, se espera hasta que el pedido pueda completarse íntegramente.
- Cuando todos los productos y cantidades están disponibles, la persona responsable prepara el pedido completo.
- Solo al terminar el armado completo se marca «Listo».
- Al marcar el pedido «Listo», el cambio de estado queda visible en el panel administrativo. No se requiere una notificación adicional a Administración/Ventas.
- El pedido permanece en la sección «Listos» mientras siga físicamente en fábrica, aunque esté preparado.
- «Listo» no equivale a «Entregado»: cuando distribución retira el pedido para reparto o cuando el cliente lo retira en fábrica, se registra la salida física y el pedido pasa al estado de entrega/retiro correspondiente.
- La salida física descuenta del stock los paquetes entregados y libera la reserva correspondiente. Si la entrega es parcial, se descuenta y libera únicamente la parte efectivamente entregada, conservando el saldo pendiente.
- Tener stock disponible no significa que el pedido ya esté preparado; «Listo» confirma que el armado terminó.
- No registrar separaciones parciales ni crear un flujo adicional para ellas.

### Etiquetas
Hay dos procesos distintos de identificación y etiquetado:

1. **Identificación de cajas por sabor durante la producción y el almacenamiento:** continúa siendo un procedimiento manual e independiente del sistema. No se genera ni se administra desde la aplicación. Se utiliza para identificar el contenido/sabor de cada caja y dejar espacio para escribir el nombre del cliente cuando corresponda.
2. **Etiquetas de pedidos surtidos:** el sistema genera las etiquetas correspondientes al confirmar el pedido. La impresión no es automática: la persona responsable revisa el pedido y pulsa manualmente «Imprimir» desde la computadora conectada a la Xprinter. Estas etiquetas identifican el pedido y su contenido para facilitar la preparación.

Las etiquetas individuales de paquetes se imprimen por separado en hojas normales mediante una impresora convencional; no deben confundirse con las etiquetas adhesivas Xprinter.

## 9. Distribución y retiro

Los estados y sus transiciones se detallan en `07-estados-del-pedido.md`.
- El rol de distribución/entregas consulta desde una vista/sección «Pedidos listos» los pedidos que ya están preparados y continúan en fábrica.
- Selecciona de esa lista los pedidos que llevará para entregar. Los pedidos no seleccionados permanecen en «Listos» sin cambios.
- Al confirmar la selección, el sistema propone automáticamente un orden conveniente de las paradas, procurando un recorrido corto y evitando vueltas o retrocesos innecesarios. La propuesta es orientativa y debe considerar las direcciones seleccionadas.
- La persona responsable de distribución también puede ordenar manualmente las paradas y modificar el orden sugerido antes de iniciar el recorrido.
- Una vez definido el orden, el sistema permite abrir la ruta en Google Maps para realizar el recorrido.
- La selección y confirmación de pedidos para una ruta no significa que ya fueron entregados a los clientes. Debe registrarse la salida física de los pedidos cuando distribución los retira para reparto.
- La vista móvil debe permitir consultar destinatario, dirección y datos necesarios del pedido, y registrar cada entrega con incidencias.
- Cuando el repartidor retira un pedido para reparto, se registra su salida física y queda en estado «Pendiente de entrega»; no se marca «Entregado» por salir de fábrica ni por iniciar/completar la ruta.
- El pedido permanece pendiente hasta que se registre expresamente la entrega efectiva al cliente. Si no logra entregarse, continúa pendiente para una entrega posterior.
- Admitir entrega completa y parcial. En una entrega parcial, registrar la cantidad efectivamente entregada y mantener pendiente el saldo restante; el pedido solo queda completamente «Entregado» cuando no reste cantidad por entregar.
- Los productos que no se entreguen deben regresar físicamente a fábrica. Administración evalúa su estado y determina si están aptos para reincorporarse al inventario disponible. Los dañados se descartan conforme a la regla de productos dañados; los incompletos o dudosos quedan bajo gestión interna y no se reincorporan automáticamente.
- Para retiro en fábrica, registrar la salida cuando el cliente efectivamente retira el pedido.

## 10. Administración y configuración
- Administración configura mínimos, márgenes, alertas y criterios de reposición de materias primas y productos terminados.
- Administración configura paquetes por caja para cada producto/sabor.
- Administración configura permisos individuales según perfiles funcionales.
- Toda modificación de parámetros críticos debe conservar historial de quién cambió qué y cuándo.
- El sistema registra automáticamente la fecha y hora, junto con el usuario responsable, en las acciones operativas relevantes: confirmaciones y modificaciones, asignaciones/reasignaciones de reservas, cancelaciones, salida física, entrega completa o parcial, devolución a fábrica y evaluación/disposición administrativa de productos devueltos. No se requiere que el usuario introduzca manualmente la fecha y hora.

## 11. Fuera de alcance confirmado
No desarrollar módulo financiero de precios, cobros, pagos, deudas o ganancias. Los precios particulares son gestionados por administración/finanzas.
