# Security Test Plan

## Scope

- Public demo login and authenticated navigation flows exercised through Cypress
- Repository-side configuration hygiene and committed-secret prevention
- Low-noise security checks suitable for CI against a non-production target

## Risks Covered

- OWASP Top 10 2025: identification and authentication failures, broken access control, security misconfiguration
- OWASP ASVS and WSTG references for auth error handling, session handling and direct object/resource access attempts

## Approach

- Use deterministic, non-destructive UI checks only
- Keep execution isolated under `cypress/e2e/security`
- Validate repo hygiene via `scripts/security/repo-config-check.js`

## Automated Scenarios

- Injection-like credentials are rejected with a generic error
- Locked-out account remains blocked
- Direct navigation to `/inventory.html` is redirected when the session is missing
- Logout prevents stale access to the inventory route
- Repository check blocks committed `.env` files and common secret patterns

## Recommended Manual Scenarios

- Review HTTP security headers and CORS in a controlled lower environment
- Run DAST against a sandbox instance owned by the team
- Add dependency and secret scanning in platform CI

## Limitations And Assumptions

- The target application is an external public demo, so headers, backend rate limiting and internal API contracts are treated as observational/manual follow-up items
- The suite intentionally avoids production data, high-volume brute force or invasive payloads
