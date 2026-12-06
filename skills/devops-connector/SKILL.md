---
name: 'devops-connector'
description: 'Guía el uso de un conector ya configurado para Azure DevOps o Jira y transforma tareas proporcionadas por el usuario en entradas para otras skills de BoostDesign.'
---

# Skill: DevOps Connector

Este skill documenta el flujo para un conector Azure DevOps o Jira disponible en el host. BoostDesign no incluye cliente de API ni autenticación: sin dicho conector, el usuario puede pegar el contenido de la tarea.

## Referencias y Documentación Oficial

- **Azure DevOps REST API**: https://learn.microsoft.com/en-us/rest/api/azure/devops/
- **Azure DevOps Personal Access Tokens**: https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate
- **Jira REST API**: https://developer.atlassian.com/cloud/jira/platform/rest/v3/
- **Jira API Authentication**: https://developer.atlassian.com/cloud/jira/platform/basic-auth-for-rest-apis/

## Sistemas Soportados

| Sistema | Autenticación | Protocolo |
|---------|---------------|-----------|
| Azure DevOps | PAT (Personal Access Token) | REST API v7 |
| Jira Cloud | API Token + email | REST API v3 |
| Jira Server | Basic Auth o PAT | REST API v2 |

## Capacidades

### 1. Autenticación y Conexión
- No solicites PAT ni API tokens en el chat
- Configura la URL base del proyecto (organización/proyecto)
- Opera solo mediante una integración ya configurada y con permisos mínimos
- Si la integración no existe, explica la limitación y pide el texto de la tarea

### 2. Búsqueda de Tareas
- Busca por sprint activo, iteración o etiqueta
- Filtra por tipo de tarea: Historia de Usuario, Bug, Tarea, Feature
- Filtra por estado: Nuevo, En progreso, Listo para revisión
- Filtra por responsable, etiqueta o área de producto

### 3. Extracción de Contenido
- Extrae: título, descripción, criterios de aceptación, comentarios clave
- Preserva el formato original (Markdown, HTML → Markdown)
- Incluye metadatos: ID, estado, responsable, sprint, fechas
- Soporta tareas con subtareas o tareas vinculadas

### 4. Integración con el Flujo BoostDesign
- Devuelve el contenido en formato listo para pasar a `functional-to-ux-spec`
- Puede preparar el contenido para que el usuario lo pase a `functional-to-ux-spec`
- Registra qué tarea se procesó para trazabilidad

## Comandos de Uso

```
# Buscar tareas UX del sprint actual
Usa la skill `devops-connector` para procesar esta tarea si hay un conector configurado

# Extraer una tarea específica por ID
Usa la skill `devops-connector` para interpretar el contenido de la tarea #12345 que proporcionaré

# Buscar historias de usuario de un área
Usa la skill `devops-connector` para organizar las historias de usuario que proporcionaré del área Pagos

# Preparar contenido para interpretación UX
Usa la skill `devops-connector` para preparar el texto de la tarea para una spec UX
```

## Flujo Paso a Paso

1. **Disponibilidad** — Comprueba si el host ofrece una integración autenticada con el backlog.
2. **Sin integración** — No intentes llamadas de API; solicita al usuario el texto de la tarea.
3. **Con integración** — Consulta solo los datos autorizados y necesarios para el objetivo.
4. **Entrega** — Presenta el contenido recuperado para que el usuario lo pase a `functional-to-ux-spec`.

## Seguridad

- Nunca solicites credenciales por chat ni las guardes en archivos del proyecto.
- La integración anfitriona es responsable del transporte seguro, HTTPS y permisos mínimos.

## Artefactos de Salida

- Texto estructurado de la tarea (título + descripción + criterios)
- Metadatos: `{ id, título, estado, responsable, sprint, sistema }`
- Input listo para `functional-to-ux-spec`

## Integración con BoostDesign

```
Conector configurado → obtiene tarea → el usuario pasa el contenido a `functional-to-ux-spec` → spec UX
```

También puede usarse de forma independiente para consultar el backlog sin necesitar generar specs.
