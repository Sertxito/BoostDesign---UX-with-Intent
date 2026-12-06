# BoostDesign - Workflows

Comandos rápidos para tareas comunes de UX/UI.

## 🎯 Auditoría de Proyecto

```text
@uxdesign-ux-ui-expert audita mi proyecto y dame un assessment completo
```

Resultado: Nivel de madurez, tokens faltantes, problemas de consistencia, brechas de accesibilidad.

## 🎨 Design System

```text
@uxdesign-design-system-architect crea design tokens para mi marca
- Colores primarios y secundarios
- Escala tipográfica
- Sistema de espaciado (8px grid)
- Soporte claro/oscuro
```

Resultado: Paleta de colores, variables CSS, temas, documentación.

---

## 🗂️ Catálogo de Componentes

```text
@uxdesign-component-inventory-mapper cataloga los componentes accesibles y encuentra duplicados
```

Resultado: Lista de componentes, duplicados identificados, plan de consolidación.

---

## 🎨 Integración Figma

```text
@uxdesign-figma-design-auditor revisa la exportación de tokens de mi archivo Figma
```

Prerequisito: una integración Figma configurada en el host o una exportación proporcionada por el usuario. No pegues tokens de acceso en el chat; el paquete no incluye un cliente de API.

Resultado: Tokens de color, tipografía, espaciado en CSS.

---

## 📚 Storybook

Usa el skill `uxdesign-storybook-component-documentation` para documentar interactivamente:

```text
Show me how to set up Storybook with accessibility addon (a11y)
```

Resultado: Guía para instalar y configurar Storybook y crear stories. Las comprobaciones automatizadas requieren instalar y configurar el addon correspondiente en el proyecto; no equivalen a una certificación WCAG.

---

## ♿ Accesibilidad WCAG

```text
Usa el skill uxdesign-aria-accessibility-patterns para revisar WCAG 2.2 AA
- Contraste de color: 4.5:1 mínimo
- Objetivos táctiles: 44×44px recomendados; verifica además WCAG 2.2 AA 2.5.8 y sus excepciones
- Navegación por teclado: Tab, Enter, Escape
- ARIA roles, estados, propiedades
```

Resultado: Reporte de cumplimiento, recomendaciones prioritarias.

---

## 🔗 DevOps → Spec UX (desde el backlog)

### Con Azure DevOps o Jira (conexión directa)

```text
Usa la skill `devops-connector` para procesar esta tarea que proporcionaré
```

La consulta directa requiere un conector configurado en el host. No compartas PAT/API tokens en el chat. Sin conector, pega el texto de la tarea:

```text
Usa la skill `functional-to-ux-spec` para interpretar el texto de la tarea
```

Resultado: Especificación UX completa (intención, flujo, wireframe, microcopy, estados, accesibilidad, criterios de aceptación).

### Sin conexión (copy-paste)

```text
Usa la skill `functional-to-ux-spec` para interpretar este requerimiento:
"Como cliente quiero..."
```

Mismo resultado. La skill funciona igual con texto directo.

**Plantilla de salida:** `skills/functional-to-ux-spec/references/ux-spec-template.md`
