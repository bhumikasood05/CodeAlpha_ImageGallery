# ObsidianFrame — Visual Discovery Image Gallery

A dark-themed, Pinterest-inspired visual discovery gallery built with **semantic HTML5**, **modern CSS3**, and **Vanilla JavaScript (ES6+)** for the **CodeAlpha Frontend Development Internship (Task 1)**.

No React, Bootstrap, Tailwind CSS, login walls, or external UI frameworks are used.

---

## Live Demo

- **Status:** Not yet deployed to GitHub Pages.
- Once published via **Settings → Pages** in your GitHub repository, add your verified live URL here:
  `https://bhumikasood05.github.io/CodeAlpha_ImageGallery/`

---

## What Makes ObsidianFrame Stand Out (Pinterest-Plus)

| Feature | Why It's Better |
| :--- | :--- |
| **Private `Saved` Collection (`localStorage`)** | Pin & organize favorites instantly in your browser — **zero login wall required** |
| **Clickable `#tag` Mood Discovery** | Pivot instantly from any tag chip in the header or inside the Lightbox |
| **`Similar Frames` Visual Engine** | Lightbox recommends 4 related frames scored by shared tags and category |
| **One-Click Full-Res Download** | Download any image directly from the Lightbox with zero redirects |
| **Keyboard-First Navigation** | Fast shortcuts (`/`, `S`, `←`, `→`, `Esc`, `Tab` focus trap) |
| **Dark Editorial Calm** | Zero clutter, zero ad cards, smooth animations & `prefers-reduced-motion` support |

---

## Core Features

- **18 Curated Local Photographs:** Balanced across **Nature (5)**, **Architecture (4)**, **Technology (4)**, and **Travel (5)** inside `assets/images/` — works offline and on GitHub Pages without broken external links.
- **Responsive Masonry Layout:** Native CSS multi-column masonry grid adapting cleanly from **4 columns** (desktop) → **3 columns** (laptop) → **2 columns** (tablet) → **1 column** (mobile) with zero horizontal overflow.
- **Category & Saved Filtering:** Filter instantaneously by **All**, **Nature**, **Architecture**, **Technology**, **Travel**, and **Saved** with live per-category counts.
- **Real-Time Search & `#tag` Discovery:** Dynamic filtering across titles, descriptions, categories, locations, years, and mood tags (supports leading `#`), combined with category filters and a friendly empty state.
- **Fullscreen Lightbox Modal:** Displays the large image, title, location, year, resolution badge (e.g., `1280 × 853`), description, clickable `#tags`, **Save** toggle, **Download** button, **Previous / Next** buttons, and **Similar Frames** recommendations.
- **Keyboard Shortcuts:**
  - `/` — Focus the search bar
  - `S` — Save / unsave the active photo inside the Lightbox
  - `←` / `→` — Navigate previous / next image in Lightbox
  - `Esc` — Close Lightbox (or clear active search text)
  - `Tab` / `Shift+Tab` — Focus stays trapped inside the open Lightbox and restores to the triggering card on close
- **XSS-Safe DOM Rendering:** Builds all cards, tags, status banners, and related frames with `document.createElement()` and `textContent` — never inserts untrusted input via `innerHTML`.
- **Performance & Reliability:** Explicit image `width` / `height` + CSS `aspect-ratio` containers prevent layout shifts; lazy-loading below the fold; adjacent image preloading in Lightbox; SVG broken-image fallback.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Markup | Semantic HTML5 + ARIA attributes |
| Styling | CSS3 (Custom Properties, Grid, Flexbox, CSS Columns, Media Queries) |
| Interactivity | Vanilla JavaScript (ES6+, Event Delegation, `localStorage`, Safe DOM APIs) |
| Media | 18 visually verified `.jpg` photographs stored in `assets/images/` |

---

## Folder Structure

```text
CodeAlpha_ImageGallery/
│
├── assets/
│   ├── images/      # 18 local curated photographs (Nature, Architecture, Tech, Travel)
│   └── screenshots/ # Desktop, masonry, Lightbox & mobile preview captures
│
├── index.html      # Semantic page structure, mood tags, lightbox & toast
├── style.css       # Dark theme design system, masonry grid & responsive rules
├── script.js       # Dataset, Saved boards, search, Similar Frames & lightbox logic
├── README.md       # Project documentation
└── .gitignore      # OS and editor ignores
```

---

## Getting Started (Run Locally)

1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/bhumikasood05/CodeAlpha_ImageGallery.git
   cd CodeAlpha_ImageGallery
   ```

2. **Open in the browser:**
   - Double-click `index.html`, **or**
   - Run a local static server:
     ```bash
     python -m http.server 8000
     ```
     Then visit `http://localhost:8000`.

No build step or `npm install` is required.

---

## Screenshots

### Desktop Hero & Discovery Bar
![ObsidianFrame Desktop Hero and Discovery Bar](assets/screenshots/desktop-hero.png)

### Responsive Masonry Gallery
![ObsidianFrame Masonry Grid with Save Overlay](assets/screenshots/desktop-masonry.png)

### Fullscreen Lightbox with Tags & Similar Frames
![ObsidianFrame Fullscreen Lightbox with Similar Frames](assets/screenshots/lightbox-preview.png)

### Mobile Responsive Layout (`390 × 844`)
<img src="assets/screenshots/mobile-view.png" alt="ObsidianFrame Mobile Responsive Layout" width="320">

---

## Deploying to GitHub Pages

1. Push this repository to GitHub named `CodeAlpha_ImageGallery`.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch** → **`main`** → **`/ (root)`** → **Save**.
4. Verify the live URL after 1–2 minutes and update the **Live Demo** section above.

---

## Image Sources

Local gallery assets combine cohesive editorial photography and curated open-license photographs from **Wikimedia Commons** (including Sossusvlei Dune 45, Pantheon Rome, Budapest Parliament, Iceland Aurora, Porto Optics Lab, and Dülmen Morning Mist).

---

## Internship Attribution

Developed as **Task 1 — Image Gallery** for the **CodeAlpha Frontend Development Internship**.

## License

MIT License — see [LICENSE](LICENSE).
