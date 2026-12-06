# Authorization and Tenant Isolation Standard

## Status

Architecture policy approved - 2026-12-06. Implementation pending.

## Policy

Deny by default. Require an active account, session and membership for tenant operations. Resolve authorization centrally and scope database reads and writes to the authorized organization and resource. Never trust a client-supplied tenant identifier alone. Protect sensitive mutations against authorization races using appropriate transactional enforcement.

| Permission                                                | OWNER | ADMIN | MEMBER | VIEWER |
| --------------------------------------------------------- | ----- | ----- | ------ | ------ |
| View organization and shared workspaces                   | Yes   | Yes   | Yes    | Yes    |
| Update organization                                       | Yes   | Yes   | No     | No     |
| Create, update or archive workspace                       | Yes   | Yes   | No     | No     |
| Permanently delete workspace                              | Yes   | No    | No     | No     |
| Invite and manage ordinary members                        | Yes   | Yes   | No     | No     |
| Assign administrator                                      | Yes   | No    | No     | No     |
| Execute permitted workflows                               | Yes   | Yes   | Yes    | No     |
| Manage agents and integrations                            | Yes   | Yes   | No     | No     |
| View detailed audit logs                                  | Yes   | Yes   | No     | No     |
| Manage billing, transfer ownership or delete organization | Yes   | No    | No     | No     |

Future-module permissions are target policy, not implemented capabilities. Protect the last active owner and prevent self-promotion and administrator modification of owner privileges. Restrict membership roster details to authorized roles. Provision the initial owner and default workspace transactionally. Handle uniqueness conflicts and bound list responses.

Shared workspaces are the initial MVP policy; confidential workspace access requires additional design. Tenant isolation extends to conversations, messages, agents, jobs, integrations, storage, knowledge, analytics and audit data. Audit records must not be destroyed by ordinary tenant deletion; exact retention and deletion procedures require design review.

## Acceptance

Test every role against permitted and forbidden operations, cross-tenant identifiers, inactive memberships, revoked sessions, concurrent privilege changes, last-owner protection and tenant-scoped mutations. Verify that unauthorized responses do not expose sensitive resource details. Test audit events and pagination. No runtime isolation guarantee is established until these tests pass.
