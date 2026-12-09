# VazhYar security baseline

## Identity
- Never store plaintext passwords. Use Argon2id or a current, well-reviewed password hashing implementation.
- Use short-lived sessions or access tokens and rotate refresh tokens securely.
- Verify email ownership before enabling sensitive account actions.
- Rate-limit login, registration, password reset, verification and assessment submission endpoints.
- Use generic authentication error messages to reduce account enumeration.
- Add CSRF protection where cookie-based sessions are used; set Secure, HttpOnly and appropriate SameSite cookie attributes.

## Authorization
- Enforce authorization in the API, not only by hiding frontend navigation.
- Apply role-based permissions for learner, support and administrator roles.
- Scope learner data queries to the authenticated user.
- Require stronger verification for privileged admin actions.
- Record immutable audit events for role changes, account actions, content publication and exports.

## Data protection
- Use TLS in transit and encrypted managed storage at rest.
- Keep secrets in deployment secret stores; never commit credentials, service-account files or private keys.
- Collect only data needed for learning and account operation.
- Define retention, export and account deletion workflows.
- Avoid logging passwords, tokens, raw assessment answers or unnecessary personal information.
- Back up the database regularly and test restoration.

## Application security
- Validate and normalize input on the server.
- Use parameterized database queries and output encoding.
- Apply security headers including CSP, HSTS, frame restrictions, Referrer-Policy and X-Content-Type-Options.
- Scan dependencies and run build/type checks on every pull request.
- Protect private learner and admin routes from indexing; still enforce API authorization independently.
- Review file uploads, external URLs and any future AI tool access.

## Release gates
Do not enable real account creation or claim production-grade security until the backend, database, email delivery, OAuth configuration, authorization tests, backup/restore and security review are complete.
