# Assessment Lifecycle

Arcana organizes an authorized assessment as a sequence of controlled decisions rather than a collection of tool runs.

```text
scope → reconnaissance → validation → evidence → findings → remediation → reporting
```

Each stage has an entry condition, an analyst decision, and a durable output. Automation can assist with collection and organization, but it does not replace authorization or technical judgment.

## 1. Scope

**Purpose:** establish exactly what may be assessed and under which authority.

Entry conditions:

- a documented authorization reference exists;
- the assessment window and responsible parties are known;
- targets and exclusions are represented explicitly; and
- the intended assessment profile is compatible with the authorization.

Analyst decisions:

- whether each target is an exact match for the approved scope;
- whether redirects, related services, or newly observed assets remain in scope; and
- whether ambiguity requires pausing for written clarification.

Durable outputs:

- scope registry;
- authorization reference;
- explicit exclusions;
- approved assessment profile; and
- scope-change history.

## 2. Reconnaissance

**Purpose:** build an evidence-backed picture of approved external exposure.

Reconnaissance produces observations and leads. A hostname, service banner, response status, or technology indication may be useful, but none is automatically a vulnerability.

Analyst decisions:

- whether an observation belongs to an approved target;
- whether the source and timestamp are sufficient;
- whether confidence is high enough to justify validation; and
- whether further interaction is permitted and proportionate.

Durable outputs:

- asset and service observations;
- source and confidence metadata;
- normalized target relationships; and
- a validation queue.

## 3. Validation

**Purpose:** determine what an observation actually means.

Validation is deliberately separate from lead generation. The analyst tests the technical claim, considers plausible alternative explanations, and stops when additional interaction would exceed authorization or necessity.

Analyst decisions:

- whether the condition is reproducible within the approved boundary;
- whether the evidence supports the claimed security property;
- whether impact is demonstrated or merely hypothetical;
- whether the result is a duplicate, expected behavior, configuration issue, or false positive; and
- whether disclosure coordination is required.

Durable outputs:

- validation notes;
- confidence state;
- evidence references;
- disposition; and
- candidate finding language.

## 4. Evidence

**Purpose:** preserve the minimum material needed to support the analyst’s conclusion.

Evidence should be attributable to a job, target, time, and collection context. Integrity metadata helps detect accidental change; it does not by itself prove the truth of a security claim.

Analyst decisions:

- what evidence is necessary and proportionate;
- what sensitive content must be excluded, minimized, or withheld;
- whether the artifact is safe to preview or export; and
- whether integrity and provenance are sufficient for the intended report.

Durable outputs:

- per-job evidence bundle;
- artifact manifest;
- integrity values;
- classification and retention metadata; and
- analyst annotations.

## 5. Findings

**Purpose:** convert validated evidence into a defensible, actionable security statement.

A finding is analyst-authored. It should state what was observed, why it matters, what evidence supports it, and what change would reduce risk.

Analyst decisions:

- title and technical statement;
- affected approved targets;
- demonstrated impact;
- severity and confidence;
- evidence sufficiency; and
- remediation and retest criteria.

Durable outputs:

- finding record;
- evidence relationship;
- ownership and status;
- remediation guidance; and
- retest requirements.

## 6. Remediation

**Purpose:** track the defensive response rather than ending the workflow at report delivery.

Remediation records should distinguish planned work, accepted risk, compensating controls, completed changes, and items awaiting retest.

Analyst decisions:

- whether the proposed change addresses the demonstrated condition;
- whether compensating controls materially reduce exposure;
- whether the owner and target date are clear; and
- whether retest scope remains authorized.

Durable outputs:

- remediation owner;
- plan and target date;
- status history;
- retest request; and
- residual-risk note.

## 7. Reporting

**Purpose:** communicate verified results, limitations, and next actions without losing the evidence chain.

Reports should distinguish verified findings from unverified leads, describe scope and limitations, preserve evidence references, and avoid overstating attribution or impact.

Durable outputs:

- executive summary;
- scope and methodology statement;
- verified findings;
- remediation register;
- evidence appendix; and
- limitations and disclosure status.

## Stop conditions

At every stage, work stops when:

- scope is unclear or authorization cannot be confirmed;
- the next action would be disproportionate to the research need;
- sensitive data would be accessed unnecessarily;
- system stability could be affected;
- evidence suggests an emergency or active harm requiring escalation; or
- disclosure rules require coordination before further action.

The lifecycle is successful when the final answer is narrower, clearer, and better supported than the raw observations that began the assessment.
