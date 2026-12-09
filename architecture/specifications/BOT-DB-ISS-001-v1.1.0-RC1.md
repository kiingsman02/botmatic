# BOT-DB-ISS-001 — Trusted issuance

## Status

Conditionally ratified by the founder on 2026-12-10 (REC.4). Reconstructed candidate; not an exact historical reproduction. Implementation and production acceptance remain pending.

## Requirements (reconstructed identifiers)

- ISS-D01: Separate trusted issuer.
- ISS-D02: Independently authenticate principal.
- ISS-D03: Resolve authoritative user and session.
- ISS-D04: Validate membership and organization.
- ISS-D05: Deny unrestricted tenant issuance.
- ISS-D06: Separate issuer and verifier.
- ISS-D07: No raw key or arbitrary signing.
- ISS-D08: Independent environment trust.
- ISS-D09: Bind PID and xid8.
- ISS-D10: Protected challenge.
- ISS-D11: No conflicting identity.
- ISS-D12: Canonical cryptography.
- ISS-D13: Bound lifetime and key eligibility.
- ISS-D14: Coordinate lifecycle.
- ISS-D15: Fail closed.
- ISS-D16: Exclude secrets from evidence.
- ISS-D17: Preserve history.
- ISS-D18: Separate production acceptance.

## Binding candidate

Trusted broker owns the tenant connection and obtains actual PID and xid8. A separate committed reservation binds the authenticated identity, session, organization and request. Proposed states UNBOUND, RESERVED, BOUND, CLOSED. Challenge attributes: identifier, trust domain, PID, xid, nonce, creation, expiry, state, context reference, consumed marker. Physical binding model is outside KEY scope. An uncommitted tenant row is invisible to a separate issuer; committing the tenant transaction invalidates its binding. No autonomous PL/pgSQL transaction is assumed. Credential delivery follows durable reservation; unknown outcomes abandon the tenant transaction rather than replace identity. Savepoint resistance, broker authentication and cleanup remain unproved.

## Acceptance (reconstructed)

- ISS-A01: Valid authentication
- ISS-A02: Unauthenticated denial
- ISS-A03: User substitution
- ISS-A04: Session ownership
- ISS-A05: Expired or revoked session
- ISS-A06: Ineligible user
- ISS-A07: Active organization
- ISS-A08: Missing membership
- ISS-A09: Inactive membership
- ISS-A10: Inactive organization
- ISS-A11: Organization substitution
- ISS-A12: No privilege expansion
- ISS-A13: Issuer boundary
- ISS-A14: Tenant cannot issue
- ISS-A15: Verifier cannot issue
- ISS-A16: Issuer no raw access
- ISS-A17: Admin no arbitrary signing
- ISS-A18: PUBLIC and legacy denial
- ISS-A19: Valid challenge
- ISS-A20: Forged challenge
- ISS-A21: Expired challenge
- ISS-A22: Cross-backend challenge
- ISS-A23: Cross-transaction challenge
- ISS-A24: Reservation visibility
- ISS-A25: Initial binding
- ISS-A26: Conflicting user
- ISS-A27: Conflicting organization
- ISS-A28: Conflicting session or request
- ISS-A29: Savepoint rollback
- ISS-A30: Concurrent reservation
- ISS-A31: Canonical encoding
- ISS-A32: Tag correctness
- ISS-A33: Lifetime
- ISS-A34: Audience
- ISS-A35: Ineligible key
- ISS-A36: Missing key or trust
- ISS-A37: Concurrent issuance
- ISS-A38: Rotation
- ISS-A39: Revocation
- ISS-A40: Timeout and isolation
- ISS-A41: Failed reservation no usable credential
- ISS-A42: Unknown outcome reconciliation
- ISS-A43: Genuine login
- ISS-A44: Pool reuse
- ISS-A45: Restore denial
- ISS-A46: Secret-free logs
- ISS-A47: Historical preservation
- ISS-A48: Evidence seal

## Dependencies

Resolve application authentication proof, reservation visibility, savepoints, atomic delivery, encoding, time, trust anchor, transaction duration, live revocation, login/pool, cleanup and historical traceability. No operational issuer activation authorized.
