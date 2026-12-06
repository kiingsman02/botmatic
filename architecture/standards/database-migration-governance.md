# Database Migration Governance

## Status

Architecture policy approved - 2026-12-06. Implementation pending.

## Requirements

- Preserve the applied Foundation migration 20260831162153_initial_foundation and its checksum.
- Do not replay the four unrelated legacy migrations against the Foundation database. The legacy role conversion dropped and recreated the role column with OWNER as default; historical impact is unknown.
- Prefer additive changes; review generated SQL, constraints, defaults, backfills and lock impact before deployment.
- Test clean installation and upgrade from the existing Foundation baseline on disposable databases.
- Verify backups and restoration in an isolated environment before schema changes. Protect backups from unauthorized access and keep them outside Git.
- Use reviewed migrations for deployment; verify migration status, checksums, supported schema drift and application behavior afterward.
- Document recovery or forward-fix procedures and obtain authorization before destructive changes.

## Reconciliation scope

Extend User with account lifecycle and verification; introduce Session and supporting token records as required; extend Membership with lifecycle status and timestamps; extend Organization and Workspace with metadata and lifecycle. Preserve MEMBER as the default role. Harden Conversation, Message and AuditLog ownership, message roles and retention. Proposed enums are UserStatus (PENDING, ACTIVE, SUSPENDED, DISABLED), MembershipStatus (INVITED, ACTIVE, SUSPENDED) and MessageRole (USER, ASSISTANT, SYSTEM, TOOL). Preserve MembershipRole (OWNER, ADMIN, MEMBER, VIEWER).

The inspected local database has no application records. Do not assume other databases are empty. Existing data, if discovered, requires an explicit mapping, privilege review and tested migration plan. Exact schema, retention periods and supporting security entities require R3 design review.
