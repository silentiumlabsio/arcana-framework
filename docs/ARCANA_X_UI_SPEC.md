# Arcana X — UI Specification

Arcana X should look like a real analyst workstation, not a cyberpunk movie prop.

## Visual language

- near-black graphite background
- muted red / crimson Arcana accent
- very limited glow
- dense but readable analyst information
- monospaced data only where appropriate
- standard sans-serif for interface labels
- thin 1px borders
- cards are rectangular with subtle radius
- no giant neon icons
- no meaningless hacker code rain
- no skulls
- no fake world maps unless data requires one
- no random hex strings as decoration

## Main navigation

- Overview
- Scope
- Missions
- Recon
- Services
- Findings
- Evidence
- Reports
- Activity
- Settings

## Overview

Header:
`ARCANA X / Authorized Assessment Console`

Show:
- active project
- approved targets
- queued/running/completed jobs
- verified findings
- open remediation
- evidence integrity status
- worker status

## Scope view

- exact target entry
- authorization reference
- status per target
- target type
- added date
- approved / blocked state

## Mission Builder

Profile cards:
- Full Authorized External Baseline
- Authorized Web Baseline
- External Infrastructure Baseline
- Passive Reconnaissance
- ICS Safe Baseline
- Worker Health

Show stage count, target count, execution mode, review screen.

## Recon

Tables:
- hostname
- address
- DNS state
- HTTP state
- TLS
- technology
- source
- confidence
- validation state

## Findings

Columns:
- severity
- status
- title
- target
- evidence
- confidence
- owner
- updated

Statuses:
- Needs Review
- Validating
- Verified
- Remediation
- Retest
- Closed

## Evidence

- job id
- target
- artifact
- type
- SHA-256 status
- created
- safe preview button

## Reports

- project
- verified findings
- severity distribution
- report status
- export actions
