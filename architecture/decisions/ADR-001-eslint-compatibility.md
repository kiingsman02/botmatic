# ADR-001: ESLint Toolchain Compatibility

## Status

Accepted temporarily - 2026-12-04

## Context

Botmatic currently uses Next.js 15.5.29,
TypeScript 5.9.3 and TypeScript ESLint 8.74.0.

ESLint 9.39.5 has reported end-of-support status.

The current Next.js, React and JSX accessibility
linting packages do not declare ESLint 10 compatibility.

## Decision

Temporarily retain ESLint 9.39.5.

Use flat configuration for new linting rules.

Preserve React, Next.js, TypeScript and accessibility
linting coverage.

Do not bypass incompatible peer dependency requirements.

## Risk

ESLint 9 is no longer supported and may not receive
future security or maintenance updates.

A clean dependency audit does not eliminate this risk.

## Mitigation

- Maintain reproducible dependency installations.
- Run recurring dependency security audits.
- Enforce linting through automated quality gates.
- Review compatibility before production MVP release.
- Migrate to a supported ESLint version when compatible.
- Reassess immediately if an ESLint vulnerability appears.

## Consequences

Development can proceed without unnecessary framework
upgrades or reduced linting coverage.

This decision represents temporary technical debt,
not a permanent toolchain standard.
