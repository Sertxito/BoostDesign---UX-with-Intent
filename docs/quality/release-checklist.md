# Release Checklist

Use this checklist before publishing a new version.

## Mandatory Gates

- [ ] `npm run quality` passes.
- [ ] `npm run doctor` passes.
- [ ] `npm run coverage:gate` passes at 100% artifact-inventory score.
- [ ] `npm pack --dry-run` passes.

## Artifact Coverage

- [ ] Agents, instructions, skills, specs, templates, evals, examples, and prompts are present.
- [ ] Traceability matrix is updated and all rows are marked Covered.
- [ ] Agent interaction map reflects the current orchestration model.

## Consistency and Documentation

- [ ] `docs/Workflows.md` paths are valid.
- [ ] README commands match package scripts.
- [ ] `boost.json` and `platform.json` stay aligned with repository artifacts.

## Validation Evidence

- [ ] `evals/coverage-report.json` regenerated from the current revision.
- [ ] Review the report as artifact inventory, not as evidence of behavioral evaluation.
- [ ] Manual evaluation rubrics and fixtures have been reviewed where relevant.
