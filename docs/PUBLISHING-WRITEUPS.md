# Publishing write-ups

1. Add a Markdown file under src/writeups/articles/.
2. Import it with ?raw in src/writeups/catalog.ts and add a unique slug, title, category, tags and description.
3. Use headings, paragraphs, unordered lists, inline code, fenced code blocks and HTTPS links. The intentionally limited renderer displays raw HTML as text; it does not execute embedded HTML. Add richer syntax only through a reviewed renderer. Code blocks currently have language labels, not token-level highlighting.
4. Run npm install (or npm ci if a lockfile is present), npm run dev, then open /writeups/. Run npm run build before committing.
5. Review publication permission for CTFs, redact credentials, flags, personal information and restricted material. The initial notes summarize public repositories, not claimed independent lab results.
6. Push and check the existing security-gated GitHub Actions deployment.

Individual articles use stable URLs such as /writeups/#file-integrity. This avoids GitHub Pages SPA routing failures.
