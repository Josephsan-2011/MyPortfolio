# aurel. — freelance web developer portfolio

A dark, ambient neon portfolio site built with React, Vite and Tailwind CSS v4.

## Deploying (GitHub Pages, jowebs.com)

Pushing to `main` builds the site and publishes it with GitHub Actions (`.github/workflows/deploy.yml`).

One-time setup in the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

`public/CNAME` holds the custom domain (`jowebs.com`) so the build keeps it. If GitHub Pages is set back to "Deploy from a branch", the domain will be lost.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## What's inside

- `src/App.jsx` — page composition (nav, hero, about, projects, services, pricing, contact, footer)
- `src/components/` — one component per section, plus the reusable `Reveal` and `Icon` helpers
- `src/components/ProjectMockups.jsx` — the two demonstration project previews, built in HTML/CSS
- `src/index.css` — theme tokens (colors, glows, grain), component classes and keyframes
- `src/assets/` — the two photos used inside the project previews

## Before publishing for real

This is a demonstration site. Swap these placeholders:

- Brand name "aurel." (in `Nav`, `Hero`, `Footer`, `index.html`)
- Contact email and city (in `src/components/Contact.jsx` and `Footer.jsx`)
- Social links (currently non-clickable chips in `Footer.jsx`)
- The contact form's submit handler in `src/components/Contact.jsx` — it shows a success state but is not connected to an inbox

The projects are demonstration pieces, not client work, and the testimonial in `WhyMe.jsx` is sample content. Both are labelled as such on the page.
