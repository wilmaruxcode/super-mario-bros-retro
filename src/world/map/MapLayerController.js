/**
 * Crea contenedores de capas para tilemaps futuros. Sin pintar tiles hasta `data` aprobado.
 * @param {Phaser.Scene} scene
 * @param {{ visual: unknown[]; collision: unknown[] }} layers
 */
export function createLayerContainers(scene, layers) {
  const root = scene.add.container(0, 0);
  root.setName('map-layers-root');

  const visualContainer = scene.add.container(0, 0);
  visualContainer.setName('map-visual-layers');
  const collisionContainer = scene.add.container(0, 0);
  collisionContainer.setName('map-collision-layers');

  root.add([visualContainer, collisionContainer]);

  const visualCount = layers.visual?.length ?? 0;
  const collisionCount = layers.collision?.length ?? 0;

  return {
    root,
    visualContainer,
    collisionContainer,
    visualLayerDefinitions: visualCount,
    collisionLayerDefinitions: collisionCount,
    hasTileData: false,
  };
}