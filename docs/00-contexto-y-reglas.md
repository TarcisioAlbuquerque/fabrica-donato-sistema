# 00 — Contexto y reglas generales

## Identidad y alcance
Proyecto: sistema interno de gestión operativa de Fábrica Donatto.

Este repositorio es privado y exclusivo de Fábrica Donatto. No debe mezclarse con AURA, con el repositorio de metodología web ni con otros proyectos.

El objetivo es diseñar un sistema que refleje los procesos reales de la fábrica y conecte pedidos, planificación de producción, inventarios, preparación y distribución.

## Idioma
Toda la interfaz, documentación funcional destinada al sistema, mensajes y aplicación web de clientes deben estar íntegramente en español.

## Forma de trabajo
- El relevamiento inicial y el Documento Funcional v1.0 fueron aprobados.
- El diseño funcional se realiza antes de elegir tecnologías o programar.
- Se avanza módulo por módulo.
- Una decisión solo pasa a aprobada cuando el usuario la confirma.
- Distinguir explícitamente: aprobado, pendiente, propuesta y supuesto descartado.
- No volver a solicitar datos ya proporcionados.
- No inventar información ni imponer procesos que no existan en la fábrica.
- Registrar en GitHub las decisiones aprobadas y verificar cada escritura.
- Si una decisión cambia, conservar trazabilidad: registrar la versión anterior, la nueva y el motivo.

## Reglas de integridad
1. Las estimaciones nunca se presentan como cantidades físicas reales.
2. La producción planificada o en marcha no se contabiliza como stock terminado.
3. Las reservas no se confunden con una salida física de inventario.
4. El stock físico solo cambia por movimientos reales registrados.
5. No convertir unidades sin equivalencias confirmadas.
6. No crear módulos financieros: precios, cobros, pagos, deudas y ganancias quedan fuera del alcance.
7. Los grisines no son parte del catálogo general; solo se ofrecen a clientes individualmente autorizados.
8. No realizar acciones automáticas que fueron reservadas a la decisión de administración.

## Estado general
- Relevamiento inicial: aprobado.
- Documento Funcional v1.0: aprobado.
- Diseño detallado: en progreso.
- Selección tecnológica: pendiente; todavía no corresponde.
- Implementación: pendiente.
