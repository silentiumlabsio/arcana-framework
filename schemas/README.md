# Public Data Contracts

These JSON Schemas document a small, public-safe subset of Arcana's assessment, evidence, finding, and report vocabulary. They are educational interchange examples, not exports of the private engine's production storage model.

## Schemas

- [`assessment.schema.json`](assessment.schema.json) — authorization, scope, profile, and lifecycle context.
- [`evidence-manifest.schema.json`](evidence-manifest.schema.json) — artifact provenance and integrity records.
- [`finding.schema.json`](finding.schema.json) — analyst-authored finding and remediation state.
- [`report.schema.json`](report.schema.json) — report control, scope, findings, limitations, and retest summary.

## Design rules

- Every public example is explicitly classified as fictional demo data.
- Targets are limited to reserved domains and documentation address ranges.
- An observation is not represented as a verified finding without analyst state.
- Evidence references carry provenance and integrity metadata.
- Severity and confidence are separate.
- Remediation and retest remain connected to the finding.

These schemas intentionally omit credentials, operator identities, production infrastructure, worker configuration, command construction, transport, proprietary policy evaluation, and operational exploitation detail.
