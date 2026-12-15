# Singular — la idea (borrador 0)

Fecha: 2026-12-14. Estado: en interrogatorio. Las respuestas van en `PREGUNTAS.md`.

## En una frase
Un "Claude Code para orquestar": una empresa ficticia de IAs, con un **jefe** que habla contigo y reparte trabajo
entre **empleados** que trabajan en **salas** (contenedores aislados y configurables) que puedes ver en directo.

## Piezas
- **Jefe**: el modelo superior. Contesta en el chat, planifica, contrata, delega, revisa, pide archivos, ejecuta
  comandos en las salas.
- **Empleados fijos**: agentes con identidad persistente (`soul.md`, memoria, herramientas, sala por defecto).
- **Empleados desechables**: los crea el jefe para una tarea y desaparecen al acabar.
- **Salas**: contenedores con sistema, paquetes, herramientas y aislamiento propios. Escalera de niveles:
  shell básico sin red → con red → navegador → escritorio completo. Siempre observables en vivo (cursor del agente).
  Diseñadas al milímetro para modelos limitados (Nemotron, MiniMax, Qwen...).
- **Entregables**: el sistema de archivos de la sala es cerrado; sale lo que el empleado entrega al terminar o lo que el
  jefe pide explícitamente.
- **Superficie**: chat, navegador integrado, pizarra, documentos, app móvil de control remoto.
- **Modelos**: muchísimos proveedores, gratis y de pago.

## Qué se reaprovecha de Claudussy (E:\Claudussy)
| Claudussy | Singular |
|---|---|
| `core::dialect` + `core::provider` (Anthropic, Chat, Responses, Gemini; traducción SSE) | Capa de modelos multi-proveedor |
| `daemon` (proxy, secretos cifrados, OAuth Nous, cliauth) | Núcleo/servidor de Singular |
| `daemon::agents` (worker/especialista, alma, tools, carpetas, bloqueos, presupuesto) | Empleados fijos (casi 1:1) |
| `core::guardrails`, `difficulty`, modos (Inteligente/Aleatorio/Claude elige) | Políticas del jefe al delegar |
| Oficina isométrica + mascotas (`office.rs`, `crew`, WASM) | Vista de la empresa y las salas |
| Medidor de costes, avisos, latencia | Contabilidad de la empresa |
| App Slint, CLI/TUI, web Next.js | Por decidir (ver PREGUNTAS §13) |

Diferencia de fondo: Claudussy es un **proxy** que vive bajo Claude Code; Singular **es** el agente (sustituye a
Claude Code en vez de colgarse de él).
