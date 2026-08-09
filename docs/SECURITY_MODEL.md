# Public Security Model

Arcana applies defense in depth to authorized assessment operations. This public model explains the security properties the framework is intended to preserve without disclosing the private mechanisms used to enforce them.

## Core properties

### Authorization precedes activity

An assessment record should establish who authorized the work, the approved time window, the exact scope, exclusions, and escalation contacts before any mission can become eligible to run.

### Scope is a control, not a label

Targets are evaluated against an exact registry and explicit exclusions. A display name, project tag, or broad mission description cannot expand the approved boundary.

### Profiles constrain capability

Controlled profiles define an allowed class of assessment behavior and its safety posture. A profile is selected deliberately; individual operators should not be able to turn an approved baseline into an unreviewed high-impact activity through free-form input.

### Execution remains restricted

Private execution components operate behind a restricted boundary. The public repository contains no production transport, controller endpoints, command templates, worker implementation, secrets, or operational assessment capability.

### Evidence is attributable

Artifacts are associated with an assessment, mission, job, stage, target reference, collection time, and integrity record. Provenance makes evidence reviewable without claiming that a hash alone establishes the truth of a finding.

### Findings require human judgment

Automated output creates leads. An analyst evaluates applicability, reproducibility, impact, confidence, evidence sufficiency, severity, and remediation before authoring a finding.

### Reporting preserves traceability

Reports connect the approved scope to verified findings, supporting evidence, remediation ownership, and retest results. The reporting layer should not silently convert unverified observations into established facts.

## Control families

| Control family | Public intent |
|---|---|
| Authorization | Record authority, boundaries, dates, contacts, and approvals. |
| Scope | Default deny; exact inclusion; explicit exclusions; immutable review context. |
| Mission policy | Use reviewed profiles, permitted stages, limits, and stop conditions. |
| Evidence | Preserve provenance, hashes, timestamps, custody events, and minimization decisions. |
| Findings | Separate observations from claims; record confidence and analyst decisions. |
| Remediation | Track ownership, target dates, compensating controls, and retest outcomes. |
| Auditability | Record meaningful lifecycle changes without treating audit logs as authorization. |
| Publication | Remove private data and operational detail before any artifact crosses the public boundary. |

## Failure posture

When authorization, scope, policy, evidence integrity, or publication status is ambiguous, Arcana's intended posture is to stop and require review. Completeness never overrides safety.

## Public implementation boundary

This model is descriptive, not a security certification. The public repository demonstrates data relationships and analyst workflows with fictional static data. It is not the production Arcana implementation and must not be used as evidence that a particular private deployment has been assessed, certified, or approved by a third party.
