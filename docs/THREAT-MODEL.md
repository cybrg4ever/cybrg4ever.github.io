# Threat model — CYBRG portfolio

## Scope and trust boundaries
Visitor browser -> HTTPS GitHub Pages -> static HTML, JavaScript and CSS.
Developer -> GitHub repository -> GitHub Actions build -> Pages deployment.
npm registry -> dependency installation -> build runner.
External GitHub links leave the portfolio. No backend, authentication, user database or payment flow exists.

## STRIDE analysis

| Threat | Example | Control | Residual risk |
|---|---|---|---|
| Spoofing | Impersonated maintainer or site | HTTPS, account MFA recommended | Account compromise; MFA and HTTPS settings not verified |
| Tampering | Malicious commits or dependency changes | Audit gate, least-privilege jobs, Dependabot | Unreviewed changes; branch rules require owner setup |
| Repudiation | Disputed deployment changes | Git commit and Actions logs | Log retention and account integrity |
| Information disclosure | Committed credential or referrer leakage | Credential-pattern gate, no-referrer policy, no backend | Historical secrets and unknown token formats |
| Denial of service | Excessive browser rendering or hosting outage | Bounded Matrix grid, animation frame throttling | Hosting availability outside project control |
| Elevation of privilege | Compromised build step obtains deployment token | Separate build/deploy jobs, read-only build permissions | Malicious build artifacts or workflow changes |

## Validation plan
1. Review automated checks and dependency audit output on every change.
2. Confirm production site loads, animations work and CSP does not generate browser console errors.
3. Verify HTTPS enforcement, account MFA, branch rules and private vulnerability reporting in GitHub settings.
4. Review dependency updates before merging; do not automatically suppress high/critical findings.
5. Repeat after changes to architecture or hosting.

No live penetration test or full security certification is claimed.
