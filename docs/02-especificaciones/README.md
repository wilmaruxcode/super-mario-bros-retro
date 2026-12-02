# Especificaciones

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.2 |

Las especificaciones detallan requisitos y criterios de aceptación **después** de que el alcance correspondiente esté alineado con la visión y las decisiones aprobadas.

## Principios (según la visión)

- La documentación aprobada es la fuente de verdad.
- No se implementa una funcionalidad importante sin requisitos y criterios de aceptación.
- Los cambios de alcance se reflejan primero en la documentación.

## Cuándo escribir una spec

1. El tema está listado como pendiente o ya tiene una decisión confirmada que requiere detalle.
2. Se usa la [plantilla](_plantilla-especificacion.md).
3. Cada requisito lleva un ID `REQ-<AREA>-<NNN>`; cada criterio, `AC-<AREA>-<NNN>` (ver [../convenciones-documentales.md](../convenciones-documentales.md)).
4. La spec declara estado `borrador` → `en revisión` → `aprobado`.
5. Solo en estado `aprobado` puede alimentar [../03-planificacion/](../03-planificacion/) y [../04-verificacion/](../04-verificacion/).

## Áreas reservadas

| Carpeta | Código | Propósito |
|---------|--------|-----------|
| [personaje/](personaje/) | `PER` | Diferencias y definición de Mario y Luigi |
| [controles/](controles/) | `CTR` | Controles y compatibilidad de entrada |
| [movimiento-fisica/](movimiento-fisica/) | `MOV` | Movimiento, salto y colisiones (alcance §3) |
| [camara/](camara/) | `CAM` | Cámara (alcance §3) |
| [interfaz-ui/](interfaz-ui/) | `UI` | Interfaz básica / victoria-derrota en UI (alcance §3) |
| [enemigos/](enemigos/) | `ENE` | Enemigos y comportamientos |
| [poderes-objetos/](poderes-objetos/) | `POD` | Poderes, objetos, bloques e interactivos |
| [mapa/](mapa/) | `MAP` | Diseño del mapa inicial |
| [sistemas-juego/](sistemas-juego/) | `SIS` | Vidas, daño, puntuación, tiempo y guardado |
| [visual/](visual/) | `VIS` | Dirección y especificación visual |
| [audio/](audio/) | `AUD` | Dirección y especificación de audio |
| [tecnico/](tecnico/) | `TEC` | Motor, lenguaje y estructura técnica (pendiente) |

Ninguna área tiene aún una especificación de juego redactada. No inventar requisitos ni asignar IDs a contenido inexistente.

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-11-29 | aprobado | Índice de áreas reservadas y plantilla. |
| 1.1 | 2026-11-29 | aprobado | Estados documentales, códigos de área e IDs REQ/AC. |
| 1.2 | 2026-11-29 | aprobado | Áreas MOV, CAM, UI; plantilla sin filas de ejemplo. |
