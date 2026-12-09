# BOT-DB-KEY-001 — Key registry

## Status

Conditionally ratified 2026-12-10. Candidate, not executable DDL. Parent CTX/ISS traceability incomplete. Original KEY decision IDs are retained separately from RC1 IDs.

## RC1 requirements

- KEY-D01: Use HMAC-SHA-256 laboratory profile.
- KEY-D02: Generate 256-bit secure random keys.
- KEY-D03: Immutable independent UUIDs.
- KEY-D04: Protect raw material.
- KEY-D05: Separate four protected relations.
- KEY-D06: Separate issuance and verification.
- KEY-D07: Five-state lifecycle.
- KEY-D08: At most one ACTIVE per scope.
- KEY-D09: Only eligible ACTIVE issues.
- KEY-D10: RETIRED verifies within effective window.
- KEY-D11: REVOKED and DESTROYED deny issue and verify.
- KEY-D12: Atomic rotation.
- KEY-D13: Independently authenticated admin.
- KEY-D14: Globally unique request IDs in registry.
- KEY-D15: Trusted canonical SHA-256 fingerprint.
- KEY-D16: Exact replay returns historical result.
- KEY-D17: Conflicting replay denied.
- KEY-D18: Atomic mutations events and ledger.
- KEY-D19: Maximum credential lifetime 60 seconds.
- KEY-D20: Future issuance tolerance at most 5 seconds.
- KEY-D21: No expiration grace.
- KEY-D22: Maximum issuance 30 elapsed days.
- KEY-D23: Retirement overlap at most 70 seconds and original deadline.
- KEY-D24: Trusted fresh clock and millisecond precision.
- KEY-D25: Request coordination precedes scope mutation.
- KEY-D26: Exclusive lifecycle and shared crypto coordination.
- KEY-D27: Fresh authoritative post-lock state.
- KEY-D28: READ COMMITTED candidate.
- KEY-D29: Distinguish rollback and unknown commit.
- KEY-D30: Live identity/session/membership authorization.
- KEY-D31: External environment trust.
- KEY-D32: No inherited restore authority.
- KEY-D33: Trusted broker and independently committed binding.
- KEY-D34: No intentional secret evidence.
- KEY-D35: Logical destruction preserves metadata.
- KEY-D36: Separate production acceptance.

## Physical candidate

All relations in context_keys owned by r34gs_key_owner. Types: UUID, TEXT, BYTEA, BIGINT, TIMESTAMPTZ(3). A question mark denotes conditional nullability; all other fields NOT NULL.

| Relation                   | Fields (name:type)                                                                                                                                                                                                                                                                                                               |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| key_registry (13)          | key_id:UUID, scope_id:TEXT, algorithm:TEXT, state:TEXT, created_at:timestamp, activated_at:timestamp?, retired_at:timestamp?, revoked_at:timestamp?, destroyed_at:timestamp?, issue_until:timestamp?, verify_until:timestamp?, revision:BIGINT, creation_request_id:UUID                                                         |
| key_material (3)           | key_id:UUID, secret_bytes:BYTEA, stored_at:timestamp                                                                                                                                                                                                                                                                             |
| key_lifecycle_event (10)   | event_id:UUID, key_id:UUID, event_type:TEXT, previous_state:TEXT?, new_state:TEXT, occurred_at:timestamp, actor_principal:TEXT, reason_code:TEXT, request_id:UUID, key_revision:BIGINT                                                                                                                                           |
| key_operation_request (14) | request_id:UUID, scope_id:TEXT, actor_id:TEXT, operation_type:TEXT, request_fingerprint:BYTEA, target_key_id:UUID?, result_key_id:UUID, expected_revision:BIGINT?, result_revision:BIGINT, replacement_expected_revision:BIGINT?, target_result_revision:BIGINT?, reason_code:TEXT, created_at:timestamp, completed_at:timestamp |

Timestamp shorthand above means TIMESTAMPTZ(3), not timestamp without time zone. Four relations, 40 columns. Material length 32 bytes; fingerprint length 32 bytes; revisions positive. Exactly one material row per nondestroyed key, none for destroyed. Scope candidate ctx:v1:<trust-domain-uuid>:tenant-context. Exact CHECK constraints and actor/reason grammar pending.

