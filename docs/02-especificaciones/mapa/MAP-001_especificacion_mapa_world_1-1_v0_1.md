# MAP-001 — Especificación del mapa inicial: World 1-1

| Campo | Valor |
|-------|--------|
| Estado | borrador |
| Versión | 0.1 |
| Área | `MAP` |
| Trazabilidad a la visión | [../00-vision/vision_general_mario_clasico_v1.pdf](../00-vision/vision_general_mario_clasico_v1.pdf) |
| Decisiones relacionadas | [../../01-decisiones/confirmadas.md](../../01-decisiones/confirmadas.md); referencia estructural World 1-1 (decisión posterior, ver §4 REQ-MAP-003) |
| Fecha | 2026-12-02 |
| Referencia de diseño (análisis) | Super Mario Bros. (NES, 1985), World 1-1 — sin extracción de assets |

Estados permitidos: `borrador` · `en revisión` · `aprobado`. Identificadores: [../convenciones-documentales.md](../convenciones-documentales.md).

---

## 1. Propósito

Definir los requisitos funcionales y estructurales del primer nivel de Mario Clásico, tomando como referencia la organización y progresión general de World 1-1 de *Super Mario Bros.* (NES, 1985).

El documento servirá como fuente de trabajo para diseñar, implementar y verificar el mapa dentro del proyecto existente, desarrollado con Phaser 3, JavaScript ES Modules y Vite.

Esta especificación no autoriza por sí sola la implementación: debe revisarse y aprobarse explícitamente antes de que Cursor implemente el mapa definitivo.

## 2. Contexto y alcance

### 2.1 Alcance confirmado

- El juego tendrá un mapa inicial.
- El mapa tomará como referencia estructural World 1-1 de la versión NES de 1985.
- El juego será un plataformas 2D de desplazamiento lateral.
- Mario y Luigi podrán recorrer el mismo mapa y tendrán capacidades jugables equivalentes.
- El mapa se integrará en la arquitectura técnica ya aprobada: Phaser 3 + JavaScript ES Modules + Vite.
- El mapa deberá utilizar recursos gráficos originales, autorizados o debidamente licenciados.

### 2.2 Interpretación de «recreación estructural»

La referencia se utilizará para estudiar y reproducir, mediante una implementación propia, aspectos generales como:

- La progresión del recorrido desde el inicio hasta la meta.
- La distribución relativa de zonas de suelo, plataformas y obstáculos.
- El ritmo general de exploración y dificultad.
- La presencia y función de familias de elementos típicas del nivel, cuando su inclusión sea aprobada en las áreas correspondientes.

No se copiarán archivos, código, ROM, sprites, música, sonidos ni datos extraídos del juego original. Esta especificación no exige una reproducción exacta píxel por píxel ni el uso de recursos protegidos.

### 2.3 Límites de esta especificación

MAP define la composición espacial y la organización del nivel. No sustituye las especificaciones de:

- **PER:** identidad visual y representación de Mario y Luigi.
- **MOV:** movimiento, salto, gravedad, aceleración y colisiones del jugador.
- **CTR:** asignación y comportamiento de controles.
- **CAM:** seguimiento, límites y desplazamiento de cámara.
- **ENE:** catálogo y comportamiento de enemigos.
- **POD/OBJ:** bloques interactivos, potenciadores, coleccionables y objetos.
- **VIS:** resolución interna, escala, paleta y reglas visuales.
- **UI/SIS:** HUD, puntuación, vidas, tiempo y estados de partida.
- **AUD:** música y efectos de sonido.

Cuando el mapa dependa de una regla que pertenezca a otra área, MAP identificará la dependencia sin inventar su comportamiento.

## 3. Principios de diseño

1. **Lectura clara:** el jugador debe poder reconocer el suelo, las plataformas, los obstáculos y el camino principal.
2. **Progresión coherente:** la disposición debe presentar el recorrido de forma gradual y comprensible.
3. **Jugabilidad verificable:** cada elemento colocado debe tener una función definida y poder probarse.
4. **Consistencia:** los elementos equivalentes deben respetar reglas espaciales y de colisión coherentes.
5. **Separación de responsabilidades:** el mapa organiza elementos; los sistemas especializados definen cómo se comportan.
6. **Escalabilidad técnica:** la implementación debe permitir editar la distribución del nivel sin reescribir la lógica general del juego.
7. **Fidelidad de referencia sin extracción:** se estudia la estructura general del nivel, pero se construye con datos y recursos propios.

## 4. Requisitos

Los requisitos de esta versión están en estado `borrador`. No deben tratarse como aprobados hasta recibir autorización explícita.

