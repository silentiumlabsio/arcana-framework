# Trust Boundaries

This document identifies conceptual Arcana trust boundaries. It intentionally omits production topology, protocols, endpoints, identities, credentials, and component implementation.

```mermaid
flowchart LR
    analyst["Authorized analyst"]
    workspace["Analyst workspace"]
    policy["Authorization, scope, and mission policy"]
    execution["Restricted private execution boundary"]
    evidence["Evidence intake and integrity records"]
    review["Analyst validation and finding authorship"]
    reporting["Remediation and reporting"]

    analyst --> workspace
    workspace --> policy
    policy -->|"eligible work only"| execution
    execution -->|"attributable artifacts"| evidence
    evidence --> review
    analyst --> review
    review --> reporting
```

## Boundary A: analyst to workspace

The workspace presents current state and captures analyst decisions. An interface action is not itself proof of authorization. Identity, role, session, and approval enforcement belong to the private deployment and are not represented by the static demo.

## Boundary B: workspace to policy

Mission intent becomes eligible work only after it is associated with an authorization record, exact scope, exclusions, a controlled profile, and stop conditions. Free-form text must not override those controls.

## Boundary C: policy to restricted execution

This is the central public/private boundary. Public documentation describes the contract: eligible work enters; bounded status and artifacts leave. Private implementation details remain unpublished.

## Boundary D: execution to evidence intake

Artifacts crossing this boundary require provenance and integrity metadata. Intake does not automatically establish security impact, severity, or exploitability.

## Boundary E: evidence to analyst finding

The analyst decides whether the evidence supports a precise, reproducible claim. Conflicting or incomplete evidence remains visible as a lead or validation task rather than being promoted automatically.

## Boundary F: verified finding to reporting

Only findings at an appropriate review state should enter formal reporting. Reports retain evidence references, limitations, ownership, remediation status, and retest history.

## Public demo mapping

Arcana X demonstrates the workspace, policy vocabulary, evidence review, finding, and reporting concepts using static fixtures. It does not cross into a real execution boundary. Buttons that appear to change mission state change presentation state only.
