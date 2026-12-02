# Decisiones confirmadas

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.2 |

Solo se listan definiciones ya cerradas en la visión general del producto (v1.0). Nada aquí es una propuesta pendiente de aprobación. **No se añaden decisiones nuevas** que no figuren en la visión.

**Aclaración de estado:** el estado `aprobado` de este archivo significa que el extracto es fiel a la sección 7 del PDF. **No** sustituye ni aprueba la visión completa: el PDF sigue en `borrador inicial` hasta cumplir el criterio del §9. Ver [../convenciones-documentales.md](../convenciones-documentales.md).

Fuente: [../00-vision/vision_general_mario_clasico_v1.pdf](../00-vision/vision_general_mario_clasico_v1.pdf), sección 7 · Decisiones confirmadas.

| Tema | Definición actual |
|------|-------------------|
| Tipo de juego | Plataformas 2D de desplazamiento lateral. |
| Referencia | Mario clásico de NES (1985). |
| Personajes | Dos personajes jugables: Mario y Luigi. |
| Escenarios | Un solo mapa inicial, inspirado en el nivel 1-1. |
| Metodología | SDD (Spec-Driven Development). |

## Decisiones técnicas (aprobación explícita del equipo)

Además de la visión (§7), el equipo cerró el stack de la primera entrega técnica según [GUI-TEC-001](../02-especificaciones/tecnico/guia_tecnica_mario_clasico_v1_0.md).

| Tema | Definición actual |
|------|-------------------|
| Motor 2D | Phaser |
| Lenguaje | JavaScript con ES Modules |
| Herramienta de desarrollo | Vite |
| Entorno de herramientas | Node.js LTS + npm |
| Publicación web prevista | Vercel (build estático desde `dist/`) |
| Control de versiones | Git; GitHub como remoto propuesto para integración con Vercel |

La resolución interna de renderizado y detalles de estructura de carpetas de assets siguen sujetos a especificación visual y técnica (`VIS`, `TEC`).

## Referencia al alcance declarado en la visión

La visión (sección 3) declara qué está incluido y qué queda fuera del alcance inicial. Ese detalle vive en el PDF; este archivo no lo reinterpreta ni lo amplía.

- Ver alcance incluido / fuera de alcance: [../00-vision/vision_general_mario_clasico_v1.pdf](../00-vision/vision_general_mario_clasico_v1.pdf)

Las decisiones aún abiertas están en [pendientes.md](pendientes.md). Las ideas no aprobadas van en [propuestas/](propuestas/).

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-11-29 | aprobado | Extracción de la sección 7 de la visión v1.0. |
| 1.1 | 2026-11-29 | aprobado | Aclareo: aprobado del extracto ≠ visión completa aprobada. |
| 1.2 | 2026-12-01 | aprobado | Stack técnico inicial (Phaser, Vite, JS, Vercel) según GUI-TEC-001. |
