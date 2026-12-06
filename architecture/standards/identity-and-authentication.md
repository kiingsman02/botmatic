# Identity and Authentication Standard

## Status

Architecture policy approved - 2026-12-06. Implementation pending.

## Requirements

- Re-engineer legacy authentication on the hardened Foundation. Verify the JWT bearer extractor and all dependencies; the anomalous legacy extractor text is not established as a runtime defect.
- Use Argon2id with benchmarked parameters; require at least 15 characters for password-only authentication and support up to 128 characters. Apply rate limits and generic credential failure responses.
- Normalize email consistently, enforce uniqueness at the database boundary and handle concurrent registration safely.
- Require email verification before unrestricted access. Verification and recovery tokens must be expiring, single-use and stored securely as digests.
- Use signed access JWTs with a 15-minute lifetime, explicit algorithm allowlist, issuer, audience, expiry and validated claims. Define key rotation and secret management before implementation.
- Generate opaque refresh tokens with 384 bits of cryptographic randomness, store SHA-256 digests, and enforce a maximum initial session lifetime of 30 days.
- Rotate refresh tokens atomically, detect replay and revoke the affected session family. Define concurrency behavior and retain sufficient token history for replay detection.
- Enforce account and session status on protected requests; logout and suspension must prevent subsequent unauthorized access.
- Use Secure, HttpOnly refresh cookies in production browsers and keep access tokens in application memory. Specify SameSite, cookie scope, CORS and CSRF defenses before deployment. Require HTTPS in production.
- Never log credentials or raw tokens. Record security-sensitive events with restricted access.

## Acceptance

Test registration, verification, login, duplicate registration, malformed and expired JWTs, issuer/audience/algorithm rejection, refresh rotation, concurrent refresh, replay, logout, suspension, recovery, CSRF, throttling and secret redaction. Test real database transactions, not only mocked services. Share application configuration with HTTP tests. MFA is deferred to a subsequent security milestone.
