# Maintainer Publication Workflow

Every public Arcana commit crosses a security boundary. This workflow turns the review in [`CODEX_SECURITY_REVIEW_PROMPT.md`](CODEX_SECURITY_REVIEW_PROMPT.md) into a repeatable maintainer gate.

## 1. Classify the proposed change

Identify whether the change is green, yellow, or red under [`PUBLICATION_BOUNDARY.md`](PUBLICATION_BOUNDARY.md).

- Green material can proceed through normal review.
- Yellow material requires explicit manual publication review.
- Red material does not enter the public working tree, staging area, commit, issue, pull request, or release artifact.

When a change mixes classifications, treat the entire change as the most restrictive classification until it is separated and reviewed.

## 2. Confirm source and authority

Establish where every research statement, screenshot, sample, and data point came from and whether public use is authorized. Existing public availability does not automatically establish that Silentium Labs may republish an artifact or attribute a result.

## 3. Minimize the change

Remove details that do not serve the public explanation. Replace target-like values with reserved examples. Rewrite implementation detail as a responsibility, contract, lifecycle, or trust boundary. Never sanitize exploit or credential material into a public sample; omit it entirely.

## 4. Inspect the working tree and staged snapshot

Review both the entire proposed public tree and the exact staged diff. Include hidden files, generated configuration, fixtures, comments, lockfiles, archives, backups, and files that appear deleted.

Check for:

- credentials, tokens, keys, cookies, headers, and secret-like values;
- real domains, addresses, device identifiers, usernames, and paths;
- client, patient, operational, vendor, or disclosure information;
- production infrastructure and private Arcana implementation detail;
- offensive logic or instructions outside the approved public boundary;
- unsupported research, CISA, certification, endorsement, or CVE claims; and
- a license change or implied permission not approved by Silentium Labs.

## 5. Run automated checks

Use at least two independent secret scanners when available. Run repository-specific target checks, JSON parsing, evidence-hash verification, link checks, and the Arcana X demo check suite as applicable.

Automated scanners supplement human review. A clean scan does not make private or unsafe material publishable.

## 6. Review media separately

Inspect every image at readable resolution. Check visible targets, browser chrome, clocks, tabs, notifications, usernames, paths, terminals, bookmarks, system trays, and background windows. Inspect and strip metadata, thumbnails, comments, and embedded profiles that reveal unnecessary information.

## 7. Review Git history

Before pushing, scan the branch history and compare it with the public base. If a secret or private artifact ever entered a commit, deleting it in a later commit is insufficient. Stop publication, rotate affected credentials when relevant, and rewrite the unpublished branch history.

## 8. Record the outcome

The commit proceeds only after a clear `PASS`. A blocked review should identify the exact file and reason, remediate the issue, and rerun the entire gate before committing.

Pull requests should summarize:

- what changed and why it is public-safe;
- which automated and manual checks passed;
- which files or claims need heightened reviewer attention; and
- whether any history rewrite was required.

## Stop conditions

Do not commit or push when provenance, authorization, target status, disclosure status, licensing, or safety is uncertain. Safety comes before completeness.
