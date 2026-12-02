import Phaser from 'phaser';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    const { width, height } = this.scale;

    this.add
      .text(width / 2, height / 2 - 40, 'Preparando…', {
        fontFamily: 'system-ui, sans-serif',
        fontSize: '16px',
        color: '#a0a0b0',
      })
      .setOrigin(0.5);

    const barWidth = Math.min(320, width * 0.6);
    const barHeight = 12;
    const barX = (width - barWidth) / 2;
    const barY = height / 2;

    const progressBox = this.add.graphics();
    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(barX - 2, barY - 2, barWidth + 4, barHeight + 4);

    const progressBar = this.add.graphics();
    progressBar.fillStyle(0x4ecca3, 1);
    progressBar.fillRect(barX, barY, barWidth, barHeight);
  }

  create() {
    this.scene.start('GameScene');
  }
}