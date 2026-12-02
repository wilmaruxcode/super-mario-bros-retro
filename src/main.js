import Phaser from 'phaser';
import { gameConfig } from './config/gameConfig.js';
import { BootScene } from './scenes/BootScene.js';
import { PreloadScene } from './scenes/PreloadScene.js';
import { GameScene } from './scenes/GameScene.js';

const config = {
  ...gameConfig,
  scene: [BootScene, PreloadScene, GameScene],
};

new Phaser.Game(config);