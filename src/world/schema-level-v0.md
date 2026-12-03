# Esquema de datos de nivel (v0)

Contrato provisional para REQ-MAP-010 (separación datos/lógica). **No** es el plano aprobado de World 1-1; geometría e instancias permanecen vacías hasta cerrar MAP-001 §8.

Trazabilidad: [MAP-001](../../../docs/02-especificaciones/mapa/MAP-001_especificacion_mapa_world_1-1_v0_1.md) (borrador).

## Campos obligatorios

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `schemaVersion` | number | Versión del esquema (actual: `0`) |
| `id` | string | Identificador estable del nivel (ej. `world-1-1`) |
| `label` | string | Nombre legible |
| `status` | string | `scaffold` \| `draft` \| `approved` (metadato de flujo; no aprobación SDD) |

## Colecciones (vacías en scaffold)

| Campo | Tipo | Uso futuro |
|-------|------|------------|
| `sections` | array | Segmentación del recorrido (§8 MAP) |
| `geometry` | array | Suelo, plataformas, límites (REQ-MAP-004–006) |
| `placements` | array | Instancias de enemigos/objetos (REQ-MAP-007–009; refs ENE/POD) |

Cada entrada de `geometry` / `placements` se definirá cuando exista plano y specs aprobadas; no inventar coordenadas en v0.