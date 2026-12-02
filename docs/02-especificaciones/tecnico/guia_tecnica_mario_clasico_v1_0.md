# GUÍA TÉCNICA DE PREPARACIÓN Y ESTRUCTURA INICIAL
## Proyecto: Mario Clásico

**Identificador:** GUI-TEC-001  
**Versión:** 1.0  
**Estado:** aprobado  
**Fecha:** 1 de diciembre de 2026  
**Propósito:** orientar a Cursor para preparar la base técnica del proyecto sin adelantarse a implementar mecánicas que todavía no están especificadas y aprobadas.

---

## 1. Propósito y alcance

Esta guía establece la arquitectura tecnológica seleccionada, la estructura inicial del repositorio, las reglas de trabajo para Cursor y los criterios básicos para preparar el despliegue en Vercel.

Esta tarea comprende:

- inspeccionar el repositorio antes de modificarlo;
- conservar toda la documentación SDD existente;
- preparar la estructura de código;
- crear los archivos mínimos para iniciar Phaser con Vite;
- preparar los scripts de desarrollo y compilación;
- dejar prevista la publicación en Vercel;
- documentar y reportar los cambios.

Esta tarea **no** comprende implementar el movimiento definitivo, personajes completos, enemigos, poderes, colisiones del nivel, puntuación, vidas ni el nivel 1-1.

## 2. Arquitectura tecnológica seleccionada

| Área | Tecnología | Responsabilidad |
|---|---|---|
| Motor 2D | Phaser | Escenas, objetos de juego, animaciones, cámara, entrada y sistemas 2D |
| Lenguaje | JavaScript con ES Modules | Lógica y organización del código |
| Herramienta de desarrollo | Vite | Servidor local, desarrollo y compilación |
| Estructura web | HTML5 | Documento que aloja el juego |
| Presentación | CSS3 | Estilos del contenedor y elementos externos al lienzo |
| Entorno | Node.js LTS + npm | Ejecutar herramientas y administrar dependencias |
| Publicación | Vercel | Alojar la versión web de producción |
| Control de versiones | Git; GitHub como remoto propuesto | Historial y conexión con despliegues de Vercel |
| Documentación | Markdown | Especificaciones, decisiones, guías y reglas para Cursor |

### 2.1 Versiones

La selección de versiones exactas debe realizarse justo antes de instalar dependencias. Cursor debe consultar la documentación oficial y comprobar compatibilidad entre Phaser, Vite y Node.js.

Las versiones mencionadas previamente en conversaciones son **referencias propuestas, no una autorización para instalarlas sin verificación**. El informe debe indicar:

- versión estable disponible de Phaser;
- versión estable disponible de Vite;
- versión LTS de Node.js compatible;
- requisitos mínimos de Node.js de la versión elegida de Vite;
- compatibilidad entre las versiones;
- fecha y enlaces oficiales consultados.

No utilizar versiones beta, alpha, nightly o release candidate salvo autorización expresa.

### 2.2 Tecnologías que no forman parte de la arquitectura inicial

No incorporar React, Vue, Angular, PixiJS, Three.js, TypeScript, bases de datos, backend propio ni servicios adicionales sin una necesidad documentada y autorización.

Phaser será el único motor de juego 2D. No añadir otro motor para realizar las mismas funciones.

## 3. Objetivo de la primera entrega técnica

Al finalizar esta tarea debe existir una aplicación mínima que:

1. instale sus dependencias de forma reproducible;
2. arranque con el comando de desarrollo;
3. cargue Phaser correctamente;
4. muestre una escena inicial sencilla;
5. compile una versión de producción;
6. genere la carpeta `dist/`;
7. esté preparada para conectar el repositorio con Vercel.

No es necesario que el primer prototipo ya sea jugable. Su objetivo es comprobar que la base tecnológica funciona.

## 4. Estructura inicial propuesta

Cursor debe comparar esta estructura con el repositorio real y adaptarla sin duplicar carpetas ni mover documentación existente innecesariamente.

