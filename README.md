# FRAME & VOWS — Luxury Indian Wedding Photography Website

A luxury, editorial Indian wedding photography studio demonstration website built by **Vecturo** to showcase modern digital craftsmanship for wedding photography studios across **Delhi NCR**.

Built with clean semantic HTML5, modular CSS, and zero-dependency ES Modules—requiring no build pipeline and ready for instant static deployment.

---

## Project Structure

```text
├── index.html                  # Home Page (/)
├── portfolio/index.html        # Portfolio Page (/portfolio/)
├── services/index.html         # Services Page (/services/)
├── about/index.html            # About Page (/about/)
├── contact/index.html          # Contact Page (/contact/)
├── favicon.svg                 # Studio monogram favicon
├── robots.txt                  # Search engine rules
├── sitemap.xml                 # Clean URL sitemap
└── assets/
    ├── css/
    │   ├── tokens.css          # Colour palette, typography & spacing tokens
    │   ├── base.css            # Base reset, editorial typography & reveal animations
    │   ├── components.css      # Header, mobile drawer, buttons, footer & lightbox
    │   └── pages.css           # Page-specific editorial grids & layouts
    └── js/
        ├── config.js           # Central studio branding, address, phone & WhatsApp config
        ├── data.js             # Curated imagery URLs, stories, services & team profiles
        ├── components.js       # Reusable Header, Drawer, Footer, CTA & Lightbox viewer
        ├── animations.js       # Header scroll state & IntersectionObserver reveals
        ├── portfolio.js        # Category filters & full-screen lightbox binding
        └── contact.js          # Client-side validation & WhatsApp enquiry builder
```

---

## 1. How to Run the Project Locally

Because the site uses standard ES Modules (`<script type="module">`) and root-relative paths (`/assets/...`), serve the root folder over HTTP rather than opening `index.html` via `file://`.

### Option A: Using Python (Pre-installed on most systems)

```bash
cd "d:\weeding website"
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

### Option B: Using Node.js (if installed)

```bash
npx serve .
```

### Option C: VS Code Live Server

Open the project folder in VS Code and click **Go Live** using the **Live Server** extension.

---

## 2. How to Change the Studio Name

1. Open `assets/js/config.js`.
2. Update `studioName` and `studioSubline` inside `STUDIO_CONFIG`:
   ```js
   studioName: 'YOUR STUDIO NAME',
   studioSubline: 'Delhi NCR · Fine Art Weddings',
   ```
3. Update the `<title>`, `<meta>`, and JSON-LD `name` tags inside the five HTML files (`index.html`, `portfolio/index.html`, `services/index.html`, `about/index.html`, `contact/index.html`), as well as the monogram text in `favicon.svg`.

---

## 3. How to Replace Images

All imagery is curated in `assets/js/data.js`.

- **To use your own local images:** Place your optimized `.webp` or `.jpg` photographs in an `assets/images/` folder and replace the `px('...')` helper calls in `assets/js/data.js` with relative root paths such as `'/assets/images/hero-varmala.webp'`.
- **To replace Pexels URLs:** Swap the Pexels photo IDs inside `HERO_IMAGE`, `INTRO_IMAGES`, `FEATURED_STORIES`, `HOME_SERVICES_TEASER`, `JOURNAL_GALLERY`, `PORTFOLIO_ITEMS`, `SERVICES_LIST`, and `TEAM_PROFILES` in `assets/js/data.js`.
- Also update the hero image URL inside `index.html` (`#hero-image` and `og:image`) and the `og:image` meta tags in subpages so social previews reflect your new photography.

---

## 4. How to Update Phone Number & WhatsApp Link

1. Open `assets/js/config.js`.
2. Update:
   ```js
   phoneDisplay: '+91 98XXX XXXXX',
   phoneHref: 'tel:+9198XXXXXXXX',
   whatsappNumber: '9198XXXXXXXX', // Digits only with country code, no '+' or spaces
   whatsappDefaultMessage: 'Hello ..., we would like to enquire about wedding photography.',
   ```
3. Every header CTA, mobile drawer button, footer link, and contact page WhatsApp handoff dynamically reads from `STUDIO_CONFIG`.

---

## 5. How to Modify Contact Information

In `assets/js/config.js`, update:
- `city`
- `addressLine1`
- `addressLine2`
- `hours`
- `email`
- `instagramHandle` and `instagramUrl`

Also update the fallback `href`/`mailto:` attributes and JSON-LD address block in `index.html` and `contact/index.html` so search crawlers and non-JS environments see the exact same details.

---

## 6. How to Deploy the Website

Because there is no build step, the entire directory is deployment-ready as-is:

1. **Vercel:** Import the Git repository or run `vercel --prod` from the project root (Framework Preset: *Other*, Output Directory: `.`).
2. **Netlify:** Drag and drop the project folder into Netlify Drop, or connect your repo with no build command and publish directory `.`.
3. **Cloudflare Pages / GitHub Pages / cPanel:** Upload all files directly to your public root (`public_html` or repo root). Folder routes (`/portfolio/`, `/services/`, `/about/`, `/contact/`) work automatically without `.html` extensions.

Before going live with a real domain, replace `https://frameandvows.example` in `robots.txt` and `sitemap.xml` with your production domain.
