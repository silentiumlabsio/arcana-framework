# Scope Controls

Exact scope is Arcana’s first safety boundary. A system observed during authorized work is not automatically a system the analyst is permitted to assess.

## Scope principles

1. **Authorization precedes execution.** A target must be connected to a current authorization record before assessment activity begins.
2. **Exact targets beat assumptions.** Related domains, neighboring addresses, shared infrastructure, and redirects require their own scope decision.
3. **Exclusions take precedence.** An explicit exclusion remains blocked even when another rule could appear to include it.
4. **Discovery does not grant permission.** Newly observed assets become review items, not automatic targets.
5. **Ambiguity pauses work.** The correct response to unclear scope is clarification, not technical inference.
6. **Scope changes are auditable.** Additions, removals, and exceptions should preserve who approved the change and when it became effective.

## Public target model

The public documentation uses four target categories:

| Category | Example | Scope behavior |
|---|---|---|
| Domain | `example.com` | Matches the registered domain only unless subdomains are separately authorized |
| Hostname | `portal.example.com` | Matches the exact hostname |
| Address | `203.0.113.10` | Matches the exact documentation address |
| CIDR | `203.0.113.0/24` | Represents an explicitly approved documentation range |

URLs may be recorded to preserve application context, but authorization should still identify the underlying approved hostname and any route-specific restriction.

## Scope states

### Proposed

The target has been requested but is not available to an assessment profile.

### Approved

The target is connected to a current authorization reference and may be selected by compatible profiles.

### Blocked

The target is explicitly excluded or denied by policy. Blocking should override broader inclusion rules.

### Expired

The authorization window or approval has ended. Historical evidence remains attributable, but no new work should be scheduled.

### Pending clarification

The target relationship or intended activity is ambiguous. Work remains paused until the authorization record is updated.

## Matching expectations

Public-safe matching expectations include:

- normalize case where the target type permits it;
- distinguish hostnames from registrable domains;
- preserve URL routes without treating redirects as authorization;
- distinguish individual addresses from ranges;
- apply exclusions before profile selection;
- reject malformed or ambiguous target expressions; and
- show the analyst the final resolved target set before approval.

This repository documents those expectations without publishing private controller matching code.

## Redirects and related infrastructure

A response that references another hostname does not expand scope. The new hostname should be:

1. recorded as an observation;
2. compared with the approved registry;
3. marked blocked or pending when it has no exact approval; and
4. raised for authorization clarification when it is relevant to the assessment goal.

The same rule applies to shared hosting, content-delivery infrastructure, third-party identity providers, and externally managed services.

## Exclusions

Exclusions should be as precise as inclusions and may describe:

- specific targets;
- target categories;
- routes or application functions;
- time windows;
- interaction types;
- data classes; or
- systems owned by a third party.

An exclusion should be visible during mission review and preserved in the audit trail.

## Scope change record

Each change should identify:

- change identifier;
- authorization reference;
- requested change;
- approving party;
- effective time;
- reason;
- targets affected; and
- missions that require re-review.

Missions approved before a material scope change should not silently inherit the new scope.

## Demo behavior

Arcana X uses a locked fictional registry. It provides no target entry capable of initiating activity. Approved and blocked states demonstrate the analyst experience only; no scope item is sent to a backend or worker.
