import Phaser from 'phaser';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    const { width, height } = this.scale;

    this.add
      .text(width / 2, height / 2 - 24, 'Mario Clásico', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '28px',
        color: '#eaeaea',
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2 + 20, 'Base técnica — escena de comprobación', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '14px',
        color: '#a0a0b0',
      })
      .setOrigin(0.5);
  }
}