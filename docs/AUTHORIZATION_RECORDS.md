# Authorization Records

An authorization record explains why a security assessment may occur. Arcana associates assessment work with that record so scope and activity can be reviewed together.

## Minimum public model

| Field | Purpose |
|---|---|
| Reference | Stable identifier for the authorization |
| Status | Proposed, current, suspended, expired, or revoked |
| Authorizing party | Role or organization granting permission |
| Assessment owner | Party responsible for conducting the work |
| Effective window | When the authorized activity may occur |
| Approved targets | Exact target records covered by the authorization |
| Exclusions | Systems, activity, routes, or data classes explicitly withheld |
| Approved profiles | Categories of assessment activity permitted |
| Escalation contact | Authorized route for scope or safety questions |
| Change history | Approvals that modified the record |

The public repository uses fictional references such as `LAB-DEMO-2026-001`. It contains no real authorization documents, signatures, contacts, or client terms.

## Status behavior

### Proposed

The record is being prepared. No mission should be approved from proposed authorization alone.

### Current

The record is effective, targets are explicit, and compatible profiles may be reviewed.

### Suspended

New activity is paused while a safety, contractual, operational, or disclosure question is resolved.

### Expired

The effective window ended. Evidence and findings remain part of the historical record, but new work requires renewed authorization.

### Revoked

Permission was withdrawn. Pending work stops, and any required data-handling or notification process should be followed.

## Mission binding

A mission review should show:

- authorization reference and current status;
- selected exact targets;
- explicit exclusions relevant to those targets;
- selected profile and stages;
- assessment window;
- safety classification; and
- analyst approval event.

The binding should be immutable for the approved mission. A later authorization change creates a new review decision rather than rewriting the original approval.

## Data minimization

Authorization records may contain sensitive contractual or personal information. A public-facing representation should retain only what is required to explain control state.

Do not publish:

- signatures;
- private contact information;
- client names or identifiers;
- contract language;
- internal ticket links;
- private infrastructure detail; or
- correspondence used to clarify scope.

## Emergency and disclosure considerations

An authorization record may identify escalation routes for suspected active harm, sensitive-data exposure, service instability, or coordinated disclosure. Those routes remain private; the public architecture documents only that an escalation decision exists.

## Audit questions

An assessor should be able to answer:

1. What authorized this activity?
2. Was the authorization current at the time?
3. Was this exact target included?
4. Was the selected profile compatible with the authorization?
5. What exclusions applied?
6. Who approved a material scope change?
7. When did activity stop or resume?

If those questions cannot be answered, the assessment record is incomplete.
