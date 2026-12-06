# Canonical Branch Transition Record

## Status

The technical canonical branch transition and governance verification
were completed on 2026-12-06. Formal Phase R2 acceptance remains subject
to protected integration of this record and final verification.

## Architectural authority

The transition implements the founder-approved decisions in
[ADR-003](../decisions/ADR-003-canonical-platform-architecture.md),
particularly ADR-R01, ADR-R02, ADR-R18 and ADR-R21.

The legacy and Foundation histories have no common ancestor.
The Foundation is the canonical implementation baseline.
Legacy functionality remains reference material for controlled
re-engineering rather than an unrelated-history merge.

## Operational decision register

The founder approved the following operational decisions on 2026-12-06.

| ID     | Approved operational decision                              |
| ------ | ---------------------------------------------------------- |
| R2-D01 | Adopt the hardened Foundation as canonical main.           |
| R2-D02 | Use a non-destructive staged transition.                   |
| R2-D03 | Establish separate archive preservation governance.        |
| R2-D04 | Maintain engineering protection throughout the transition. |
| R2-D05 | Correct local legacy archive upstream tracking.            |
| R2-D06 | Retain existing development and verification branches.     |
| R2-D07 | Verify CI and governance before database reconciliation.   |

The founder confirmed that no external deployment or automation
services depended on the former main branch and that the platform
was under local development.

## Historical baselines

- Pre-reconciliation Foundation baseline: `256ae80d7e8d33763752e233d19406b8a3141a62`.
- Canonical transition baseline: `545d5e9a18f6747ef684f5f0742cfe94df2fa703`.
- Canonical transition tree: `e298240241c2fc49c25f55c84492f07e22cb649a`.
- Legacy platform commit: `0d8186af3996da965cc662afcdd1e585fadfda07`.

Architecture reconciliation was integrated through
[PR #3](https://github.com/kiingsman02/botmatic/pull/3).

These commit and tree identifiers are historical transition
checkpoints, not permanent restrictions on future canonical commits.

## Recovery safeguards

Before changing repository settings, the engineering process
verified Git object integrity, captured repository and ruleset
configuration, created a complete referenced-history Git bundle,
verified its SHA-256 checksum and restored it into an independent
local mirror repository.

The restoration verified both historical lineages and the
Foundation baseline.

The backup bundle is identified as
`botmatic-pre-r2-20261206T144742Z.bundle`.

The restoration test is identified as
`restore-test-20261206T144758Z.git`.

Recovery artifacts remain outside the public repository.
Separate physical backup storage has not been confirmed.

Git recovery does not constitute database, environment-secret
or complete GitHub metadata recovery. Database recovery must
be verified separately before schema-changing operations.

## Executed transition

1. Corrected local legacy archive upstream tracking.
2. Established active archive preservation ruleset 28872594.
3. Temporarily designated the protected engineering/quality-gates
   branch as the repository default.
4. Renamed the former main branch to archive/legacy-main.
5. Extended engineering ruleset 28811890 to include main.
6. Created canonical main from the verified Foundation baseline.
7. Verified canonical CI execution and effective protection.
8. Designated canonical main as the permanent default branch.
9. Synchronized local main and origin/HEAD.
10. Verified mandatory CI and review conversation enforcement.
11. Closed the verification pull request without merging.
12. Removed the temporary probe through a normal cleanup commit.
13. Verified cleanup CI and returned to synchronized canonical main.

No force-push, unrelated-history merge or destructive history
replacement was performed.

## Canonical branch governance

| Branch or scope           | Purpose                                             |
| ------------------------- | --------------------------------------------------- |
| main                      | Protected canonical integration and default branch. |
| engineering/quality-gates | Retained protected engineering baseline.            |
| archive/legacy-platform   | Preserved legacy platform history.                  |
| archive/legacy-main       | Preserved former default branch history.            |
| archive/v0.1-foundation   | Preserved early Foundation history.                 |
| `engineering/**`          | Engineering contribution and verification branches. |
| `integration/**`          | Controlled integration branches.                    |

Engineering ruleset 28811890 protects main and
engineering/quality-gates.

Archive preservation ruleset 28872594 protects `archive/**` against
updates, deletion and non-fast-forward changes.

Both rulesets were active with no configured bypass actors at
the technical verification checkpoint.

## Verification evidence

| Evidence                   | Identifier  | Result                 |
| -------------------------- | ----------- | ---------------------- |
| Architecture integration   | PR #3       | Merged                 |
| Architecture post-merge CI | 47662307036 | Success                |
| Canonical main CI          | 47664690677 | Success                |
| Negative probe push CI     | 47665579502 | Expected failure       |
| Negative probe PR CI       | 47665588507 | Expected failure       |
| Positive probe push CI     | 47665877654 | Success                |
| Positive probe PR CI       | 47665883216 | Success                |
| Governance verification    | PR #4       | Closed without merging |
| Cleanup CI                 | 47667056300 | Success                |

The negative CI probe deliberately violated formatting requirements.
The required Engineering Quality Gates check failed and the pull
request reported a blocked merge state.

After formatting was corrected, both CI checks succeeded and
the pull request reported a clean merge state.

Introducing one unresolved review conversation changed the
merge state from CLEAN to BLOCKED without changing the commit
or successful CI checks. Resolving the conversation restored
the clean merge state.

These experiments demonstrate observed GitHub merge-state
enforcement. No prohibited merge was attempted.

## Verification cleanup

The temporary verification contribution was closed without merging
through [PR #4](https://github.com/kiingsman02/botmatic/pull/4).

The negative and positive experimental commits remain preserved
in engineering/canonical-governance-verification.

Cleanup commit:
`52b0ae8d2c129dbf7c9da7bc0f416deb1e12435c`.

The cleanup commit restored exact tracked-tree equivalence with
the canonical transition baseline while preserving experimental
history.

Cleanup CI completed successfully with 27 successful steps,
zero failed steps and one expected skipped failure-diagnostics step.

The final technical verification confirmed preserved legacy archives,
unchanged governance rulesets, no open pull requests, synchronized
local main, a clean working directory and valid Git object integrity.

## Continuing controls and limitations

- Require controlled pull requests for canonical changes.
- Preserve strict required CI and review conversation resolution.
- Reverify effective protection when repository settings change.
- Preserve legacy histories and recovery evidence.
- Stop and investigate unexpected repository or governance state.
- Maintain separate recovery verification for database operations.
- Review the deprecated GitHub Actions runtime declaration before production.
- Obtain independent human security review before production authorization.

Zero required approving reviewers accommodates the current
solo-founder stage but does not establish independent human review.

The transition does not establish application security, feature
completion, database reconciliation or production readiness.

## Next milestone

After protected documentation integration and formal R2 acceptance,
proceed to R3 database schema and migration reconciliation under
the [database migration governance standard](../standards/database-migration-governance.md).
