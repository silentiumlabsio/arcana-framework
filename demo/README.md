# Arcana X Public Demo

Arcana X is a static, non-networked React + TypeScript demonstration of Arcana Framework’s analyst workflow.

> **DEMO DATA — NO NETWORK ACTIVITY**

## Safety model

The demo:

- imports local JSON and TypeScript fixtures at build time;
- accepts no user-supplied target for execution;
- has no backend, telemetry, analytics, or remote assets;
- makes no HTTP requests, socket connections, scanner calls, or shell calls;
- implements no exploitation or credential workflow; and
- sets `connect-src 'none'` in its Content Security Policy.

Buttons and status changes are interface simulations only. Every target is an example domain or documentation address.

## Run locally

```bash
pnpm install
pnpm run dev
```

## Verify

```bash
pnpm run check
```

The check suite rejects common network and execution primitives, validates fixture labels and reserved targets, verifies the static browser policy, checks dependency boundaries, type-checks the application, and produces a release build.

`check` runs a static network-boundary review and the production TypeScript/Vite build. The static check blocks common browser networking APIs, networking/scanner packages, remote URLs, and child-process/socket imports in demo source.

The generated `dist/` directory is ignored and is not required in the public repository.

## Views

- `#/overview`
- `#/scope`
- `#/missions`
- `#/recon`
- `#/services`
- `#/findings`
- `#/evidence`
- `#/reports`
- `#/activity`
- `#/settings`
