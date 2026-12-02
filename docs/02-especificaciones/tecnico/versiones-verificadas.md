# Versiones verificadas (dependencias base)

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 0.1 |
| Fecha de consulta | 2026-12-01 |

Registro previsto a **Fase C** (GUI-TEC-001 §2.1). Las versiones pin en `package.json` deben alinearse con este documento antes de `npm install` en entornos de producción/CI.

## Consulta npm registry (2026-12-01)

| Componente | Versión estable elegida | Notas |
|------------|-------------------------|--------|
| **Phaser** | `3.90.0` | Última línea **3.x** estable en npm (`latest` del paquete apunta a 4.x; el proyecto confirma Phaser 3 según GUI-TEC-001). Fuente: [npm: phaser](https://www.npmjs.com/package/phaser) |
| **Vite** | `6.4.6` (última 6.x en npm al 2026-12-01; rango en `package.json`: `^6.4.0`) | No usar betas/RC. Fuente: [npm: vite](https://www.npmjs.com/package/vite), [vitejs.dev](https://vitejs.dev) |
| **Node.js** | LTS activa recomendada por [nodejs.org](https://nodejs.org/) | Vite 8+ declara `engines.node`: `^20.19.0 \|\| >=22.12.0` (consulta `npm view vite engines`). |

## Entorno de verificación local

| Herramienta | Versión detectada |
|-------------|-------------------|
| Node.js | `v22.23.1` (satisface `>=22.12.0` para Vite reciente) |

## Compatibilidad

- Phaser 3.90 + Vite 6: patrón estándar ESM (`import Phaser from 'phaser'`).
- `package.json` usa `"type": "module"` acorde a la guía.
- Tras `npm install`, `package-lock.json` fija versiones resueltas.

## Verificación ejecutada (2026-12-01)

| Comando | Resultado |
|---------|-----------|
| `npm install` | OK — 16 paquetes auditados, 0 vulnerabilidades reportadas |
| `npm run build` | OK — Vite 6.4.6; salida en `dist/` (`index.html`, CSS y bundle JS) |

Advertencia de Vite por tamaño del bundle de Phaser (>500 kB): esperada en scaffold; no requiere acción en esta fase.

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 0.1 | 2026-12-01 | borrador | Consulta inicial npm; Phaser 3.90.0; nota sobre tag `latest` de Phaser 4. |
| 0.2 | 2026-12-01 | aprobado | `npm install` y `npm run build` ejecutados con éxito. |