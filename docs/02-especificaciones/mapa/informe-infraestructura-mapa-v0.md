# Informe — Infraestructura de mapa World 1-1 (v0)

| Campo | Valor |
|-------|--------|
| Estado | borrador |
| Versión | 0.1 |
| Fecha | 2026-12-02 |
| MAP-001 | sigue en `borrador`; sin geometría definitiva |

## Archivos creados

- `src/world/parseMapLevel.js`, `schema-level-v1.md`
- `src/world/tilesets/*`, `src/world/map/*`, `src/world/placements/*`, `src/world/ui/InfrastructureStatusPanel.js`
- `src/objects/placementTypes.js`
- `public/data/tilesets/registry.json`
- Este informe

## Archivos modificados

- `public/data/levels/world-1-1.json` (esquema v1)
- `src/world/loadLevel.js`, `src/scenes/PreloadScene.js`, `src/scenes/GameScene.js`
- `src/world/README.md`, `src/physics/README.md`, `.gitignore`

## Archivos eliminados

- `src/world/LevelRenderer.js` (sustituido por `MapInfrastructure` + panel de estado)

## Sistemas

| Sistema | Estado real |
|---------|----------------|
| Datos de nivel v1 | **Implementado** (estructura; valores null/vacíos) |
| Tileset registry/loader | **Preparado** (sin texturas cargadas) |
| Capas visual/colisión | **Contenedores vacíos** |
| Colisiones escenario | **Grupo estático vacío** |
| Placements tipados | **Esquema + conteo** |
| Representación tilemap | **No implementado** (sin datos tile) |
| Comportamientos POD/ENE | **Pendiente** |

## Pruebas

- `npm run build` — OK (2026-12-02)
- Escenas Boot → Preload → Game — OK
- JSON en `dist/data/levels/world-1-1.json` — presente

## Próximo paso

Aprobar MAP-001, plano §8, assets autorizados; rellenar `map.*`, `tilesets`, `layers.data`, `placements`.