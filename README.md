# EWTLB — Explore Worlds Through Lost Beauty

A conceptual digital museum built for the **Advanced CSS3 & Responsive Architecture** internship assignment.

## Project overview

EWTLB is a single-page, multi-section digital museum experience showcasing civilizations, artifacts, and historical stories. It is built entirely with semantic HTML5, custom CSS3, and vanilla JavaScript — no frameworks, no build tools, no prebuilt component libraries.

## Tech stack

- Semantic HTML5
- Custom CSS3 (CSS Grid, Flexbox, custom properties, `clamp()`, `prefers-reduced-motion`)
- Vanilla JavaScript (ES5-compatible IIFEs, modern browser compatible)
- Inline SVG icons and original CSS/SVG placeholder illustrations

## Core requirements demonstrated

- **Custom CSS Grid**: hero asymmetric composition, featured exhibition, civilization collections, artifact archive, timeline, stories, footer.
- **Custom Flexbox**: navigation, buttons, filter controls, card content, footer navigation, dialog layout.
- **Mobile-first responsiveness**: base styles target mobile; progressive enhancements at `480px`, `768px`, `1024px`, `1440px`, and `1920px`.
- **CSS custom properties**: colour tokens, spacing scale, typography scale, radii, shadows, transitions.
- **Light/dark themes**: `data-theme` attribute, `localStorage` persistence, system preference fallback, pre-paint inline script to prevent theme flash.
- **Accessibility**: semantic landmarks, visible focus styles, keyboard-accessible mobile menu, accessible `<dialog>`, `aria-pressed` filters, descriptive alt text, reduced-motion support.
- **Original branding**: EWTLB logo is an original SVG mark; all descriptions are original editorial copy.

## File structure

```text
ewtlb-digital-museum/
├── index.html
├── css/
│   ├── tokens.css
│   ├── reset.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   ├── animations.css
│   ├── themes.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── theme.js
│   └── gallery.js
├── assets/
│   ├── images/
│   └── icons/
├── README.md
└── ASSET_CREDITS.md```