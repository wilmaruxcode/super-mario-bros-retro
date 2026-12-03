# Versiones verificadas (dependencias base)

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 0.3 |
| Fecha de consulta | 2026-12-02 |

Registro de la **Fase C / cierre técnico** (GUI-TEC-001 §2.1). Las versiones resueltas en `package-lock.json` prevalecen sobre rangos en `package.json`.

## Versiones fijadas en el repositorio

Fuente: `package-lock.json` y `npm ls --depth=0` (auditoría 2026-12-02).

| Componente | Versión en lock / árbol | Declaración en `package.json` |
|------------|-------------------------|------------------------------|
| **Phaser** | `3.90.0` | `"phaser": "3.90.0"` |
| **Vite** | `6.4.6` | `"vite": "^6.4.0"` |
| **npm** (auditoría) | `10.9.8` | — |

Phaser: línea **3.x** acordada; el tag `latest` del paquete en npm puede apuntar a 4.x — no usarlo sin decisión documentada.

## Requisitos de Node.js

Consulta del campo `engines` del paquete **instalado** `vite@6.4.6` (`node_modules/vite/package.json` y `package-lock.json`):

```text
node: ^18.0.0 || ^20.0.0 || >=22.0.0
```

El `engines` de [`package.json`](../../../package.json) del proyecto está alineado con ese requisito (no con requisitos de Vite 7 u 8, no usados en este proyecto).

## Entorno de verificación local (2026-12-02)

| Herramienta | Versión | ¿Cumple `engines` de vite@6.4.6? |
|-------------|---------|----------------------------------|
| Node.js | `v22.23.1` | Sí (`>=22.0.0`) |
| npm | `10.9.8` | — |

## Compatibilidad

- Phaser 3.90.0 + Vite 6.4.6: import ESM (`import Phaser from 'phaser'`).
- `"type": "module"` en `package.json`.
- Instalaciones reproducibles vía `package-lock.json`.

## Verificación ejecutada

| Comando | Fecha | Resultado |
|---------|-------|-----------|
| `npm install` | 2026-12-01 | OK (registro anterior; sin reinstalación en auditoría 2026-12-02) |
| `npm ls --depth=0` | 2026-12-02 | OK — `phaser@3.90.0`, `vite@6.4.6` |
| `npm run build` | 2026-12-02 | OK — salida en `dist/` |

Advertencia de Vite por bundle de Phaser >500 kB: esperada en scaffold; sin acción en esta fase.

## Pruebas no ejecutadas en esta auditoría

- `npm run dev` con comprobación visual en navegador (ver informe de cierre de etapa si se realizó aparte).
- Despliegue en Vercel.

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 0.1 | 2026-12-01 | borrador | Consulta inicial npm; Phaser 3.90.0. |
| 0.2 | 2026-12-01 | aprobado | `npm install` y `npm run build` iniciales. |
| 0.3 | 2026-12-02 | aprobado | Alineación `engines` con Vite 6.4.6; eliminada referencia incorrecta a Vite 8+. |