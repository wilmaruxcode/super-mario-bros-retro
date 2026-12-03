# Esquema de datos de nivel (v1)

Extiende v0 con capas, tilesets y colocaciones tipadas. **Sin** dimensiones ni coordenadas definitivas de World 1-1 hasta MAP-001 aprobado + plano (§8).

## Campos raíz

| Campo | Tipo | Notas |
|-------|------|--------|
| `schemaVersion` | `1` | Obligatorio |
| `id`, `label`, `status` | como v0 | |
| `map` | objeto | Metadatos de rejilla; valores `null` = pendiente VIS/MAP |
| `tilesets` | array | Registro de tilesets (sin archivos hasta assets autorizados) |
| `layers` | objeto | `visual[]`, `collision[]` (capas vacías o solo definición) |
| `placements` | objeto | Arrays por tipo de elemento (vacíos en scaffold) |
| `spawn` / `goal` | objeto o `null` | Pendiente PER/SIS |

## `map`

```json
{
  "widthInTiles": null,
  "heightInTiles": null,
  "tileWidth": null,
  "tileHeight": null
}
```

## Entrada `tilesets[]`

| Campo | Tipo |
|-------|------|
| `key` | string (id Phaser) |
| `textureUrl` | string \| null |
| `tileWidth`, `tileHeight` | number \| null |
| `margin`, `spacing` | number (opcional) |
| `status` | `pending` \| `ready` |

## Capa `layers.visual[]` / `layers.collision[]`

| Campo | Tipo |
|-------|------|
| `name` | string |
| `tilesetKey` | string |
| `data` | number[][] \| null (null = sin datos aún) |

## `placements`

Claves: `blocks`, `pipes`, `coins`, `platforms`, `enemies`, `interactive` — cada una array de instancias futuras `{ type, x, y, ... }`.