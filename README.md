# BoostDesign - Kit Experto de UX/UI para GitHub Copilot

[![npm version](https://img.shields.io/npm/v/boost-uxdesign.svg)](https://www.npmjs.com/package/boost-uxdesign)

**BoostDesign** es un kit de UX/UI para GitHub Copilot con **4 agentes**, **3 instrucciones contextuales**, **13 skills core** y **1 complemento opcional de exploración visual (Hallmark Bridge)**.

Todo respaldado por estándares **W3C**, **WCAG**, **Material Design 3** y mejores prácticas de la industria.

## Instalacion

El instalador no requiere un servicio ni un servidor MCP; requiere Node.js 20 o superior. Un solo comando instala los agentes, skills, prompts, instrucciones y archivos iniciales de design tokens en las rutas de descubrimiento de Copilot.

```bash
# Desde la raiz de TU proyecto
npx github:Sertxito/boost_design-UX-with-Intent
# o, una vez publicado en npm
npx boost-uxdesign
```

| Activo | Se instala en |
|---|---|
| Agentes | `.github/agents/*.agent.md` |
| Skills | `.github/skills/uxdesign-<nombre>/SKILL.md` y `.agents/skills/uxdesign-<nombre>/SKILL.md` |
| Prompts | `.github/prompts/*.prompt.md` |
| Instrucciones | `.github/instructions/*.instructions.md` |
| Instrucciones globales | `.github/copilot-instructions.md` (solo si el proyecto no tiene) |
| Design tokens de inicio | `docs/design-tokens/*` (sin sobrescribir los existentes) |

Opciones: `--target <dir>`, `--force` (sobrescribir), `--dry-run`, `--no-agents-dir` (omite `.agents/skills`), `--check` (verifica la instalacion), `--uninstall`.
Nunca se sobrescriben archivos existentes sin `--force`, asi que varios boosts conviven en el mismo proyecto.

**Verifica:** ejecuta `npx boost-uxdesign --check` y `npx boost-uxdesign-doctor`, recarga VS Code (`Developer: Reload Window`) y llama a `@uxdesign-ux-ui-expert`. Los nombres de los agentes y skills instalados llevan el prefijo `uxdesign-`.

Hallmark es opt-in y no se instala durante `npm install`. Para añadir el motor externo, ejecuta explícitamente `npx skills add nutlope/hallmark`; el bridge de instrucciones viene incluido.

Los skills describen métodos y ejemplos. Las integraciones con Figma, Azure DevOps/Jira o captura de pantalla requieren herramientas externas configuradas; el paquete no las instala ni debe pedir credenciales pegadas en el chat.

### Para contribuir

```bash
npm install
npm run quality
npm run doctor
npm run measure:coverage
npm run coverage:gate
```

### Solucion rapida de problemas

|Problema|Solucion|
|---|---|
|Agentes no aparecen|Ctrl+Shift+P → Reload Window|
|Instrucciones no aplican|Verifica el YAML frontmatter|
|Skills no funcionan|Revisa `.github/skills/[nombre]/SKILL.md`|

---

## 📚 Documentación

|Documento|Propósito|
|---|---|
|**[docs/Workflows.md](docs/Workflows.md)**|Tareas rápidas (auditoría, design system, etc.)|
|**[docs/References.md](docs/References.md)**|Enlaces a estándares W3C y documentación oficial|

---

## 🎯 Los 4 Agentes

### @uxdesign-ux-ui-expert

**Orquestador maestro** - Tu punto de entrada  
Audita proyectos, crea estrategias, mapea componentes.

### @uxdesign-design-system-architect

**Arquitecto de Design System**  
Crea tokens, paletas, escalas tipográficas, temas.

### @uxdesign-figma-design-auditor

**Auditor de artefactos Figma** — Analiza una exportación o integración Figma disponible, mapea componentes y propone cambios de tokens; no sincroniza por sí solo.

### @uxdesign-component-inventory-mapper

**Analizador de componentes**  
Cataloga, encuentra duplicados, recomienda consolidación.

---

## 📋 Las 3 Instrucciones Contextuales

Se instalan como instrucciones contextuales para los archivos indicados; su aplicación depende de las reglas de descubrimiento del host:

1. **ux-ui-best-practices** - Accesibilidad, diseño responsivo, HTML semántico
2. **design-consistency** - Design tokens, componentes, modo oscuro
3. **angular-component-styling** - ViewEncapsulation, SCSS, estilos para Angular

---

## 🛠️ Los 13 Skills

**Design System:**
- `figma-integration` - Guía de revisión de exportaciones e integración disponible de Figma
- `design-system-generator` - Generador de sistemas de diseño
- `design-patterns-library` - Más de 50 patrones probados

**Componentes:**
- `component-inventory` - Catalogación y análisis de componentes
- `screenshot-reporter` - Generación de informes visuales
- `ux-audit` - Auditoría completa de UX/UI

**Documentación:**
- `storybook-component-documentation` - Configuración de Storybook
- `aria-accessibility-patterns` - Implementación de patrones WCAG + ARIA

**Estilado:**
- `react-component-styling` - Estilado en React (CSS Modules, Styled Components, Emotion, Tailwind)
- `vue-component-styling` - Estilado en Vue (Scoped, CSS Modules, Tailwind, UnoCSS)
- `css-scss-best-practices` - Fundamentos y arquitectura de CSS/SCSS

**Integración con Backlog:**
- `devops-connector` - Guía el flujo con Azure DevOps/Jira cuando hay un conector configurado; si no, usa texto proporcionado por el usuario
- `functional-to-ux-spec` - Transforma tareas funcionales en especificaciones UX/UI BoostDesign

## 🧩 Complemento Opcional

- `hallmark` (bridge) - Integra generación/rediseño visual de Hallmark con validación UX de BoostDesign.
- El bridge de instrucciones se incluye, pero el motor externo Hallmark no se instala automáticamente.
- Instalación explícita del motor Hallmark: `npx skills add nutlope/hallmark`
- Recomendado para: exploración visual de hero/landing antes de normalizar tokens y validar accesibilidad.

---

## ✅ Principios Fundamentales

1. **Design Tokens Primero** - Todo debe derivar de tokens, evita valores hardcodeados
2. **WCAG 2.2 AA como base** - Aplica los criterios normativos correspondientes; se recomiendan touch targets de 44×44px por ergonomía
3. **Responsivo por Defecto** - Diseño mobile-first con mejora progresiva
4. **Todos los Estados** - Considera todos los estados: defecto, hover, foco, activo, deshabilitado, error, cargando
5. **Soporte de Temas** - Implementación nativa de modo claro/oscuro
6. **Accesibilidad Primero** - Uso de ARIA, soporte para navegación por teclado y lectores de pantalla
7. **Documentación Completa** - Crea historias en Storybook para cada componente

---

## 📖 Próximos Pasos

1. **[Personaliza tu proyecto](.github/copilot-instructions.md)** — Rellena `copilot-instructions.md`
   - Figma principal o dominio del proyecto
   - Usa los archivos de `docs/design-tokens/` como baseline editable; los agentes proponen actualizaciones, no sincronizan automáticamente
2. **[Elige un Workflow](docs/Workflows.md)** — Auditoría, design system, componentes, etc.
3. **[Consulta Referencias](docs/References.md)** — Enlaces a estándares W3C, WCAG y más

---

## 🎓 Recursos Oficiales

- **[W3C Design Tokens](https://www.w3.org/community/design-tokens/)**
- **[WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/)**
- **[WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/)**
- **[Material Design 3](https://m3.material.io/)**
- **[React Styling](https://react.dev/learn/styling)**
- **[Vue SFC Styling](https://vuejs.org/guide/extras/ways-of-using-vue.html)**
- **[Storybook Docs](https://storybook.js.org/)**
- **[Figma API](https://www.figma.com/developers/api)**

---

## 🎨 Ejemplos de Uso

```bash
# Auditar proyecto
@uxdesign-ux-ui-expert audita mi proyecto

# Crear design system
@uxdesign-design-system-architect crea design tokens con colores de marca

# Mapear componentes
@uxdesign-component-inventory-mapper cataloga mis componentes y encuentra duplicados

# Integrar Figma
@uxdesign-figma-design-auditor revisa los design tokens exportados de mi archivo Figma

# Mostrar patrón accesible
@uxdesign-ux-ui-expert muéstrame un patrón accesible con criterios WCAG

# Desde Azure DevOps: leer tarea y generar spec UX
Usa la skill `devops-connector` para procesar texto de una tarea que proporcionaré
Usa la skill `functional-to-ux-spec` para interpretar este requerimiento

# Sin DevOps: copy-paste de requerimiento funcional
Usa la skill `functional-to-ux-spec` para interpretar este requerimiento:
"Como cliente quiero ver mis pagos recurrentes..."

# Estilado React
Muéstrame cómo estilizar un botón React con CSS Modules

# Estilado Vue
Muéstrame cómo estilizar un botón Vue con scoped styles

# Mejor práctica CSS
Muéstrame organización CSS con BEM y design tokens
```

---

Todas las recomendaciones respaldadas por:
- ✅ Estándares W3C
- ✅ Documentación Oficial
- ✅ Mejores Prácticas de la Industria
- ✅ Enfoque Accesibilidad-Primero

## Naming and collisions

Installed assets are prefixed with `uxdesign-` (e.g. `.github/agents/uxdesign-<name>.agent.md`, `.github/skills/uxdesign-<name>/`) so several boosts can live in the same project, and internal references are rewritten to match.

- Nothing that already exists in the target is overwritten: each ignored file is reported with a `[WARN] ... already existed ... IGNORED` message. Use `--force` to overwrite.
- An existing `.github/copilot-instructions.md` is kept; the boost's global guidance is installed as `uxdesign-global.instructions.md` instead.
- Re-running the installer is safe; `--check` and `--uninstall` work from the manifest.

