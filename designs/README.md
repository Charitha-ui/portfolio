# UI/UX Designs Folder

This repository keeps curated UI/UX design preview assets separated from the application components.

- **Served preview images:** `public/designs/` (exposed at `/designs/<filename>` by Vite)
- **Gallery data & metadata:** `src/data/designs.ts`
- **External Google Drive folder (30+ full designs):** configured in **one place** inside `src/config/siteConfig.ts` under `externalLinks.googleDriveDesigns`.

To replace or add a curated preview:
1. Place the optimized image (`.png` / `.webp` / `.jpg`) in `public/designs/`.
2. Add or update its entry in `src/data/designs.ts`.
3. To link visitors to your complete Google Drive design archive, replace `[INSERT GOOGLE DRIVE FOLDER LINK]` in `src/config/siteConfig.ts` with your public Google Drive folder URL (ensure sharing is set to "Anyone with the link can view").
