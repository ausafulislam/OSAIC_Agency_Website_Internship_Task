# OASIC — Creative Agency Website

![OASIC homepage screenshot](assets/og-image.png)

A complete, multi-page creative agency website built with **HTML5, CSS3 and Vanilla JavaScript only** — no frameworks, no libraries, no packages and no build step.

## Internship Information

| Field | Detail |
|-------|--------|
| Organization | Devixo Solutions |
| Program | Web Development Internship Program |
| Task | Task 02: OASIC Creative Agency Website |
| Student | Ausaf Ul Islam |
| Domain | Web Development |

## Links

- Live website: add the deployed URL before submission.
- GitHub repository: [OSAIC_Agency_Website_Internship_Task](https://github.com/ausafulislam/OSAIC_Agency_Website_Internship_Task).
- Submission report: [Devixo_Task_02_OASIC_Report.pdf](Report/Devixo_Task_02_OASIC_Report.pdf).
- Reference internship portfolio: [devixo-internship-portfolio](https://github.com/ausafulislam/devixo-internship-portfolio).
- Design system: [Report/oasic_design_system.md](Report/oasic_design_system.md).
- Desktop screenshots: [Screenshots/Desktop](Screenshots/Desktop).
- Mobile screenshots: [Screenshots/Mobile](Screenshots/Mobile).
- Hero screenshot / social preview: [assets/og-image.png](assets/og-image.png).

## Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Local fonts: Inter and Manrope (`.woff2`)
- Local SVG icons, images and MP4 showreel

No frameworks, CSS libraries, JavaScript libraries, animation libraries, UI kits, packages, or build tools are used. The site supports both light and dark themes.

## Features

- Sticky header with `OASIC` wordmark, theme toggle and pill-shaped Menu button
- Slide-in mobile navigation drawer with backdrop close, Escape to close, focus trapping, inert background and scroll locking that preserves the page position
- Theme toggle that follows saved choice, then operating-system preference, then light mode
- Five complete pages with semantic HTML, accessible labels and meaningful alt text
- Hero section with animated typing line and local showreel modal using `assets/video/oasic-showreel.mp4`
- Brand logo strip with generous desktop spacing and a centered two-line mobile layout
- Showcase drag slider and testimonial slider on the home page
- Category filtering on the portfolio page with live status announcements and deep-linkable project modal
- Accessible FAQ accordions with `aria-expanded`, `aria-hidden`, `inert` and keyboard-safe hidden links
- Contact form with inline validation, local `mailto:` submission and a no-JavaScript email fallback
- Animated statistics counters, scroll reveals, hover states and scroll-to-top control
- Consistent mobile side spacing on about, services and portfolio sections so content does not touch the screen edges
- Responsive layouts for mobile, tablet, laptop and large desktop breakpoints
- `prefers-reduced-motion` support and print styles
- Skip link, focus-visible styles and resilient loader fallback

## Pages

| Page | File | Highlights |
|------|------|------------|
| Home | `index.html` | Hero, showreel modal, brand logos, featured projects, agency, showcase slider, services preview, testimonials |
| About | `about.html` | Typing animation, mission/vision, animated counters, process, team |
| Services | `services.html` | Five detailed services, creative process, FAQ accordion |
| Portfolio | `portfolio.html` | Category filtering, eight projects, featured Kontaco card, project approach |
| Contact | `contact.html` | Validated contact form, FAQ accordion, contact information |

## Project Structure

```
OASIC/
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
├── README.md
├── Report/
│   ├── Devixo_Task_02_OASIC_Report.pdf
│   └── oasic_design_system.md
├── Screenshots/
│   ├── Desktop/
│   │   ├── 01-Home/
│   │   ├── 02-About/
│   │   ├── 03-Services/
│   │   ├── 04-Portfolio/
│   │   └── 05-Contact/
│   └── Mobile/
│       ├── 01-Home/
│       ├── 02-About/
│       ├── 03-Services/
│       ├── 04-Portfolio/
│       └── 05-Contact/
├── css/
│   ├── main.css
│   ├── responsive.css
│   └── pages/
│       ├── home.css
│       ├── about.css
│       ├── services.css
│       ├── portfolio.css
│       └── contact.css
├── js/
│   ├── core.js
│   ├── main.js
│   ├── navigation.js
│   ├── animations.js
│   ├── interactions.js
│   └── pages/
│       ├── home.js
│       ├── about.js
│       ├── services.js
│       ├── portfolio.js
│       └── contact.js
└── assets/
    ├── og-image.png
    ├── favicon.svg
    ├── fonts/
    │   ├── inter/inter-latin-variable.woff2
    │   └── manrope/manrope-latin-variable.woff2
    ├── icons/
    ├── images/
    └── video/
        └── oasic-showreel.mp4
```

## File Responsibilities

- `index.html`, `about.html`, `services.html`, `portfolio.html` and `contact.html`: semantic page structure, SEO metadata, Open Graph/Twitter tags, favicon links and file references.
- `css/main.css`: design tokens, reset, typography, header, navigation, footer, buttons, FAQ, modals, theme variables, print styles and reduced-motion handling.
- `css/responsive.css`: global responsive breakpoints and small-screen variable overrides.
- `css/pages/home.css`: home-specific hero, logo strip, showcase, agency, services preview and modal styling.
- `css/pages/about.css`: mission/vision cards, stats, process and team styling.
- `css/pages/services.css`: service blocks, capability lists, process steps and FAQ spacing.
- `css/pages/portfolio.css`: filters, project cards, featured Kontaco card, approach cards and project modal.
- `css/pages/contact.css`: contact form fields, validation states, contact cards and FAQ spacing.
- `js/core.js`: shared helpers for storage, theme, reveal, focus trapping, inert background, scroll locking, media queries and loader completion.
- `js/main.js`: loader initialization and safety fallback.
- `js/navigation.js`: mobile drawer, backdrop, active link, header state and menu focus handling.
- `js/animations.js`: scroll reveals, counters and typing animation.
- `js/interactions.js`: FAQ accordions, theme toggle and scroll-to-top button.
- `js/pages/home.js`: showreel modal, showcase slider, testimonial slider and live service preview.
- `js/pages/portfolio.js`: category filters, live filter status and project modal deep links.
- `js/pages/contact.js`: contact form validation and `mailto:` behavior.
- `assets/og-image.png`: homepage screenshot used in the README and as the Open Graph/Twitter preview image.
- `assets/video/oasic-showreel.mp4`: bundled showreel played from the home page modal.
- `Report/Devixo_Task_02_OASIC_Report.pdf`: task submission report.
- `Report/oasic_design_system.md`: design-system reference retained for the project.
- `Screenshots/Desktop/` and `Screenshots/Mobile/`: full-page and section-level captures for all five pages, including dark mode, mobile drawer, modal, filter and form states.

## SEO and Social Sharing

- Descriptive page titles, meta descriptions and responsive viewport metadata.
- Open Graph type, title, description and image metadata on every page.
- Twitter `summary_large_image` cards with `twitter:image` on every page.
- `assets/og-image.png` is the shared social preview image and the homepage screenshot shown above.
- Local SVG favicon at `assets/favicon.svg`.
- Theme-color metadata is synchronized with the active light or dark theme.
- Image paths are relative. Replace `og:image` and `twitter:image` with absolute production URLs before deploying if reliable link previews are required.

## Run Locally

No build step or dependency installation is required.

```bash
cd OASIC
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The pages can also be opened directly in a browser because images, fonts, scripts and styles use relative paths.

## Deployment

Upload the project root to any static host.

- **GitHub Pages:** push the folder to a repository, then use Settings → Pages → Deploy from a branch.
- **Netlify:** drag and drop the `OASIC` folder, or connect the repository and publish the project root.

Before going live, replace the live website placeholder link and convert the social image paths to absolute URLs.

## Screenshots

| Page | Desktop full page | Mobile full page |
|------|-------------------|------------------|
| Home | [Desktop](Screenshots/Desktop/01-Home/00-Full-Page.png) | [Mobile](Screenshots/Mobile/01-Home/00-Full-Page.png) |
| About | [Desktop](Screenshots/Desktop/02-About/00-Full-Page.png) | [Mobile](Screenshots/Mobile/02-About/00-Full-Page.png) |
| Services | [Desktop](Screenshots/Desktop/03-Services/00-Full-Page.png) | [Mobile](Screenshots/Mobile/03-Services/00-Full-Page.png) |
| Portfolio | [Desktop](Screenshots/Desktop/04-Portfolio/00-Full-Page.png) | [Mobile](Screenshots/Mobile/04-Portfolio/00-Full-Page.png) |
| Contact | [Desktop](Screenshots/Desktop/05-Contact/00-Full-Page.png) | [Mobile](Screenshots/Mobile/05-Contact/00-Full-Page.png) |

Additional captures:

- Dark mode: [desktop](Screenshots/Desktop/01-Home/00b-Full-Page-Dark-Mode.png) · [mobile](Screenshots/Mobile/01-Home/00b-Full-Page-Dark-Mode.png)
- Mobile menu: [drawer open](Screenshots/Mobile/01-Home/02b-Mobile-Menu-Drawer-Open.png)
- Showreel modal: [desktop](Screenshots/Desktop/01-Home/04b-Showreel-Modal-Open.png) · [mobile](Screenshots/Mobile/01-Home/04b-Showreel-Modal-Open.png)
- FAQ accordion: [desktop](Screenshots/Desktop/03-Services/04b-FAQ-Accordion-Expanded.png) · [mobile](Screenshots/Mobile/03-Services/04b-FAQ-Accordion-Expanded.png)
- Project modal: [desktop](Screenshots/Desktop/04-Portfolio/03c-Project-Detail-Modal-Open.png) · [mobile](Screenshots/Mobile/04-Portfolio/03c-Project-Detail-Modal-Open.png)
- Form validation: [desktop](Screenshots/Desktop/05-Contact/03b-Contact-Form-Validation-Errors.png) · [mobile](Screenshots/Mobile/05-Contact/03b-Contact-Form-Validation-Errors.png)

Section-level captures are available in [Screenshots/Desktop](Screenshots/Desktop) and [Screenshots/Mobile](Screenshots/Mobile). The homepage preview above is [assets/og-image.png](assets/og-image.png), which is also used as the Open Graph and Twitter preview image.

## Contact

- Email: [hello@oasic.agency](mailto:hello@oasic.agency)
- Website: [OASIC homepage](index.html)

## Notes

- The contact form validates locally and opens the visitor's email app with a prefilled message. It does not send data to a backend.
- With JavaScript off, the contact form falls back to a direct `mailto:` link and unused controls are hidden.
- No phone number, physical address or social profile URLs are invented; `hello@oasic.agency` is the single contact point.
- The showreel is bundled locally and opened in an accessible modal with native video controls.
- Theme starts from the saved choice, then the operating-system preference, then light mode.
- Fonts are bundled locally as `.woff2` files with system fallbacks.
- The design-system document is retained at `Report/oasic_design_system.md` as the project reference.
- The task report and desktop/mobile screenshot sets are included for submission review.
