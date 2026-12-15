# F0.2 — Arquitectura de información y flujos clave

Estado: borrador para aprobar (2026-12-15). Base: `DECISIONES.md`, `MARCA.md`, `docs/refs/INFORME.md`.
Aquí no hay estética: solo **qué hay, dónde vive y cómo se llega**. El aspecto se decide en F0.3.

> **Actualización 2026-12-15:** la estructura de ventana de §1 queda sustituida por el esqueleto de
> `docs/mockups/esqueleto.html`: raíl de iconos que se expande a barra (Ctrl B), lanzador (Ctrl K), conmutador
> **Chat | Oficina** centrado en la barra del título (Ctrl 1 / Ctrl 2), vista Oficina con salas en vivo y compositor
> flotante, fila «Pensando» abajo (Ctrl J), panel derecho con pestañas, «Te esperan» global. Fuente Funnel Sans +
> Martian Mono; temas oscuro (por defecto), OLED y claro. Los flujos de §3 siguen valiendo.

## 0. Principios
1. **Un foco por pantalla.** Cada vista tiene un elemento principal; el resto es contexto plegable.
2. **El proyecto es el edificio.** Todo lo que pertenece a un proyecto vive dentro de él; fuera solo queda lo global.
3. **El jefe es la puerta.** El chat con el jefe es la vista por defecto de un proyecto. Al resto se llega desde ahí,
   desde la oficina o con la paleta de comandos.
4. **Lo que bloquea sube.** Preguntas de empleados, aprobaciones y entregables nunca se quedan enterrados en una vista:
   aparecen en una cola global visible desde cualquier sitio.
5. **Todo panel se puede sacar.** Cualquier vista de proyecto se puede arrastrar fuera y queda como ventana aparte.
6. **Teclado primero.** Toda acción tiene comando en la paleta (`Ctrl+K`) y las frecuentes tienen atajo.

## 1. Estructura de la ventana

```
┌──────────────────────────────────────────────────────────────────────────┐
│ barra superior: proyecto actual ▾ · modo (default/acceptEdits/plan/auto) │
│                 · jefe: modelo ▾ · cola ⚑3 · Ctrl+K                       │
├────┬─────────────────────────────────────────────────────────────────────┤
│ R  │                                                                     │
│ A  │                      VISTA ACTIVA                                   │
│ I  │                                                                     │
│ L  │                                                                     │
│    ├─────────────────────────────────────────────────────────────────────┤
│    │ ▴ barra de pensamiento (plegada: 1 línea con quién piensa ahora)    │
└────┴─────────────────────────────────────────────────────────────────────┘
```
- **Raíl izquierdo**, dos grupos: global (Inicio, Proveedores, Ajustes) y proyecto (las vistas del §2.2).
- **Cola ⚑**: contador de lo que te espera (preguntas, aprobaciones, entregables). Abre un panel lateral.
- **Barra de pensamiento**: plegada muestra una línea; desplegada, el pensamiento en vivo de todos los empleados del
  proyecto, en columnas o en un único flujo con filtro. No es el log de agentes (ese es una vista completa con historial).

## 2. Mapa de vistas

### 2.1 Global (fuera de cualquier proyecto)
| Vista | Qué es | Elemento principal |
|---|---|---|
| **Inicio** | Lo primero al abrir la app | Gráfico de actividad tipo GitHub (tokens por día), proyectos recientes, novedades |
| **Proyectos** | Todos los proyectos | Lista con estado (empleados activos, cola pendiente, gasto) |
| **Proveedores** | Conexiones a modelos | Lista de proveedores (API key o login vía CLI), modelos detectados, ficha por modelo, indicador de riesgo |
| **Plantilla de empleados** | Empleados guardados reutilizables entre proyectos | Lista + importar (archivo, agentes de Claude Code) / exportar |
| **Ajustes** | Ajustes globales | Secciones: General, Idioma, Notificaciones, Voz, Seguridad (cifrado, prompt injection), Móvil (emparejar), Contenedores (runtime, imágenes, pool), Apariencia de la oficina (avatares de desechables), **Experimentos** (tool-calling en texto…), Acerca de |

