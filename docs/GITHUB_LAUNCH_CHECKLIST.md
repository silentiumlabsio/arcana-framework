# GitHub Launch Checklist

## Repository
- [ ] Name: Arcana Framework
- [ ] Slug: arcana-framework
- [ ] Description is accurate
- [ ] Topics added
- [ ] License decision made
- [ ] SECURITY.md present
- [ ] responsible-use policy present

## Secret / privacy review
- [ ] Gitleaks clean
- [ ] TruffleHog clean
- [ ] no `.env`
- [ ] no Git history secrets
- [ ] no real IP addresses
- [ ] no MAC addresses
- [ ] no usernames
- [ ] no internal hostnames
- [ ] no private filesystem paths
- [ ] no auth headers/cookies/tokens
- [ ] no client names
- [ ] no raw third-party evidence
- [ ] no unpublished vulnerabilities

## Screenshot review
- [ ] fake/reserved targets only
- [ ] no system clock/location leak if undesirable
- [ ] no browser bookmarks
- [ ] no terminal username
- [ ] no home directory path
- [ ] no SSH details
- [ ] no API keys
- [ ] metadata stripped

## Claims review
- [ ] no claim of CISA endorsement
- [ ] no unsupported CVE attribution
- [ ] no claim Arcana automatically discovered something without evidence
- [ ] coordinated disclosure wording reviewed

## Quality
- [ ] README visual hierarchy
- [ ] screenshots load
- [ ] architecture diagram readable
- [ ] demo clearly labeled
- [ ] links work
- [ ] mobile GitHub rendering checked
