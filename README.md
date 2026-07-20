# Atanu Jana — Engineering Portfolio

A personal portfolio site for **Atanu Jana** — Electronics & Communication
Engineering researcher (semiconductor devices, embedded systems, IoT and
applied machine learning). Static, dependency-free HTML/CSS/JS — no build
step required.

**Live structure:** single scrolling page — Home → Projects → Research →
Marketplace → Contact.

## Design

A "drafting paper / precision instrument" design language rather than a
generic template: a light paper-and-ink theme by default (with a dark
"instrument panel" mode toggle), Space Grotesk + Inter + IBM Plex Mono
type system, a hand-drawn circuit-schematic hero illustration, animated
signal-trace section dividers, instrument-style gauges in the stats strip,
and per-project schematic icons.

## Features

- Single-page layout with sticky glass nav, scroll-spy, and scroll progress bar
- Light/dark theme toggle (persisted in `localStorage`)
- GSAP + ScrollTrigger animations with reduced-motion and no-JS fallbacks
- Animated counters, gauges, and self-drawing SVG signal traces
- Lightbox image galleries per project, with lazy-loaded, size-optimized images
- Text-to-speech "read aloud" buttons on each project (Web Speech API)
- Marketplace section with a mailto-based inquiry form and pricing table
- SEO: meta/OG/Twitter tags, JSON-LD `Person` schema, `robots.txt`
- Accessible: skip link, semantic landmarks, alt text, visible focus states,
  `prefers-reduced-motion` support

## Project structure

```
.
├── index.html          # all markup / sections
├── css/
│   └── style.css       # design tokens + component styles
├── js/
│   └── main.js         # nav, theme toggle, animations, interactions
├── assets/
│   └── img/            # optimized project & profile photos
├── robots.txt
└── .github/workflows/deploy.yml   # GitHub Pages deploy on push to main
```

## Running locally

No build tools needed. Either open `index.html` directly in a browser, or
serve it locally (recommended, so `fetch`/module-style paths behave the
same as production):

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying

This repo includes a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that publishes the site to **GitHub
Pages** automatically on every push to `main`.

To enable it on GitHub:
1. Push this repo to GitHub.
2. Go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` — the site will build and deploy automatically.

No custom domain is configured. To add one, put a `CNAME` file at the repo
root with your domain and configure DNS per GitHub's docs.

## Updating content

- **Projects / research / awards / publications:** edit the relevant
  `<section>` in `index.html` directly — content is plain semantic HTML,
  no templating.
- **Images:** drop new images into `assets/img/`, then reference them with
  `loading="lazy"` and explicit `width`/`height` to avoid layout shift.
- **Colors / type:** edit the CSS custom properties at the top of
  `css/style.css` (`:root` = light theme, `html[data-theme="dark"]` = dark
  theme).

## License

The **code** (HTML/CSS/JS) in this repository is released under the MIT
License — see [`LICENSE`](./LICENSE).

Personal content — photos, biography, research descriptions, project
write-ups, and any other identifying material — belongs to Atanu Jana and
is **not** covered by the code license. Please don't reuse the personal
content without permission.
