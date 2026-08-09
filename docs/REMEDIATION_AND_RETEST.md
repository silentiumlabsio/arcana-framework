# Remediation and Retest

Arcana’s workflow continues after a finding is delivered. Remediation and retest connect the original technical claim to a measurable defensive outcome.

## Remediation record

A useful remediation record includes:

| Field | Purpose |
|---|---|
| Finding ID | Maintains the relationship to the verified condition |
| Owner | Identifies the team responsible for the change |
| Proposed action | States the defensive change in concrete terms |
| Target date | Makes progress reviewable |
| Compensating control | Records interim risk reduction |
| Status | Separates planned, in progress, ready for retest, and complete work |
| Residual risk | Explains what remains after the proposed change |
| Retest criteria | Defines what evidence will demonstrate success |

## Writing remediation guidance

Good remediation guidance is:

- tied to the demonstrated condition;
- specific enough to be implemented;
- flexible enough to respect the owner’s architecture;
- prioritized by risk reduction;
- clear about compensating controls; and
- testable after completion.

Avoid prescribing a product, version, or architecture when the evidence only supports a control objective.

## Retest preparation

Before retesting:

1. confirm the authorization remains current;
2. confirm the exact targets and expected change;
3. preserve the original finding and evidence;
4. define the minimum interaction needed to verify the control; and
5. record any changed assumptions or limitations.

## Retest outcomes

### Remediated

The original condition is no longer observable and the intended control is supported by new evidence.

### Partially remediated

Exposure is reduced, but the original risk is not fully addressed. Document the remaining condition and residual risk.

### Not remediated

The original condition remains observable. Return the finding to remediation with new evidence and a concise explanation.

### Unable to verify

Authorization, availability, environment changes, or insufficient access prevent a defensible conclusion. Do not treat inability to reproduce as proof of remediation.

## Evidence handling

Retest artifacts should:

- use a new timestamp and job or review identifier;
- reference the original finding;
- preserve their own integrity values;
- distinguish changed and unchanged observations; and
- avoid overwriting the original evidence bundle.

## Closure statement

A closure statement should identify the disposition, evidence date, reviewer, residual risk, and any follow-up monitoring expected. It should not claim broader security assurance than the retest established.
