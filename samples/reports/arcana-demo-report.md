# Arcana Framework — Fictional External Baseline

> **FICTIONAL DEMO REPORT — NO NETWORK ACTIVITY**

| Field | Value |
|---|---|
| Project | Northstar External Baseline (fictional) |
| Authorization | `LAB-DEMO-2026-001` |
| Assessment profile | Full Authorized External Baseline |
| Approved targets | `example.com`, `portal.example.com`, `203.0.113.0/24` |
| Report status | Analyst reviewed |

## Executive summary

The fictional assessment workflow contains two verified findings and one item awaiting analyst review. The primary remediation theme is reducing unnecessary exposure of administrative surfaces and response metadata.

Automated observations were treated as leads. Only entries linked to sufficient fictional evidence and explicitly reviewed by the analyst are represented as verified findings.

## Finding ARC-DEMO-001

### Administrative interface exposed to the public internet

**Severity:** Medium<br>
**Status:** Verified<br>
**Target:** `portal.example.com`

#### Observation

A fictional administrative authentication surface is represented as reachable from an untrusted network boundary.

#### Impact

Public reachability increases attack surface and exposes an authentication control to untrusted sources. This report does not claim authentication was bypassed or exploitation occurred.

#### Evidence

- `fictional-evidence/http-response-headers.txt`
- Integrity status: verified against the local fixture manifest

#### Remediation

Restrict administrative access to approved management networks, enforce phishing-resistant MFA, monitor authentication activity, and confirm the interface is absent from public exposure after remediation.

#### Retest criteria

From an untrusted test point within written authorization, the administrative route should not be reachable. Approved management access should continue to function.

## Finding ARC-DEMO-002

### HTTP response discloses unnecessary server metadata

**Severity:** Low<br>
**Status:** Verified<br>
**Target:** `example.com`

#### Observation

A fictional response includes a server-identifying header that is not required for application behavior.

#### Impact

Unnecessary metadata can make service fingerprinting easier. No direct compromise is demonstrated.

#### Remediation

Configure the edge or application server to remove unnecessary identifying response headers and verify the behavior across representative routes.

## Scope and limitations

This is a product demonstration assembled entirely from static fictional fixtures. No reconnaissance, requests, scanning, exploitation, or target interaction was performed.
