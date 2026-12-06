# Continuous Integration Governance

## Status

Initial engineering standard established on 2026-12-05.

## Purpose

Protect Botmatic's engineering baseline through reproducible
automated verification and controlled repository changes.

## Mandatory controls

- Changes to the protected engineering branch require a pull request.
- The Engineering Quality Gates status check must pass.
- Pull request branches must be up to date before merging.
- Review conversations must be resolved before merging.
- Force pushes and branch deletions are restricted.
- The governance ruleset has no configured bypass actors.

## Required automated verification

- Runtime compatibility.
- Frozen dependency installation.
- Production and development dependency security audits.
- Prisma schema validation and database migration verification.
- Formatting and linting.
- Unit tests and coverage thresholds.
- Backend HTTP tests.
- Production application builds.
- TypeScript verification.
- Production browser tests.

## Verification evidence

- GitHub ruleset: 28811890.
- Successful recovery workflow: 47509495040.
- Branch protection verification pull request: 1.

## Current limitations

Independent human approval is not mandatory during the
single-founder engineering stage.

Coverage measurements apply only to instrumented source code.

Branch protection enforcement verification was completed
on 2026-12-06 for the protected engineering baseline.

Verification pull request #1 was closed without merging.
The temporary verification branch was restored to the
same tracked tree as the protected engineering baseline.

Canonical branch transition and destination protection
verification remain pending under Phase R2.

The legacy main branch is outside the current ruleset scope.

## Review policy

Review this standard when the engineering team expands,
the CI workflow changes, or the protected integration
baseline is established.
