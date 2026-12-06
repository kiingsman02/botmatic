# Continuous Integration Governance

## Status

Initial engineering standard established on 2026-12-05.
Canonical branch governance verified on 2026-12-06.

## Purpose

Protect Botmatic's engineering baseline through reproducible
automated verification and controlled repository changes.

## Mandatory controls

- Changes to protected main and engineering/quality-gates require a pull request.
- The Engineering Quality Gates status check must pass.
- Pull request branches must be up to date before merging.
- Review conversations must be resolved before merging.
- Force pushes and branch deletions are restricted.
- The engineering governance ruleset has no configured bypass actors.
- Archive preservation governance restricts updates, deletion and non-fast-forward changes to `archive/**`.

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

- Engineering governance ruleset: 28811890.
- Archive preservation ruleset: 28872594.
- Successful recovery workflow: 47509495040.
- Historical engineering protection verification: PR #1.
- Canonical main CI: 47664690677.
- Canonical negative CI probe: 47665588507.
- Canonical positive CI control: 47665883216.
- Canonical governance verification: PR #4.
- Verification cleanup CI: 47667056300.

Canonical governance verification demonstrated that a failed required
CI check produces a blocked merge state. An unresolved review
conversation also produced a blocked merge state while both
CI executions remained successful.

Both verification pull requests were closed without merging.
Temporary probes were removed through normal cleanup commits.

See the [canonical branch transition record](../records/canonical-branch-transition.md)
for detailed transition evidence.

## Current limitations

Independent human approval is not mandatory during the
single-founder engineering stage.

Coverage measurements apply only to instrumented source code.

Branch protection enforcement verification was completed
on 2026-12-06 for the protected engineering baseline.

Verification pull request #1 was closed without merging.
The temporary verification branch was restored to the
same tracked tree as the protected engineering baseline.

Canonical main protection and technical transition verification
were completed on 2026-12-06.

Formal R2 acceptance remains subject to protected documentation
integration and final verification.

The former legacy main is preserved under archive/legacy-main
and protected by archive preservation governance.

Enforcement evidence is based on observed merge states,
not attempted prohibited merges.

The pinned pnpm setup action has a deprecated runtime declaration
that requires maintenance before production authorization.

## Review policy

Review this standard when the engineering team expands,
the CI workflow changes, or the protected integration
baseline is established.
