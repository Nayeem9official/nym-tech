# NYM TECH Website

A multi-page digital agency website built with HTML, CSS and vanilla JavaScript.

## Pages
- `index.html` — Home
- `about.html` — About NYM TECH
- `services.html` — Services
- `portfolio.html` — Portfolio
- `pricing.html` — Packages
- `process.html` — Work process
- `contact.html` — Contact form
- `order.html` — Bengali smart multi-step order form with service-based packages and WhatsApp handoff
- `404.html` — Not-found page

## Shared assets
- `style.css` — shared responsive styles and interactions
- `app.js` — language/theme controls, contact form, shared WhatsApp links and scroll reveal
- `order.js` — conditional service selection, package presets, live order summary and WhatsApp order message
- `manifest.webmanifest`, `sw.js`, `icons/` — PWA assets

## WhatsApp contact
The floating WhatsApp button and contact links use the Bangladesh number in international format: `8801806240910`. To change it, update `WHATSAPP_NUMBER` near the top of `app.js` and the direct link in `404.html`.

## Publish on GitHub Pages
Upload the contents of this folder to the root of the `nym-tech` repository, keeping the folder structure intact. Open `index.html` after deployment.

## Notes
The site uses Firebase for inquiry storage when the configured Firebase project is available. Test the live form and Firebase security rules after deployment.


## Latest refinement
- Homepage Explore cards now have clearer title/description spacing.
- Footer service links consistently show Business Website, E-commerce Website, and Custom Web App.
- Logo images use local relative paths (`./icons/logo.png`), avoiding insecure HTTP logo requests.
- Service worker cache version updated to refresh the revised assets.
- Added a Bengali smart order flow for all six services listed on the Services page.
- Order details are prepared locally in the browser and handed off to WhatsApp; no new database collection is used.
