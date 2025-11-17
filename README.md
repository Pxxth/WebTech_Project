# ComicVerse Hub — Dynamic Online Comic Store (Static Front-End)

ComicVerse Hub is a high-fidelity, multi-page static website for browsing comics, viewing details, and managing a cart. It is built with HTML5, CSS3, and vanilla ES6 JavaScript — no build tools or backend. All data and images are local and referenced via relative paths to work on GitHub Pages or any static host.

## Pages
- `index.html` — Homepage with full-width hero carousel, New Releases, Popular Series, and Publisher Spotlights.
- `browse.html` — Browse all comics in a responsive grid with client-side filtering and sorting.
- `comic-detail.html` — Single comic detail populated via URL param `id` with image zoom and animated add-to-cart.
- `cart.html` — Shopping cart with persistent localStorage, quantity updates, removal animations, and a checkout confirmation modal.

## Data
- `data/comics.js` — Static catalog (≥12 items) including `id`, `title`, `publisher`, `price`, `releaseDate`, `description`, `creators`, `genres`, `characters`, and `image` (relative path).

## Assets
- `assets/images/` — Local SVG cover images optimized for web.
- `assets/css/styles.css` — Global styles, responsive layout, animations.
- `assets/js/main.js` and modular files — Page-specific logic and shared utilities.

## How to Run Locally
1. Clone or download this repository.
2. Open `index.html` directly in your browser (no server required). For best results with animations and relative paths, you can also run a simple static server (e.g., `python -m http.server`) and open `http://localhost:8000/`.

## Deployment
- This site is static and ready for GitHub Pages. Ensure the repo root contains the HTML files; enable Pages from your repository settings.

## Notes
- No backend or build tools are used.
- All paths are relative; images and data are local.
- Accessibility: semantic HTML, alt text, focus states.
- Performance: lazy-loaded images, minimal blocking scripts.

Copyright © ComicVerse Hub