# Botmatic Engineering Checkpoint

Date: 2026-12-08
Platform: Botmatic v0.1 Foundation
Scope: R3 Database Architecture and Engineering
Baseline commit: a5be1b6f00b0d08e0bf28d1014d224480c8fd151

## Engineering status

- R3.1: Database baseline verification accepted.
- R3.2: Backup and recovery verification accepted.
- R3.3: Logical database specification ratified.
- R3.4.A: Primary keys and uniqueness accepted.
- R3.4.B: Referential integrity accepted.
- R3.4.C: Lifecycle constraints accepted.
- R3.4.D: Partial uniqueness and token lineage accepted.
- R3.4.E: Transaction and concurrency design accepted.
- R3.4.F: Index architecture conditionally accepted.
- R3.4.G.1-G.4: Tenant isolation laboratory accepted.
- R3.4.G.5: Read isolation accepted within laboratory scope.

## Governing specifications

- BOT-DB-SPEC-001 revision 1.0.0
- BOT-DB-TXN-001
- BOT-DB-RLS-TEST-001 revision 1.0.0

## Consolidated read isolation acceptance

Acceptance reference: R3.4.G.5.8-R1

- 18 identity-organization contexts.
- 108 exact record-set comparisons.
- 31 authorized nonempty sets.
- 77 expected empty sets.
- 30 representative query categories.
- 39 unique fresh query assertions.
- Four historical category references.
- Both successful G.5.7 packages verified.
- 15 consolidated acceptance gates passed.
- 18 exact RLS policies preserved.
- 16 exact authorization functions preserved.
- Eight restricted database roles preserved.
- Eleven forced-RLS tables preserved.
- Eleven exact fixture digests preserved.
- 100 laboratory fixture records preserved.

## Environment guards

- E: Four concurrency tables and six domain tables.
- F: 224000 records and 37 healthy indexes.
- Recovery: Eight public tables.
- Repository: Clean canonical main baseline.

These guards are limited integrity checks,
not comprehensive physical integrity proofs.

## Accepted evidence

External evidence root:
D:/Botmatic/backups/R3

Consolidated acceptance directory:
tenant-read-isolation-acceptance-20261208T145847Z-UrUDuw

Accepted runner:
botmatic-read-isolation-acceptance-r1.sh

Runner SHA-256:
8ba0599b8c4678e1ca2ada358599663710a25540c9f8f330c29f16b043c3e0b2

Original failed execution preserved:
tenant-read-isolation-acceptance-20261208T145712Z-eSIffY

Historical query evidence:
tenant-query-isolation-20261208T144101Z-x4INrw
tenant-query-isolation-20261208T144117Z-ej242C

Duplicate executions are not additional unique assertions.

## Outstanding limitations

- Mutable GUC context substitution.
- SEC-DB-001 cross-database CONNECT/TEMP privileges.
- Independent runtime login isolation.
- Actual connection pooling and Prisma integration.
- Concurrent authorization revocation.
- Foreign-key and uniqueness existence leakage.
- Timing side channels.
- Privileged owner and superuser trust boundaries.
- Controlled message submission.
- Trusted audit writer.
- Retention and legal-hold enforcement.
- Canonical schema implementation and migration.
- Conditional index acceptance.
- Permanent documentation and canonical traceability.
- Viewer-owned private conversation fixture absent.
- Archived workspace and conversation states confounded.
- Frank suspension and session revocation confounded.
- Message lifecycle variants not independently exercised.
- Pagination membership verified; independent delivery
  ordering remains unverified.
- Historical hashes are not independent signatures.

## Resumption point

R3.4.G.6.1:
Mutation acceptance specification and historical
evidence reconciliation.

Reuse accepted evidence before introducing fresh tests.
Preserve all historical evidence and fixture digests.
Keep fresh mutation tests isolated and rollback-controlled.

## Acceptance boundary

This checkpoint records engineering progress only.

It does not constitute production security approval,
canonical schema implementation, migration authorization,
or closure of outstanding limitations.

External laboratory evidence is not included in Git.
Permanent database specifications and traceability
documents remain outstanding.
