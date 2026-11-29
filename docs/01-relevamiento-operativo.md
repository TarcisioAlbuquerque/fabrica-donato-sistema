# 01 — Relevamiento operativo

Este documento consolida los datos operativos confirmados. No sustituye las recetas completas compartidas durante el relevamiento original; estas deben conservarse y transcribirse desde sus registros originales cuando se consolide el anexo de recetas. No se deben pedir nuevamente al usuario.

## Productos

### Talitas
La actividad principal de Donatto es la fabricación de talitas.

Sabores:
1. Queso
2. Orégano
3. Original
4. Calabaza
5. Mix de semillas
6. Sésamo
7. Chía
8. Lino
9. Salvado
10. Pizza
11. Original sin sal
12. Salvado sin sal
13. Cebolla
14. Jamón

Presentación aproximada: 160 g por paquete.

Venta:
- Cajas completas y unidades sueltas.
- Se pueden combinar cajas y unidades sueltas en un mismo pedido.
- Caja estándar: 50 paquetes.
- Mix de semillas: 60 paquetes por caja.

### Grisines
Los grisines se elaboran únicamente para distribuidores específicos autorizados. No deben presentarse como oferta general de Donatto ni aparecer en el catálogo público general.

Sabores habilitados para esta línea:
- Queso
- Jamón
- Cebolla
- Mix de semillas
- Original
- Pizza
- Orégano

Presentación aproximada: 140 g por paquete.
- Valores operativos actuales: 55 paquetes por caja para todos los sabores excepto Mix de semillas, que contiene 60.
- La cantidad de paquetes por caja es configurable por administración para cada producto/sabor.
- También se admiten pedidos surtidos/personalizados con cantidades variables.
- La autorización se concede individualmente a cada cliente.

Al retirar el permiso de grisines, el producto debe desaparecer de toda la experiencia del cliente (catálogo, búsquedas, filtros, sugerencias, carrito y listados) y el backend debe impedir accesos o pedidos manipulados. Los cambios de permiso deben aplicarse también a sesiones abiertas.

## Clientes y ventas
- Hay clientes recurrentes, distribuidores, particulares y comercios.
- No se desea clasificar a los comercios por rubros específicos.
- Cada cliente tiene un precio particular que se consulta con administración/finanzas.
- Administración/finanzas gestiona el aspecto comercial y financiero.
- Finanzas, cobros, pagos, deudas y ganancias están fuera del alcance del sistema.
- Debe existir historial de pedidos por cliente.

## Producción
La producción física es manual: preparación de masa, sobadora/corte, latas y carros, hornos y empaque. El sistema planifica, estima consumos, registra producción real y mantiene trazabilidad; no pretende digitalizar cada movimiento manual.

### Masa base
Receta base para seis tandas:
- Malta: 1.000 g
- Harina: 36 kg
- Aceite: 6.600 g
- Sal: 820 g
- Agua: normalmente 10.500 g
- Levadura: normalmente 375 g

Agua y levadura pueden variar según clima y humedad. La receta base x4 tiene sal: 540 g. La regla de escalado confirmada es: cantidad de receta x6 ÷ 6 × cantidad de tandas deseada. La fórmula aplica a cualquier tamaño de tanda, sin reemplazar ajustes puntuales aprobados.

Las recetas completas de los 14 sabores y sus ingredientes adicionales ya fueron compartidas durante el relevamiento. No volver a pedirlas. Los rendimientos reales por sabor/tanda se validarán posteriormente.

### Tandas y carros
- «Producción de 4, 6 u 8» significa cantidad de recetas/tandas, no cajas.
- 2 recetas = 1 carro.
- 4 recetas = 2 carros.
- 6 recetas = 3 carros.
- 8 recetas = 4 carros.
- La planificación diaria puede combinar libremente cantidades distintas por sabor. Ejemplos válidos: 8+8; 8+4+4; 6+6+6; 6+6+4; 6+4+4+4. Son ejemplos, no una lista cerrada.
- Suelen producirse aproximadamente tres sabores por día, pero no es una regla fija.

### Rendimiento orientativo
- 4 recetas ≈ 2 cajas.
- 6 recetas ≈ 3 cajas como estimación conservadora (en ocasiones podrían resultar 3–4).
- 8 recetas ≈ 5 cajas.

Son estimaciones orientativas, no garantías ni inventario real. No asumir que el mismo rendimiento exacto aplica a todos los sabores sin validación.

Queso rallado: se agrega sobre la masa antes del horneado; estimación promedio de 900 g por carro, variable.

