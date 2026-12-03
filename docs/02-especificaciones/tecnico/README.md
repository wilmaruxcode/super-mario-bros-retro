# Especificación: técnico

| Campo | Valor |
|-------|--------|
| Estado | aprobado |
| Versión | 1.3 |
| Código de área | `TEC` |
| Prefijo de requisitos | `REQ-TEC-NNN` |

Área de motor, herramientas de desarrollo, estructura del repositorio y preparación de publicación web.

## Documentos

| Documento | Descripción |
|-----------|-------------|
| [guia_tecnica_mario_clasico_v1_0.md](guia_tecnica_mario_clasico_v1_0.md) | GUI-TEC-001: arquitectura, estructura inicial, reglas para agentes, Vercel y criterios de la primera entrega técnica. |
| [versiones-verificadas.md](versiones-verificadas.md) | Registro de versiones de Phaser, Vite y Node.js (consulta oficial). |
| [informe-cierre-etapa-tecnica-v1.md](informe-cierre-etapa-tecnica-v1.md) | Bitácora verificable del cierre de la etapa técnica inicial. |

## Stack confirmado (decisión de equipo)

| Área | Tecnología |
|------|------------|
| Motor 2D | Phaser |
| Lenguaje | JavaScript (ES Modules) |
| Desarrollo y compilación | Vite |
| Presentación HTML/CSS | HTML5 + CSS3 |
| Publicación prevista | Vercel (sitio estático, salida `dist/`) |

**Fuera de alcance inicial:** React, Vue, TypeScript, motores 2D adicionales, backend propio o bases de datos, salvo decisión documentada.

La resolución interna del juego, paleta y dimensiones de arte siguen en la especificación visual (`VIS`). El scaffold en código no fija esos valores como requisito.

## Publicación en Vercel (referencia)

| Ajuste | Valor |
|--------|--------|
| Framework Preset | Vite |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Root Directory | Raíz del repositorio (`package.json`) |

La conexión del repositorio, permisos y despliegue real requieren acción del equipo; ver guía §6.

Requisitos formales `REQ-TEC-NNN` se redactarán con la [plantilla](../_plantilla-especificacion.md) cuando corresponda; esta fase cubre solo la base técnica mínima.

## Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 1.0 | 2026-11-29 | aprobado | Placeholder del área (sin elección de tecnología). |
| 1.1 | 2026-11-29 | aprobado | Código `TEC` e IDs de requisitos. |
| 1.2 | 2026-12-01 | aprobado | Stack Phaser + Vite + JS; guía GUI-TEC-001 y tabla Vercel. |
| 1.3 | 2026-12-02 | aprobado | Enlace al informe de cierre de etapa técnica. |