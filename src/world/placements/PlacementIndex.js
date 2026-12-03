const PLACEMENT_KEYS = [
  'blocks',
  'pipes',
  'coins',
  'platforms',
  'enemies',
  'interactive',
];

/**
 * Índice de colocaciones por tipo (sin instanciar sprites).
 * @param {Record<string, unknown>} placements
 */
export function summarizePlacements(placements) {
  if (!placements || typeof placements !== 'object') {
    return Object.fromEntries(PLACEMENT_KEYS.map((k) => [k, 0]));
  }
  /** @type {Record<string, number>} */
  const counts = {};
  for (const key of PLACEMENT_KEYS) {
    const arr = placements[key];
    counts[key] = Array.isArray(arr) ? arr.length : 0;
  }
  return counts;
}

export { PLACEMENT_KEYS };