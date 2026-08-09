# Reporting Model

Arcana reporting is structured around verified findings, evidence relationships, remediation state, and clearly stated limitations.

The goal is not to maximize report length. The goal is to make each conclusion traceable and useful to the people responsible for reducing risk.

## Report composition

A public-safe Arcana report model contains:

1. document control;
2. executive summary;
3. scope and authorization context;
4. methodology and limitations;
5. verified findings;
6. remediation register;
7. retest status;
8. evidence appendix; and
9. disclosure or handling statement.

## Document control

Useful fields include:

- report title;
- project reference;
- authorization reference;
- version;
- status;
- prepared date;
- analyst and reviewer roles;
- classification; and
- approved distribution.

The public samples use fictional project names and role labels. Real client identities, distribution lists, and assessment references must not enter this repository.

## Executive summary

The executive summary should explain:

- what was authorized and assessed;
- the most important verified risk themes;
- what was not assessed;
- the current remediation posture; and
- the decisions leadership should make next.

Avoid scanner counts that mix unverified leads with findings. Severity totals should include only records that meet the report’s stated verification threshold.

## Scope and methodology

This section should describe:

- authorization context;
- exact target categories;
- assessment window;
- selected profiles at a public-safe level;
- evidence and validation philosophy;
- material exclusions; and
- limitations that affect interpretation.

Do not reproduce private authorization documents, production commands, infrastructure diagrams, or tool-specific operational detail.

## Finding structure

Each finding should contain:

| Section | Question answered |
|---|---|
| Identifier | How is the record referenced? |
| Title | What narrow security condition was verified? |
| Severity | How serious is the demonstrated risk? |
| Confidence | How strongly does the evidence support the claim? |
| Status | Where is the item in validation or remediation? |
| Affected target | Which exact approved target is involved? |
| Observation | What was established? |
| Impact | Why does the condition matter? |
| Evidence | What supports the conclusion? |
| Remediation | What defensive objective should be achieved? |
| Retest criteria | What will demonstrate that the condition is addressed? |
| Limitations | What should the reader not infer? |

## Severity

Severity should describe demonstrated risk in the assessed context. It should not be copied uncritically from a generic scanner template.

Relevant factors may include:

- prerequisite access;
- exposure and reachability;
- affected data or operation;
- reliability of the demonstrated condition;
- available compensating controls;
- scope of impact; and
- realistic remediation urgency.

The public repository does not mandate a proprietary scoring implementation.

## Confidence

Confidence communicates evidentiary certainty separately from impact.

Public labels may include:

- **High:** the narrow claim is directly supported and independently reviewed;
- **Medium:** the evidence supports the claim with a material limitation; and
- **Low:** the observation is useful but requires additional validation.

Low-confidence observations generally belong in the review queue rather than the verified report body.

## Remediation register

The remediation register connects findings to owners and outcomes.

Useful fields:

- finding ID;
- owner;
- action summary;
- priority;
- target date;
- status;
- compensating control;
- retest state; and
- residual risk.

## Evidence appendix

An evidence appendix should reference artifacts without unnecessarily embedding sensitive raw material.

Public-safe fields include:

- artifact identifier;
- target;
- type;
- created time;
- integrity status;
- finding relationship; and
- handling classification.

Real evidence paths, screenshots, request/response content, credentials, and client data remain private.

## Export representations

Arcana concepts can be represented as:

- Markdown for reviewable prose;
- JSON for structured interchange;
- CSV for registers and tracking;
- print/PDF-ready layouts for controlled delivery; and
- evidence manifests for integrity review.

Export support does not mean every artifact is safe for every destination. Classification and distribution rules remain authoritative.

## Limitations statement

Every report should make clear that:

- results apply to the authorized scope and assessment window;
- absence of a finding is not proof of absence;
- unverified leads are not reported as confirmed vulnerabilities;
- system and configuration changes can invalidate observations; and
- conclusions should not be generalized beyond the evidence.

## Public sample boundary

Reports in `samples/reports/` are fictional demonstrations. They contain no target interaction, real evidence, client information, private correspondence, or unpublished vulnerability material.
