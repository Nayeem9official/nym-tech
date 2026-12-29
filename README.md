# NYM TECH Website

A multi-page, founder-led digital studio website built with HTML, CSS and vanilla JavaScript. The site presents NYM TECH as an independently run studio; it does not imply a staffed agency team.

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


## Professional studio refinement
- Clarified NYM TECH's positioning as an independent, founder-led digital studio.
- Added transparent founder-led collaboration information to the About page in Bengali and English.
- Added portfolio category filters and same-page project detail modals.
- Added basic Organization structured data without fabricated address, ratings, clients, or team information.
- Updated the service-worker cache version so deployed browsers can refresh the revised assets.


## Client confidence refinement
- Added a bilingual project-clarity section covering written scope, milestone approvals, progress updates, QA and handover.
- Clarified that NYM TECH is currently founder-led while allowing future specialist roles without implying a current staffed team.
- No client testimonials, team members, office details, certifications, ratings or performance statistics were invented.


## Agency Upgrade — 26 December 2026

- Refined the homepage positioning around business websites, e-commerce and custom web applications.
- Added transparent portfolio/service indicators without inventing client satisfaction or years-of-experience claims.
- Added an honest delivery-approach section instead of fabricated team member profiles.
- Expanded project inquiries with optional budget and timeline fields; both are included in Firestore records and the WhatsApp message.
- Added Privacy Policy and Terms of Service pages and linked them in the footer.
- Updated the service-worker cache version and sitemap for the new legal pages.

Before publishing, review the legal text against the actual data handling and project contracts, and test the inquiry flow with the live Firebase configuration.


## Hosting and release notes — 29 December 2026

- GitHub Pages remains the source repository / CV-friendly project link; Cloudflare Pages is the primary live deployment.
- Both deployments should build from the same repository and branch. Do not maintain separate edited copies.
- Canonical URLs and the sitemap currently point to the primary Cloudflare Workers site (`https://nym-tech.nym-tech.workers.dev/`). This keeps search engines from treating the GitHub Pages backup as a separate primary site.
- The service worker now uses a versioned cache, tolerates individual asset fetch failures during installation, and serves `offline.html` when navigation fails offline.
- The chatbot now validates HTTP success and the shape of the JSON reply before rendering or saving a response.

### Before calling a release production-ready

1. Test the Cloudflare deployment and GitHub Pages deployment separately, including all page routes and asset paths.
2. Test the chatbot against its live Worker endpoint from both origins; confirm CORS allows both hostnames.
3. Verify Firestore security rules in Firebase Console. The browser Firebase configuration is public by design; access control must be enforced by Firebase rules and any applicable App Check configuration.
4. Test contact/order flows, WhatsApp handoff, language/theme controls, PWA install, service-worker update, and offline fallback on mobile.
5. Confirm the Cloudflare primary domain and sitemap in Google Search Console.


## Chatbot connection notes — 29 December 2026

- The website host (`nym-tech.nym-tech.workers.dev`) and the AI API (`nym-tech-ai.nym-tech.workers.dev`) are separate Cloudflare Workers. Do not replace the API URL with the website URL.
- The browser chatbot sends requests to the AI Worker configured as `WORKER_URL` in `chat-widget.js`.
- The AI Worker must explicitly allow these browser origins through CORS: `https://nayeem9official.github.io` and `https://nym-tech.nym-tech.workers.dev`. The GitHub Pages project path is not part of the Origin header.
- On a failed or empty API response, the chat now restores the user's text in the input so it can be retried without retyping.
- The AI Worker source and its live CORS/response behavior were not included in this website archive, so backend connectivity still needs a separate check before release. Never publish API secrets or private keys in the website repository.
