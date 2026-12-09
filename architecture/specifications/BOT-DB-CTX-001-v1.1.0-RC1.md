# BOT-DB-CTX-001 — Authenticated tenant context

## Status

Conditionally ratified by the founder on 2026-12-10 (REC.4). Reconstructed candidate; not an exact historical reproduction. Implementation and production acceptance remain pending.

## Requirements (reconstructed identifiers)

- CTX-D01: Mutable GUCs are transport only.
- CTX-D02: Require authenticated credentials.
- CTX-D03: Use HMAC-SHA-256 for laboratory context.
- CTX-D04: Require independent issuer.
- CTX-D05: Deny tenant key and issuance access.
- CTX-D06: Bind environment.
- CTX-D07: Bind backend PID and full transaction ID.
- CTX-D08: Bound credential validity.
- CTX-D09: Prevent context replacement even after savepoint rollback.
- CTX-D10: Require live user, session, membership and organization eligibility.
- CTX-D11: Fail closed.
- CTX-D12: No legacy fallback.
- CTX-D13: Exclude secrets from evidence.
- CTX-D14: Test genuine login and pooling.
- CTX-D15: Do not expand authorization.
- CTX-D16: Preserve historical evidence.
- CTX-D17: Support rotation and recovery.
- CTX-D18: Require separate production acceptance.

## Envelope

Version, key_id, issuer, audience, user_id, session_id, organization_id, request_id, backend_pid, transaction_id, issued_at, expires_at, nonce, mac. Candidate 32-byte key and MAC, 16-byte nonce, xid8 transaction identity. Exact canonical encoding is unresolved. The historical SEC.1.4.2 runner uses BOTMATIC-CTX-V1 followed by length-prefixed UTF-8 claims, decimal timestamps and signed bigint limits; it is feasibility evidence, not the final millisecond/xid8 encoding.

## Acceptance (reconstructed)

- CTX-A01: Known-answer vectors
- CTX-A02: Key length
- CTX-A03: Canonical encoding
- CTX-A04: Field mutation
- CTX-A05: Invalid tag
- CTX-A06: Version and algorithm rejection
- CTX-A07: No arbitrary signing
- CTX-A08: Comparison timing assessment
- CTX-A09: Valid binding
- CTX-A10: Commit and rollback invalidation
- CTX-A11: Cross-backend denial
- CTX-A12: Cross-environment denial
- CTX-A13: Time boundaries
- CTX-A14: Replacement denial
- CTX-A15: Key lifecycle
- CTX-A16: Missing or malformed context
- CTX-A17: CTX-08 regression
- CTX-A18: User and session eligibility
- CTX-A19: Membership and organization eligibility
- CTX-A20: Cross-organization denial
- CTX-A21: Private resource and role checks
- CTX-A22: SELECT INSERT UPDATE regression
- CTX-A23: Genuine login
- CTX-A24: Pool reuse
- CTX-A25: Concurrency
- CTX-A26: Restore denial
- CTX-A27: Secret-free evidence
- CTX-A28: Historical preservation

## Dependencies

KEY-001 strict expiration is a conditional amendment to earlier skew proposals. Resolve encoding, clock, challenge visibility, replacement, trust anchor, snapshots, timing, login/pool, production custody and original traceability before acceptance. Context credentials are distinct from access JWTs. See ../standards/authorization-and-tenant-isolation.md.
