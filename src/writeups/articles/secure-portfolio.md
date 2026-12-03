# Securing a GitHub Pages portfolio

## Scope

This static React application has no database, authentication or backend API. Its security boundaries are the browser, the source repository, the dependency supply chain and the deployment pipeline.

## Browser controls

The production HTML includes a Content Security Policy that restricts scripts and connections to the same origin. A no-referrer policy reduces disclosure when navigating away. React text escaping and textContent are used instead of raw HTML insertion.

Inline styles remain permitted for animation compatibility. GitHub Pages controls HTTP response headers, so a meta CSP cannot enforce every browser security directive.

## Deployment controls

- Check common credential patterns without printing matched values.
- Audit npm dependencies at the high-severity threshold.
- Run local Semgrep rules against active application code.
- Build the application and validate the compiled security policy.
- Generate a CycloneDX software bill of materials.
- Separate deployment permissions from build permissions.

Weekly checks and Dependabot updates are configured. Actual outcomes are available in the workflow history.

## Remaining work

A committed lockfile, immutable action pinning, comprehensive secret scanning, dynamic testing and repository settings verification remain separate tasks. Passing the configured checks does not prove that the application is free of vulnerabilities.

## Source

[Security review](https://github.com/cybrg4ever/cybrg4ever.github.io/blob/main/docs/SECURITY-REVIEW.md)

[Threat model](https://github.com/cybrg4ever/cybrg4ever.github.io/blob/main/docs/THREAT-MODEL.md)

[GitHub Actions results](https://github.com/cybrg4ever/cybrg4ever.github.io/actions)
