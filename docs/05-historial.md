# 05 — Historial de cambios

## 2026-11-28 — Inicio de documentación en GitHub
- Se verificó el repositorio privado `TarcisioAlbuquerque/fabrica-donato-sistema`.
- Se creó la estructura inicial de documentación del proyecto.
- Se consolidaron el contexto, el relevamiento operativo, el Documento Funcional v1.0, las decisiones aprobadas y los pendientes conocidos.
- Se registró expresamente que el repositorio es exclusivo de Donatto y no debe mezclarse con AURA ni otros proyectos.
- Se dejó pendiente transcribir las recetas completas desde el relevamiento original, sin volver a solicitarlas al usuario.
- Se documentó la regla confirmada de expresar todos los líquidos en gramos en recetas y cálculos de producción, manteniendo separadas las unidades de compra/recepción.

## 2026-11-28 — Corrección del nombre de la fábrica
- El nombre correcto de la fábrica es **Donatto** (con doble «t»).
- Se corrigió la denominación en toda la documentación del proyecto.
- El repositorio actual conserva su URL: `TarcisioAlbuquerque/fabrica-donato-sistema`. El nombre del repositorio es un identificador técnico; el nombre comercial correcto de la fábrica es Donatto.

## 2026-11-28 — Umbral mínimo de materias primas
- Se aprobó un mínimo individual de 1 kg para cada materia prima.
- Al llegar a 1 kg o menos, el sistema debe alertar y sugerir la compra del ingrediente correspondiente.
- Se mantiene pendiente definir cómo aplicar el umbral cuando la unidad de recepción/conteo no sea de masa, sin inventar conversiones.

## 2026-11-28 — Corrección de umbrales y flujo de abastecimiento
- Se reemplazó el criterio inicial de mínimo uniforme de 1 kg (D-030) por umbrales diferenciados (D-031): condimentos/secundarios entre 1 y 1,5 kg como mínimo orientativo individual; ingredientes principales con cobertura para 3 a 4 producciones completas según recetas y planificación.
- Se aprobó el seguimiento de sugerencias de compra: administración registra «Comprado» al efectuar la compra y «Llegó» cuando arriba.
- Se aclaró que solo la entrada efectiva de recepción, con cantidades y datos correspondientes, actualiza el inventario. Los estados «Comprado» y «Llegó» no modifican por sí solos el stock.

## 2026-11-28 — Consolidación de decisiones de inventario y producción
- Se corrigió el criterio de cajas de grisines: 55 paquetes por caja, excepto Mix de semillas con 60. Se conserva como configuración administrativa por producto/sabor; sustituye el dato anterior de 50 paquetes.
- Se aclaró que los mínimos de materias primas y productos terminados, márgenes de seguridad, niveles de alerta y anticipación de reposición son configurables por administración. Las referencias operativas como 1–1,5 kg o cobertura de 3–4 producciones son ejemplos, no reglas fijas.
- Se aprobó consolidar sugerencias de compra considerando consumo de producción planificada y stock mínimo/reserva objetivo, sin duplicar necesidades ni descontar automáticamente el inventario.
- Se definió el inventario de producto terminado por paquete individual, mostrando cajas cerradas, paquetes sueltos y total de paquetes. La cantidad por caja es configurable por producto/sabor. Valores operativos actuales: talitas 50 (Mix 60); grisines 55 (Mix 60).
- Se aprobó que los productos terminados dañados se descarten directamente, sin aprovechamiento ni reincorporación a producción.
- Se incorporó el conteo físico con cajas cerradas, paquetes sueltos, total calculado, comparación, motivo de diferencias, responsable, fecha/hora y autorización administrativa según permisos. Deben considerarse movimientos durante el conteo.
- Se definió un panel de producción simple que muestre producción de hoy y sugerencias para mañana, sin planificador avanzado de varias jornadas.
- Se establecieron prioridades de sugerencia: faltantes de pedidos confirmados; reposición de productos por debajo de mínimos configurados; otras necesidades administrativas.
- Se confirmó que la producción diaria se cierra como una jornada completa: no se finalizan sabores individualmente. Al cierre se registran los resultados reales de todos los sabores y recién entonces se actualiza el inventario.
- Se incorporó la revisión multidisciplinaria del desarrollo: procesos industriales, producción, inventario/abastecimiento, UX/UI, arquitectura/desarrollo, seguridad y QA.
- Se aclaró que el diseño se evaluará y aceptará como un sistema completo al finalizar el planeamiento, sin exigir aprobación aislada de cada parámetro menor.

## 2026-11-28 — Flujo de preparación de pedidos
- Se aclaró que el panel tendrá una sección para que la persona responsable revise y prepare los pedidos.
- Si falta algún producto o todavía no está disponible porque está pendiente de producción, el pedido permanece «En preparación».
- «Listo» se asigna únicamente cuando todos los productos y cantidades están disponibles y físicamente preparados. Tener stock disponible no equivale a pedido preparado.
- Se actualizó el pendiente para no asumir si se adelanta el armado físico parcial mientras se espera un producto faltante.

## 2026-11-28 — Separación de los flujos de etiquetas
- Se confirmó que la identificación de cajas por sabor durante la producción y el almacenamiento seguirá siendo manual e independiente del sistema; la aplicación no generará esas etiquetas.
- Se diferenció ese procedimiento del flujo de etiquetas de pedidos surtidos: el sistema las genera al confirmar el pedido y la persona responsable decide cuándo imprimirlas manualmente en la Xprinter.
- Las etiquetas individuales de paquetes continúan siendo un tercer formato físico, impreso en hojas normales mediante impresora convencional.

