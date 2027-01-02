# MAGNET227 — Personal Hub & Commission Site

Static personal portfolio hosted on GitHub Pages (`https://magnet-227.github.io/`).

## Folder Structure
- `index.html` — Opening statement and home hub
- `about.html` — Background and skills
- `pieces.html` — Project gallery and video
- `commissions.html` — Availability, process and contact options
- `links.html` — Social profiles and email
- `css/intro.css` — Opening poster, page layouts and fit-to-screen video
- `css/variables.css` — Color palette and open/closed commission themes
- `css/style.css` — Layout, cards, modal, glow animations, and visual effects
- `css/responsive.css` — Tablet and mobile breakpoints
- `js/data.js` — Toggle `COMMISSION_STATUS` (`1` = open, `0` = closed) and edit project modals/portraits
- `js/main.js` — Navigation glow, mouse glow, and portrait hover switcher
- `js/pieces.js` — Gallery dialog and video controls on Pieces
- `assets/img/` — All site images (`logo.jpg`, portraits, and CAD proof photos)
- `assets/media/` — Video proofs (`cad-project-2-video.mp4`)

## Quick Updates
- **Toggle Commissions Open / Closed:** Open `js/data.js` and change `const COMMISSION_STATUS = 1;` to `0` (closed) or `1` (open).
- **Add / Edit Portfolio Projects:** Drop new images into `assets/img/` or videos into `assets/media/`, then update `modalContent` in `js/data.js`.