### 4.1 Estructura general

#### REQ-MAP-001 — Nivel inicial único
- **Estado:** borrador
- **Descripción:** El proyecto deberá incluir un nivel inicial jugable identificado como World 1-1.
- **Justificación:** Corresponde al alcance inicial confirmado del proyecto.
- **Trazabilidad:** Visión del proyecto y decisión confirmada de un mapa inicial.

#### REQ-MAP-002 — Recorrido lateral
- **Estado:** borrador
- **Descripción:** El nivel deberá organizarse como un recorrido 2D principalmente horizontal, desde una zona de inicio hasta una zona de finalización.
- **Justificación:** Mantener el formato de plataformas de desplazamiento lateral definido para el proyecto.
- **Trazabilidad:** Alcance general del juego.

#### REQ-MAP-003 — Progresión estructural de referencia
- **Estado:** borrador
- **Descripción:** La distribución general deberá basarse en un análisis de la progresión de World 1-1 de la versión NES de 1985. La secuencia concreta de secciones y sus posiciones deberán documentarse en un plano de nivel revisable antes de la implementación definitiva.
- **Justificación:** Conservar la identidad estructural de la referencia elegida.
- **Trazabilidad:** Decisión del usuario: opción A, recreación estructural de World 1-1.
- **Nota:** Este requisito no fija coordenadas, dimensiones ni ubicaciones exactas; esos datos requieren un plano de referencia revisado.

### 4.2 Geometría y composición

#### REQ-MAP-004 — Suelo y superficies transitables
- **Estado:** borrador
- **Descripción:** El mapa deberá definir de forma explícita las superficies transitables, sus límites, discontinuidades y zonas no transitables.
- **Justificación:** Permitir que el jugador y el sistema de colisiones interpreten correctamente el escenario.
- **Trazabilidad:** Área MAP; dependencia de MOV y VIS.

#### REQ-MAP-005 — Plataformas y desniveles
- **Estado:** borrador
- **Descripción:** Las plataformas, elevaciones y cambios de altura deberán representarse como elementos espaciales identificables y ubicarse según el plano aprobado del nivel.
- **Justificación:** Definir el recorrido y los retos de navegación.
- **Trazabilidad:** Referencia estructural World 1-1; dependencia de MOV.

#### REQ-MAP-006 — Límites y vacíos
- **Estado:** borrador
- **Descripción:** El plano deberá identificar bordes, huecos, zonas de caída y límites del área jugable. Su interacción y consecuencias deberán corresponder a las reglas aprobadas de MOV y SIS.
- **Justificación:** Evitar geometría ambigua y permitir pruebas de recorrido.
- **Trazabilidad:** Área MAP; dependencias MOV y SIS.

### 4.3 Elementos del escenario

#### REQ-MAP-007 — Ubicación de elementos
- **Estado:** borrador
- **Descripción:** Cada elemento del escenario incluido en el nivel deberá tener un identificador, tipo, posición o región, dimensiones funcionales y referencia a la especificación que define su comportamiento.
- **Justificación:** Mantener trazabilidad entre el plano, los datos del nivel y los sistemas que implementan cada elemento.
- **Trazabilidad:** Convenciones SDD; áreas MAP, POD/OBJ y ENE.

#### REQ-MAP-008 — Bloques y tuberías
- **Estado:** borrador
- **Descripción:** Si el plano aprobado incluye bloques o tuberías, su ubicación, tamaño y función espacial deberán quedar documentados. Su contenido, activación o comportamiento no se definirán aquí si pertenecen a POD/OBJ.
- **Justificación:** Separar la colocación espacial de las reglas de interacción.
- **Trazabilidad:** Referencia World 1-1; dependencia POD/OBJ.

#### REQ-MAP-009 — Enemigos y objetos colocados
- **Estado:** borrador
- **Descripción:** Las posiciones de enemigos, coleccionables y objetos que formen parte del plano deberán registrarse como instancias diferenciadas, vinculadas a sus especificaciones respectivas.
- **Justificación:** Permitir revisar y verificar la composición del nivel sin duplicar la lógica de otros sistemas.
- **Trazabilidad:** Áreas ENE y POD/OBJ.

### 4.4 Datos e implementación del mapa

#### REQ-MAP-010 — Separación entre datos y lógica
- **Estado:** borrador
- **Descripción:** La distribución del nivel deberá almacenarse de manera estructurada y mantenerse separada, en la medida que permita la arquitectura existente, de la lógica general de movimiento, enemigos e interacción.
- **Justificación:** Facilitar la revisión y modificación del mapa sin acoplar su geometría a todos los sistemas.
- **Trazabilidad:** Arquitectura técnica aprobada; Phaser 3 y JavaScript ES Modules.

