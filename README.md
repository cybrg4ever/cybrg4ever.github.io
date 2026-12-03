# CYBRG — Cybersecurity Portfolio

React, TypeScript, Vite, Tailwind CSS and Motion. Features an interactive Matrix character grid, project showcases, and responsive dark styling. The existing `motion/react` dependency supplies the Framer Motion animation API.

Run `npm install` and `npm run dev`. Build with `npm run build`. GitHub Actions publishes to GitHub Pages.

## Security engineering

See [Security policy](SECURITY.md), [STRIDE threat model](docs/THREAT-MODEL.md) and [Initial security review](docs/SECURITY-REVIEW.md). The GitHub Actions pipeline checks dependencies, active browser code and credential patterns before deployment. Review the actual Actions results for validation. GitHub Pages controls response headers; account and branch protections require owner configuration.

## Technical write-ups

The dedicated `/writeups/` page uses local Markdown articles. See [Publishing write-ups](docs/PUBLISHING-WRITEUPS.md) for the article workflow and supported formatting.
