import { createLayerContainers } from './MapLayerController.js';
import { createCollisionInfrastructure } from './CollisionLayerController.js';
import { tilesetRegistry } from '../tilesets/TilesetLoader.js';
import { summarizePlacements } from '../placements/PlacementIndex.js';
import { showInfrastructureStatus } from '../ui/InfrastructureStatusPanel.js';

/**
 * Monta la infraestructura de mapa en la escena (sin geometría definitiva).
 * @param {Phaser.Scene} scene
 * @param {Record<string, unknown>} levelData
 */
export function mountMapInfrastructure(scene, levelData) {
  const layers =
    levelData.schemaVersion >= 1 && levelData.layers
      ? levelData.layers
      : { visual: [], collision: [] };

  const layerState = createLayerContainers(scene, layers);
  const collisionState = createCollisionInfrastructure(scene);

  const placementCounts =
    levelData.schemaVersion >= 1 && levelData.placements
      ? summarizePlacements(levelData.placements)
      : {};

  const mapMeta = levelData.schemaVersion >= 1 ? levelData.map : null;

  const readiness = {
    levelId: levelData.id,
    label: levelData.label,
    schemaVersion: levelData.schemaVersion,
    mapDimensionsDefined:
      mapMeta &&
      mapMeta.widthInTiles != null &&
      mapMeta.heightInTiles != null &&
      mapMeta.tileWidth != null &&
      mapMeta.tileHeight != null,
    tilesetDefinitions: tilesetRegistry.getKeys().length,
    tilesetTexturesLoadable: tilesetRegistry.hasLoadableTextures(),
    visualLayerDefs: layerState.visualLayerDefinitions,
    collisionLayerDefs: layerState.collisionLayerDefinitions,
    tileDataPresent: layerState.hasTileData,
    collisionBodies: collisionState.bodyCount,
    placementCounts,
    spawnDefined: levelData.schemaVersion >= 1 && levelData.spawn != null,
    goalDefined: levelData.schemaVersion >= 1 && levelData.goal != null,
  };

  showInfrastructureStatus(scene, readiness);

  scene.registry.set('map:infrastructure', {
    layerState,
    collisionState,
    readiness,
  });

  return readiness;
}