### 2.2 Proyecto (el edificio)
| Vista | Qué es | Elemento principal |
|---|---|---|
| **Chat** (por defecto) | Conversación con el jefe | Hilo activo; lista de hilos plegable; adjuntos; `@mención`, `/say` |
| **Oficina** | El edificio en 3D vóxel | Escena; clic = ficha, arrastrar empleado = reasignar, doble clic en sala = entrar |
| **Salas** | Los contenedores | Mosaico de salas en vivo → al abrir una, **vista de sala** (ver abajo) |
| **Bandeja** | Entregables pendientes | Lista de paquetes → detalle con diff / artefacto, evidencia (P214), aceptar / rechazar con nota / aplicar parcial |
| **Tablero** | Tareas | Kanban (o grafo DAG) con estado, empleado asignado, sala |
| **Pizarra** | Espacio compartido | Plan del jefe (lista de tareas) + canvas; comentarios |
| **Documentos** | Documentos y artefactos del proyecto | Lista → editor colaborativo / visor de artefacto |
| **Biblioteca** | Memoria del proyecto | Docs de los empleados, logs, skills; búsqueda semántica |
| **Equipo** | Empleados del proyecto | Fijos (con instancias) + desechables vivos; ficha: soul, modelo + respaldo, herramientas, permisos, rendimiento |
| **Log de agentes** | Historial completo entre agentes | Línea de tiempo con pensamiento; filtros por texto, empleado, sala, tarea |
| **Contabilidad** | Gasto | Por tarea / empleado / modelo; presupuestos |
| **Ajustes del proyecto** | `company.toml` con interfaz | Modo y lo que permite, jefe (`BOSS.md`, `BUSINESS.md`, temperatura), edificio (salas, plantillas), presupuestos, reglas de paquetería, biblioteca |

**Vista de sala** (dentro de Salas o desde la Oficina):
- Principal: escritorio en vivo (WebRTC, un cursor por agente) **o** terminal en vivo, según el tipo de sala.
- Lateral: quién está dentro, su pensamiento, buzón (`/inbox`, `/out`), recursos, snapshots.
- Acciones: tomar el control / devolverlo, `exec` como el jefe, snapshot / restaurar, reformar, grabar.

**Oficina vs. Salas**: la Oficina es la representación (vida, posición, paquetes viajando); Salas es el trabajo real
(pantallas). Desde una se salta a la otra sobre la misma sala.

### 2.3 Superposiciones (desde cualquier vista)
- **Paleta de comandos** `Ctrl+K`: navegar, cambiar modo / modelo, `/say`, crear sala, abrir sala, buscar.
- **Cola** ⚑: preguntas de empleados (bloquean su trabajo), aprobaciones del modo, entregables nuevos.
- **Notificación nativa** del sistema → al pulsarla, abre el elemento en la cola.
- **Ficha rápida** de empleado o sala (clic en un nombre en cualquier sitio).

### 2.4 Móvil (control remoto)
| Vista | Qué es |
|---|---|
| **Emparejar** | Escanear el QR del escritorio (Ajustes → Móvil); elegir red local o WireGuard |
| **Proyectos** | Lista con estado y cola pendiente |
| **Chat** | Chat reducido con el jefe (y `/say`); adjuntos básicos y voz |
| **Oficina** | Oficina en vivo (solo mirar y tocar para la ficha) |
| **Cola** | Preguntas, aprobaciones, entregables (aceptar / rechazar; el diff, en lectura) |
| **Tareas** | Lanzar una tarea, ver tablero simplificado |
| **Uso** | Límites y gasto |
Sin navegador, pizarra, documentos ni vista de sala interactiva (como mucho, una captura de la sala).

## 3. Flujos clave

### F1 · Primer arranque y crear un proyecto
1. Abres la app por primera vez → **bienvenida** (una pantalla): idioma y "conectar un proveedor".
2. **Proveedores**: eliges uno → API key **o** login vía su CLI (si no está instalado, se explica cómo) → se detectan
   sus modelos. Puedes saltarlo si ya tienes modelos locales.
3. **Contenedores**: comprobación del runtime. En Windows, si falta WSL2, se explica y se pide activarlo; en Linux,
   se verifica rootless. Las imágenes base se descargan en segundo plano.
4. **Inicio** → "Nuevo proyecto":
   a. Nombre y carpeta (existente o nueva; el proyecto se guarda como `company.toml` + carpetas en ella).
   b. **Plantilla de edificio** (vacía, desarrollo web, investigación…) → salas de serie: oficina del jefe +
      oficinas normales (+ las de la plantilla).
   c. **Jefe**: modelo + respaldo, posición de temperatura, `BOSS.md` (personalidad por defecto o editada).
   d. **`BUSINESS.md`**: lo escribes tú, o (si está activado) **el jefe te entrevista** en el chat para redactarlo.
   e. **Empleados**: el jefe propone una plantilla (mínimo recomendado 2 fijos); aceptas, editas o importas.
   f. **Modo** del proyecto (por defecto: `default`).
5. Entras al **Chat** del proyecto, con el jefe saludando y la Oficina en miniatura mostrando el edificio recién creado.

Estados que diseñar: sin proveedores, runtime no disponible, descarga de imágenes en curso, carpeta ya con proyecto.

### F2 · Encargar trabajo al jefe
1. En **Chat** escribes el encargo (con adjuntos si quieres).
2. Según el modo:
   - `plan`: el jefe devuelve un **plan** (también aparece en la Pizarra) → aprobar / editar / rechazar.
   - `default`: el jefe pide aprobación en las acciones que el modo marca (contratar desechables, crear salas…) → cola.
   - `acceptEdits` / `auto`: arranca sin preguntar lo que el modo permite.
