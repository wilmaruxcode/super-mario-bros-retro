# Decisiones confirmadas

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.4 |

Las definiciones del **§7 del PDF** aparecen en la primera tabla. Las **decisiones posteriores** aprobadas explícitamente por el equipo se documentan en secciones aparte; **no** se atribuyen al §7 de la visión. Nada aquí es una propuesta pendiente de aprobación.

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

## Decisiones de personaje (aprobación posterior al extracto del PDF)

Aprobación explícita del usuario; **no** figuran en la sección 7 del PDF de visión v1.0.

| Tema | Definición actual |
|------|-------------------|
| Paridad Mario / Luigi | Mismas capacidades y mecánicas; sin ventajas de velocidad, salto, fuerza, poderes ni estadísticas. |
| Diferencias Mario / Luigi | Exclusivamente visuales y de presentación (sprites, paleta, animaciones de apariencia, etc.). |

El detalle de presentación visual se desarrollará en la especificación de personaje (`PER`) y visual (`VIS`).

## Decisiones de mapa (aprobación posterior al extracto del PDF)

Aprobación explícita del equipo; **no** sustituye la spec MAP ni el plano de nivel. Detalle en MAP-001 (borrador).

| Tema | Definición actual |
|------|-------------------|
| Referencia estructural | El mapa inicial se diseñará con **recreación estructural** de World 1-1 (NES, 1985): progresión y distribución general de referencia, **sin** copia píxel a píxel ni extracción de assets de Nintendo. |
| Trazabilidad | [../02-especificaciones/mapa/MAP-001_especificacion_mapa_world_1-1_v0_1.md](../02-especificaciones/mapa/MAP-001_especificacion_mapa_world_1-1_v0_1.md) (REQ-MAP-003). |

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
| 1.3 | 2026-12-02 | aprobado | Paridad mecánica Mario/Luigi; diferencias solo visuales (decisión posterior al PDF). |
| 1.4 | 2026-12-02 | aprobado | Recreación estructural World 1-1; trazabilidad MAP-001. |
