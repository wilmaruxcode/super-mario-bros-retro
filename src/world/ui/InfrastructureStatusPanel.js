const READY = 'Listo (vacío)';
const PENDING = 'Pendiente spec/datos';

/**
 * Panel informativo: estado de subsistemas, no representación del nivel.
 * @param {Phaser.Scene} scene
 * @param {Record<string, unknown>} readiness
 */
export function showInfrastructureStatus(scene, readiness) {
  const { width } = scene.scale;
  const label = String(readiness.label ?? 'Nivel');
  const id = String(readiness.levelId ?? '—');

  const lines = [
    label,
    `(${id}) · esquema v${readiness.schemaVersion}`,
    '',
    '— Infraestructura MAP (no es el mapa jugable) —',
    `Rejilla del mapa: ${readiness.mapDimensionsDefined ? 'definida en datos' : PENDING}`,
    `Tilesets (definiciones): ${readiness.tilesetDefinitions}`,
    `Tilesets (texturas listas): ${readiness.tilesetTexturesLoadable ? 'sí' : PENDING}`,
    `Capas visuales (def.): ${readiness.visualLayerDefs} · datos tile: ${readiness.tileDataPresent ? 'sí' : PENDING}`,
    `Capas colisión (def.): ${readiness.collisionLayerDefs} · cuerpos: ${readiness.collisionBodies}`,
    `Spawn / meta: ${readiness.spawnDefined ? 'ref. en datos' : PENDING} / ${readiness.goalDefined ? 'ref. en datos' : PENDING}`,
    '',
    'Colocaciones (conteo):',
    ...formatPlacementCounts(readiness.placementCounts),
    '',
    'MAP-001 en borrador — sin geometría World 1-1',
  ];

  scene.add
    .text(width / 2, 24, lines.join('\n'), {
      fontFamily: 'system-ui, sans-serif',
      fontSize: '12px',
      color: '#c8c8d0',
      align: 'center',
      lineSpacing: 4,
      wordWrap: { width: width * 0.92 },
    })
    .setOrigin(0.5, 0);
}

/**
 * @param {unknown} counts
 */
function formatPlacementCounts(counts) {
  if (!counts || typeof counts !== 'object') {
    return ['  (sin estructura placements v1)'];
  }
  return Object.entries(counts).map(([k, n]) => `  ${k}: ${n} · ${n === 0 ? READY : 'con instancias'}`);
}