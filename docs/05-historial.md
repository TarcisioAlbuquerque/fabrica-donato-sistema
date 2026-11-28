# 05 — Historial de cambios

## 2026-11-28 — Inicio de documentación en GitHub
- Se verificó el repositorio privado `TarcisioAlbuquerque/fabria-donato-sistema`.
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
