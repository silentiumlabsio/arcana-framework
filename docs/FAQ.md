# Frequently Asked Questions

## What is Arcana Framework?

Arcana is an evidence-first framework for authorized security assessment and vulnerability research. It connects exact scope, controlled assessment profiles, reconnaissance leads, analyst validation, evidence integrity, findings, remediation, retest, and structured reporting.

## Does the public Arcana X demo scan anything?

No. It has no backend, scanner, shell, socket, telemetry, target execution, or arbitrary URL fetching. It imports fictional fixtures at build time, uses ephemeral browser state, and applies a Content Security Policy that denies outbound connections.

## Why is the complete Arcana engine not in this repository?

The repository is the public face of a broader private Silentium Labs implementation. Publishing the production engine, worker internals, controller configuration, infrastructure, operational logic, or assessment material would create security, privacy, intellectual-property, and responsible-disclosure risk.

## Is this repository open source?

No open-source license has been selected. [`LICENSE_NOTICE.md`](../LICENSE_NOTICE.md) is authoritative. Public visibility does not grant permission to use, copy, modify, or redistribute the repository beyond applicable law or separate written permission.

## What is Arcana's relationship to CISA?

Silentium Labs has conducted research submitted and coordinated through CISA's VINCE platform. Arcana supported the assessment and evidence workflow used during security research. This does not mean CISA endorsed, certified, approved, or developed Arcana, and Arcana is not a CISA tool.

## Did Arcana discover a particular CVE?

This repository makes no such claim. A specific attribution would require documentary evidence and explicit publication authorization. Arcana's public role is described as supporting scope, assessment, evidence, validation, remediation, and reporting workflows.

## Does a verified artifact prove a finding?

No. An integrity check can show that artifact bytes match a recorded hash. It does not establish source accuracy, applicability, impact, severity, or the truth of a security claim. Those conclusions require analyst review.

## Which targets may appear in examples?

Public examples use `example.com`, its subdomains, and the documentation address ranges `192.0.2.0/24`, `198.51.100.0/24`, and `203.0.113.0/24`.

## Can I add networking to the public demo?

Not within this repository's safety boundary. The public demo must remain fixture-only and incapable of interacting with targets. Contributions should improve the analyst experience, accessibility, documentation, validation controls, or fictional workflows without adding execution capability.

## How should I report a security concern?

Do not post sensitive details in a public issue, pull request, discussion, or sample. Follow [`SECURITY.md`](../SECURITY.md) to establish a private contact path first.

## Where should a new reader begin?

Start with the [repository README](../README.md), then read the [assessment lifecycle](ASSESSMENT_LIFECYCLE.md), [evidence model](EVIDENCE_MODEL.md), [public architecture](ARCHITECTURE.md), and [publication boundary](PUBLICATION_BOUNDARY.md). The complete public documentation map is in [`docs/README.md`](README.md).
