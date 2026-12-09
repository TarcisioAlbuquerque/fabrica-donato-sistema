# 00 — Contexto y reglas generales

## Identidad y alcance
Proyecto: sistema interno de gestión operativa de Fábrica Donatto.

Este repositorio es exclusivo de Fábrica Donatto y no debe mezclarse con otros proyectos.

El objetivo es diseñar un sistema que refleje los procesos reales de la fábrica y conecte pedidos, planificación de producción, inventarios, preparación y distribución.

## Idioma
Toda la interfaz, documentación funcional destinada al sistema, mensajes y aplicación web de clientes deben estar íntegramente en español.

## Forma de trabajo
- El relevamiento inicial y el Documento Funcional v1.0 fueron aprobados.
- El diseño funcional se realiza antes de elegir tecnologías o programar.
- Se avanza módulo por módulo.
- El usuario quiere evaluar y aceptar el sistema como un conjunto completo al finalizar el planeamiento; no es necesario solicitar aprobación aislada para cada parámetro menor.
- Distinguir explícitamente: aprobado, pendiente, propuesta y supuesto descartado.
- No volver a solicitar datos ya proporcionados.
- No inventar información ni imponer procesos que no existan en la fábrica.
- Registrar progresivamente en GitHub las decisiones y correcciones confirmadas; verificar cada escritura.
- Si una decisión cambia, conservar trazabilidad: registrar la versión anterior, la nueva y el motivo.

## Equipo de especialidades para el desarrollo
El análisis, diseño, implementación y revisión deben incorporar perspectivas especializadas según corresponda:
- Procesos industriales y operación real de fábrica.
- Producción y planificación.
- Inventario, abastecimiento y trazabilidad.
- UX/UI para uso sencillo en celular y computadora.
- Arquitectura y desarrollo de software.
- Seguridad, control de acceso y protección de datos.
- Calidad, pruebas funcionales y detección de inconsistencias.

Estos son roles de especialidad dentro del proceso de trabajo; no implican que haya profesionales humanos contratados. Cada módulo debe revisarse desde las especialidades pertinentes.

## Reglas de integridad
1. Las estimaciones nunca se presentan como cantidades físicas reales.
2. La producción planificada o en marcha no se contabiliza como stock terminado.
3. Las reservas no se confunden con una salida física de inventario.
4. El stock físico solo cambia por movimientos reales registrados.
5. No convertir unidades sin equivalencias confirmadas.
6. Los mínimos, márgenes de seguridad y criterios de alerta/reposición son configurables por administración; los ejemplos operativos no son reglas fijas.
7. No crear módulos financieros: precios, cobros, pagos, deudas y ganancias quedan fuera del alcance.
8. Los grisines no son parte del catálogo general; solo se ofrecen a clientes individualmente autorizados.
9. No realizar acciones automáticas que fueron reservadas a la decisión de administración.
10. Lo marcado como propuesta o «A DEFINIR» no se programa hasta convertirse en una decisión aprobada.
11. Toda decisión nueva debe indicar qué decisiones existentes modifica, reemplaza o complementa; antes de asignar un ID se debe buscar si el asunto ya está registrado.

## Estado general
- Relevamiento inicial: aprobado.
- Documento Funcional v1.0: aprobado.
- Diseño detallado: en progreso; la aceptación global del diseño completo queda pendiente.
- Estados del pedido: propuesta documentada en `07-estados-del-pedido.md`; correspondencia interna/cliente pendiente de validación final.
- Implementación: autorizada por el usuario y en curso en `implementation/foundation`.
- Stack inicial de implementación: Next.js + TypeScript + Supabase; sujeto a verificación técnica y a la configuración del entorno real.
- No se considera habilitado para producción hasta completar pruebas, infraestructura, respaldos y validación operativa.
