# Traceability Matrix

This matrix links each capability to the concrete artifacts required to consider coverage complete.

|Capability|Entry Agent|Skills|Spec|Template|Example|Status|
|---|---|---|---|---|---|---|
|UX/UI Audit|@uxdesign-ux-ui-expert|uxdesign-ux-audit, uxdesign-aria-accessibility-patterns, uxdesign-screenshot-reporter|specs/ux-audit-spec.md|templates/eval-report.md, templates/accessibility-audit.md|examples/complete-audit-flow.md|Covered|
|Design System Baseline|@uxdesign-design-system-architect|uxdesign-design-system-generator, uxdesign-figma-integration|specs/design-system-spec.md|templates/agent-workflow.md|examples/design-tokens-baseline.md|Covered|
|Functional to UX Spec|@uxdesign-ux-ui-expert|uxdesign-functional-to-ux-spec, uxdesign-devops-connector|specs/functional-to-ux-spec-spec.md|templates/spec-from-functional.md|examples/complete-audit-flow.md|Covered|
|Component Governance|@uxdesign-component-inventory-mapper|uxdesign-component-inventory, uxdesign-storybook-component-documentation|specs/design-system-spec.md|templates/component-story.md|examples/design-tokens-baseline.md|Covered|
|Visual Exploration (Optional)|@uxdesign-ux-ui-expert|uxdesign-hallmark, uxdesign-design-system-generator, uxdesign-ux-audit|specs/hallmark-bridge-spec.md|templates/hallmark-handoff.md|examples/hallmark-to-ux-flow.md|Covered|

## Rules

- A capability is "covered" only when all columns have at least one valid artifact.
- Cross-file references must resolve from docs, manifests, and skills.
- `Covered` means artifacts are mapped and present; it does not mean model behavior has been evaluated.
- Evaluation documents are manual rubrics and fixtures unless a runnable evaluator is explicitly provided.
- The doctor validates source mappings; installed projects are validated against the installer manifest.
