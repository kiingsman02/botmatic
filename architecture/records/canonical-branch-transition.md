# Canonical Branch Transition Plan

## Status

Approved direction; operational procedure pending R2 authorization.

## Baseline

Legacy main and archive/legacy-platform: 0d8186af3996da965cc662afcdd1e585fadfda07. Foundation engineering/quality-gates: 256ae80d7e8d33763752e233d19406b8a3141a62 before architecture documentation integration. The histories have no common ancestor. Reverify all references before transition.

Ruleset 28811890 targets engineering/quality-gates explicitly, requires pull requests, resolved review conversations and the strict Engineering Quality Gates check, prohibits non-fast-forward updates and restricts deletion. No bypass actors are configured. Main is currently the public repository default branch and is outside this ruleset.

## Transition requirements

- Preserve both complete histories and verify archival references and recovery access.
- Inspect effective rules, workflow triggers, default-branch dependencies, open pull requests and repository settings.
- Prefer a non-destructive transition, potentially through branch renaming or designation of a protected Foundation default branch. Select the exact procedure in R2; do not assume protection follows a rename.
- Establish and verify destination protections before relying on the destination for integration. Avoid governance gaps and do not bypass required checks.
- Verify default branch, commit ancestry, CI execution, required checks, pull request enforcement and archive preservation after transition.
- Document recovery steps and stop on unexpected state.

No force-push, unrelated-history merge, destructive branch replacement or ruleset modification is authorized by this document. Zero required approving reviewers accommodates the solo-founder stage but does not provide independent human review.
