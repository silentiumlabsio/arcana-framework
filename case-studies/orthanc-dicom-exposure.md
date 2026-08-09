# Internet-Exposed Orthanc / DICOM Systems

## Context

Orthanc and DICOM services are used in healthcare imaging workflows. Internet exposure deserves careful handling because unnecessary interaction may risk access to sensitive clinical or operational data.

## Disclosure path

Silentium Labs has conducted research submitted and coordinated through CISA’s VINCE platform, including research involving Orthanc / DICOM healthcare systems.

This statement describes the coordination path only. It does not imply CISA endorsement, certification, or approval of Arcana or Silentium Labs.

## Public-safe observation

Research evaluated service exposure and version evidence while deliberately avoiding unnecessary access to patient records or operational content. This summary contains no affected endpoints, patient data, credentials, private correspondence, or reproduction instructions.

## Validation philosophy

The research prioritized passive or minimally interactive evidence, stopped before accessing sensitive content, and separated service-identification leads from analyst-verified conclusions.

## Defensive impact

Unintended exposure of medical-imaging services can expand attack surface and create paths toward systems that handle sensitive healthcare data.

## Remediation themes

- Keep DICOM and administrative services off the public internet unless explicitly required.
- Enforce network allowlists, segmentation, and strong authentication.
- Maintain supported versions and apply vendor security guidance.
- Monitor external exposure and investigate configuration drift.
- Treat any suspected data exposure through the appropriate privacy and incident-response process.

## Arcana’s role

Arcana supported the assessment and evidence workflow used during security research, including scope control, service-evidence organization, analyst review, and reporting. No claim is made here that Arcana independently discovered a specific CVE.

## Withheld material

Real endpoints, service responses, patient or operational data, authentication material, vendor correspondence, VINCE messages, raw evidence, and unpublished technical details remain private.