### Six foreign keys

Material.key_id and event.key_id reference registry; operation.target_key_id and result_key_id reference registry (immediate). Event.request_id and registry.creation_request_id reference operation.request_id (deferred NO ACTION). Cross-scope and event cardinality require additional enforcement.

### Thirteen indexes

Registry PK key_id, unique creation_request_id, partial unique scope_id WHERE ACTIVE, scope/state/validity lookup (order unresolved). Material PK key_id. Event PK event_id, unique (key_id,key_revision), unique (key_id,request_id), (key_id,occurred_at), request_id. Operation PK request_id, target_key_id, result_key_id. Supporting index performance remains unverified.

## Lifecycle

CREATE -> STAGED; STAGED -> ACTIVE or REVOKED; ACTIVE -> RETIRED or REVOKED; RETIRED -> REVOKED or DESTROYED; REVOKED -> DESTROYED. No reverse transitions. CREATE, ACTIVATE, ROTATE, RETIRE, REVOKE, DESTROY are six operation types. Rotation retires old ACTIVE and activates STAGED atomically, two events; other successful operations one event; exact replay zero. Preserve both rotation revisions. Activation/deadlines NULL before activation; immutable afterward. Retirement/revocation/destruction timestamps preserve actual path. Logical destruction is not physical erasure.

## Temporal policy

0 < e-i <= 60s; i <= t+5s; t < e; a <= i < issue_until; e <= effective_verify; t < effective_verify. RETIRED effective_verify=min(original verify_until, retirement+70s); issuance-before-retirement ordering must be proven, including same-millisecond cases. Normal rotation seven days; disposal target 24h after eligibility. No renewal. Clock rollback, finite values, rounding and exact original verification deadline formula require reconciliation (earlier candidate issue_until+70s). Strict expiry is an approved conditional amendment, not an accepted test.

## Privileges

Key owner trusted with raw material and owned objects. Crypto owner no operational key access. Issuer owner/runtime controlled issue only; verifier owner and tenant runtime controlled verify only; key admin controlled lifecycle only; legacy and PUBLIC denied. No operational direct relation access. SECURITY DEFINER fixed safe search_path, fully qualified objects, bounded inputs, no dynamic SQL, explicit ACL, no arbitrary signing or raw outputs. Admin identity cannot be inferred from definer current_user. Candidate primitives gen_random_bytes, hmac, pg_catalog.sha256, gen_random_uuid; no grants authorized. BYTEA laboratory custody leaves WAL/backup/memory exposure.

## Coordination

Order: deployment trust, global request, scope, binding, registry UUID order, material, events/ledger. Candidate namespaces 1112495105 request, 1112495106 scope, 1112495107 binding, 1112495108 trust. Secondary ID signed big-endian first four SHA-256 bytes of canonical identifier; collisions serialize only. Shared crypto/exclusive lifecycle; no lock upgrades. READ COMMITTED fresh post-lock query; STABLE is not sufficient by assumption. Reconcile BOT-DB-TXN-001. Revocation guarantee applies to subsequent coordinated fresh evaluations after commit, not immediate cancellation. Candidate timeouts 5s lock, 10s statement, 15s idle, 30s transaction; three retries only after known rollback and reauthorization. Unknown commit reconciles original request on authoritative primary. Timeout tampering and advisory-lock DoS unresolved.

## Fingerprint and trust

BOT-KEY-REQ-V1 binds request UUID, scope, authenticated actor, operation, target/replacement UUIDs, expected revisions, reason. SHA-256; proposed maximum 422 bytes (20+1+16+132+132+1+34+18+68). Exact byte encoding and enums not frozen. External independently authenticated deployment manifest (Ed25519 candidate), lease maximum 30s, refresh 10s, no grace; concrete adapter unresolved. Restore disabled until independently reauthorized with new trust and keys. Binding relation excluded from physical scope.

## Acceptance

See ../records/BOT-DB-KEY-001-acceptance.md and blocker register. No production authorization.
