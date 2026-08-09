# Glossary

## Assessment

A bounded body of authorized security work associated with a defined purpose, scope, time window, profile, and reporting context.

## Authorization record

The reference that establishes who approved the work, when it may occur, what is included, what is excluded, and how exceptions are handled. A record does not expand permission beyond its exact terms.

## Scope registry

The exact set of approved target references and exclusions against which mission eligibility is evaluated.

## Assessment profile

A reviewed policy description of permitted assessment stages, interaction level, limits, evidence expectations, and stop conditions. Public profiles describe intent, not private command construction.

## Mission

An analyst-composed unit of work that binds authorized scope to a controlled profile and lifecycle. The Arcana X demo represents missions as local UI state only.

## Stage

A bounded phase within a mission, such as scope preflight, reconnaissance normalization, analyst validation, or evidence sealing.

## Lead

An automated or manual signal that may deserve review. A lead is not yet a finding.

## Observation

A statement describing what an artifact or analyst directly recorded, kept separate from inferred impact or a broader security claim.

## Evidence artifact

A discrete, attributable record used during analysis, such as normalized metadata, a response excerpt, or an analyst note. Public artifacts in this repository are fictional.

## Evidence bundle

A collection of related artifacts with shared assessment and collection context.

## Evidence manifest

The inventory that records artifact identifiers, paths, target references, collection times, media types, hashes, handling labels, and finding relationships.

## Integrity record

Metadata used to detect whether artifact bytes changed after hashing. Integrity does not prove that the original observation is accurate or that a security finding is valid.

## Finding

An analyst-authored security claim supported by sufficient evidence and accompanied by applicability, impact, severity, confidence, limitations, and remediation.

## Severity

The analyst's assessment of demonstrated risk and impact. Severity is distinct from confidence.

## Confidence

The analyst's assessment of how strongly the available evidence supports the finding. High confidence does not automatically imply high severity.

## Remediation

The planned or completed action intended to reduce the demonstrated risk, with ownership and status tracked beyond report delivery.

## Retest

A separately authorized review of whether the relevant control changed and whether the original finding can be considered resolved, failed, or inconclusive.

## Arcana X

Arcana's analyst operations surface for scope, missions, reconnaissance, services, findings, evidence, reports, and activity. The public Arcana X implementation is a static, non-networked demonstration.

## Publication boundary

The control separating public product concepts and fictional examples from private implementation, infrastructure, evidence, disclosure material, and operational security capability.
