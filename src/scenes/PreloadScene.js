import Phaser from 'phaser';
import { loadLevel } from '../world/loadLevel.js';
import { prepareTilesetsFromLevel } from '../world/tilesets/TilesetLoader.js';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  async create() {
    try {
      const levelData = await loadLevel();
      this.registry.set('map:levelData', levelData);
      prepareTilesetsFromLevel(levelData);
      this.scene.start('GameScene');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error al cargar datos del nivel.';
      this.registry.set('map:loadError', message);
      this.scene.start('GameScene');
    }
  }
}