3. El jefe reparte: tareas en el **Tablero**, empleados a salas (en la Oficina se ven caminar; si pide 2 del mismo tipo,
   **mitosis** con aplausos), desechables si hacen falta.
4. Mientras trabajan:
   - En el Chat solo habla el jefe (resúmenes de avance cuando hay novedades).
   - La **barra de pensamiento** muestra a todos en vivo; el **Log de agentes**, el detalle completo.
   - Puedes `@mencionar` (el jefe sabe a quién te refieres) o usar `/say empleado …` para hablarle directamente.
   - Puedes **interrumpir** a un empleado desde su ficha y redirigirlo.
5. Si un empleado **pregunta**: se para → aparece en la cola ⚑ + notificación → respondes → sigue.
6. Al terminar cada tarea: entregable a la **Bandeja** (F3); el jefe resume en el Chat.

Estados: jefe sin cuota → pregunta si pasar al respaldo (fallback por defecto: preguntar); empleado en bucle (escalado);
presupuesto agotado; conflicto entre empleados (mini-merge del jefe, visible en el Chat).

### F3 · Revisar y aprobar un entregable
1. Llega un paquete → cola ⚑ + notificación ("Ana entregó: arreglo del login").
2. Abres la **Bandeja** → detalle del paquete:
   - Resumen del empleado, tarea y criterios de aceptación.
   - **Evidencia**: comandos ejecutados con su salida real, resultado de la re-ejecución limpia (✓ coincide /
     ⚠ no coincide), revisión del revisor si está activo.
   - Contenido: **diff** por archivo y hunk (cambios), visor (artefactos/documentos), texto (informes).
3. Decides:
   - **Aceptar** → se aplica al proyecto (o a una rama, según el modo).
   - **Aplicar parcial** → eliges archivos / hunks.
   - **Rechazar con nota** → vuelve al empleado como nueva iteración (v2 del paquete).
4. La decisión queda en el historial del paquete y alimenta la ficha de rendimiento del empleado.

Estados: paquete ⚠ (evidencia no coincide), conflicto al aplicar (cambió el proyecto entretanto), paquete enorme.

### F4 · Entrar en una sala y tomar el control
1. Desde la **Oficina** (doble clic en la sala) o **Salas** (mosaico) → **vista de sala**.
2. Ves el escritorio o la terminal en vivo, con un cursor de color por agente y su pensamiento al lado.
3. **Tomar el control** → los agentes de la sala se pausan; tu cursor pasa a ser el activo (los suyos se atenúan).
4. Haces lo que necesites → **Devolver el control** (opcional: nota para el agente: "he instalado X, sigue").
5. Otras acciones: `exec` como el jefe, snapshot / restaurar, ver buzón, reformar la sala (abre sus ajustes).

Estados: sala apagada (arrancar), sala sin escritorio (solo terminal), latencia alta, sala llena (capacidad máxima).

### F5 · Usar el móvil
1. **Emparejar** (una vez): en el escritorio, Ajustes → Móvil → QR; en el móvil, escanear → elegir red local /
   WireGuard → emparejado (el escritorio lista los dispositivos y permite revocarlos).
2. Uso diario:
   - Llega una **notificación push** ("Kai pregunta…", "3 entregables", "tarea nocturna terminada").
   - La pulsas → **Cola** → respondes o aceptas / rechazas desde ahí.
   - **Chat** reducido para hablar con el jefe o `/say`; **Oficina** para ver cómo va; **Tareas** para lanzar una
     nueva; **Uso** para ver límites.
3. Si el escritorio está apagado o inaccesible: el móvil lo dice claramente y muestra la última información conocida.

## 4. Preguntas abiertas para ti
1. **Raíl con 12 vistas de proyecto** es mucho. Propuesta: fijas visibles **Chat, Oficina, Salas, Bandeja, Tablero**;
   el resto (Pizarra, Documentos, Biblioteca, Equipo, Log, Contabilidad, Ajustes) en un grupo "Más" y por `Ctrl+K`. ¿Ok?
2. **Plantilla de empleados global** (fuera de proyectos), además de los empleados de cada proyecto: ¿te encaja, o los
   empleados viven solo dentro de cada proyecto y se comparten exportando?
3. **Proyecto = carpeta**: el `company.toml` y las carpetas de la empresa viven en la carpeta del proyecto (versionable
   con su código) o en `~/.singular/proyectos/<nombre>` apuntando a la carpeta del código. ¿Cuál?
4. **Varios proyectos abiertos a la vez**: ¿pestañas de proyecto arriba (como un navegador) o cambiar con el selector?
