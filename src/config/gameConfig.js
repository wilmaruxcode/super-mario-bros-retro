import Phaser from 'phaser';

/**
 * Dimensiones provisionales solo para el scaffold técnico.
 * La resolución interna definitiva queda pendiente en la spec visual (VIS).
 */
export const VIEW_WIDTH = 800;
export const VIEW_HEIGHT = 450;

export const gameConfig = {
  type: Phaser.AUTO,
  parent: 'game',
  width: VIEW_WIDTH,
  height: VIEW_HEIGHT,
  backgroundColor: '#1a1a2e',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  scene: [],
};