# Arcana X Safety Architecture

Arcana X is safe by construction because its architecture has no path from the interface to a network target or command runner.

```mermaid
flowchart TB
    source["Checked-in fictional JSON fixtures"]
    types["TypeScript view models"]
    ui["React analyst interface"]
    state["Ephemeral in-browser presentation state"]
    csp["Content Security Policy: no outbound connections"]

    source --> types
    types --> ui
    ui <--> state
    csp -. constrains .-> ui

    blocked["No backend · no scanner · no shell · no sockets · no telemetry"]
    blocked -.- ui
```

## Data path

Fixture files are imported during the build and become local display data. The application does not resolve hostnames, fetch URLs, open sockets, invoke executables, submit forms, or connect to a service.

## Interaction path

Mission, finding, evidence, report, and activity controls illustrate workflow transitions. Their effects are confined to ephemeral UI state. Reloading restores the checked-in fictional state.

## Browser policy

The demo's document policy denies outbound connections. This is an additional containment layer, not permission to add request code. Source-level checks must continue to reject network and execution primitives.

## Fixture policy

Fixtures may use:

- `example.com` and its subdomains;
- `192.0.2.0/24`;
- `198.51.100.0/24`; and
- `203.0.113.0/24`.

They must not contain credentials, personal information, real organizations presented as assessed targets, copied assessment artifacts, or vulnerability reproduction logic.

## Build and publication checks

Maintainers should verify type safety, production build output, forbidden network primitives, fixture schema expectations, reserved targets, secret scans, image metadata, and the complete Git history before publication.
