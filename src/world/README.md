# Módulo de mapa (MAP)

Arquitectura para World 1-1 sin geometría definitiva (MAP-001 en `borrador`).

| Ruta | Responsabilidad |
|------|-----------------|
| [loadLevel.js](loadLevel.js) / [parseMapLevel.js](parseMapLevel.js) | Carga y validación JSON |
| [schema-level-v0.md](schema-level-v0.md) / [schema-level-v1.md](schema-level-v1.md) | Contrato de datos |
| [tilesets/](tilesets/) | Registro y carga de tilesets |
| [map/MapInfrastructure.js](map/MapInfrastructure.js) | Orquestación en escena |
| [map/MapLayerController.js](map/MapLayerController.js) | Contenedores de capas |
| [map/CollisionLayerController.js](map/CollisionLayerController.js) | Infraestructura de colisión (vacía) |
| [placements/PlacementIndex.js](placements/PlacementIndex.js) | Conteo por tipo |
| [ui/InfrastructureStatusPanel.js](ui/InfrastructureStatusPanel.js) | Panel de estado (no es el mapa) |

Datos: `public/data/levels/`, `public/data/tilesets/registry.json`.