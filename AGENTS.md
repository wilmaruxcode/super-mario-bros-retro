# Instrucciones para agentes — Mario Clásico

Proyecto fan no oficial inspirado en plataformas 2D clásicas. **Sin afiliación a Nintendo.**

## Antes de implementar

1. Leer este archivo y [docs/convenciones-documentales.md](docs/convenciones-documentales.md).
2. Revisar [docs/01-decisiones/confirmadas.md](docs/01-decisiones/confirmadas.md) y [docs/01-decisiones/pendientes.md](docs/01-decisiones/pendientes.md).
3. Consultar la especificación del área afectada en [docs/02-especificaciones/](docs/02-especificaciones/).
4. Para temas de stack y estructura: [docs/02-especificaciones/tecnico/](docs/02-especificaciones/tecnico/) y [GUI-TEC-001](docs/02-especificaciones/tecnico/guia_tecnica_mario_clasico_v1_0.md).

## Reglas de trabajo

1. Distinguir decisiones confirmadas, propuestas, pendientes y requisitos aprobados.
2. No inventar mecánicas, física, controles ni comportamiento sin spec aprobada.
3. No marcar requisitos como aprobados sin autorización del usuario.
4. No modificar documentación SDD como efecto secundario de tareas de código (salvo tarea explícita de documentación).
5. No sobrescribir archivos existentes sin explicar el motivo.
6. Mantener módulos separados por responsabilidad; evitar dependencias innecesarias.
7. Relacionar cambios de código con `REQ-*` / `AC-*` cuando existan.
8. Informar qué se creó, modificó, eliminó o quedó pendiente.
9. No afirmar que una prueba pasó si no se ejecutó.
10. No usar ROMs, assets de Nintendo ni material con copyright sin licencia compatible.

## Stack acordado

Phaser · JavaScript (ESM) · Vite · HTML/CSS · publicación prevista en Vercel (`dist/`).

No añadir React, Vue, TypeScript, otro motor 2D ni backend sin decisión documentada.

## Comandos habituales

```bash
npm run dev      # desarrollo local
npm run build    # compilación a dist/
npm run preview  # vista previa de producción
```

Instalar dependencias (`npm install`) y desplegar en Vercel solo con autorización del usuario.