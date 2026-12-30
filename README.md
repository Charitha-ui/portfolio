# Boora Charitha Sri — Product Management & UI/UX Portfolio

A refined, editorial personal portfolio website built for **Boora Charitha Sri**, positioning **Product Management** as the primary discipline alongside **UI/UX Design**, **User Research**, and **Frontend Development**.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3.4** (custom warm ivory Light Mode & deep graphite Dark Mode tokens)
- **Framer Motion** (editorial reveals, scroll-triggered animations, `layoutId` pills, reduced-motion support)
- **Lucide Icons**
- **React Router** (`/` Home, `/case-study/:slug`, `/designs`, `/resume`)

## Key Configuration

All external links and configurable asset paths live in **one file**:

```
src/config/siteConfig.ts
```

### Connecting Your 30+ UI/UX Designs (Google Drive)

Replace the placeholder inside `src/config/siteConfig.ts`:

```ts
externalLinks: {
  googleDriveDesigns: '[INSERT GOOGLE DRIVE FOLDER LINK]',
  ...
}
```

with your public Google Drive folder URL (`https://drive.google.com/drive/folders/...`). Make sure folder sharing is set to *"Anyone with the link can view"*. Until configured, clicking any design preview or **Explore All 30+ Designs** opens an informative dialog pointing straight to that file instead of a broken link.

### Resume PDFs

Stored in `public/resume/`:
- `Boora_Charitha_Sri_Product_Management_Resume.pdf` (primary 2-page PM resume)
- `Boora_Charitha_Sri_PM_Program_Resume.pdf` (1-page PM & Program Management edition)

Update `primaryResumePath` in `src/config/siteConfig.ts` to change the default resume.

### Design Preview Assets

Curated UI/UX preview images are kept separate from application components inside `public/designs/` (see `/designs/README.md`).

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
/designs          # Documentation for externalized UI/UX design preview workflow
/public
  /designs        # Curated UI/UX preview images served at /designs/*
  /images         # Product case study showcase visuals
  /resume         # Configurable resume PDFs
  /icons          # Custom favicon
/src
  /config         # siteConfig.ts (Drive link, resumes, socials, nav)
  /data           # profile, caseStudies, experience, skills, designs
  /styles         # globals.css (Light/Dark tokens & View Transitions theme switch)
  /hooks          # useTheme.ts (animated circular theme switch)
  /animations     # motion.ts (shared Framer Motion curves & presets)
  /components     # Navbar, Footer, ThemeToggle, Diagrams, ExternalDriveLink, etc.
  /sections       # Home editorial sections (Hero → Contact)
  /pages          # HomePage, CaseStudyPage, DesignsPage, ResumePage
```
