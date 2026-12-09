# KEY-001 controlled experiment plan

## Sequence

| Package | Scope                                              | Authorization        |
| ------- | -------------------------------------------------- | -------------------- |
| EXP-01  | Offline synthetic fingerprint and temporal vectors | Approved after REC.5 |
| EXP-02  | Types, constraints, deferred FKs                   | Separate approval    |
| EXP-03  | Advisory locks and fresh snapshots                 | Separate approval    |
| EXP-04  | Concurrent lifecycle and reconciliation            | Separate approval    |
| EXP-05  | Independent transaction binding                    | Separate approval    |
| EXP-06  | Timeouts and savepoints                            | Separate approval    |
| EXP-07  | External trust adapter                             | Separate approval    |
| EXP-08  | Prisma and genuine restricted login                | Separate approval    |

EXP-01 must freeze explicit candidate encoding before tests; use independent implementations, boundary vectors, malformed inputs and no real secrets. Report actual results and hashes. Other experiments require target identity, expected assertions, cleanup, pre/post integrity and separate authorization. Multi-connection commits cannot be undone by one outer rollback. Use disposable isolated objects only after approval. SEC.1.5.4-C empty schema rehearsal requires applicable prerequisites; D lifecycle interfaces, E synthetic keys, F adversarial, G consolidated acceptance remain blocked. No production deployment. REC.5 completion requires reviewed PR, required CI, resolved conversations, up-to-date branch and controlled merge.
