# PowerHouse Fitness — Premium Gym Landing Page

A luxury, high-converting, fully responsive gym landing page built with **HTML5**, **Tailwind CSS (CDN)**, and **vanilla JavaScript** — no frameworks, no jQuery, no animation libraries.

---

## 📁 Folder Structure

```
PowerHouse/
├── index.html          # Main landing page (all 14 sections)
├── css/
│   └── style.css       # Custom styles, animations, design tokens
├── js/
│   └── script.js       # All interactivity (vanilla JS, no dependencies)
├── assets/
│   └── images/         # Place a favicon.png here (see Images section)
└── README.md
```

---

## 🚀 Installation

No build step required.

1. Download or clone the `PowerHouse/` folder.
2. Open `index.html` directly in any modern browser, **or**
3. Serve it locally for the best experience (recommended so relative paths and the map embed behave correctly):

   ```bash
   # Python
   python3 -m http.server 8080

   # Node (http-server)
   npx http-server .
   ```
4. Visit `http://localhost:8080`.

---

## 🎨 Colors

| Token          | Hex       | Usage                          |
|----------------|-----------|---------------------------------|
| Background      | `#09090B` | Page background                |
| Card            | `#18181B` | Cards, panels, form fields base |
| Border          | `#27272A` | Card borders, dividers          |
| Accent (Lime)   | `#84CC16` | CTAs, highlights, active states |
| Secondary       | `#FFFFFF` | Headlines, body text            |

All colors are defined once as CSS custom properties in `css/style.css` (`:root`) **and** mirrored in the Tailwind config inside `index.html`, so you only need to update them in two places to fully re-theme the site.

---

## 🔤 Fonts

The page uses **Outfit** from Google Fonts (weights 300–900), loaded via:

```html
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
```

To change the typeface, swap this link and update `fontFamily.display` inside the Tailwind config script in `index.html`.

---

## 🛠️ Customization

- **Text content** — All copy lives directly in `index.html`; search for the section comment blocks (e.g. `<!-- 1. HERO SECTION -->`) to jump straight to what you need.
- **Colors** — Update the `:root` variables in `style.css` and the `tailwind.config` block in `index.html`.
- **Sections** — Every section is a self-contained `<section>` tag with a matching id/aria-label, so sections can be reordered, duplicated, or removed independently.
- **Pricing plans** — Each plan is a standalone card inside the `#pricing` section; duplicate a `.pricing-card` block to add more tiers.
- **Animations** — All scroll-reveal elements use the `.reveal` class plus a direction modifier (`.reveal-up`, `.reveal-left`, `.reveal-right`, `.reveal-zoom`, `.reveal-scale`). Add/remove these classes on any element to control its entrance animation.

---

## 🖼️ Image Replacement

All images currently point to royalty-free Unsplash URLs so the page looks complete out of the box. To use your own:

1. Drop your image files into `assets/images/`.
2. Replace the corresponding `src="https://images.unsplash.com/..."` attribute in `index.html` with your local path, e.g. `assets/images/hero.jpg`.
3. Keep the existing `alt` text pattern (descriptive, keyword-relevant) for SEO and accessibility.
4. For the hero background, update the URL inside the `.hero-bg` rule in `style.css`.
5. Add a real `favicon.png` (512×512 recommended) to `assets/images/` — the `<link rel="icon">` tag in `index.html` already points there.

> All Unsplash URLs used are free-to-use under the Unsplash License and served directly from Unsplash's CDN — no attribution required, but crediting photographers is appreciated.

---

## ⚙️ Features Included

- Sticky glassmorphism navbar with scroll-aware background + mobile hamburger menu
- Hero section with animated background shapes, slow-zoom image, floating stat cards, and scroll indicator
- Trusted brands strip, animated statistics counters
- "Why Choose Us" cards with hover glow
- Programs grid with image hover-zoom
- Draggable before/after transformation comparison slider
- Trainer cards with hover-reveal social icons
- 3-tier pricing table with a highlighted "Pro" plan
- Vanilla JS testimonial slider (buttons, dots, swipe support, autoplay)
- Animated FAQ accordion
- Gradient CTA banner
- Contact section with form validation + embedded map
- Footer with newsletter sign-up
- Scroll progress bar, back-to-top button, button ripple effect, lightweight parallax
- Intersection-Observer-powered scroll reveals (fade-up / left / right / zoom / scale)
- `prefers-reduced-motion` support and visible keyboard focus states throughout

---

## 📈 SEO & Performance

- Semantic HTML5 landmarks (`header`, `main`, `section`, `footer`) with `aria-label`s
- Meta title, description, canonical URL
- Open Graph + Twitter Card tags
- `ExerciseGym` Schema.org JSON-LD structured data
- Lazy-loaded images (`loading="lazy"`) with fade-in on load
- No external JS/CSS frameworks — only Tailwind's CDN script and one Google Fonts request

---

## 🌐 Deployment

This is a fully static site — deploy it anywhere that serves static files:

- **GitHub Pages** — push the `PowerHouse/` contents to a repo and enable Pages on the `main` branch.
- **Netlify / Vercel** — drag-and-drop the folder or connect the repo; no build command needed.
- **Any static host** (S3, Cloudflare Pages, Firebase Hosting, cPanel, etc.) — upload the folder as-is.

---

## 🙌 Credits

- Images: [Unsplash](https://unsplash.com)
- Font: [Outfit by Google Fonts](https://fonts.google.com/specimen/Outfit)
- Framework: [Tailwind CSS](https://tailwindcss.com) (via CDN)

---

## 📄 License

This template is provided for personal and commercial use in your own projects. Replace all placeholder content (address, phone, email, images, brand names) before deploying to production.
