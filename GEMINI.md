# Project Rules: Abin Devassy Tharayil — Dual-Persona Portfolio & ATS Resume Engine

## Identity & Target Roles
- Owner: Abin Devassy Tharayil
- Locations: Bengaluru & Thrissur, India
- Links:
  - GitHub: https://github.com/abindevassyt
  - LinkedIn: https://www.linkedin.com/in/abin-devassy-tharayil-ba7510385
  - Instagram: https://www.instagram.com/abindevassyt
  - Email: abindevassyt@gmail.com
  - Phone: +91 8590557414
- Target Hiring Tracks (4 Core Roles):
  1. Flutter Developer
  2. Linux Datacenter Manager
  3. Cloud Engineer
  4. AI Engineer

## Dual-Identity Architecture (Coding vs. Creative)
- Visitors must explore both sides seamlessly via a global Dual-Lens Mode Switcher (`Engineering & Infra` | `Dual Split View` | `Creative & Visual Studio`):
  - **Engineering & Infra Side**: Precision engineering aesthetic (dark obsidian `#090D16`, electric cyan `#06B6D4`, monospace telemetry tags, architecture diagrams, terminal accents).
  - **Creative & Visual Side**: Editorial gallery aesthetic (warm charcoal `#12100E`, amber/gold `#F59E0B` accents, display serif headings, masonry visual grids, motion/3D/photography showcase).
  - **Dual Split View (Default Hero)**: Interactive split-pane experience where both worlds coexist and dynamically respond to hover or focus.

## Tech Stack & Standards
- Framework: Next.js (App Router), TypeScript, Tailwind CSS
- Motion: Framer Motion (`prefers-reduced-motion` compliant)
- Icons: Lucide React
- Client-Side PDF Generation: `jspdf` (pure text-layer PDF generation — NO canvas or image rasterization so every downloaded resume is 100% machine-readable and ATS-parseable; standard `Helvetica` font, single-column layout, zero tables/icons/images, `0.6in` margins, standard ATS headings).
- Data Architecture: Strongly typed modular files in `src/data/profile.ts`, `src/data/projects.ts`, `src/data/creative.ts`, `src/data/resumes.ts`, and `src/data/mediaManifest.ts`.
- Media Policy: Zero broken links or placeholder stock images — all media served from `public/media/` (`portraits/`, `logos/`, `posters/`, `videos/`) and mapped in `src/data/mediaManifest.ts`.

## Verification Rule
- Run `npm run build` after every major phase and confirm zero TypeScript or lint errors before finishing.
