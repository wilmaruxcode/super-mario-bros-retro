/**
 * Registra definiciones de tilesets del nivel. La carga de texturas ocurre en Preload (TilesetLoader).
 */
export class TilesetRegistry {
  constructor() {
    /** @type {Map<string, object>} */
    this._defs = new Map();
  }

  /**
   * @param {Array<Record<string, unknown>>} tilesets
   */
  registerFromLevel(tilesets) {
    this._defs.clear();
    for (const def of tilesets) {
      const key = def.key;
      if (typeof key !== 'string' || !key) continue;
      this._defs.set(key, def);
    }
  }

  /** @returns {string[]} */
  getKeys() {
    return [...this._defs.keys()];
  }

  /**
   * Tilesets con URL lista para Phaser Loader.
   * @returns {Array<{ key: string, url: string }>}
   */
  getLoadable() {
    const out = [];
    for (const [key, def] of this._defs) {
      const url = def.textureUrl;
      const status = def.status;
      if (status === 'ready' && typeof url === 'string' && url.length > 0) {
        out.push({ key, url });
      }
    }
    return out;
  }

  hasDefinitions() {
    return this._defs.size > 0;
  }

  hasLoadableTextures() {
    return this.getLoadable().length > 0;
  }
}