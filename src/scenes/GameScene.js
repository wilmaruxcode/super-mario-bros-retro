import Phaser from 'phaser';
import { loadLevel } from '../world/loadLevel.js';
import { prepareTilesetsFromLevel } from '../world/tilesets/TilesetLoader.js';
import { mountMapInfrastructure } from '../world/map/MapInfrastructure.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  async create() {
    const { width, height } = this.scale;
    const loadError = this.registry.get('map:loadError');

    if (loadError) {
      this.showError(loadError, width, height);
      return;
    }

    try {
      let levelData = this.registry.get('map:levelData');
      if (!levelData) {
        levelData = await loadLevel();
      }
      prepareTilesetsFromLevel(levelData);
      mountMapInfrastructure(this, levelData);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error desconocido al montar el mapa.';
      this.showError(message, width, height);
    }
  }

  showError(message, width, height) {
    this.add
      .text(width / 2, height / 2, `Mario Clásico\n\n${message}`, {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '16px',
        color: '#f08080',
        align: 'center',
      })
      .setOrigin(0.5);
  }
}