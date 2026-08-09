# Demo Rules

The GitHub demo must be safe by construction.

## Hard requirements
- no arbitrary host input that triggers networking
- no subprocess calls to nmap/nuclei/httpx/etc.
- no shell command execution
- no user-provided URL fetching
- no sockets
- no credential forms
- no exploit execution

## Demo approach
Use fixtures in `demo/fixtures/`.

The UI may simulate:
- registering `example.com`
- starting a baseline
- stage progress
- DNS results
- HTTP/TLS posture
- evidence creation
- analyst verification
- report generation

Every demo screen should contain a visible:
`DEMO DATA — NO NETWORK ACTIVITY`
indicator.
