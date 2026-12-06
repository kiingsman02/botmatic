# ADR-003: Canonical Platform Architecture

## Status

Accepted by the founder - 2026-12-06. Implementation remains subject to controlled engineering milestones.

## Context

The legacy main branch (0d8186af3996da965cc662afcdd1e585fadfda07) and the hardened Foundation baseline (256ae80d7e8d33763752e233d19406b8a3141a62) have unrelated histories. The legacy implementation contains identity and tenancy functionality but has unresolved security and compatibility findings. The Foundation provides the verified engineering baseline. The inspected local PostgreSQL database has seven empty application tables, one completed Foundation migration, matching migration checksums and no Prisma-detectable schema drift. This evidence does not establish the state of other environments.

## Decision

The founder approved the following reconciliation decisions on 2026-12-06. The identifiers below are traceability identifiers within this ADR, not separate repository ADR numbers.

| ID      | Approved decision                                                                                                            |
| ------- | ---------------------------------------------------------------------------------------------------------------------------- |
| ADR-R01 | Adopt v0.1 Foundation as the canonical platform.                                                                             |
| ADR-R02 | Preserve legacy platform history as a reference.                                                                             |
| ADR-R03 | Use a modular monolith with explicit domain boundaries.                                                                      |
| ADR-R04 | Use PostgreSQL as the authoritative persistent database.                                                                     |
| ADR-R05 | Preserve the Foundation migration lineage.                                                                                   |
| ADR-R06 | Prefer controlled additive migrations.                                                                                       |
| ADR-R07 | Re-engineer Identity Core rather than blindly copy legacy code.                                                              |
| ADR-R08 | Centralize role-based authorization.                                                                                         |
| ADR-R09 | Enforce organization-first tenant isolation.                                                                                 |
| ADR-R10 | Default membership role to MEMBER; assign OWNER explicitly.                                                                  |
| ADR-R11 | Require atomic session rotation and replay detection.                                                                        |
| ADR-R12 | Adopt /api/v1 as the target API prefix.                                                                                      |
| ADR-R13 | Adopt port 4000 as the target development API port.                                                                          |
| ADR-R14 | Establish explicit audit retention policy.                                                                                   |
| ADR-R15 | Preserve the hardened runtime baseline.                                                                                      |
| ADR-R16 | Share application configuration between production and tests.                                                                |
| ADR-R17 | Retain PostgreSQL, Redis and Docker infrastructure.                                                                          |
| ADR-R18 | Require protected, controlled repository integration.                                                                        |
| ADR-R19 | Reconcile eight initial core models: User, Session, Organization, Membership, Workspace, Conversation, Message and AuditLog. |
| ADR-R20 | Require automated engineering and security regression gates.                                                                 |
| ADR-R21 | Transition canonical branches without destroying either history.                                                             |
| ADR-R22 | Re-engineer and independently verify JWT authentication.                                                                     |
| ADR-R23 | Verify backup and recovery before schema-changing operations.                                                                |
| ADR-R24 | Use shared organization workspaces for initial MVP.                                                                          |
| ADR-R25 | Use secure browser token storage.                                                                                            |
| ADR-R26 | Specify JWT signing and key management policy.                                                                               |
| ADR-R27 | Protect audit retention from ordinary tenant deletion.                                                                       |
| ADR-R28 | Secure email verification and account recovery.                                                                              |
| ADR-R29 | Enforce defense-in-depth tenant authorization.                                                                               |
| ADR-R30 | Require staging and deployment readiness verification.                                                                       |

## Consequences

Retain pnpm 10.15.0, Node.js 24 under the repository runtime policy, TypeScript, Next.js 15, NestJS 11, Prisma 6.19.3 and existing testing infrastructure for reconciliation. ADR-001 and ADR-002 remain temporary or provisional; this ADR does not supersede their review obligations. Redis supports transient coordination, not authoritative business records. Extract services only when operational evidence justifies it.

The target API prefix and port are not yet implemented. Coordinate changes to health endpoints, frontend configuration, tests and documentation. The eight core models are not a cap on supporting security entities or future product models.

## Validation and review

Preserve both histories, verify branch protection and CI, test migrations and recovery, and prove identity and tenant isolation with automated regression tests. Independent human approval is not currently mandatory; automated checks are not a substitute for independent security review. No production readiness or implementation completion is asserted by this ADR.

Supporting documents:

- [Database migration governance](../standards/database-migration-governance.md)
- [Identity and authentication](../standards/identity-and-authentication.md)
- [Authorization and tenant isolation](../standards/authorization-and-tenant-isolation.md)
- [Canonical branch transition](../records/canonical-branch-transition.md)
- [Platform reconciliation roadmap](../records/platform-reconciliation-roadmap.md)

Material changes require a reviewed ADR amendment or successor. Detailed implementation choices remain subject to the relevant milestone review.
