# Agent Interaction Model

## Primary Orchestration

1. `@uxdesign-ux-ui-expert` is the default entrypoint for full audits and strategy after installation.
2. The orchestrator recommends specialist handoffs; the user invokes each agent explicitly unless the host provides a working agent-handoff feature.

## Delegation Paths

### Path A: Audit and Remediation

- Entry: `@uxdesign-ux-ui-expert`
- Delegates:
  - `@uxdesign-component-inventory-mapper` for component mapping and duplicate detection.
  - `@uxdesign-design-system-architect` for token normalization and design consistency.
- Exit: prioritized remediation plan with measurable goals.

### Path B: Design Source Alignment

- Entry: `@uxdesign-ux-ui-expert` or `@uxdesign-design-system-architect`
- Optional handoff: `@uxdesign-figma-design-auditor` when a Figma integration or export is available.
- Exit: design recommendations and proposed token updates for review.

### Path C: Capability-First Execution

- Entry: specialized agent directly.
- Exit: focused output for that capability, then optional consolidation by `@uxdesign-ux-ui-expert`.

### Path D: Optional Hallmark Visual Exploration

- Entry: `@uxdesign-ux-ui-expert` with Hallmark bridge prompts.
- Optional external engine: Hallmark, installed only when explicitly requested (`npx skills add nutlope/hallmark`).
- Flow:
  - Generate or redesign visual direction with Hallmark verbs.
  - Normalize visual output into design tokens via `@uxdesign-design-system-architect`.
  - Validate accessibility and consistency via `@uxdesign-ux-ui-expert` + `uxdesign-ux-audit`.
- Exit: visually distinctive proposal reviewed against BoostDesign accessibility and consistency guidance.

## Interaction Contracts

- Every handoff must include: objective, scope, constraints, and expected output format.
- Every output must include: findings, rationale, and next actions.
- Accessibility considerations are mandatory in all final UX recommendations.
- Installed agent names use the `uxdesign-` prefix. The package does not bundle Figma, screenshot, or component-analysis tools; only claim those operations when the host actually provides them.
- Code and framework skills are implementation references for the technical team, not permission for these UX agents to edit product code.
