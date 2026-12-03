import Phaser from 'phaser';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  create() {
    // Sin recursos externos autorizados en esta fase; transición directa a la escena de comprobación.
    this.scene.start('GameScene');
  }
}