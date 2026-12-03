import { TilesetRegistry } from './TilesetRegistry.js';

export const tilesetRegistry = new TilesetRegistry();

/**
 * Encola imágenes de tilesets en el loader de Phaser.
 * @param {Phaser.Scene} scene
 * @param {Array<{ key: string, url: string }>} entries
 */
export function queueTilesetImages(scene, entries) {
  for (const { key, url } of entries) {
    if (!scene.textures.exists(key)) {
      scene.load.image(key, url);
    }
  }
}

/**
 * @param {import('../parseMapLevel.js').MapLevelData & Record<string, unknown>} levelData
 */
export function prepareTilesetsFromLevel(levelData) {
  if (levelData.schemaVersion < 1) return;
  const list = levelData.tilesets;
  if (!Array.isArray(list)) return;
  tilesetRegistry.registerFromLevel(list);
}