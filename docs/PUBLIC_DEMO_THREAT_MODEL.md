# Arcana X Public Demo Threat Model

Arcana X is a static, fictional demonstration of an analyst workspace. Its primary safety objective is to remain useful as a product demonstration while being incapable of assessing a target.

## Security objectives

The demo must:

- render entirely from repository fixtures;
- make its fictional status visible in the interface;
- make no network requests at runtime;
- accept no target that could be scanned, contacted, resolved, or executed against;
- expose no production configuration, private infrastructure, credentials, or proprietary execution logic; and
- remain reviewable with ordinary source inspection and repeatable build checks.

## Protected assets

The publication process protects:

- the private Arcana engine and worker implementations;
- Silentium Labs infrastructure and operational configuration;
- client, vendor, researcher, and disclosure information;
- credentials, tokens, cookies, private keys, and authorization material;
- real assessment evidence and unpublished vulnerability details; and
- the public reader, who should never mistake a UI interaction for live security activity.

## Threats and controls

| Threat | Public control |
|---|---|
| A fixture contains a real target or client detail | Fixtures use only reserved domains and documentation address ranges; publication review scans for other addresses and sensitive terms. |
| A UI change introduces an outbound request | The source check rejects common network APIs and the document policy denies outbound connections. |
| A demo control appears to launch real work | Actions update local presentation state only and are labeled as simulated. |
| A contributor adds command execution | Shells, subprocesses, sockets, scanner bindings, and backend services are outside the demo boundary. |
| A screenshot leaks workstation or assessment data | Only sanitized media is accepted; image metadata and visible content require publication review. |
| Architectural documentation enables reconstruction | Documents describe responsibilities and trust boundaries, not transport, orchestration, commands, endpoints, or proprietary algorithms. |
| Security claims exceed available evidence | Findings in fixtures remain fictional and clearly distinguish lead, validation, and verified states. |

## Trust assumptions

The demo assumes a browser can render the checked-in application bundle. It does not assume a trusted network, backend, extension, credential store, or target environment because it has no need for any of them.

Third-party build dependencies are a software supply-chain consideration. They are development dependencies only; they do not convert the demo into a service. Maintainers should review dependency changes and keep the generated dependency tree out of source control.

## Explicit non-goals

The public demo does not model or document:

- how private Arcana workers execute;
- how production components communicate;
- how assessment tools are invoked or configured;
- how credentials or privileged access are managed;
- exploitation, payload delivery, persistence, stealth, or evasion; or
- real vulnerability reproduction steps.

## Review triggers

Any change involving browser APIs, fixtures, images, dependencies, build configuration, target-like strings, external links, or architectural detail requires heightened publication review. If the safety impact cannot be established from the public source, the change should not be published.
