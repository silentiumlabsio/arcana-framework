# Contributing to Arcana Framework

Arcana’s public repository welcomes contributions that improve documentation, interface quality, evidence handling, safe reporting, accessibility, testing, and defensive workflow design.

## Before opening a change

1. Read [RESPONSIBLE_USE.md](RESPONSIBLE_USE.md).
2. Read [docs/PUBLICATION_BOUNDARY.md](docs/PUBLICATION_BOUNDARY.md).
3. Keep all examples fictional and limited to reserved domains and documentation address ranges.
4. Run the demo checks from [demo/README.md](demo/README.md) if interface code changes.
5. Perform the review in [docs/CODEX_SECURITY_REVIEW_PROMPT.md](docs/CODEX_SECURITY_REVIEW_PROMPT.md).

## Good public contributions

- clearer architecture and workflow documentation;
- accessible Arcana X interface improvements;
- fixture-only demo states and test coverage;
- fictional reporting and remediation examples;
- evidence-integrity and auditability improvements; and
- public-safe defensive research context.

## Prohibited content

Do not submit:

- exploit chains, payloads, credential attacks, stealth, or evasion logic;
- arbitrary target execution, scanners, shells, sockets, or user-controlled URL fetching;
- secrets, credentials, cookies, keys, tokens, or private configuration;
- real targets, client data, assessment evidence, or third-party confidential information;
- private infrastructure, controller/worker internals, or operational access details;
- unpublished vulnerability details or private disclosure correspondence; or
- claims of CISA endorsement, certification, approval, or unsupported CVE attribution.

## Pull request expectations

Explain the public value of the change, list the safety checks performed, and call out any content that needs manual publication review. Changes can be declined or edited when the publication boundary is uncertain.

No contribution changes the repository’s licensing status. See [LICENSE_NOTICE.md](LICENSE_NOTICE.md).
