# Finding Lifecycle

Arcana treats a finding as a controlled analyst record with an explicit state. This keeps raw observations, verification decisions, remediation, and retest from being collapsed into a single alert status.

```mermaid
stateDiagram-v2
    [*] --> NeedsReview
    NeedsReview --> Validating
    Validating --> NeedsReview: insufficient evidence
    Validating --> Verified: claim supported
    Validating --> Closed: false positive / accepted disposition
    Verified --> Remediation
    Remediation --> Retest
    Retest --> Remediation: condition persists
    Retest --> Closed: fix confirmed
    Closed --> Retest: authorized regression review
```

## Needs Review

An observation may be technically interesting but has not yet been evaluated as a security finding.

Minimum record:

- approved target;
- observation source;
- collection time;
- initial confidence; and
- reason for review.

Not allowed at this stage:

- presenting the item as verified;
- assigning impact solely from a scanner template; or
- including the item in verified severity totals.

## Validating

An analyst is actively evaluating the technical claim within authorization and safety limits.

Expected work products:

- validation hypothesis;
- alternative explanations considered;
- minimum necessary evidence;
- analyst notes; and
- a clear stop condition.

Possible exits:

- return to **Needs Review** when more context is required;
- advance to **Verified** when the claim is supported; or
- move to **Closed** with a disposition such as false positive, expected behavior, duplicate, or out of scope.

## Verified

The analyst can state and support the security condition.

Minimum quality bar:

- exact affected target;
- concise technical statement;
- demonstrated or carefully bounded impact;
- evidence relationship;
- analyst confidence;
- severity rationale;
- actionable remediation; and
- retest criteria.

Verification does not imply exploitation occurred. The finding should say only what the evidence proves.

## Remediation

The responsible owner is planning or implementing a defensive change.

Useful fields:

- owner;
- remediation plan;
- target date;
- compensating controls;
- accepted-risk rationale, when applicable; and
- status updates.

## Retest

The change is ready for independent verification under a current authorization.

A retest should answer:

- Is the original condition still present?
- Does the evidence demonstrate the intended control now works?
- Did the change introduce an observable regression?
- Is residual risk clearly documented?

Retest evidence belongs to a new job or review event and should not overwrite the original evidence record.

## Closed

The record has a documented final disposition.

Common closure reasons:

- remediation verified;
- risk formally accepted;
- duplicate consolidated into a canonical finding;
- expected behavior confirmed;
- false positive established; or
- target removed from authorized scope.

Closure should preserve the reasoning, evidence references, and status history.

## Severity and confidence are different

Severity describes demonstrated risk. Confidence describes how strongly the available evidence supports the claim.

A high-confidence low-severity finding and a medium-confidence high-impact lead are different review problems. Arcana keeps those dimensions separate so uncertainty is visible rather than hidden inside a single score.

## Authoring rule

> Write the narrowest finding that fully explains the demonstrated condition.

Avoid claims about compromise, data access, authentication bypass, or operational impact unless the evidence and authorization support those exact statements.
