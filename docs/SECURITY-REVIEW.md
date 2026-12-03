# Initial security review

Scope: index.html, package.json, the active React application and Matrix hero, and Pages workflow. Review is source-based, not an exhaustive penetration test.

| Observation | Remediation |
|---|---|
| No explicit browser content policy | Add production meta CSP and referrer policy |
| Deployment permissions granted to the whole workflow | Move elevated permissions to deployment job |
| No dependency security gate | Add npm audit at high severity, weekly Dependabot |
| No static source gate | Add local Semgrep rules for unsafe DOM and dynamic execution |
| No credential check | Add limited local pattern scan, without logging matched secrets |
| Dependency resolution is not locked | Use npm ci when a committed lockfile is available; otherwise generate one in CI and retain as an artifact for review |
| Unbounded grid size on large displays | Cap grid dimensions |

Results are recorded by Actions, not invented in this document. GitHub Pages HTTP headers, HTTPS settings and branch protection are outside this code-only review.
