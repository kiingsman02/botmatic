# ADR-004: Key registry conditional ratification

## Status

Accepted conditionally by founder Auwal Nuhu on 2026-12-10. Internal record BOT-ADR-KEY-001. Base commit 23a86fed7bcfe4608b4186ab560bba3b263bfd76.

## Decision

The founder explicitly approved six clauses:

1. Conditionally ratify the reconstructed CTX-001 and ISS-001 release candidates while preserving historical ratifications.
2. Conditionally ratify BOT-DB-KEY-001 Rev. 1.0.0-RC1, including the 36 requirements and proposed physical baseline.
3. Approve the provisional 72-gate acceptance framework while requiring complete historical traceability.
4. Preserve all implementation blockers and keep CTX-08, SEC-DB-001 and SEC-DB-002 open.
5. Authorize REC.5 documentation and associated read-only repository discovery.
6. Authorize offline synthetic reference tests after REC.5, without database mutations.

All unapproved activities remain blocked.

## Consequences

Four relations, 40 columns, six FKs, 13 indexes are candidates. No DDL, grants, LOGIN activation, keys, RLS replacement or production deployment authorized. Preserve ADR-003, migration lineage and historical checkpoint. SEC-DB-001 means cross-database CONNECT/TEMP privileges as recorded in the checkpoint, not mutable context substitution. Historical CTX/ISS texts not recovered; reconstructed IDs provisional. Documentation branch and PR must satisfy existing CI and review governance. Independent human review remains absent as a mandatory control.
