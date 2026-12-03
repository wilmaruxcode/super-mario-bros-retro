# Mario Clásico

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.5 |

Proyecto fan no oficial de un videojuego de plataformas 2D inspirado en la experiencia clásica de Super Mario Bros. de NES. **Sin afiliación ni respaldo de Nintendo.**

## Estado actual

El repositorio incluye **documentación SDD** y la **base técnica** del juego (Phaser + Vite). Aún no hay mecánicas de juego definitivas.

La metodología de trabajo es **SDD (Spec-Driven Development)**: especificar, planificar, implementar y verificar. La documentación aprobada es la fuente de verdad del proyecto.

Convenciones (estados, IDs de requisitos, historial): [docs/convenciones-documentales.md](docs/convenciones-documentales.md) — meta-documento en la raíz de `docs/`, transversal a las carpetas `00`–`04`.

Mientras la visión PDF esté en borrador, un Markdown en `aprobado` no implica que la visión completa esté aprobada (ver convenciones).

## Documentación

| Carpeta | Contenido |
|---------|-----------|
| [docs/00-vision/](docs/00-vision/) | Visión general del producto (documento base) |
| [docs/01-decisiones/](docs/01-decisiones/) | Decisiones confirmadas, pendientes y propuestas |
| [docs/02-especificaciones/](docs/02-especificaciones/) | Especificaciones futuras por área |
| [docs/03-planificacion/](docs/03-planificacion/) | Planificación a partir de specs aprobadas |
| [docs/04-verificacion/](docs/04-verificacion/) | Verificación ligada a criterios de aceptación |
| MAP-001 (borrador) | [docs/02-especificaciones/mapa/MAP-001_especificacion_mapa_world_1-1_v0_1.md](docs/02-especificaciones/mapa/MAP-001_especificacion_mapa_world_1-1_v0_1.md) |

Documento base: [docs/00-vision/vision_general_mario_clasico_v1.pdf](docs/00-vision/vision_general_mario_clasico_v1.pdf)

## Base técnica

| Recurso | Enlace |
|---------|--------|
| Guía de preparación (GUI-TEC-001) | [docs/02-especificaciones/tecnico/guia_tecnica_mario_clasico_v1_0.md](docs/02-especificaciones/tecnico/guia_tecnica_mario_clasico_v1_0.md) |
| Área técnica (`TEC`) | [docs/02-especificaciones/tecnico/](docs/02-especificaciones/tecnico/) |
| Reglas para agentes | [AGENTS.md](AGENTS.md) |
| Versiones verificadas | [docs/02-especificaciones/tecnico/versiones-verificadas.md](docs/02-especificaciones/tecnico/versiones-verificadas.md) |
| Cierre etapa técnica | [docs/02-especificaciones/tecnico/informe-cierre-etapa-tecnica-v1.md](docs/02-especificaciones/tecnico/informe-cierre-etapa-tecnica-v1.md) |

Stack: Phaser · JavaScript (ESM) · Vite · publicación prevista en Vercel (`dist/`).

### Comandos locales

Requiere Node.js compatible con Vite 6.4.6 (ver [versiones verificadas](docs/02-especificaciones/tecnico/versiones-verificadas.md)). Tras `npm install`:

```bash
npm run dev      # http://localhost:5173 — no abrir index.html con file://
npm run build    # salida en dist/
npm run preview  # vista previa de la build de producción
```

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-11-29 | aprobado | README raíz e índice de documentación SDD. |
| 1.1 | 2026-11-29 | aprobado | Enlace a convenciones: estados, IDs e historial. |
| 1.2 | 2026-11-29 | aprobado | Aclareo visión/extractos; nota de ubicación de convenciones. |
| 1.3 | 2026-12-01 | aprobado | Base técnica Phaser+Vite; enlaces TEC y comandos locales. |
| 1.4 | 2026-12-02 | aprobado | Aclaración file:// vs servidor; enlace a requisitos Node (Vite 6.4.6). |
| 1.5 | 2026-12-02 | aprobado | Informe de cierre etapa técnica; paquete ZIP dedicado (local). |
