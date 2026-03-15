# Security Policy

## Supported versions

The latest `main` branch is supported.

## Reporting a vulnerability

- Do not open public issues for security vulnerabilities.
- Contact maintainers privately with reproduction details and impact.
- Include affected components (`apps/api`, `apps/extension`, package names).

## Security assumptions

- Extension input is untrusted
- API performs server-side validation and canonicalization
- Sensitive identifiers are hashed before storage where possible
- Logs must not include raw sensitive identifiers

## Disclosure process

1. Acknowledge report
2. Reproduce and assess severity
3. Patch and test
4. Coordinate release and advisory timing