```text
MARIO-CLASICO/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── AGENTS.md
│
├── public/
│   └── assets/
│       ├── characters/
│       ├── enemies/
│       ├── tiles/
│       ├── backgrounds/
│       ├── audio/
│       └── ui/
│
├── src/
│   ├── main.js
│   ├── config/
│   │   └── gameConfig.js
│   ├── scenes/
│   │   ├── BootScene.js
│   │   ├── PreloadScene.js
│   │   └── GameScene.js
│   ├── entities/
│   │   ├── players/
│   │   └── enemies/
│   ├── systems/
│   ├── physics/
│   ├── input/
│   ├── world/
│   ├── objects/
│   ├── ui/
│   └── styles/
│       └── main.css
│
├── docs/
│   ├── decisiones/
│   ├── especificaciones/
│   ├── planificacion/
│   └── verificacion/
│
└── tests/
```

### 4.1 Responsabilidad de los archivos principales

- `index.html`: punto de entrada HTML y contenedor del juego.
- `package.json`: dependencias y scripts del proyecto.
- `package-lock.json`: versiones resueltas para instalaciones reproducibles; se genera con npm.
- `vite.config.js`: configuración de Vite, solo si hace falta personalizarla.
- `AGENTS.md`: instrucciones permanentes para agentes de programación.
- `src/main.js`: punto de entrada JavaScript que inicia Phaser.
- `src/config/gameConfig.js`: configuración central del juego.
- `BootScene.js`: inicialización mínima y preparación de recursos.
- `PreloadScene.js`: carga de recursos cuando existan recursos autorizados.
- `GameScene.js`: escena inicial de comprobación; no implementar todavía el nivel.
- `src/styles/main.css`: estilos de la página y del contenedor.
- `public/assets/`: recursos estáticos originales, autorizados o con licencia compatible.
- `tests/`: pruebas que se incorporarán según los requisitos y criterios de aceptación aprobados.

Las carpetas vacías pueden conservarse mediante archivos README breves si Git necesita registrar su existencia. No crear módulos vacíos que aparenten funcionalidades implementadas.

## 5. Reglas permanentes para Cursor

Crear o actualizar `AGENTS.md` solo después de inspeccionar si ya existe. Si existe, proponer una modificación conservadora y mostrar el cambio antes de aplicarlo.

Reglas:

1. Leer `AGENTS.md` y la documentación SDD relevante antes de implementar.
2. Distinguir entre decisiones confirmadas, propuestas, pendientes y requisitos aprobados.
3. No inventar mecánicas, valores físicos, controles ni comportamiento.
4. No marcar requisitos como aprobados sin autorización del usuario.
5. No modificar documentos SDD como efecto secundario de una tarea de código.
6. No sobrescribir archivos existentes sin explicar el motivo y mostrar el cambio propuesto.
7. Mantener los módulos separados por responsabilidad.
8. Evitar dependencias innecesarias.
9. Relacionar cambios de código con requisitos y criterios de aceptación cuando estos existan.
10. Informar qué se creó, modificó, eliminó o dejó pendiente.
11. No afirmar que una prueba pasó si no se ejecutó y comprobó.
12. No utilizar recursos extraídos de juegos, ROMs, sprites, música, sonidos, mapas o código de Nintendo. Utilizar recursos originales, autorizados o con licencia compatible.

## 6. Preparación para Vercel

La aplicación se publicará como sitio web estático generado por Vite.

Configuración prevista para el proyecto:

| Ajuste de Vercel | Valor previsto |
|---|---|
| Framework Preset | Vite |
| Install Command | `npm install` o el comando recomendado por Vercel |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Root Directory | La carpeta que contiene el `package.json` de la aplicación |

### 6.1 Scripts esperados

El `package.json` debe incluir scripts equivalentes a:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

Cursor debe conservar cualquier script existente que sea necesario y no reemplazar el `package.json` completo sin revisar su contenido.

### 6.2 Flujo de publicación

1. El proyecto se desarrolla y prueba localmente.
2. Los cambios se guardan en Git.
3. El repositorio se conecta a Vercel, normalmente mediante GitHub.
4. Vercel ejecuta la compilación.
5. Vercel publica el contenido de `dist/`.
6. Se comprueba la versión desplegada en un navegador real.

La conexión de cuentas, permisos, dominio y publicación real requieren la autorización y acción del usuario. Esta guía no autoriza a Cursor a publicar ni a conectar cuentas.

### 6.3 Rutas y recursos

