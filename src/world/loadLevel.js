import { parseMapLevel } from './parseMapLevel.js';

/**
 * Carga un nivel desde una URL (recurso en public/).
 * @param {string} [url='/data/levels/world-1-1.json']
 */
export async function loadLevel(url = '/data/levels/world-1-1.json') {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`No se pudo cargar el nivel (${response.status}): ${url}`);
  }
  const data = await response.json();
  return parseMapLevel(data);
}