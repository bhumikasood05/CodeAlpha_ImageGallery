# ObsidianFrame — Advanced Image Gallery

A dark-themed, responsive masonry image gallery built with **semantic HTML5**, **modern CSS3**, and **Vanilla JavaScript (ES6+)** for the **CodeAlpha Frontend Development Internship (Task 1)**.

No React, Bootstrap, Tailwind CSS, or external UI frameworks are used.

---

## Live Demo

- **Status:** Not yet deployed to GitHub Pages.
- Once published via **Settings → Pages** in your GitHub repository, add your verified live URL here:
  `https://<your-username>.github.io/CodeAlpha_ImageGallery/`

---

## Features

- **Dark Editorial UI:** Minimal obsidian color system (`#0b0d10`) with warm gallery-gold accents (`#e2b86b`), glassmorphic sticky header, and clean typography (`Fraunces` + `Inter` with system font fallbacks).
- **Responsive Masonry Layout:** Native CSS multi-column masonry grid adapting cleanly from **4 columns** (desktop) → **3 columns** (laptop) → **2 columns** (tablet) → **1 column** (mobile) with zero horizontal overflow.
- **Category Filtering:** Instant filtering across **All**, **Nature**, **Architecture**, **Technology**, and **Travel** with live per-category item counts.
- **Real-Time Search:** Dynamic filtering across image titles, descriptions, categories, locations, years, and tags. Supports combined category + search queries, clear (`×`) button, and a friendly empty state.
- **Fullscreen Lightbox Preview:** Smooth animated modal showing the large photograph, title, location, year, category pill, description, and counter (`01 / 12`), plus **Previous / Next** navigation and **outside-click dismissal**.
- **Keyboard Accessibility:**
  - `/` — Focus the search bar
  - `←` / `→` — Navigate previous / next image in lightbox
  - `Esc` — Close the lightbox (or clear active search text)
  - `Tab` / `Shift+Tab` — Focus stays trapped inside the open lightbox and returns to the triggering card on close
- **Performance & Reliability:**
  - 12 cohesive, locally hosted high-resolution photographs inside `assets/images/` (works offline and on GitHub Pages without broken external links)
  - Intrinsic `aspect-ratio` containers plus explicit image `width`/`height` attributes to prevent layout shifts
  - Lazy loading for below-the-fold images and silent adjacent-image preloading inside the lightbox
  - Inline SVG fallback graphic if any image fails to load
  - Respects `@media (prefers-reduced-motion: reduce)`
- **XSS-Safe DOM Rendering:** Builds gallery cards, category chips, and live search feedback with `document.createElement()` and `textContent` — never inserts user input via `innerHTML`.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Markup | Semantic HTML5 + ARIA attributes |
| Styling | CSS3 (Custom Properties, Grid, Flexbox, CSS Columns, Media Queries) |
| Interactivity | Vanilla JavaScript (ES6+, Event Delegation, Safe DOM APIs) |
| Media | Local optimized `.jpg` photography inside `assets/images/` |

---

## Folder Structure

```text
CodeAlpha_ImageGallery/
│
├── assets/
│   └── images/
│       ├── arch-concrete-atrium.jpg
│       ├── arch-glass-skyline.jpg
│       ├── arch-spiral-staircase.jpg
│       ├── nature-emerald-falls.jpg
│       ├── nature-misty-peaks.jpg
│       ├── tech-minimal-desk.jpg
│       ├── tech-server-corridor.jpg
│       ├── tech-silicon-macro.jpg
│       ├── travel-amalfi-coast.jpg
│       ├── travel-iceland-road.jpg
│       ├── travel-kyoto-alley.jpg
│       └── travel-moroccan-arch.jpg
│
├── index.html      # Semantic page structure and lightbox dialog
├── style.css       # Dark theme design system, masonry grid, responsive rules
├── script.js       # Image dataset, filtering, search, lightbox & keyboard logic
├── README.md       # Project documentation
└── .gitignore      # OS and editor ignores
```

---

## Getting Started (Run Locally)

1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/<your-username>/CodeAlpha_ImageGallery.git
   cd CodeAlpha_ImageGallery
   ```

2. **Open in the browser:**
   - Double-click `index.html`, **or**
   - Run a lightweight local static server (recommended):
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`.

No build step or `npm install` is required.

---

## Screenshots

> Add captured screenshots inside an `assets/screenshots/` folder and link them below before final submission.

- **Desktop Masonry Gallery:** _Add screenshot_
- **Fullscreen Lightbox View:** _Add screenshot_
- **Tablet / Mobile Responsive View:** _Add screenshot_

---

## Deploying to GitHub Pages

1. Push this project to a GitHub repository named `CodeAlpha_ImageGallery`.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. Wait 1–2 minutes for GitHub Pages to publish, then verify the live URL and update the **Live Demo** section above.

---

## Future Improvements

- Add touch swipe gestures (`touchstart` / `touchend`) for mobile lightbox navigation.
- Add optional subtle zoom-in inspection inside the lightbox.
- Add URL hash syncing so filtered views or specific images can be shared directly.
- Expand the collection with additional photography across every category.

---

## Internship Attribution

Developed as **Task 1 — Image Gallery** for the **CodeAlpha Frontend Development Internship**.
