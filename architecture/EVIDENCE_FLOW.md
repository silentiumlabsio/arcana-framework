# Evidence Flow — Public Architecture

This view shows how assessment context, artifacts, analyst decisions, and reporting relate. It does not describe private transport, storage, controller internals, or worker implementation.

```mermaid
flowchart LR
    AUTH["Authorization record"]
    SCOPE["Exact scope registry"]
    MISSION["Reviewed mission"]
    OBS["Observations and leads"]
    BUNDLE["Per-job evidence bundle"]
    MANIFEST["Artifact manifest + integrity"]
    REVIEW["Analyst validation"]
    FINDING["Analyst-authored finding"]
    REM["Remediation + retest"]
    REPORT["Structured report"]

    AUTH --> SCOPE
    SCOPE --> MISSION
    MISSION --> OBS
    OBS --> BUNDLE
    BUNDLE --> MANIFEST
    MANIFEST --> REVIEW
    OBS --> REVIEW
    REVIEW -->|"claim supported"| FINDING
    REVIEW -->|"insufficient / expected / duplicate"| OBS
    FINDING --> REM
    FINDING --> REPORT
    REM --> REPORT
    MANIFEST --> REPORT
```

## Control points

### Authorization to scope

Targets become selectable only when their relationship to current authorization is explicit. Discovery never writes directly into approved scope.

### Scope to mission

The analyst reviews the resolved targets, exclusions, profile, stages, and safety context before approval.

### Observation to bundle

Observations are attributable to a job and target. The public architecture does not assume an observation is accurate or security-relevant.

### Bundle to manifest

Artifacts receive normalized metadata and integrity values. An integrity match establishes byte consistency, not authorization, provenance, or vulnerability status.

### Manifest to analyst review

The analyst determines relevance, sensitivity, sufficiency, and safe handling. Unsafe or unnecessary artifacts can be withheld or quarantined.

### Review to finding

Only an analyst decision creates a verified finding. The finding records the narrow claim, demonstrated impact, evidence relationship, confidence, remediation, and retest criteria.

### Finding to remediation and reporting

The same verified record supports defensive tracking and report composition. Retest evidence creates a new review event instead of replacing the original evidence.

## Trust boundary summary

| Boundary | Input | Required decision | Output |
|---|---|---|---|
| Authorization | Engagement authority | Is permission current and specific? | Approved scope context |
| Mission | Targets and profile | Is the proposed activity allowed and proportionate? | Reviewed job context |
| Evidence | Artifact and metadata | Is it intact, relevant, and safe to handle? | Reviewed evidence record |
| Validation | Lead and evidence | What can the analyst actually prove? | Disposition or finding |
| Remediation | Verified finding | Does the proposed change address the condition? | Plan and retest criteria |
| Reporting | Verified records | What should the intended audience know? | Controlled report |

## Excluded implementation detail

This diagram intentionally excludes:

- production services and endpoints;
- transport and authentication;
- worker commands and orchestration;
- storage paths and database layout;
- encryption-key handling;
- private schemas and controller configuration;
- exploit or payload logic; and
- real assessment evidence.