#### REQ-MAP-011 — Integración con Phaser
- **Estado:** borrador
- **Descripción:** El mapa deberá cargarse y representarse dentro de la escena de juego existente, respetando el ciclo de escenas y la estructura del proyecto.
- **Justificación:** Integrar el nivel sin reemplazar ni duplicar la arquitectura técnica.
- **Trazabilidad:** Guía técnica TEC aprobada.

#### REQ-MAP-012 — Inicio y final del recorrido
- **Estado:** borrador
- **Descripción:** El plano deberá identificar la zona de inicio del jugador y la zona de finalización del nivel. Las condiciones de aparición, victoria y transición se resolverán en PER, SIS y/o UI según corresponda.
- **Justificación:** Definir los extremos del recorrido y sus dependencias.
- **Trazabilidad:** Alcance del nivel inicial; dependencias PER y SIS.

## 5. Criterios de aceptación propuestos

Los criterios siguientes son verificaciones propuestas. Permanecen en borrador hasta aprobarse sus requisitos relacionados.

### AC-MAP-001 — Carga del nivel inicial
- **Requisito relacionado:** REQ-MAP-001, REQ-MAP-011
- **Condición de prueba:** El proyecto se inicia mediante el comando documentado de Vite.
- **Acción:** Se carga la escena de juego.
- **Resultado esperado:** Se muestra el nivel inicial sin errores que impidan su representación.

### AC-MAP-002 — Recorrido identificable
- **Requisito relacionado:** REQ-MAP-002, REQ-MAP-012
- **Condición de prueba:** El nivel está cargado.
- **Acción:** Se inspeccionan visualmente el comienzo y el final del plano.
- **Resultado esperado:** Se pueden identificar una zona de inicio, un recorrido principal y una zona de finalización.

### AC-MAP-003 — Geometría documentada
- **Requisito relacionado:** REQ-MAP-004, REQ-MAP-005, REQ-MAP-006
- **Condición de prueba:** Se dispone del plano aprobado.
- **Acción:** Se compara la geometría implementada con el plano.
- **Resultado esperado:** Suelos, plataformas, desniveles, vacíos y límites coinciden con los datos aprobados.

### AC-MAP-004 — Elementos trazables
- **Requisito relacionado:** REQ-MAP-007, REQ-MAP-008, REQ-MAP-009
- **Condición de prueba:** El mapa contiene instancias de elementos.
- **Acción:** Se inspeccionan los datos de cada instancia.
- **Resultado esperado:** Cada instancia tiene identificador, tipo, ubicación y referencia al sistema responsable de su comportamiento.

### AC-MAP-005 — Separación de responsabilidades
- **Requisito relacionado:** REQ-MAP-010, REQ-MAP-011
- **Condición de prueba:** El nivel está implementado.
- **Acción:** Se revisa la organización del código y de los datos del mapa.
- **Resultado esperado:** La distribución puede modificarse sin introducir lógica duplicada de movimiento, enemigos o interacción.

### AC-MAP-006 — Equivalencia de personajes en el mismo escenario
- **Requisito relacionado:** REQ-MAP-002, REQ-MAP-004, REQ-MAP-005
- **Condición de prueba:** Mario y Luigi están disponibles y las especificaciones PER/MOV aplicables han sido aprobadas.
- **Acción:** Se prueba el recorrido con cada personaje bajo las mismas condiciones.
- **Resultado esperado:** El mapa no introduce diferencias de acceso o comportamiento derivadas de elegir a Mario o Luigi.
- **Nota:** La equivalencia mecánica de los personajes es una decisión confirmada del proyecto; este criterio verifica que el diseño del mapa no la contradiga.

## 6. Dependencias con otras áreas

| Área | Dependencia de MAP |
|---|---|
| PER | Punto de aparición y dimensiones funcionales del personaje |
| MOV | Colisiones, salto, caída, aterrizaje y navegación |
| CTR | Entradas usadas para recorrer el nivel |
| CAM | Seguimiento y límites de cámara a lo largo del mapa |
| ENE | Tipos, instancias y comportamiento de enemigos |
| POD/OBJ | Bloques, objetos, potenciadores y coleccionables |
| VIS | Tiles, escala, resolución y representación visual |
| SIS/UI | Inicio, meta, victoria, derrota, HUD y progreso |
| AUD | Eventos espaciales o de juego que puedan activar audio |

