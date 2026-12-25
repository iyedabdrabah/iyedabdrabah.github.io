# Portfolio — Iyed Abedrabbou

Personal application website for a PFE internship (25 January — 15 May 2027) in game and web development.

- **Live:** <https://iyedabdrabah.github.io/>
- **Content:** seven projects (DeepWoods, WeAreGamers!, Olivéa, TravelTech, code-driven animation, 3D horror room, 3D modeling lab), skills, background, contact, and PDF CV.
- **Language:** French.

## Stack

A deliberately simple static site with no framework or build step:

- Semantic, accessible HTML5 (`index.html`)
- Modern CSS with variables and media queries (`assets/css/style.css`)
- Vanilla JavaScript (`assets/js/main.js`) for the mobile menu, active navigation link, scroll reveals, image lightbox, email copy button, and footer year
- Visual direction: electric blue, black, and night blue — subtle grid and scanlines, blue glows, HUD accents, and gaming typography
- Self-hosted WOFF2 fonts: Chakra Petch (headings, navigation), Rajdhani (body), JetBrains Mono (code, metadata), and Press Start 2P (numeric/HUD accents)
- Optimized WebP/PNG/JPG images, SVG/ICO favicon, PWA icons, and a 1200 × 630 Open Graph image using the same blue theme

No requests are made to third-party services: the site works offline and respects `prefers-reduced-motion`.

## Structure

```text
portfolio/
├── index.html
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── .nojekyll
└── assets/
    ├── CV_Iyed_Abedrabbou_PFE.pdf
    ├── css/style.css
    ├── js/main.js
    ├── fonts/
    └── img/
```

## Preview locally

With PHP (already installed via XAMPP), from the portfolio folder:

```powershell
C:\xampp\php\php.exe -S 127.0.0.1:8770
```

Then open <http://127.0.0.1:8770/>. Double-clicking `index.html` also works, but the local server is closer to the real hosting conditions.

## Deploy to GitHub Pages

The `iyedabdrabah/iyedabdrabah.github.io` repository publishes the `main` branch from the repository root. To update the site, from the portfolio folder:

```powershell
git add -A
git commit -m "Description of the change"
git push
```

GitHub Pages rebuilds automatically. The public URL is <https://iyedabdrabah.github.io/>.

## Updating the CV or an image

- **CV:** replace `assets/CV_Iyed_Abedrabbou_PFE.pdf` with the new version (keep the same filename). Site links add a version query parameter (`?v=20261225a`) to bypass the browser cache: update it for every new PDF. The current PDF is the one-page Word export of the updated DOCX `CV_Iyed_Abedrabbou_PFE.docx`: PFE dates without a stated duration (25 January — 15 May 2027), the real WeAreGamers! game names (Rabbit Jump, Memory Match, Bubble Blast), and accurate stacks for PHP 8 / MySQL and PHP 7.4 / Symfony 5.4 / GraphQL / JWT. The source DOCX was also copied to the local Documents backup. The older files `CV_Iyed_Abdrabbah_PFE_FR_Design*.pdf`, `CV_Iyed_Abdrabou_PFE_FR.pdf`, and `CV - Iyed Abdrabbah - Stage PFE.pdf` date from October/November 2026 and still contain “4 to 6 months” and the old game names: do not use them. If the DOCX changes, export it to PDF from Word again and replace the file.
- **Portrait:** replace `assets/img/iyed-portrait.webp` (3:4, 1080 × 1440 px; current photo in a black suit, white shirt, and black tie on a light background).
- **Share image:** replace `assets/img/og-image.jpg` (1200 × 630 px, blue/black theme).
- **Icons:** `favicon.svg`, `favicon.ico`, `icon-192.png`, `icon-512.png`, and `apple-touch-icon.png` reuse the blue lantern on a night-blue background; the manifest (`site.webmanifest`) uses `#050913`.
- **Colors, spacing, fonts:** variables are grouped at the top of `assets/css/style.css` (`:root`).

## Project media

- **Real captures:** `wag-home.webp`, `wag-gameplay.webp` (Rabbit Jump), `wag-memory-match.webp` (Memory Match), `wag-bubble-blast.webp` (Bubble Blast), and `wag-leaderboard.webp` (WeAreGamers!, captured while the PHP/MySQL interface was running); `traveltech-home.webp`, `traveltech-explore.webp`, `traveltech-plan.webp`, and `traveltech-assistant.webp` (TravelTech, captured in French with the demo account).
- **Original Blender renders:** `olivea-cover.webp`, `olivea-brand.webp`, `olivea-macro.webp`, `olivea-texture.webp` (from `olivea_projetexamen.blend`, EEVEE).
- **Editorial illustrations:** `code-animation-cover.webp`, `horror-room-cover.webp`, `blender-lab-cover.webp` (no source capture was provided for these three projects).
- **DeepWoods:** `deepwoods-cult.webp` (masked cult member, hero image), `deepwoods-deer.webp` (in-game deer, hero banner), `deepwoods-wolf.webp` (in-game wolf, main project-card visual), `deepwoods-death.webp` (death screen with three cult members), and `deepwoods-main.webp` (main bridge and river scene) — five in-game captures; plus four 3D model previews from the project's Blender renders: `deepwoods-model-marcos.webp` (Marcos), `deepwoods-model-cultist.webp` (masked cultist), `deepwoods-model-wolf.webp` (wolf), and `deepwoods-model-cabin.webp` (cabin). Nine DeepWoods visuals in total, all distinct, with no duplication between the hero, project card, and viewer.

## Things to keep in mind

- **Project statuses match the current reality:** DeepWoods is marked “En développement” (in development), WeAreGamers! as an academic full-stack project (“Projet académique”), TravelTech as an academic backend/API project, and Olivéa as an academic 3D and interactive project. Do not present any of them as finished, deployed, or having a live demo without updating the content.
- The attached CV PDF is the Word export of the updated DOCX (one page, corrected content and formatting); the portrait and share image were updated at the same time as the blue/black theme.
- The site does not state anywhere that any of the four main projects is deployed or has a live demo: each card states its actual local or academic status.
- The DeepWoods captures come from the Unity project's scenes and screens (cult, bridge/river, wolf, deer, death screen), and the 3D previews come from renders of the project's models (Marcos, masked cultist, wolf, cabin). The death screen is enlarged to at most 960 × 540 with nearest-neighbour scaling to preserve the retro PS1/VHS look. All nine DeepWoods visuals are unique: no file is reused between the hero, project card, and viewer.
- The WeAreGamers! and TravelTech captures come from running the projects locally with a demo account: they are not mockups.
- **PFE 2027:** final-year internship from 25 January to 15 May 2027, as part of the Licence MDW (Department of Information Technologies, ISET de Kélibia), with no numeric duration displayed (only the confirmed dates are used). Joint supervision by an ISET teacher and a host-company mentor; defense planned at ISET de Kélibia. The portfolio is still looking for a host company (do not present the internship as secured).
- **Project links:** DeepWoods stays private and has no public repository link. WeAreGamers!, TravelTech, and Olivéa link to their real public GitHub repositories (`iyedabdrabah/WeAreGamers`, `iyedabdrabah/TravelTech`, `iyedabdrabah/Olivea`); no live demo, deployed build, or gameplay video is linked because none is available.

© 2026 Iyed Abedrabbou. All rights reserved.
