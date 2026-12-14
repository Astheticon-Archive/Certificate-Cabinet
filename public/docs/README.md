# Replacing Placeholder Documents

> **Note:** The current documents in `public/docs/thumbs/` and `src/data/docs.json` are mock data and must be replaced with real files before publishing.

- Keep each thumbnail under **150 KB**.
- Use **WebP** format for thumbnails whenever possible.
- Export thumbnails in landscape at **1200px wide** (matching the 1200×850 aspect ratio).
- **Redact ID numbers and personal data** (addresses, signatures, credential IDs you do not want public) before adding files.
- Save files under `public/docs/thumbs/` and `public/docs/files/`, then update `src/data/docs.json` and run `npm run check:data`.
