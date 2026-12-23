# Deployment Guide — Riya weds Chandan

This package is a 100% static website ready for **GitHub Pages** (no backend or build step required).

## Before Deploying (Check URLs)
1. In `index.html`, confirm the Open Graph `og:url` and `og:image` point to your live HTTPS GitHub Pages address:
   - `og:url`: `https://<username>.github.io/<repo>/`
   - `og:image`: `https://<username>.github.io/<repo>/preview.jpg`
2. In `config/wedding-data.js`, update `meta.siteUrl` to match the same URL.
3. All wedding details, dates, Bengali text, Google Maps links, and event timings live in `config/wedding-data.js` and `index.html` for easy editing.

## Deploy to GitHub Pages (Safe Method)
1. Keep your existing live site untouched until you have previewed the new build.
2. Create a new test branch (or new repository) and upload everything **inside** the `site/` folder so `index.html` sits at the repository root.
3. In GitHub: **Settings → Pages → Build and deployment → Deploy from a branch** → select `main` / `/ (root)` → Save.
4. Wait ~1–2 minutes and open the HTTPS URL on your phone (Android Chrome & iOS Safari) to verify audio playback, smooth parallax scrolling, Shubho Drishti reveal, sky lanterns, maps, and `.ics` calendar downloads.
5. Share the HTTPS URL on WhatsApp to confirm the `preview.jpg` (`1200×630`) card appears cleanly.

## Optional Local Preview
```bash
cd site
python -m http.server 8000
# Open http://localhost:8000
```