Ninguna dependencia autoriza a MAP a definir por su cuenta reglas pertenecientes a otra área.

## 7. Fuera de alcance

Esta especificación no define ni autoriza:

- Implementar movimiento, salto, gravedad o física del jugador.
- Definir controles de teclado, mando o pantalla táctil.
- Definir el comportamiento completo de enemigos.
- Definir el contenido o los efectos de bloques y potenciadores.
- Fijar resolución interna, escala de píxeles o paleta definitiva.
- Definir música, efectos de sonido o recursos protegidos.
- Crear mundos adicionales o ampliar el alcance más allá del nivel inicial.
- Copiar el mapa original píxel por píxel o extraer datos del juego original.
- Cambiar el motor, las dependencias o la arquitectura aprobada.

## 8. Decisiones abiertas

No completar estos puntos por inferencia. Deben resolverse mediante análisis de referencia, propuesta, revisión y aprobación.

1. **Plano de referencia:** imagen o esquema de World 1-1 que se utilizará para medir y documentar la distribución.
2. **Dimensiones del nivel:** anchura, altura y unidad de medida del mundo.
3. **Sistema de coordenadas:** tamaño de tile, origen y convención de posiciones.
4. **Segmentación:** división del recorrido en secciones para facilitar revisión e implementación.
5. **Inventario definitivo:** lista de elementos que se incluirán en el mapa inicial.
6. **Ubicaciones concretas:** posiciones y dimensiones de cada elemento.
7. **Secretos y rutas alternativas:** confirmar si se incluirán y cuáles.
8. **Cámara:** límites y zonas de seguimiento, en coordinación con CAM.
9. **Punto de aparición y meta:** coordenadas y reglas, coordinadas con PER y SIS.
10. **Formato de datos:** decidir entre mapa por tiles, datos de objetos, JSON u otra estructura compatible con la arquitectura existente, sin añadir dependencias sin aprobación.

## 9. Reglas para Cursor

Al trabajar con esta especificación, Cursor deberá:

1. Inspeccionar primero el repositorio y leer `AGENTS.md`, la documentación técnica y las decisiones confirmadas.
2. Tratar este documento como `borrador` hasta que el equipo lo apruebe.
3. No implementar requisitos en estado borrador como si fueran definitivos.
4. No inventar dimensiones, coordenadas, cantidad de secciones ni ubicaciones exactas.
5. Si falta el plano de referencia o un dato necesario, detener esa parte y presentar la pregunta o propuesta correspondiente.
6. No reemplazar la arquitectura existente ni crear un segundo sistema de escenas.
7. No instalar ni actualizar dependencias sin autorización.
8. No incorporar ROMs, sprites, música, sonidos, mapas extraídos ni código original de Nintendo.
9. Mantener el proyecto ejecutable y probar la implementación en el navegador mediante Vite.
10. Relacionar cambios, pruebas y resultados con los requisitos y criterios de aceptación aprobados.
11. No modificar este documento ni cambiar su estado a Aprobado sin autorización explícita.

## 10. Trazabilidad

| Origen | Aplicación en MAP-001 |
|---|---|
| Visión general del proyecto | Juego 2D de plataformas y alcance inicial |
| Decisión confirmada | Un mapa inicial inspirado en World 1-1 |
| Decisión confirmada | Mario y Luigi tienen capacidades jugables equivalentes |
| Guía técnica TEC | Phaser 3 + JavaScript ES Modules + Vite |
| Convenciones documentales | Identificadores REQ-AREA-NNN y AC-AREA-NNN; estados documentales |
| Áreas relacionadas | PER, MOV, CTR, CAM, ENE, POD/OBJ, VIS, UI, SIS y AUD |

## 11. Estado de aprobación

- **Estado actual:** borrador.
- **Requisitos:** Propuestos; ninguno se considera aprobado todavía.
- **Criterios de aceptación:** Propuestos; requieren revisión.
- **Implementación definitiva:** No autorizada por este borrador.
- **Aprobación:** Pendiente de revisión explícita del equipo.

## 12. Historial

| Versión | Fecha | Estado | Cambio |
|---------|-------|--------|--------|
| 0.1 | 2026-12-02 | borrador | Creación inicial MAP-001; recreación estructural World 1-1; requisitos y decisiones abiertas §8. |

---

**Nota del proyecto:** Mario Clásico es un proyecto fan no oficial, sin afiliación ni respaldo de Nintendo. La referencia se utiliza para análisis de diseño; los recursos incorporados al proyecto deberán ser originales, autorizados o debidamente licenciados.