## Horarios y corte de planificación
- Operación física: lunes a viernes, 07:00–16:00.
- La planificación de sabores para el día siguiente debe quedar definida aproximadamente entre las 12:00 y las 13:00 del día anterior, porque la masa se prepara el día previo.
- Al finalizar la jornada se cuenta la producción real por sabor: cajas completas y unidades sueltas.
- La producción puede planificarse y estar en marcha, pero solo el conteo real terminado se registra como inventario físico.

## Materias primas y abastecimiento
- Los líquidos usados en recetas y cálculos de producción se expresan en gramos (g), incluidos agua, aceite y cualquier otro ingrediente líquido.
- Se distingue la unidad de uso en receta de la presentación de compra/recepción.
- No asumir equivalencias de masa/volumen ni densidades sin datos confirmados.
- Agua y levadura tienen tres valores separados: receta base, ajuste de planificación por clima/humedad y consumo real registrado.
- Un ajuste de producción no modifica la receta base ni las próximas planificaciones.
- Las materias primas se cuentan físicamente semanal o quincenalmente; actualmente no se descuentan automáticamente por cada producción.
- Dos sectores físicos: harinas/aceites en un lugar; condimentos, sal y otros ingredientes cerca de producción. Registrar sector/ubicación, no pasillos.

Presentaciones habituales informadas:
- Aceite: caja de 4 bidones de 5 L (20 L).
- Harina: bolsas de 25 kg; compra habitual de 50 bolsas (1.250 kg).
- Sal: bolsas de 25 kg; generalmente una.
- Malta: balde de aproximadamente 15 kg (cantidad exacta pendiente).
- Chía, lino, sésamo y orégano: bolsas de 5 kg.
- Otros condimentos: presentaciones variables.

El consumo estimado no descuenta automáticamente el stock de materias primas. Puede compararse con el último conteo físico para señalar faltantes posibles. Las compras son sugerencias para decisión administrativa, no órdenes automáticas.



### Criterios de stock mínimo de materias primas
- Los condimentos e ingredientes secundarios tendrán un umbral mínimo orientativo de entre 1 kg y 1,5 kg por ingrediente. El umbral aplicable debe poder definirse individualmente, dentro de ese criterio.
- Para ingredientes principales de producción, como harina, aceite y levadura, el umbral no será una cantidad fija universal: se calculará según el consumo necesario para sostener entre 3 y 4 producciones completas.
- El objetivo es emitir la alerta con anticipación suficiente para que administración pueda comprar antes de comprometer la continuidad de producción.
- El sistema calculará necesidades con las recetas y la planificación de producción, y presentará sugerencias de compra. Administración decide qué comprar y en qué cantidad.
- No asumir conversiones entre unidades de consumo y compra/recepción; las equivalencias deben estar confirmadas.


## Recepción e inventario
Existe una planilla separada de recepción para registrar ingresos: proveedor, cantidad, fecha de recepción, fecha de fabricación, vencimiento y otros datos. La recepción actualiza inventario general y conserva historial.

Los mínimos de productos terminados y los criterios de alerta/reposición son configurables por administración; no hay un mínimo fijo obligatorio. El stock físico real se relevará posteriormente.

Los productos terminados dañados se descartan directamente; no se aprovechan ni se reincorporan a producción. El descarte se registra en el sistema como movimiento de inventario.

## Preparación y etiquetas
- El rol de preparación de pedidos transcribe sabor, cantidad y cliente a etiquetas adhesivas de cajas.
- El sistema debe generar etiquetas al confirmar pedido, pero no imprimirlas automáticamente.
- La persona responsable de preparación revisa las etiquetas en pantalla y pulsa «Imprimir» desde la computadora conectada a Xprinter.
- Etiquetas adhesivas de cajas/pedidos: Xprinter.
- Etiquetas individuales de paquetes: impresora convencional, hojas normales.
- Modelo exacto de Xprinter, tamaño de etiqueta y conexión/servicio local: verificar en implementación.
- La preparación puede esperar a que termine producción si falta un producto. La preparación parcial no está definida; no asumir.

## Distribución y retiros
- El rol de distribución/entregas realiza principalmente entregas martes y jueves, a veces viernes u otros días.
- Actualmente recibe una planilla y coordina con preparación de pedidos para confirmar que los pedidos estén listos; organiza rutas con Google Maps.
- En el futuro se contempla una vista móvil de reparto con pedidos listos, destinatario, dirección, registro de entrega, fecha/hora e incidencias.
- Se admite entrega completa o parcial. En una entrega parcial se conserva el saldo pendiente.
- Para retiro en fábrica, registrar entrega/retiro y el evento.
- Los clientes indican fecha deseada; Donatto confirma. La fecha no es garantizada hasta ser confirmada.