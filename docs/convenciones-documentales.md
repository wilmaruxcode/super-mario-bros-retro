# Convenciones documentales

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.1 |

Reglas de forma para la documentación SDD. **No definen requisitos de juego.**

Ubicación: este archivo vive en la raíz de `docs/` a propósito (meta-documento transversal a las carpetas `00`–`04`), no como especificación de producto.

## 1. Estados documentales

Todo documento principal debe declarar uno de estos estados (siempre en minúsculas):

| Estado | Significado |
|--------|-------------|
| `borrador` | Contenido en elaboración; no es fuente de verdad operativa. |
| `en revisión` | Listo para revisión del equipo; aún no aprobado. |
| `aprobado` | Aprobado por el equipo; forma parte de la fuente de verdad (salvo que se diga lo contrario). |

Reglas:

- Solo la documentación en estado `aprobado` guía implementación y verificación.
- Una **propuesta** no usa el estado `aprobado` de requisito: permanece como propuesta hasta promoción explícita (ver [01-decisiones/propuestas/](01-decisiones/propuestas/)).
- El PDF de visión conserva el estado que declara él mismo (`borrador inicial` en v1.0); no se altera el archivo.
- **Jerarquía visión vs. extractos:** mientras el PDF de visión esté en borrador, un Markdown en estado `aprobado` solo certifica la fidelidad o utilidad de ese documento de trabajo (por ejemplo, que `confirmadas.md` reproduce el §7). **No** implica que la visión completa haya cumplido el criterio de finalización del §9. La fuente de alcance y experiencia sigue siendo el PDF hasta que el equipo apruebe la visión.

## 2. Identificadores únicos de requisitos

Cada requisito de una especificación debe tener un ID único e inmutable una vez publicado en una spec.

### Formato

```text
REQ-<AREA>-<NNN>
```

- `<AREA>`: código de área (ver tabla).
- `<NNN>`: número secuencial de tres dígitos dentro del área (`001`, `002`, …).

Criterios de aceptación asociados:

```text
AC-<AREA>-<NNN>
```

El mismo `<NNN>` del requisito cuando hay correspondencia 1:1; si un requisito tiene varios criterios, usar sufijo: `AC-<AREA>-<NNN>a`, `AC-<AREA>-<NNN>b`, …

### Códigos de área

| Código | Carpeta |
|--------|---------|
| `PER` | `02-especificaciones/personaje/` |
| `CTR` | `02-especificaciones/controles/` |
| `MOV` | `02-especificaciones/movimiento-fisica/` |
| `CAM` | `02-especificaciones/camara/` |
| `UI` | `02-especificaciones/interfaz-ui/` |
| `ENE` | `02-especificaciones/enemigos/` |
| `POD` | `02-especificaciones/poderes-objetos/` |
| `MAP` | `02-especificaciones/mapa/` |
| `SIS` | `02-especificaciones/sistemas-juego/` |
| `VIS` | `02-especificaciones/visual/` |
| `AUD` | `02-especificaciones/audio/` |
| `TEC` | `02-especificaciones/tecnico/` |

### Reglas

- No reutilizar un ID para otro significado.
- No inventar requisitos solo para asignar IDs: el ID aparece cuando el requisito se redacta y aprueba en una spec.
- En verificación y planificación, referenciar siempre el ID (`REQ-…` / `AC-…`).
- Las plantillas no deben incluir filas de ejemplo con IDs ficticios rellenos.

## 3. Historial de versiones

Los documentos principales incluyen una sección **Historial** al final:

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| x.y | AAAA-MM-DD | borrador / en revisión / aprobado | Descripción breve |

- Incrementar versión al cambiar contenido sustantivo.
- Registrar el cambio de estado en el historial.
- El PDF de visión no se edita; su historial de índice vive en [00-vision/README.md](00-vision/README.md).

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-11-29 | aprobado | Convención inicial: estados, IDs de requisitos e historial. |
| 1.1 | 2026-11-29 | aprobado | Estado en minúsculas; jerarquía visión/extractos; áreas MOV, CAM, UI; sin IDs de ejemplo en plantillas. |
