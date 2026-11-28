# 02 — Documento funcional

## Estado
Documento Funcional v1.0: aprobado. Este archivo consolida el comportamiento funcional confirmado hasta la fecha. Los asuntos no resueltos se mantienen en `04-pendientes.md`.

## 1. Aplicación web para clientes
Se construirá una mini aplicación web responsive, integrada con el mismo sistema y base de datos.

### Acceso y registro
- El cliente nuevo llega por contacto con Vani y recibe un enlace para realizar pedidos.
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
- Mix de semillas: 60 paquetes por caja; resto de talitas: 50.
- Elegir entrega o retiro en fábrica.
- Indicar dirección y fecha deseada. La fecha queda sujeta a confirmación de Donatto.
- Pantalla final con resumen de productos, modalidad, dirección y fecha deseada antes de enviar.

### Envío e historial
- Enviar genera ID de pedido y lo ingresa al sistema en estado pendiente de revisión.
- La notificación de recepción no equivale a confirmación comercial.
- El cliente consulta historial y estados: Recibido, En revisión, Confirmado, En preparación, Listo, Entrega parcial, Entregado y Cancelado. Los estados internos pueden ser más detallados.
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

Roles funcionales: administración/ventas, inventario, producción, preparación de pedidos y distribución/entregas. Los permisos se asignan por rol y administración puede personalizarlos por usuario. No vincular la lógica a nombres personales. Usuarios iniciales informados: tres administradores (Cami, Vani y Lucas) y la persona que prepara pedidos/actualiza stock.

El sistema debe funcionar en celular y computadora.

## 3. Gestión administrativa de pedidos
Mostrar ID, cliente/comercio, productos/sabores/cantidades, modalidad, dirección, fecha deseada, estado e historial de modificaciones. Acciones: confirmar, modificar y cancelar.

Al abrir un pedido nuevo, el sistema verifica inventario y muestra disponible, faltante y necesidad de producción. Esta verificación no confirma automáticamente el pedido: la decisión final es de administración.

## 4. Reglas de inventario de producto terminado
Definiciones:
- Stock físico: cantidad realmente existente en fábrica.
- Reservado: cantidad asignada a pedidos confirmados.
- Disponible = físico − reservado.

Movimientos:
- Al confirmar pedido: reservar cantidades disponibles; no descontar stock físico.
- Faltantes: quedan identificados como pendientes de producción.
- Al registrar producción real: aumentar stock físico.
- Al marcar pedido «Listo»: no disminuir stock físico; permanece reservado en fábrica.
- Al entregar o retirar físicamente: disminuir stock físico y liberar la reserva correspondiente.
- Cancelación: liberar reserva.
- Modificación: recalcular reservas y registrar historial.
- Entrega parcial: descontar lo entregado, liberar reserva solo por lo entregado y mantener el saldo pendiente.

No contar estimaciones ni producción en marcha como stock.

## 5. Planificación de producción
La planificación del día siguiente debe cerrarse entre las 12:00 y las 13:00 del día anterior, por la preparación anticipada de masa.

El sistema debe sugerir producción para:
1. Cubrir faltantes de pedidos confirmados.
2. Reponer hasta el mínimo de 2 cajas los sabores que estén por debajo del mínimo, aunque no tengan pedidos.

La sugerencia incluye todos los sabores que cumplen los criterios; administración decide qué, cuándo y cuánto producir.

La planificación admite múltiples líneas, sabores y cantidades de tandas libremente combinables, sin listas cerradas ni límites artificiales. Debe mostrar rendimiento estimado y materias primas necesarias por línea y consolidadas.

Separar siempre:
- Rendimiento estimado.
- Producción planificada/en marcha.
- Producción real terminada y registrada.

Al final de la jornada se registra conteo real por sabor en cajas completas y unidades sueltas. La producción real, no la estimación, actualiza inventario.

## 6. Materias primas y abastecimiento
- Calcular consumo estimado a partir de recetas y planificación, consolidado por ingrediente y con desglose por sabor/producción.
- Todos los líquidos de recetas y cálculos de producción se expresan en gramos.
- Separar unidad de consumo de presentación de compra/recepción.
- No asumir conversiones masa-volumen ni densidades sin equivalencias confirmadas.
- Para agua y levadura mantener receta base, ajuste puntual de planificación por clima/humedad y consumo real registrado como valores separados.
- Los ajustes de una producción no modifican la receta base ni futuras planificaciones.
- Queso rallado: estimación promedio de 900 g por carro, variable; 2 recetas por carro.
- El consumo estimado no descuenta automáticamente el inventario de materias primas en esta etapa. Puede compararse con el último conteo físico para señalar faltantes posibles.
- La sugerencia de compra contempla dos motivos: cubrir producción planificada y reponer inventario/reserva.
- Los condimentos e ingredientes secundarios tendrán un umbral mínimo orientativo entre 1 kg y 1,5 kg, configurable por ingrediente.
- Para ingredientes principales (por ejemplo, harina, aceite y levadura), el sistema calculará el umbral según el consumo estimado para mantener una cobertura de entre 3 y 4 producciones completas.
- Las alertas deben anticipar la necesidad de compra para dar tiempo a administración a gestionar el abastecimiento.
- El sistema prepara sugerencias; administración decide qué comprar y en qué cantidad.
- El sistema sugiere; administración decide qué y cuánto comprar. No genera órdenes automáticas a proveedores ni modifica inventario por sugerir una compra.

## 7. Compras y recepción de materias primas
- El sistema genera sugerencias de compra a partir de los umbrales de reposición y de las necesidades de producción planificada.
- Administración puede registrar que una sugerencia/pedido de compra fue comprado. Este registro cambia el estado a «Comprado», pero no modifica el inventario.
- Cuando el pedido llegue, administración debe registrar el estado «Llegó» e ingresar la recepción de materias primas.
- La recepción registra proveedor, cantidades efectivamente recibidas, fecha de recepción, fecha de fabricación, vencimiento y demás datos operativos confirmados.
- Solo al registrar la entrada/recepción efectiva se actualiza el inventario de materias primas.
- El sistema conserva el historial de sugerencia, compra y recepción, con sus fechas y cantidades registradas.

## 8. Preparación y etiquetas
Generar etiquetas al confirmar pedido, sin imprimir automáticamente. Debe haber dos flujos separados:
- Etiquetas adhesivas de cajas/pedidos por Xprinter, con revisión y acción manual de impresión.
- Etiquetas individuales de paquetes por impresora convencional.

## 9. Distribución y retiro
La vista móvil futura debe permitir consultar pedidos listos, destinatario, dirección, fecha y registrar entrega con fecha/hora e incidencias. Admitir entrega completa y parcial; mantener saldo pendiente. Para retiro, registrar que fue entregado/retirado.

## 10. Fuera de alcance confirmado
No desarrollar módulo financiero de precios, cobros, pagos, deudas o ganancias. Los precios particulares son gestionados por Vani.
