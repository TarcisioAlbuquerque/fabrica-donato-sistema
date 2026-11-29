# Contexto para la IA — Sistema Donatto

Usar este archivo junto con `00-contexto-y-reglas.md`, `01-relevamiento-operativo.md`, `02-documento-funcional.md`, `03-decisiones-aprobadas.md`, `04-pendientes.md` y el glosario.

## Estado actual

- Fase: planeamiento funcional y consolidación documental.
- Módulo en curso: completar el diseño integral antes de seleccionar tecnologías.
- Últimas decisiones incorporadas: D-052 a D-056 (29/11/2026).
- Pendientes y propuestas abiertas: consultar siempre `04-pendientes.md` y la sección P-xx de `03-decisiones-aprobadas.md`.
- Estados del pedido: propuesta pendiente de validación en `07-estados-del-pedido.md`.

## Instrucciones de trabajo

1. **El repositorio es la fuente de verdad.** Si un dato no figura en los documentos, no completarlo por suposición; preguntar. No pedir datos que ya están documentados o que el usuario ya aportó.
2. Distinguir con claridad los datos confirmados, inferencias/supuestos y preguntas abiertas cuando sea relevante para el análisis. No hace falta etiquetar cada frase de una respuesta cotidiana.
3. Antes de proponer una decisión nueva, buscar el tema y sus equivalentes en el registro y explicar qué decisiones existentes contradice, modifica, reemplaza o complementa, citando IDs.
4. Entregar cambios documentales como «antes / ahora / motivo» cuando se solicite una explicación del cambio. Conservar trazabilidad y nunca borrar silenciosamente decisiones anteriores.
5. No usar nombres personales en decisiones ni documentos funcionales: utilizar roles genéricos configurables (D-046). Los nombres solo pueden aparecer en notas de relevamiento si son necesarios para describir quién realiza hoy una tarea.
6. Usar los términos del archivo `06-glosario.md`. Si un término es ambiguo o tiene más de un significado, señalarlo.
7. Respetar las reglas de integridad: estimación ≠ stock; reserva ≠ salida física; producción en marcha ≠ inventario; unidad de consumo ≠ unidad de compra sin equivalencia confirmada.
8. Las propuestas P-xx y los asuntos «A DEFINIR» no son decisiones aprobadas ni deben programarse como requisitos confirmados.
9. No convertir automáticamente procedimientos manuales en funciones del sistema. Evaluar si cada elemento es necesario, útil para una fase futura, un procedimiento manual externo o si no aporta valor.
10. Al terminar el diseño de un módulo, revisar casos límite, cancelaciones, fallos, inconsistencias de estados y pendientes que realmente falten.
11. El usuario acepta evaluar el diseño completo como conjunto al finalizar el planeamiento; no solicitar aprobación aislada por cada parámetro menor.
12. Una decisión queda aprobada cuando el usuario la confirma explícitamente. Si falta validación de un rol operativo o una comprobación con la fábrica, registrarlo como pendiente sin afirmar que ya se validó.
13. Al cerrar una sesión de trabajo documental, resumir cambios, decisiones afectadas y pendientes nuevos o modificados.

## Lista de verificación por especialidad

| Especialidad | Qué verificar | Resultado / fecha |
|---|---|---|
| Procesos y operación | ¿Coincide con cómo se trabaja realmente en la fábrica? | Pendiente |
| Producción y planificación | ¿Respeta el corte de 12:00–13:00 y el cierre de jornada? | Pendiente |
| Inventario y abastecimiento | ¿Cada movimiento de stock tiene origen real registrado? | Pendiente |
| UX/UI | ¿Se puede usar en celular y computadora con pocos pasos? | Pendiente |
| Arquitectura | ¿Hay datos duplicados o estados contradictorios? | Pendiente |
| Seguridad y datos | ¿Quién puede ver/editar qué? ¿Se protegen los datos personales? | Pendiente |
| Calidad / pruebas | ¿Hay casos límite escritos como pruebas de aceptación? | Pendiente |