- Utilizar rutas de recursos compatibles con la publicación web.
- Comprobar que imágenes, audio y otros recursos carguen después de compilar.
- No asumir que las rutas locales de desarrollo funcionarán automáticamente en producción.
- No agregar reglas de reescritura o `vercel.json` sin una necesidad real.
- Si se incorporan rutas de navegación de una aplicación de una sola página, evaluar las reglas de fallback; un juego de una sola pantalla no necesita reglas adicionales por defecto.

## 7. Compatibilidad multiplataforma

El objetivo del producto es funcionar en:

- computadores y portátiles;
- teléfonos;
- tablets.

La compatibilidad se validará gradualmente. No declarar soporte universal sin pruebas.

La estructura debe permitir incorporar:

- teclado para computador;
- controles táctiles para móvil y tablet;
- gamepad como capacidad adicional sujeta a especificación y pruebas;
- adaptación del área de juego a diferentes tamaños y orientaciones de pantalla.

No implementar controles definitivos en esta tarea.

## 8. Recursos gráficos y sonoros

Los recursos deben ser originales, creados por el equipo o utilizados con autorización/licencia compatible.

La estructura de carpetas no significa que ya existan recursos ni autoriza a descargar o copiar material protegido.

Registrar para cada recurso externo, cuando corresponda:

- nombre;
- autor o titular;
- fuente;
- licencia;
- condiciones de uso;
- atribución requerida.

## 9. Procedimiento de trabajo para esta tarea

### Fase A — Inspección

- Revisar raíz y estructura del repositorio.
- Identificar archivos y documentación existentes.
- Detectar conflictos y dependencias ya instaladas.
- Presentar un breve plan antes de hacer cambios.

### Fase B — Preparación

Con autorización del usuario:

- crear únicamente los archivos y carpetas que falten;
- preparar los archivos mínimos de Phaser y Vite;
- registrar las versiones verificadas;
- preparar scripts de desarrollo y compilación;
- configurar `.gitignore`;
- conservar la documentación existente.

### Fase C — Instalación y verificación

Con autorización del usuario:

- instalar dependencias;
- comprobar el arranque local;
- ejecutar la compilación de producción;
- revisar errores y advertencias;
- comprobar que `dist/` se genera correctamente.

### Fase D — Preparación de publicación

- revisar la configuración de Vercel;
- documentar los valores de compilación;
- explicar cómo conectar el repositorio;
- no publicar ni conectar cuentas sin autorización expresa.

## 10. Criterios de aceptación

La tarea se considera completada cuando:

- [ ] La estructura acordada existe y no duplica el repositorio.
- [ ] La documentación SDD previa se conserva.
- [ ] Las versiones de Phaser, Vite y Node.js están verificadas y documentadas.
- [ ] `package.json` contiene scripts adecuados.
- [ ] Phaser se inicia y muestra una escena mínima.
- [ ] `npm run build` termina correctamente.
- [ ] Se genera `dist/`.
- [ ] Los recursos estáticos previstos utilizan rutas compatibles con Vercel.
- [ ] No se han implementado mecánicas no especificadas.
- [ ] Cursor entrega un informe de archivos creados/modificados y pruebas ejecutadas.

## 11. Informe obligatorio de Cursor

Al finalizar, entregar:

1. Resumen de la inspección inicial.
2. Estructura final.
3. Archivos creados y modificados.
4. Archivos existentes conservados.
5. Versiones verificadas y enlaces oficiales.
6. Dependencias instaladas o pendientes de autorización.
7. Comandos ejecutados y resultados reales.
8. Resultado de `npm run build`, si fue autorizado y ejecutado.
9. Estado de preparación para Vercel.
10. Problemas, riesgos y decisiones pendientes.
11. Próximo paso recomendado.

## 12. Límites de esta guía

Esta guía no sustituye las especificaciones SDD de movimiento, personajes, controles, cámara, enemigos, objetos, mapa, interfaz, audio ni sistemas.

Tampoco aprueba por sí sola los valores de física, el diseño del nivel o los comportamientos del juego.

Cada sistema deberá contar con sus requisitos y criterios de aceptación antes de implementar su comportamiento definitivo.

---

## Historial de versiones

| Versión | Fecha | Descripción |
|---|---|---|
| 1.0 | 2026-12-01 | Primera versión de la guía técnica, arquitectura y preparación para Vercel. |
| 1.0.1 | 2026-12-01 | Estado aprobado; integrada en el repositorio bajo `docs/02-especificaciones/tecnico/`. |

**Fin de la guía.**
