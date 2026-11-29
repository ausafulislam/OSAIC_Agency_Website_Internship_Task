# OASIC — Creative Agency Website

A complete, multi-page creative agency website built with **HTML5, CSS3 and Vanilla JavaScript only** — no frameworks, no libraries, no build step.

## Pages

| Page | File | Highlights |
|------|------|------------|
| Home | `index.html` | Hero, showreel preview modal, logos, featured projects, agency, showcase slider, services preview, testimonials |
| About | `about.html` | Typing animation, mission/vision, animated counters, 5-step process, team |
| Services | `services.html` | 5 detailed services, process, FAQ accordion |
| Portfolio | `portfolio.html` | Category filtering (All / Branding / Web / Mobile / Illustration), 8 projects, featured showcase |
| Contact | `contact.html` | Validated contact form, FAQ accordion, contact info cards |

## JavaScript Features (10)

1. Responsive mobile navigation drawer (`navigation.js`)
2. Home showcase drag slider + testimonial slider (`pages/home.js`)
3. Services interactive selection with live preview (`pages/home.js`)
4. Portfolio category filtering (`pages/portfolio.js`)
5. FAQ accordion (`interactions.js`)
6. Contact form validation with inline errors (`pages/contact.js`)
7. Scroll-to-top button (`interactions.js`)
8. Animated statistics counters (`animations.js`)
9. Typing animation (`animations.js`)
10. Dark mode toggle with localStorage persistence (`interactions.js`)

Plus: resilient loader with safety timeout, scroll reveals with no-JS fallback, accessible modals, skip link, print styles, reduced-motion support, and header scroll state.

## Folder Structure

```
OASIC/
├── index.html, about.html, services.html, portfolio.html, contact.html
├── css/
│   ├── main.css            (design system, nav, footer, shared components)
│   ├── responsive.css      (global responsive + reduced motion)
│   └── pages/              (home, about, services, portfolio, contact)
├── js/
│   ├── core.js             (shared storage, reveal, focus and motion helpers)
│   ├── main.js             (loader)
│   ├── navigation.js       (drawer, active link, header)
│   ├── animations.js       (reveals, counters, typing)
│   ├── interactions.js     (FAQ, dark mode, scroll-top)
│   └── pages/              (home, about, services, portfolio, contact)
└── assets/images/          (hero, projects, branding, services, team, clients)
```

## Run Locally

No build step needed. Serve the folder with any static server:

```bash
cd OASIC
python3 -m http.server 8000
# open http://localhost:8000
```

Or open `index.html` directly in a browser (images and scripts use relative paths).

## Deploy

**GitHub Pages:** push this folder to a repo, then Settings → Pages → Deploy from branch → `/OASIC` (or root if this is the repo root).

**Netlify:** drag-and-drop the `OASIC` folder onto Netlify Drop, or connect the repo with publish directory `OASIC`.

## Notes

- Contact form opens the visitor's email app with a prefilled message; no data is stored on this website.
- No phone number, physical address or social profile URLs are invented; use `hello@oasic.agency` as the single contact point.
- The showreel file is not bundled, so the video area opens an accessible preview modal instead of a broken player.
- Fonts: Inter + Manrope via Google Fonts (with system fallbacks).
