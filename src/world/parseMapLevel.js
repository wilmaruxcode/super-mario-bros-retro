const ROOT_REQUIRED = ['schemaVersion', 'id', 'label', 'status'];

/**
 * @typedef {Object} MapLevelData
 * @property {number} schemaVersion
 * @property {string} id
 * @property {string} label
 * @property {string} status
 */

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Valida y normaliza datos de nivel (v0 o v1).
 * @param {unknown} raw
 * @returns {MapLevelData & Record<string, unknown>}
 */
export function parseMapLevel(raw) {
  if (!isObject(raw)) {
    throw new Error('El nivel no es un objeto JSON válido.');
  }

  for (const key of ROOT_REQUIRED) {
    if (!(key in raw)) {
      throw new Error(`Falta el campo obligatorio "${key}" en los datos del nivel.`);
    }
  }

  const version = raw.schemaVersion;
  if (version !== 0 && version !== 1) {
    throw new Error(`schemaVersion ${version} no soportada (0 o 1).`);
  }

  if (version === 0) {
    return {
      ...raw,
      schemaVersion: 0,
      sections: Array.isArray(raw.sections) ? raw.sections : [],
      geometry: Array.isArray(raw.geometry) ? raw.geometry : [],
      placements: Array.isArray(raw.placements) ? raw.placements : [],
    };
  }

  const map = isObject(raw.map) ? raw.map : {};
  const layers = isObject(raw.layers) ? raw.layers : {};
  const placements = isObject(raw.placements) ? raw.placements : {};

  return {
    ...raw,
    schemaVersion: 1,
    map,
    tilesets: Array.isArray(raw.tilesets) ? raw.tilesets : [],
    layers: {
      visual: Array.isArray(layers.visual) ? layers.visual : [],
      collision: Array.isArray(layers.collision) ? layers.collision : [],
    },
    placements: {
      blocks: Array.isArray(placements.blocks) ? placements.blocks : [],
      pipes: Array.isArray(placements.pipes) ? placements.pipes : [],
      coins: Array.isArray(placements.coins) ? placements.coins : [],
      platforms: Array.isArray(placements.platforms) ? placements.platforms : [],
      enemies: Array.isArray(placements.enemies) ? placements.enemies : [],
      interactive: Array.isArray(placements.interactive) ? placements.interactive : [],
    },
    sections: Array.isArray(raw.sections) ? raw.sections : [],
  };
}