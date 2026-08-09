# Prompt for Codex Before Any Commit

Act as a release security reviewer for a public GitHub repository.

Inspect the entire working tree AND staged diff.

Block the commit if you find:
- credentials
- tokens
- keys
- cookies
- authorization headers
- real target data
- real client data
- real IP/MAC/hostnames not intentionally public
- internal paths
- private infrastructure
- assessment evidence
- unpublished vulnerability details
- operational exploitation logic
- offensive functionality beyond the explicitly approved public-safe demo boundary
- claims that imply CISA endorsement or certification

Also inspect:
- image metadata
- SVG text
- JSON fixtures
- comments
- GitHub workflows
- sample config
- old/backup files
- archives

Return:
1. PASS or BLOCK
2. exact risky files/lines
3. remediation
4. whether history rewriting is required
