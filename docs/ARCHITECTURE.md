# Arcana Architecture — Public View

Arcana is organized around the evidence lifecycle of an authorized security assessment. This document describes public responsibilities and trust boundaries only. It deliberately omits production transport, internal endpoints, storage topology, credentials, controller configuration, and proprietary worker implementation.

## System view

```mermaid
flowchart TB
    subgraph UX["Arcana X — analyst operations surface"]
        scope["Scope Registry"]
        missions["Mission Builder"]
        review["Findings + Evidence"]
        reports["Reports + Remediation"]
    end

    subgraph AUTH["Authorized operations plane"]
        registry["Exact target registry"]
        policy["Controlled profile policy"]
        lifecycle["Auditable job lifecycle"]
    end

    subgraph RESTRICTED["Restricted execution boundary"]
        stages["Allowlisted assessment stages"]
        limits["Scope + safety checks"]
        bundle["Per-job evidence bundle"]
    end

    subgraph EVIDENCE["Evidence and analyst layer"]
        artifacts["Sanitized artifacts + metadata"]
        integrity["Integrity records"]
        validation["Analyst validation"]
        findings["Analyst-authored findings"]
    end

    scope --> registry
    missions --> policy
    registry --> lifecycle
    policy --> lifecycle
    lifecycle --> stages
    stages --> limits
    limits --> bundle
    bundle --> artifacts
    artifacts --> integrity
    integrity --> validation
    validation --> findings
    findings --> review
    findings --> reports
```

## Responsibility layers

### 1. Arcana X

Arcana X presents scope, mission composition, reconnaissance leads, services, findings, evidence, reports, and activity to the analyst. It is a control and review surface—not a promise of one-click exploitation.

### 2. Authorized operations plane

The operations plane binds a mission to an exact target registry, authorization reference, controlled profile, and auditable lifecycle. Public documentation describes the policy intent without exposing production control mechanisms.

### 3. Restricted execution boundary

In the private Arcana platform, approved work is constrained to explicit job types and scope policy. The private worker implementation, command construction, transport, production topology, credentials, and advanced assessment logic are not published here.

### 4. Evidence pipeline

Assessment artifacts are organized into per-job bundles with normalized metadata and integrity records. Evidence may support a finding, but it does not create one automatically.

### 5. Analyst validation

Leads move through review, validation, verification, remediation, retest, and closure. The analyst remains responsible for the technical claim, demonstrated impact, severity, and remediation language.

### 6. Reporting

Structured outputs preserve the relationship between approved scope, verified findings, evidence references, remediation status, and retest results.

## Public demo boundary

The Arcana X demo in this repository implements only the analyst-facing presentation layer. It:

- imports static fictional fixtures at build time;
- has no backend or runtime configuration;
- blocks outbound connections with Content Security Policy;
- has no target execution, scanner integration, sockets, shells, telemetry, or arbitrary URL fetching; and
- uses only reserved example domains and documentation address ranges.

See [DEMO_RULES.md](DEMO_RULES.md) and [PUBLICATION_BOUNDARY.md](PUBLICATION_BOUNDARY.md).
