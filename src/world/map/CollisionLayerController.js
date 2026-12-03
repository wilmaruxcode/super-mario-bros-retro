/**
 * Prepara grupo estático para colisiones de escenario (MOV pendiente).
 * No crea cuerpos hasta existan datos de capa de colisión aprobados.
 * @param {Phaser.Scene} scene
 */
export function createCollisionInfrastructure(scene) {
  const group = scene.physics.add.staticGroup();
  group.setName('map-collision-static');
  return {
    group,
    bodyCount: 0,
    active: false,
  };
}