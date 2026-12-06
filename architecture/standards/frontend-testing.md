# Botmatic Frontend Testing Standard

## Status

Accepted - 2026-12-05

## Purpose

Establish reproducible automated frontend quality gates
for the Botmatic platform.

## Testing Architecture

- Vitest for unit and component testing.
- React Testing Library for component behaviour.
- jsdom for simulated browser environments.
- V8 for code coverage measurement.
- Playwright for real-browser testing.
- Turborepo for monorepo task orchestration.

## Coverage Requirements

| Metric     | Minimum |
| ---------- | ------- |
| Statements | 80%     |
| Branches   | 75%     |
| Functions  | 80%     |
| Lines      | 80%     |

Coverage thresholds are minimum requirements and do not
replace meaningful behavioural assertions.

Security-critical functionality may require stricter
coverage and additional integration testing.

## Browser Testing

The initial browser target is Chromium.

Browser tests must execute against the compiled Next.js
production application.

The test server binds to 127.0.0.1 on port 3100.

Existing servers must not be reused.

Browser tests run with one worker initially to conserve
development and CI resources.

## Commands

| Command           | Purpose                          |
| ----------------- | -------------------------------- |
| pnpm test         | Unit and component testing       |
| pnpm test:cov     | Coverage enforcement             |
| pnpm test:e2e     | Backend HTTP integration         |
| pnpm test:browser | Production browser testing       |
| pnpm test:all     | Complete automated testing suite |

## Browser Installation

Install Chromium using:

    pnpm --filter @botmatic/web exec playwright install chromium

Developers may configure PLAYWRIGHT_BROWSERS_PATH
to store browser binaries outside the repository.

The Windows development environment currently uses
an external browser cache on the D drive.

CI environments must configure their own browser
installation and required operating system dependencies.

## Generated Artifacts

Coverage reports, Playwright reports, browser binaries,
screenshots and test results must not be committed.

Failure artifacts may be retained by CI for diagnostics.

## Acceptance Requirements

- Frozen lockfile installation succeeds.
- Production and full dependency audits pass.
- Unit and component tests pass.
- Coverage thresholds are satisfied.
- Backend HTTP integration tests pass.
- Browser tests pass.
- Linting and type checking pass.
- Production builds succeed.
- Formatting checks pass.

## Current Limitations

- Chromium is the only validated browser engine.
- Mobile browser compatibility is not yet validated.
- Authentication and tenant isolation tests are pending.
- Current coverage reflects the small foundation codebase.
- CI enforcement is established for protected main and engineering/quality-gates.
- Canonical default-branch protection was verified on 2026-12-06.
- Formal R2 acceptance remains subject to protected documentation integration and final verification.
- Dependency audits do not establish application security.

## Review Policy

Review this standard whenever a new application domain,
browser target or testing framework is introduced.
