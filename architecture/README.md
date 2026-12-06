# Botmatic Architecture

This directory contains the long-term architectural knowledge of the Botmatic platform.

Architecture is treated as a first-class engineering artifact.

---

## Directory Structure

### decisions/

Architecture Decision Records (ADRs).

Contains decisions that establish or change significant technical or architectural direction.

Examples:

- Modular Monolith

- Database strategy

- Authentication architecture

- Event-driven architecture

- API versioning

- Service extraction

---

### domains/

Domain architecture.

Contains documentation describing Botmatic business and platform domains, their responsibilities, boundaries, relationships, and ownership.

Examples:

- Identity

- Organizations

- Workspaces

- AI Employees

- Knowledge

- Memory

- Workflow

- Automation

- Integrations

- Billing

- Analytics

- Notifications

- Marketplace

- Developer Platform

---

### diagrams/

System and domain diagrams.

Contains visual representations of:

- System architecture

- Domain relationships

- Data flows

- Authentication flows

- Request flows

- Event flows

- Deployment architecture

- Infrastructure topology

Diagrams must have a corresponding written explanation where necessary.

---

### standards/

Engineering standards that apply across the platform.

Examples:

- API standards

- Database standards

- Security standards

- Coding standards

- Naming conventions

- Error handling

- Logging

- Observability

- Testing

- Documentation

---

### records/

Permanent architectural records that do not fit naturally into ADRs or standards.

Examples:

- Architecture reviews

- Architecture audits

- Significant migration records

- Major platform assessments

- Historical architecture snapshots

---

## Architecture Principles

Botmatic follows these principles:

1. Architecture before features.

2. Security before convenience.

3. Platforms before features.

4. Clarity over cleverness.

5. Build for change.

6. Document significant decisions.

7. Preserve strong domain boundaries.

8. Prefer simplicity over unnecessary complexity.

9. Every commit should leave the repository understandable and stable.

10. Architecture evolves deliberately, not accidentally.

---

## Source of Truth

The architecture documentation is the source of truth for major technical decisions.

When implementation and architecture disagree, the discrepancy must be investigated rather than silently ignored.

Architectural changes should normally be accompanied by:

- documentation updates

- an ADR when appropriate

- implementation changes

- tests or validation

- a clear Git commit

---

## Canonical Platform Architecture

The founder-approved canonical architecture is recorded in
[ADR-003](decisions/ADR-003-canonical-platform-architecture.md).

The reconciliation decision register contains 30 approved
architectural decisions dated 2026-12-06.

### Supporting Standards

- [Database migration governance](standards/database-migration-governance.md)
- [Identity and authentication](standards/identity-and-authentication.md)
- [Authorization and tenant isolation](standards/authorization-and-tenant-isolation.md)

### Reconciliation Records

- [Canonical branch transition](records/canonical-branch-transition.md)
- [Platform reconciliation roadmap](records/platform-reconciliation-roadmap.md)

These documents define approved architectural requirements.
They do not establish that the corresponding application
functionality has already been implemented.

---

## Status

**Architecture Version:** 1.0

**Project Phase:** Foundation

**Repository:** Botmatic v0.1 Foundation
