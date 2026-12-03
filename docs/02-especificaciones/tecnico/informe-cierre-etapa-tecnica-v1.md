# Informe de cierre — etapa técnica inicial

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.0 |
| Área | `TEC` |
| Referencias | [GUI-TEC-001](guia_tecnica_mario_clasico_v1_0.md), [versiones-verificadas.md](versiones-verificadas.md) |
| Remoto | https://github.com/wilmaruxcode/super-mario-bros-retro |

Documento de bitácora del trabajo realizado para cerrar la **primera entrega técnica** (preparación Phaser + Vite). No sustituye especificaciones de juego (`REQ-*` / `AC-*`).

Identificadores: [../../convenciones-documentales.md](../../convenciones-documentales.md).

---

## 1. Alcance cumplido

Según GUI-TEC-001, la etapa comprendía:

- Conservar SDD en `docs/00`–`04`.
- Estructura de código inicial y escena mínima de comprobación.
- Scripts `dev` / `build` / `preview`.
- Documentación TEC, versiones y preparación Vercel (sin deploy obligatorio).
- Sin movimiento, mapa 1-1, enemigos, controles definitivos ni assets con copyright incompatible.

**Veredicto:** etapa técnica inicial **cerrada** (auditoría 2026-12-02).

---

## 2. Inspección inicial (antes del scaffold)

| Hallazgo |
|----------|
| Solo documentación SDD; sin `package.json` ni `src/`. |
| Git sin commits; guía técnica fuera del repo. |
| Decisión «motor/stack» abierta en `pendientes.md`. |

---

## 3. Stack confirmado

| Componente | Decisión |
|------------|----------|
| Motor 2D | Phaser **3.x** (pin `3.90.0`) |
| Lenguaje | JavaScript ES Modules |
| Build / dev | Vite **6.4.6** (lock) |
| Node / npm | Según [versiones-verificadas.md](versiones-verificadas.md) |
| Publicación prevista | Vercel, salida `dist/` |

---

## 4. Estructura de código creada

Raíz: `index.html`, `vite.config.js`, `package.json`, `package-lock.json`, `.gitignore`, `AGENTS.md`.

`src/`: `main.js`, `config/gameConfig.js`, `scenes/` (Boot → Preload → Game), `styles/main.css`, carpetas reservadas con README.

`public/assets/`: subcarpetas vacías con README (sin recursos de terceros sin licencia).

`tests/`: placeholder documentado.

La escena **Game** muestra texto de comprobación; dimensiones 800×450 **provisionales** (pendiente VIS).

---

## 5. Decisiones documentales relevantes

| Documento | Cambio |
|-----------|--------|
| [confirmadas.md](../../01-decisiones/confirmadas.md) v1.3 | Stack técnico; paridad Mario/Luigi (decisión posterior al §7 del PDF). |
| [pendientes.md](../../01-decisiones/pendientes.md) v1.3 | Cerrados: stack base TEC y diferencias mecánicas Mario/Luigi. |
| [guia_tecnica_mario_clasico_v1_0.md](guia_tecnica_mario_clasico_v1_0.md) | Integrada y aprobada en repo. |

**Paridad personajes (aprobación usuario):** mismas mecánicas y estadísticas; diferencias solo visuales/presentación.

---

## 6. Control de versiones y remoto

| Hito | Detalle |
|------|---------|
| Primer commit | `39b11b3` — «Primera entrega técnica: SDD + scaffold Phaser/Vite» |
| Remoto | `origin` → `wilmaruxcode/super-mario-bros-retro` |
| Rama | `main` |

---

## 7. Verificaciones ejecutadas

| Prueba | Fecha | Resultado |
|--------|-------|-----------|
| `npm install` | 2026-12-01 | OK |
| `npm ls --depth=0` | 2026-12-02 | `phaser@3.90.0`, `vite@6.4.6` |
| `npm run build` | 2026-12-02 | OK; `dist/` generado |
| `npm run preview` | 2026-12-02 | Canvas 800×450 en `#game` (comprobación automatizada) |
| Desarrollo vía `file://` | — | **No válido**; usar `npm run dev` (http://localhost:5173) |

Ajustes de cierre: `engines.node` alineado con Vite 6.4.6; `PreloadScene` sin barra de carga ficticia.

---

## 8. Artefactos de respaldo local

| Archivo | Contenido |
|---------|-----------|
| `mario-clasico-documentacion.zip` | Snapshot amplio del proyecto bajo `01-repo/` |
| `mario-clasico-etapa-tecnica-documentacion.zip` | Paquete de **documentación de cierre** (este informe + TEC + decisiones clave) |

Ambos excluidos de Git (`.gitignore`).

---

## 9. Fuera de alcance / pendiente

- Especificaciones PER, MOV, MAP, CTR, ENE, etc. con `REQ-*`.
- Presentación visual definitiva (VIS).
- Deploy Vercel verificado en producción (conexión manual del equipo).
- Mecánicas jugables.

---

## 10. Próximos pasos recomendados

1. Especificar movimiento y física (`MOV`) antes de implementar controles.
2. Definir resolución interna y arte (`VIS`).
3. Conectar/validar proyecto en Vercel tras push.
4. Actualizar `mario-clasico-etapa-tecnica-documentacion.zip` tras cambios sustantivos en TEC.

---

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-12-02 | aprobado | Informe inicial de cierre de etapa técnica. |