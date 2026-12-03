# Silk Rootkit Studio

Open /studio/. The editor is a static application, not an authenticated private service. Drafts are stored in browser localStorage and are accessible to anyone with access to that browser profile. Do not enter secrets. Export Markdown for backups; clearing browser storage removes local drafts.

Publishing: review the article, copy or download its JSON, open the GitHub editor, paste the JSON and commit using your signed-in repository account. The catalog discovers JSON files in src/writeups/published/ at build time. Existing JSON articles can be edited or deleted using GitHub. An article with a matching slug replaces the built-in article; deleting that override restores the built-in version. GitHub history records commits. No tokens are collected by Studio.

The UI supports block editing, slash shortcuts, move buttons, local autosave and a preview. It is not a full Notion clone: no cross-device draft sync, image uploads, drag-and-drop, or standalone authentication. Tables and quotes are supported by the shared renderer after the renderer update. Code blocks are formatted, not token-highlighted.
