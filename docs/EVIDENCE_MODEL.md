# Evidence Model

Arcana treats evidence as a structured relationship between an authorized job, an exact target, an artifact, and an analyst decision.

Evidence integrity supports reviewability. It does not transform an observation into a finding and does not prove that a collection method or analyst interpretation was correct.

## Evidence goals

The evidence model is designed to answer:

1. What assessment context produced this artifact?
2. Which approved target does it describe?
3. When was it created or observed?
4. What type of artifact is it?
5. Has the stored artifact changed?
6. How may it be previewed, retained, or exported?
7. Which analyst decision or finding references it?

## Public artifact model

| Field | Purpose |
|---|---|
| Artifact ID | Stable identifier within the evidence bundle |
| Job ID | Connects evidence to an approved mission execution or fixture event |
| Authorization reference | Preserves the authority under which collection occurred |
| Target | Exact approved target represented by the artifact |
| Artifact name | Human-readable file or record name |
| Media type | Describes the stored representation |
| Evidence type | DNS, HTTP, TLS, service, screenshot, analyst note, or report material |
| Created time | Records when the artifact entered the bundle |
| Source class | Static fixture, permitted passive source, controlled collection, or analyst-authored |
| Integrity algorithm | Identifies the digest method used |
| Integrity value | Detects accidental or unauthorized artifact change |
| Classification | Public demo, assessment-confidential, restricted, or another handling class |
| Preview policy | States whether safe preview is permitted |
| Retention state | Active, held, expired, or scheduled for disposal |

The public demo uses SHA-256 values and static fictional artifacts. The private platform may contain additional controls that are intentionally not described here.

## Evidence bundle

A bundle groups artifacts that share an assessment context.

Public bundle metadata may include:

- bundle identifier;
- project and job reference;
- authorization reference;
- approved target set;
- profile name and version;
- created and sealed times;
- artifact count;
- bundle classification;
- manifest integrity state; and
- analyst review status.

The public model does not document production storage paths, database structure, transport, encryption-key handling, or internal service endpoints.

## Artifact lifecycle

```mermaid
stateDiagram-v2
    [*] --> Created
    Created --> Indexed
    Indexed --> IntegrityVerified
    IntegrityVerified --> AnalystReviewed
    AnalystReviewed --> Linked
    Linked --> Retained
    Retained --> Disposed: retention policy
    IntegrityVerified --> Quarantined: mismatch / unsafe content
    AnalystReviewed --> Withheld: sensitive / unnecessary
```

### Created

The artifact is represented within an authorized job or analyst event.

### Indexed

Metadata is normalized so the artifact can be reviewed by job, target, type, and time.

### Integrity verified

The current bytes match the recorded digest. A mismatch requires investigation; it should never be silently recalculated and accepted.

### Analyst reviewed

An analyst determines relevance, sensitivity, evidentiary value, and safe handling.

### Linked

The artifact is referenced by a validation note, finding, remediation record, or report section.

### Retained, withheld, quarantined, or disposed

The artifact follows its handling and retention policy without erasing the audit reason for the state change.

## Integrity semantics

An integrity match means:

- the reviewed bytes match the recorded digest; and
- accidental change can be detected with reasonable assurance.

An integrity match does **not** mean:

- the target was authorized;
- the collection was technically correct;
- the artifact came from the claimed source;
- the analyst interpretation is correct;
- the condition is a vulnerability; or
- the evidence is safe to publish.

Authorization, provenance, technical interpretation, and publication status require separate controls.

## Evidence minimization

Collect and retain only what is necessary to support the authorized security question.

Minimization practices include:

- avoid accessing content when metadata proves the condition;
- redact or withhold personal and operational data;
- prefer narrow artifacts over broad exports;
- separate analyst notes from raw material;
- classify screenshots before export;
- avoid duplicate sensitive artifacts; and
- document why exceptional retention is necessary.

## Safe preview

A safe preview should:

- render a supported local artifact without executing it;
- avoid external resource loading;
- display classification and target context;
- show integrity state;
- truncate or redact sensitive fields;
- avoid active content; and
- preserve the original artifact unchanged.

The Arcana X public demo previews hard-coded fictional strings only.

## Finding relationship

Evidence supports a finding through an analyst-authored relationship. The relationship can identify:

- what claim the artifact supports;
- which portion of the artifact is relevant;
- the analyst who linked it;
- link time;
- confidence; and
- any limitation or alternative interpretation.

One artifact may support several observations, and one finding may require several artifacts. Neither relationship should imply automatic verification.

## Retest evidence

Retest evidence belongs to a new review event. It references the original finding while preserving a distinct timestamp, digest, collection context, and analyst decision.

Original evidence should not be overwritten to make a remediation record appear current.

## Publication rule

Real evidence is private by default. Public samples must be fictional or separately approved, stripped of metadata, visually inspected, and reviewed against the publication boundary.
