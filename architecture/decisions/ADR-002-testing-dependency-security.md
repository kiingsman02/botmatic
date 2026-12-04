# ADR-002: Backend Testing Dependency Security

## Status

Accepted provisionally

## Date

2026-12-04

## Context

Botmatic uses Jest 30.5.2, ts-jest 29.4.15,
NestJS Testing 11.2.12 and Supertest 7.3.2
for backend automated testing.

The introduction of Jest exposed known vulnerabilities
in transitive glob and minimatch dependencies.

## Decision

Retain the Jest testing infrastructure and apply
version-specific dependency overrides through pnpm.

The remediation targets vulnerable dependency paths
in Jest reporters, configuration, runtime and
Istanbul coverage instrumentation.

Patched dependency versions include:

- glob 14.0.6
- minimatch 11.0.8
- test-exclude 8.0.0

Global dependency overrides are avoided where possible.

## Security Advisories

- GHSA-g3hv-75wg-m249
- GHSA-3g3m-2fjr-6pw4
- GHSA-qxr8-q827-836c
- GHSA-c859-jr93-m5j4

## Consequences

Some overrides cross upstream major-version boundaries.

Passing regression tests demonstrate compatibility
with the currently implemented testing functionality,
but do not guarantee compatibility with every future
Jest or Istanbul feature.

## Validation

- Frozen lockfile installation
- Production dependency audit
- Full dependency audit
- Unit testing
- HTTP end-to-end testing
- Coverage instrumentation
- TypeScript validation
- ESLint validation
- Production builds
- Formatting validation

## Review Policy

Review overrides whenever the testing toolchain is
upgraded or new security advisories are published.

Prefer upstream-supported patched dependencies when
they become available.

Review all provisional overrides before production
MVP release.

Zero known dependency vulnerabilities do not establish
complete application security.
