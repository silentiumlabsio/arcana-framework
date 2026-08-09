# Assessment Profiles

Assessment profiles make intended activity reviewable before a mission begins. They describe categories of work, safety expectations, and analyst checkpoints without publishing private commands or worker implementation.

## Profile contract

A public profile description should identify:

- purpose;
- compatible target types;
- high-level stages;
- interaction class;
- required authorization;
- exclusions and stop conditions;
- evidence expected; and
- analyst review points.

A profile is not permission. It can only operate within the exact targets and activity authorized for the mission.

## Full Authorized External Baseline

**Purpose:** provide a conservative view of approved external exposure and create an analyst validation queue.

Public stages:

1. scope preflight;
2. passive reconnaissance;
3. DNS posture;
4. HTTP and TLS posture;
5. service baseline;
6. evidence seal; and
7. analyst review.

Expected outputs include normalized asset observations, service posture, evidence references, and leads awaiting validation.

## Authorized Web Baseline

**Purpose:** document the externally visible posture of approved web applications.

Public stages:

1. scope preflight;
2. DNS context;
3. HTTP response posture;
4. TLS posture;
5. safe web evidence organization; and
6. analyst review.

This public description intentionally omits request construction, tool invocation, authentication handling, and application-test logic.

## External Infrastructure Baseline

**Purpose:** organize approved infrastructure and service observations.

Public stages:

1. scope preflight;
2. approved address inventory;
3. service-class observations;
4. transport posture;
5. ownership review; and
6. evidence seal.

Service identification remains a lead until its security relevance is validated.

## Passive Reconnaissance

**Purpose:** organize observations from permitted passive sources without automatic interaction with newly observed assets.

Public stages:

1. scope context;
2. passive-source review;
3. observation normalization;
4. confidence assignment; and
5. analyst queue.

Passive discovery does not expand scope or authorize follow-up.

## ICS Safe Baseline

**Purpose:** support narrowly authorized, non-destructive identification and evidence handling for approved industrial or lab systems.

Public safeguards:

- exact allowlist;
- explicit safety preflight;
- minimal interaction;
- no state-changing activity;
- immediate stop on instability or ambiguity; and
- analyst review before any additional step.

The private implementation, protocol behavior, commands, payloads, and operational evidence are not published.

## Worker Health

**Purpose:** represent local readiness, policy, and fixture state without assessing a target.

Public stages:

1. policy state;
2. fixture availability;
3. local readiness summary; and
4. review of disabled capabilities.

The public Arcana X demo has no worker. This profile is an interface representation only.

## Interaction classes

| Class | Meaning |
|---|---|
| Local only | Operates on fixture or local policy state only |
| Passive | Organizes permitted passive observations |
| Controlled | Uses bounded, authorized collection stages |
| Restricted | Requires additional safety controls and explicit review |

The labels communicate policy intent. They do not expose production enforcement mechanisms.

## Profile changes

A material profile change should require:

- documented rationale;
- publication-boundary review for public descriptions;
- safety and scope review;
- updated evidence expectations;
- version history; and
- re-approval for missions that would inherit the change.

## Public/private boundary

Safe to publish:

- profile names;
- high-level purpose;
- abstract stages;
- safety principles;
- review requirements; and
- fictional expected outputs.

Kept private:

- commands and invocation templates;
- proprietary orchestration;
- transport and credential handling;
- advanced assessment logic;
- exploit or payload behavior;
- production limits and infrastructure; and
- real evidence produced by a profile.
