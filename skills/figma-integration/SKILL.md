---
name: 'figma-integration'
description: 'Guía la revisión de exportaciones Figma y el uso de integraciones externas ya configuradas para alinear design tokens y componentes.'
---

# Skill de Integración Figma

Este skill es una guía. BoostDesign no incluye cliente de Figma, código de extracción ni sincronización automática. Usa una integración disponible en el host o pide al usuario que proporcione una exportación.

## Capacidades

### 1. Revisión de Design Tokens
- Revisa colores, tipografía y espaciado de una exportación accesible
- Propone definiciones de tokens (variables CSS, JSON, etc.)
- Crea sistemas de temas (soporte modo claro/oscuro)
- Mapea variables Figma a código

### 2. Mapeo de Componentes
- Mapea componentes Figma a componentes de código
- Genera especificaciones de componentes
- Rastrea la consistencia diseño-código
- Identifica implementaciones faltantes

### 3. Análisis de Diseño
- Analiza el design system en Figma
- Identifica patrones y abstracciones de diseño
- Genera documentación de diseño
- Resalta inconsistencias

### 4. Plan de sincronización
- Documenta requisitos para una integración externa
- Propone workflows de sincronización para que el equipo técnico los implemente

## Configuración

### Requisitos Previos
1. Exportación accesible o integración Figma configurada en el host
2. ID o URL del archivo, si la integración lo requiere
3. No compartas Personal Access Tokens en el chat

### Configuración

```bash
# Example only: configure credentials in your host's secure secret store, never in chat or committed files.
export FIGMA_ACCESS_TOKEN="your-token-here"
export FIGMA_FILE_ID="your-file-id"
```

## Uso

### Extraer Design Tokens

```javascript
// Illustrative pseudocode; extractFigmaTokens is not shipped with BoostDesign.
const tokens = await extractFigmaTokens({
  fileId: process.env.FIGMA_FILE_ID,
  token: process.env.FIGMA_ACCESS_TOKEN,
  groups: ['colors', 'typography', 'spacing', 'shadows']
});
```

### Mapear Componentes

```javascript
// Illustrative pseudocode; mapFigmaComponents is not shipped with BoostDesign.
const componentMap = await mapFigmaComponents({
  figmaFile: FIGMA_FILE_ID,
  codebaseRoot: './src',
  outputFormat: 'json'
});
```

### Generar Documentación

```bash
# Project-specific command; it is not included in BoostDesign.
npm run figma:generate-specs
```

## Artefactos de Salida

- `design-tokens.json` - Definiciones de tokens
- `component-map.json` - Mapeo Figma-código
- `design-specs.md` - Especificaciones de diseño
- `theme-config.ts` - Configuración de tema
- `sync-guide.md` - Documentación de configuración de sync

## Puntos de Integración

- **Figma API**: Requiere un cliente/integración externo configurado
- **Herramientas de Design System**: Generación de tokens (Design Tokens, Tokens Studio, etc.)
- **CI/CD**: El equipo puede implementar sincronización automatizada
- **Generación de Código**: Fuera del alcance de este skill; la implementación corresponde al equipo técnico

## Mejores Prácticas

1. Mantener Figma como única fuente de verdad para design tokens
2. Sincronizar tokens desde Figma al codebase regularmente
3. Documentar todos los cambios de tokens
4. Testear implementaciones de componentes contra las especificaciones Figma
5. Versionar tokens junto con cambios de código
6. Mantener documentación de mapeo diseño-código

## Solución de Problemas

### Token No Sincroniza
- Verifica que el Figma Personal Access Token sea válido
- Comprueba que el token tenga los scopes correctos
- Asegúra que el ID del archivo Figma sea correcto
- Revisa los límites de tasa de la API de Figma

### Problemas de Mapeo de Componentes
- Verifica que las convenciones de nombres de componentes coincidan
- Comprueba que los componentes de código existan antes de mapear
- Asegúra que los componentes Figma estén correctamente estructurados
- Revisa las especificaciones de componentes

## Skills Relacionados

- `design-system-generator` - Create design systems from tokens
- `component-inventory` - Catalog and manage components
- `ux-audit` - Audit design consistency against specifications
