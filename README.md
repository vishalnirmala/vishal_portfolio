# Vishal P Portfolio

A responsive, dependency-free static portfolio website built with HTML, CSS, and JavaScript. Content, experience, projects, skills, contact details, and `resume.pdf` were added from `resume17_11.pdf`.

## Preview

No build step or package installation is required. Open `index.html` in a browser, or serve this folder with any local static-file server.

## Customize

- Edit introductory copy, project descriptions, skills, and contact details in `index.html`.
- Adjust colors, spacing, and typography in `styles.css`.
- Keep project claims accurate; add screenshots, live demos, and outcomes when available.
- Add only verified experience, education, certifications, and contact information.

### UI at a glance (what to edit where)

| To change… | Edit in… |
| --- | --- |
| Text, sections, projects, links | `index.html` |
| Colors (`--accent`, `--accent-2`), fonts, spacing, card hover effects | `:root` variables and component rules in `styles.css` |
| Mobile layout (menu breakpoint) | `@media (max-width: 680px)` in `styles.css` |
| Dark / light theme, mobile menu, scroll animations | `script.js` |
| Browser tab icon | `assets/favicon.svg` |
| Photo | Replace `assets/profile.jpeg` (keep the same filename, or update the `src` in `index.html`) |

Features: sticky blurred header with active-section highlighting, mobile hamburger
menu, dark-mode toggle (remembers your choice), gradient-ringed hero profile photo,
numbered section headings with gradient underlines, a scroll progress bar, and a
floating back-to-top button, scroll-reveal animations (disabled for reduced-motion
users), custom gradient
project/skill cards, a 2.5D interactive background (tilting layers, cursor tilt,
and scroll parallax), SEO/Open Graph tags, a custom `404.html`, and a `.nojekyll`
file so GitHub Pages serves the site exactly as-is.

## Replace or update the résumé

1. Replace `resume.pdf` with an updated PDF using the same filename, or update the `href`.
2. Commit and push the PDF and any corresponding content changes in `index.html`.
3. The `#resume`, hero, and contact sections already include résumé download links.

## Deploy with GitHub Pages

Repository: https://github.com/vishalnirmala/vishal_portfolio

This site is already live: pushing to `main` automatically redeploys it.

1. Push the `main` branch.
2. In GitHub, open **Settings → Pages** (one-time setup).
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select **`main`** and **`/ (root)`**, then save.

Project-page URL: **https://vishalnirmala.github.io/vishal_portfolio/**

After pushing, wait about a minute, then hard-refresh (Ctrl+F5) the live URL to see the update.

For a root user site at `https://vishalnirmala.github.io`, use a repository named `vishalnirmala.github.io` instead. If a framework is added later, configure its base path for this repository name; this template uses relative paths and needs no base-path configuration.
