# Decisiones pendientes

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.3 |

Checklist abierto tomado de la visión general del producto (v1.0), sección 8. No se rellenan respuestas aquí ni se convierten propuestas en decisiones confirmadas sin aprobación.

Fuente: [../00-vision/vision_general_mario_clasico_v1.pdf](../00-vision/vision_general_mario_clasico_v1.pdf)

| Estado del ítem | Decisión pendiente | Carpeta de especificación futura |
|-----------------|--------------------|----------------------------------|
| Cerrada | Diferencias mecánicas entre Mario y Luigi (paridad confirmada). Ver [confirmadas.md](confirmadas.md). | [../02-especificaciones/personaje/](../02-especificaciones/personaje/) (`PER`) |
| Abierta | Controles y compatibilidad: teclado, mando y/o pantalla táctil. | [../02-especificaciones/controles/](../02-especificaciones/controles/) (`CTR`) |
| Abierta | Lista definitiva de enemigos y comportamiento de cada uno. | [../02-especificaciones/enemigos/](../02-especificaciones/enemigos/) (`ENE`) |
| Abierta | Poderes, objetos, bloques y elementos interactivos. | [../02-especificaciones/poderes-objetos/](../02-especificaciones/poderes-objetos/) (`POD`) |
| Abierta | Diseño exacto del mapa, dimensiones, obstáculos y secretos. | [../02-especificaciones/mapa/](../02-especificaciones/mapa/) (`MAP`) |
| Abierta | Sistema de vidas, daño, puntuación, tiempo y guardado. | [../02-especificaciones/sistemas-juego/](../02-especificaciones/sistemas-juego/) (`SIS`) |
| Cerrada | Motor, lenguaje y herramientas base (Phaser, Vite, JS). Ver [confirmadas.md](confirmadas.md). | [../02-especificaciones/tecnico/](../02-especificaciones/tecnico/) (`TEC`) |
| Abierta | Resolución interna de renderizado y convenciones finas de estructura de assets (detalle en specs `VIS` / `TEC`). | [../02-especificaciones/tecnico/](../02-especificaciones/tecnico/) (`TEC`), [../02-especificaciones/visual/](../02-especificaciones/visual/) (`VIS`) |

Además, la visión (sección 5) indica que la referencia estética exacta, resolución interna, paleta y tamaño de sprites se definirán en la especificación visual, y que audio se definirá en el documento de audio:

| Estado del ítem | Tema a resolver en spec | Carpeta |
|-----------------|-------------------------|---------|
| Abierta | Dirección visual (detalle pendiente según visión §5). | [../02-especificaciones/visual/](../02-especificaciones/visual/) (`VIS`) |
| Abierta | Dirección de audio (detalle pendiente según visión §5). | [../02-especificaciones/audio/](../02-especificaciones/audio/) (`AUD`) |

La visión (sección 3) incluye en el alcance inicial movimiento, salto, colisiones, cámara e interfaz básica (sin detalle de requisitos). Se reservan carpetas; **sin requisitos inventados**:

| Estado del ítem | Tema de cobertura documental (alcance §3) | Carpeta |
|-----------------|---------------------------------------------|---------|
| Abierta | Movimiento, salto y colisiones (detalle no definido). | [../02-especificaciones/movimiento-fisica/](../02-especificaciones/movimiento-fisica/) (`MOV`) |
| Abierta | Cámara (detalle no definido). | [../02-especificaciones/camara/](../02-especificaciones/camara/) (`CAM`) |
| Abierta | Interfaz básica y comunicación de victoria/derrota en UI (detalle no definido). | [../02-especificaciones/interfaz-ui/](../02-especificaciones/interfaz-ui/) (`UI`) |

Cuando una decisión se apruebe, actualizar [confirmadas.md](confirmadas.md) y/o la especificación correspondiente; no marcar como confirmado desde una propuesta sin aprobación.

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-11-29 | aprobado | Checklist de la sección 8 (y temas §5) de la visión v1.0, con códigos de área. |
| 1.1 | 2026-11-29 | aprobado | Enlace a áreas MOV, CAM, UI por cobertura del alcance §3 (sin requisitos). |
| 1.2 | 2026-12-01 | aprobado | Cierre de stack base TEC; resolución interna sigue abierta (VIS/TEC). |
| 1.3 | 2026-12-02 | aprobado | Cierre de paridad Mario/Luigi; presentación visual sigue en PER/VIS. |