## 2026-11-28 — Preparación completa de pedidos y roles genéricos
- Se confirmó que no se preparan pedidos parcialmente. Si falta un producto o cantidad, se espera hasta disponer del pedido completo, incluso cuando se espera producción del mismo día.
- Una vez completo, la persona responsable prepara el pedido entero y lo marca «Listo» al terminar. No se incorpora registro de separaciones parciales.
- Se aclaró que los nombres personales mencionados durante el relevamiento solo sirven para identificar las funciones actuales; la aplicación utilizará roles/permisos funcionales genéricos, no nombres personales como parte de la lógica.

## 2026-11-28 — Aviso de pedido listo
- Se confirmó que, al terminar la preparación, alcanza con cambiar el estado del pedido a «Listo» y mostrarlo actualizado en el panel administrativo.
- No se incorpora una notificación adicional a Administración/Ventas para este cambio.

## 2026-11-28 — Permanencia de pedidos listos hasta su salida física
- Se confirmó que un pedido marcado «Listo» permanece en la sección «Listos» mientras continúe físicamente en fábrica.
- La salida se registra cuando Lucas retira el pedido para reparto o cuando el cliente lo retira en fábrica.
- Se aclaró que «Listo» no significa «Entregado». Al registrar la salida física se descuenta el stock y se libera la reserva por la cantidad efectivamente entregada; si la entrega es parcial, el saldo pendiente permanece registrado.
- Se incorporó la decisión D-048 al registro de decisiones y se actualizó el flujo funcional de preparación, entrega y retiro.

## 2026-11-28 — Selección de pedidos listos y generación de ruta
- Se confirmó que Lucas revisa la sección «Pedidos listos» y selecciona cuáles llevará para entregar.
- Al confirmar la selección, el sistema genera una ruta con las direcciones de los pedidos seleccionados y permite abrirla en Google Maps.
- Los pedidos que no sean seleccionados permanecen en «Listos».
- Se aclaró que confirmar la selección/ruta no registra por sí solo la entrega al cliente; la salida física y cada entrega se registran en sus respectivos momentos.
- Se incorporó la decisión D-049 al registro de decisiones y se actualizó el flujo funcional de distribución.

## 2026-11-28 — Orden automático sugerido y orden manual de rutas
- Se confirmó que el sistema debe ofrecer ambos modos para ordenar las paradas de reparto.
- Como opción inicial, el sistema sugiere un orden conveniente que procure reducir la distancia recorrida y evitar vueltas o retrocesos innecesarios.
- Lucas puede aceptar la propuesta o modificar manualmente el orden de las paradas antes de abrir la ruta en Google Maps.
- Se incorporó la decisión D-050 al registro de decisiones y se actualizó el flujo funcional de distribución.


## 2026-11-28 — Confirmación de entrega efectiva
- Se confirmó que retirar un pedido para reparto no significa que esté entregado: queda «Pendiente de entrega» hasta que Lucas registre la recepción efectiva por parte del cliente.
- Si no se concreta la entrega, el pedido continúa pendiente para una entrega posterior. Si la entrega es parcial, se mantiene pendiente el saldo restante.
- Se incorporó la decisión D-051 y se actualizó el flujo funcional y los pendientes de incidencias.


## 2026-11-29 — Devoluciones, reservas, cancelaciones y trazabilidad de pedidos
- Se confirmó que los productos no entregados regresan físicamente a fábrica. Administración evalúa si están aptos para volver al inventario; los dañados se descartan y los incompletos o dudosos quedan bajo gestión interna. Se incorporó D-052.
- Se confirmó que administración decide cómo asignar o reasignar las unidades disponibles entre pedidos y cuáles deben esperar producción, sin prioridad automática rígida. Se incorporó D-053.
- Se confirmó que, al cancelar, los productos completos y aptos que están en fábrica vuelven al inventario disponible; los dañados o incompletos quedan bajo gestión interna. Si ya salieron, deben regresar y evaluarse antes de cualquier reingreso. Se incorporó D-054.
- Se aprobó separar los estados internos detallados de los estados sencillos comunicados al cliente. La correspondencia exacta queda pendiente de diseño. Se incorporó D-055.
- Se aprobó registrar automáticamente fecha, hora y usuario responsable en las acciones operativas relevantes. Se incorporó D-056.
- Se actualizaron el Documento Funcional y los pendientes para reflejar estas reglas y retirar como pendientes los asuntos ya resueltos.


## 2026-11-29 — Integración y depuración documental
- Se integró el material complementario recibido en ZIP, sin reemplazar el registro vigente de decisiones D-001 a D-056.
- Se consolidó el registro único de decisiones con estados Vigente, Reemplazada y Fusionada; D-029 queda fusionada en D-046, D-030 reemplazada por D-031 y D-043 reemplazada por D-045.
- Se conservaron D-052 a D-056 y se retiraron de propuestas los asuntos ya resueltos: P-01 por D-052, P-02 por D-053 y cancelaciones por D-054.
- Se depuraron los pendientes para retirar duplicaciones de decisiones aprobadas y priorizar asuntos realmente abiertos.
- Se incorporaron glosario, propuesta de estados del pedido, contexto para IA y requisitos no funcionales.
- Se actualizaron las referencias entre documentos y se reemplazaron nombres personales por roles en la documentación funcional donde correspondía.
- La propuesta de estados permanece pendiente de validación; no se registra como decisión aprobada.
- No se creó el tag de Git `funcional-v1.0`: la integración disponible permite gestionar archivos y referencias de ramas, pero no ofrece una acción de creación de tags.
