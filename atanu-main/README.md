# Atanu Jana — Portfolio

Personal site of Atanu Jana, B.Tech student in Electronics & Communication
Engineering at NIST University, Berhampur. Plain HTML, CSS and a few lines of
JavaScript — no frameworks, no build step.

Sections: About · Research interests · Experience · Publications & patents ·
Projects · Skills · Education · Awards & leadership · Workshops & certifications ·
Supervisor quotes · Builds on request · References · Contact.

## Files

```
index.html          all content
css/style.css       styles (colours and fonts are variables at the top)
js/main.js          mobile menu, photo lightbox, footer year
assets/img/         portrait and project photos
assets/cv/          CV (PDF) linked from the site
.github/workflows/  GitHub Pages deploy on push to main
```

## Run locally

Open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
```

## Deploy

Works as-is on Vercel (import the repo, no settings needed) or GitHub Pages
(Settings → Pages → Source: GitHub Actions, then push to `main`).

## Updating

- Content lives in `index.html` as plain HTML. Publications are ordered lists,
  experience entries are `<li>` rows, each project is one `<article class="project">`.
- New photos: put them in `assets/img/` and add a `<button class="shot" data-full="...">`
  inside the project's `.shots` block. The first one should have class `shot main`.
- The CV lives at `assets/cv/CV_Atanu_Jana.pdf`. To update it, replace that file
  with a new PDF of the same name — every CV link on the site points there.
  Keep personal ID numbers (passport etc.) out of the public copy.

## License

Code is MIT (see `LICENSE`). Photos, text and other personal content belong to
Atanu Jana and are not covered by the code license.
