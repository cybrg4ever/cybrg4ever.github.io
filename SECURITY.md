# Security policy

This public portfolio is a static React application deployed through GitHub Pages. No accounts, database, API credentials or visitor form submissions are required.

Report suspected vulnerabilities using GitHub private vulnerability reporting if enabled. Otherwise contact the repository owner through their GitHub profile without publicly posting credentials, personal information or exploit details. Do not test unrelated systems.

## Controls
- Restrictive production HTML Content Security Policy; scripts and connections limited to the same origin, no objects or base URL changes. Inline styles remain permitted for animation compatibility.
- No-referrer browser policy.
- React text escaping and explicit textContent for the Matrix grid.
- CI blocks deployment when source policy checks, dependency audit at high/critical threshold, or credential-pattern checks fail.
- Weekly dependency update configuration and scheduled security checks.
- Build artifact includes only the compiled site; security reports remain in workflow artifacts.
- Deployment permissions isolated from the build job.

## Limitations
GitHub Pages controls HTTP response headers. HTML meta CSP cannot enforce frame-ancestors, and HSTS, Permissions-Policy and other server headers are not configurable here. HTTPS enforcement and repository rules require settings verification. Automated scanners have false positives and false negatives; passing checks is not proof of security. Never place secrets in client-side code or VITE_ variables. Rotate exposed credentials immediately.

See docs/THREAT-MODEL.md for scope and residual risk.
