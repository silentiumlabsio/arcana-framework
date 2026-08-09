# Public Architecture Notes

This directory contains public-safe architecture views for Arcana Framework. The canonical system overview is [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md).

## Trust boundaries

| Boundary | Public contract | Deliberately excluded |
|---|---|---|
| Analyst surface | Scope, mission review, findings, evidence, remediation, reports | Authentication internals and production deployment |
| Authorized operations | Exact targets, authorization reference, controlled profiles, job state | Controller implementation and production configuration |
| Restricted execution | Allowlisted stages and conservative policy | Worker source, command construction, transport, exploit logic |
| Evidence | Per-job artifacts, normalized metadata, integrity state | Real assessments, client evidence, storage topology |
| Reporting | Analyst-authored findings and structured outputs | Private report templates, client records, disclosure correspondence |

The abstraction is intentional. Architecture documentation should explain how Arcana controls work without providing a blueprint of Silentium Labs’ private implementation.
