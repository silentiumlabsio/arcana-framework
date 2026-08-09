# Internet-Exposed Automatic Tank Gauge Systems

## Context

Automatic tank gauge systems support inventory and operational monitoring in fuel environments. Internet exposure can create risk when management interfaces or telemetry are reachable outside their intended administrative boundary.

## Disclosure path

Silentium Labs has conducted research submitted and coordinated through CISA’s VINCE platform. One workflow involving Veeder-Root / automatic tank gauge exposure was associated with VINCE case **VU#188575**.

This statement describes the coordination path only. It does not imply CISA endorsement, certification, or approval of Arcana or Silentium Labs.

## Public-safe observation

The research documented instances where internet-exposed systems presented operational telemetry or internal device information without intended authentication. This summary intentionally withholds targets, request details, response artifacts, affected-party information, and reproduction procedures.

## Validation philosophy

Validation was bounded to the minimum evidence necessary to establish exposure. The workflow emphasized exact scope, non-destructive review, evidence preservation, and avoidance of changes to system state.

## Defensive impact

Unintended exposure can reveal operational context and increase the attack surface of systems connected to physical operations.

## Remediation themes

- Remove direct internet exposure where it is not operationally required.
- Restrict management access through approved network controls.
- Require strong authentication and monitor administrative access.
- Review device and gateway configuration against current vendor guidance.
- Maintain an inventory of internet-reachable operational technology.

## Arcana’s role

Arcana supported the assessment and evidence workflow used during security research, including scope control, evidence organization, analyst validation, and report preparation. No claim is made here that Arcana independently discovered a specific CVE.

## Withheld material

Real addresses, device identifiers, operational telemetry, credentials, vendor correspondence, VINCE messages, raw evidence, and unpublished technical details remain private.
