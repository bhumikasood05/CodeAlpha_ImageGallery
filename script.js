/* ==========================================================================
   ObsidianFrame — CodeAlpha Visual Discovery Gallery (Pinterest-Plus)
   Vanilla JavaScript (ES6+) | Zero Frameworks | Safe DOM APIs | localStorage
   ========================================================================== */

(() => {
  "use strict";

  /* 1. Data Layer (kept cleanly separated from rendering logic)
     -------------------------------------------------------------------------- */
  const SAVED_STORAGE_KEY = "obsidianframe_saved_v1";
  const GALLERY_CATEGORIES = ["All", "Nature", "Architecture", "Technology", "Travel", "Saved"];

  const DISCOVERY_TAGS = [
    "night",
    "minimal",
    "gold",
    "mist",
    "mountains",
    "water",
    "geometry",
    "macro",
    "lights",
    "dusk",
    "horizon",
    "shadow"
  ];

  /**
   * Inline SVG fallback displayed if an image fails to load.
   */
  const FALLBACK_IMAGE_SRC =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#171c24"/>
            <stop offset="100%" stop-color="#0e1116"/>
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="url(#bg)"/>
        <g fill="none" stroke="#e2b86b" stroke-opacity="0.45" stroke-width="2">
          <rect x="330" y="220" width="140" height="110" rx="14"/>
          <path d="m346 312 34-34 26 26 20-20 28 28"/>
          <circle cx="372" cy="256" r="9"/>
        </g>
      </svg>`
    );

  /**
   * 18 visually verified local photographs inside assets/images/, ordered
   * intentionally across categories and aspect ratios so the masonry grid
   * keeps an engaging Pinterest-style vertical rhythm.
   */
  const GALLERY_IMAGES = [
    {
      id: "nature-misty-peaks",
      title: "Misty Alpine Ridge",
      category: "Nature",
      location: "Dolomites, Italy",
      year: "2026",
      ratio: "portrait",
      width: 864,
      height: 1152,
      src: "assets/images/nature-misty-peaks.jpg",
      alt: "Dramatic alpine mountain peaks rising through golden dawn mist above dark pine silhouettes",
      description:
        "Layered mountain crests emerge through low golden-hour fog while dark evergreens anchor the foreground in crisp slate shadows.",
      tags: ["mountains", "mist", "fog", "dawn", "gold", "alpine", "shadow"]
    },
    {
      id: "arch-glass-skyline",
      title: "Obsidian Towers",
      category: "Architecture",
      location: "Chicago, USA",
      year: "2026",
      ratio: "landscape",
      width: 1344,
      height: 756,
      src: "assets/images/arch-glass-skyline.jpg",
      alt: "Sleek dark glass skyscrapers at twilight reflecting warm amber sunset skies",
      description:
        "Curated twilight reflections ripple across monolithic glass facades, blending structural precision with warm dusk light.",
      tags: ["skyscraper", "glass", "city", "dusk", "lights", "minimal", "urban"]
    },
    {
      id: "tech-silicon-macro",
      title: "Silicon Microcosm",
      category: "Technology",
      location: "Eindhoven Studio",
      year: "2026",
      ratio: "square",
      width: 1024,
      height: 1024,
      src: "assets/images/tech-silicon-macro.jpg",
      alt: "Macro photograph of a dark silicon microprocessor wafer with intricate gleaming gold traces",
      description:
        "Extreme close-up of microscopic circuitry where brushed gold pathways resemble an illuminated aerial metropolis.",
      tags: ["chip", "silicon", "circuit", "gold", "hardware", "macro", "geometry"]
    },
    {
      id: "travel-kyoto-alley",
      title: "Rainy Lantern Lane",
      category: "Travel",
      location: "Kyoto, Japan",
      year: "2026",
      ratio: "portrait",
      width: 864,
      height: 1152,
      src: "assets/images/travel-kyoto-alley.jpg",
      alt: "Narrow wooden Kyoto alley after rain illuminated by warm amber paper lanterns",
      description:
        "Quiet blue-hour passage where traditional timber facades and glowing paper lanterns mirror across damp cobblestones.",
      tags: ["kyoto", "japan", "lights", "night", "rain", "street", "gold"]
    },
    {
      id: "nature-desert-dunes",
      title: "Dune 45 Ridges",
      category: "Nature",
      location: "Sossusvlei, Namibia",
      year: "2025",
      ratio: "photo",
      width: 1280,
      height: 853,
      src: "assets/images/nature-desert-dunes.jpg",
      alt: "Sculptural red-gold sand dune at sunrise cleanly split between sunlit ridge and deep shadow",
      description:
        "Crisp morning light carves Sossusvlei's towering sand crest into pure burnt amber and velvety shadow.",
      tags: ["desert", "dunes", "minimal", "gold", "shadow", "horizon", "geometry"]
    },
    {
      id: "arch-spiral-staircase",
      title: "Fibonacci Spiral",
      category: "Architecture",
      location: "Copenhagen, Denmark",
      year: "2025",
      ratio: "square",
      width: 1024,
      height: 1024,
      src: "assets/images/arch-spiral-staircase.jpg",
      alt: "Overhead symmetrical view of a dark spiral staircase with warm brushed-brass handrails",
      description:
        "A top-down study in geometric stillness where matte charcoal curves trace a continuous ribbon of brushed brass.",
      tags: ["stairs", "spiral", "gold", "symmetry", "minimal", "interior", "geometry"]
    },
    {
      id: "nature-emerald-falls",
      title: "Emerald Gorge Falls",
      category: "Nature",
      location: "Sk\u00F3gafoss Basin, Iceland",
      year: "2025",
      ratio: "tall",
      width: 832,
      height: 1248,
      src: "assets/images/nature-emerald-falls.jpg",
      alt: "Silky long-exposure waterfall descending dark volcanic cliffs lined with mossy ferns",
      description:
        "Long-exposure water ribbons soften stark black basalt walls, framed by lush emerald moss in deep canyon mist.",
      tags: ["waterfall", "water", "mist", "forest", "cliffs", "iceland", "shadow"]
    },
    {
      id: "tech-server-corridor",
      title: "Neural Corridor",
      category: "Technology",
      location: "Stockholm, Sweden",
      year: "2026",
      ratio: "landscape",
      width: 1344,
      height: 756,
      src: "assets/images/tech-server-corridor.jpg",
      alt: "Symmetrical dark modern data center corridor with subtle amber and cool-white LED lines",
      description:
        "Infinite perspective along matte-black compute racks where restrained linear lighting defines modern digital infrastructure.",
      tags: ["server", "datacenter", "lights", "night", "geometry", "minimal", "cloud"]
    },
    {
      id: "travel-budapest-night",
      title: "Danube Gold",
      category: "Travel",
      location: "Budapest, Hungary",
      year: "2025",
      ratio: "photo",
      width: 1280,
      height: 848,
      src: "assets/images/travel-budapest-night.jpg",
      alt: "Illuminated golden Hungarian Parliament reflected across the dark Danube river at night",
      description:
        "Architectural amber reflects dramatically over the Danube as twilight deepens across Budapest's historic waterfront.",
      tags: ["budapest", "night", "water", "lights", "gold", "dusk", "city"]
    },
    {
      id: "travel-iceland-road",
      title: "Northbound Horizon",
      category: "Travel",
      location: "Highlands, Iceland",
      year: "2026",
      ratio: "square",
      width: 1024,
      height: 1024,
      src: "assets/images/travel-iceland-road.jpg",
      alt: "Empty winding asphalt road crossing dark volcanic plains toward snow-dusted mountains",
      description:
        "A solitary stretch of dark tarmac threads through quiet volcanic fields toward brooding clouds and a golden horizon.",
      tags: ["road", "iceland", "mountains", "horizon", "dusk", "minimal", "journey"]
    },
    {
      id: "arch-domed-hall",
      title: "Pantheon Oculus",
      category: "Architecture",
      location: "Rome, Italy",
      year: "2025",
      ratio: "photo",
      width: 1280,
      height: 850,
      src: "assets/images/arch-domed-hall.jpg",
      alt: "Upward view of the coffered concrete dome and sunlit oculus of the Pantheon in Rome",
      description:
        "Two millennia of Roman engineering framed upward as stepped stone coffers converge around a bright open sky.",
      tags: ["dome", "rome", "geometry", "symmetry", "concrete", "interior", "minimal"]
    },
    {
      id: "travel-moroccan-arch",
      title: "Courtyard Passage",
      category: "Travel",
      location: "Marrakech, Morocco",
      year: "2025",
      ratio: "tall",
      width: 832,
      height: 1248,
      src: "assets/images/travel-moroccan-arch.jpg",
      alt: "Sunlit carved terracotta arch in a Moroccan riad opening to a geometric shadowed courtyard",
      description:
        "Warm afternoon light pours through intricately carved plasterwork, balancing serene stillness with ornate heritage craft.",
      tags: ["morocco", "arch", "shadow", "geometry", "gold", "courtyard", "heritage"]
    },
    {
      id: "tech-fiber-optics",
      title: "Photon Ring",
      category: "Technology",
      location: "Porto Optics Lab",
      year: "2025",
      ratio: "photo",
      width: 1280,
      height: 910,
      src: "assets/images/tech-fiber-optics.jpg",
      alt: "Glowing amber optical glass ring illuminated by focused laser light in a dark laboratory",
      description:
        "Precision fiber-optic illumination turns an optical glass disc into a luminous amber halo against dark lab hardware.",
      tags: ["optics", "fiber", "laser", "macro", "lights", "gold", "night"]
    },
    {
      id: "arch-concrete-atrium",
      title: "Monolith Lightwell",
      category: "Architecture",
      location: "Basel, Switzerland",
      year: "2026",
      ratio: "portrait",
      width: 864,
      height: 1152,
      src: "assets/images/arch-concrete-atrium.jpg",
      alt: "Minimalist brutalist concrete atrium crossed by diagonal shafts of warm afternoon sunlight",
      description:
        "Late-afternoon sun turns raw cast concrete into a silent sundial, drawing razor-sharp geometric diagonals across the space.",
      tags: ["concrete", "brutalist", "shadow", "minimal", "geometry", "interior", "gold"]
    },
    {
      id: "nature-aurora-night",
      title: "Arctic Glow",
      category: "Nature",
      location: "South Coast, Iceland",
      year: "2025",
      ratio: "photo",
      width: 1280,
      height: 854,
      src: "assets/images/nature-aurora-night.jpg",
      alt: "Starry night sky with soft green aurora and golden moonrise behind dark Icelandic mountains",
      description:
        "Soft emerald aurora ribbons meet a golden moonrise over silent coastal peaks under an expansive starry sky.",
      tags: ["aurora", "night", "mountains", "horizon", "iceland", "water", "lights"]
    },
    {
      id: "travel-amalfi-coast",
      title: "Cliffside Dusk",
      category: "Travel",
      location: "Amalfi Coast, Italy",
      year: "2026",
      ratio: "landscape",
      width: 1344,
      height: 756,
      src: "assets/images/travel-amalfi-coast.jpg",
      alt: "Coastal Mediterranean cliffside village glowing with warm lights at dusk over dark sea",
      description:
        "Terraced coastal homes flicker to life above the deep indigo sea as twilight settles gently along the cliffs.",
      tags: ["coast", "italy", "water", "dusk", "lights", "horizon", "village"]
    },
    {
      id: "nature-morning-mist",
      title: "Sunbeams in Mist",
      category: "Nature",
      location: "D\u00FClmen, Germany",
      year: "2025",
      ratio: "photo",
      width: 1280,
      height: 853,
      src: "assets/images/nature-morning-mist.jpg",
      alt: "Warm golden morning sunbeams filtering through misty oak trees over a quiet pasture",
      description:
        "Diagonal shafts of golden sunrise slice through autumn morning mist, turning a quiet meadow into soft painterly depth.",
      tags: ["mist", "dawn", "gold", "shadow", "trees", "autumn", "fog"]
    },
    {
      id: "tech-minimal-desk",
      title: "Midnight Studio Desk",
      category: "Technology",
      location: "Tokyo Studio",
      year: "2026",
      ratio: "portrait",
      width: 864,
      height: 1152,
      src: "assets/images/tech-minimal-desk.jpg",
      alt: "Minimalist dark walnut developer desk with warm brass lamp and mechanical keyboard at night",
      description:
        "A calm late-night workspace pairing dark walnut grain, tactile mechanical keys, and soft directional brass lighting.",
      tags: ["desk", "workspace", "minimal", "night", "gold", "lights", "developer"]
    }
  ];

  /* 2. Application State & Persistence
     -------------------------------------------------------------------------- */
  function loadSavedIds() {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (!raw) {
        return new Set();
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return new Set();
      }
      const validIds = new Set(GALLERY_IMAGES.map((item) => item.id));
      return new Set(parsed.filter((id) => typeof id === "string" && validIds.has(id)));
    } catch {
      return new Set();
    }
  }

  function persistSavedIds(savedSet) {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedSet)));
    } catch {
      // Storage unavailable (e.g., restricted private mode); fail silently.
    }
  }

  const state = {
    activeCategory: "All",
    searchQuery: "",
    filteredImages: [],
    lightboxPool: [],
    lightboxIndex: -1,
    savedIds: loadSavedIds(),
    lastFocusedElement: null,
    toastTimer: null
  };

  /* 3. Cached DOM References
     -------------------------------------------------------------------------- */
  const dom = {
    headerCount: document.getElementById("header-count"),
    headerSavedBtn: document.getElementById("header-saved-btn"),
    headerSavedCount: document.getElementById("header-saved-count"),
    searchForm: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    categoryFilters: document.getElementById("category-filters"),
    moodTags: document.getElementById("mood-tags"),
    resultsStatus: document.getElementById("results-status"),
    resetFilters: document.getElementById("reset-filters"),
    galleryGrid: document.getElementById("gallery-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyTitle: document.getElementById("empty-title"),
    emptyText: document.getElementById("empty-text"),
    emptyReset: document.getElementById("empty-reset"),
    footerYear: document.getElementById("footer-year"),
    lightbox: document.getElementById("lightbox"),
    lightboxImage: document.getElementById("lightbox-image"),
    lightboxCategory: document.getElementById("lightbox-category"),
    lightboxCounter: document.getElementById("lightbox-counter"),
    lightboxSave: document.getElementById("lightbox-save"),
    lightboxSaveLabel: document.getElementById("lightbox-save-label"),
    lightboxDownload: document.getElementById("lightbox-download"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxLocation: document.getElementById("lightbox-location"),
    lightboxDimensions: document.getElementById("lightbox-dimensions"),
    lightboxDescription: document.getElementById("lightbox-description"),
    lightboxTags: document.getElementById("lightbox-tags"),
    lightboxRelatedSection: document.getElementById("lightbox-related-section"),
    lightboxRelated: document.getElementById("lightbox-related"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    toast: document.getElementById("toast")
  };

  /* 4. Helper Utilities
     -------------------------------------------------------------------------- */
  const SVG_NS = "http://www.w3.org/2000/svg";

  function createSvgIcon(paths, size = 16, extraClass = "") {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (extraClass) {
      svg.setAttribute("class", extraClass);
    }

    paths.forEach((d) => {
      const path = document.createElementNS(SVG_NS, "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });
    return svg;
  }

  function createExpandIcon() {
    return createSvgIcon(["M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"], 16);
  }

  function createBookmarkIcon(size = 14, extraClass = "") {
    return createSvgIcon(["M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"], size, extraClass);
  }

  function formatCounter(index, total) {
    const pad = (value) => String(value).padStart(2, "0");
    return `${pad(index + 1)} / ${pad(total)}`;
  }

  function getCategoryCount(category) {
    if (category === "All") {
      return GALLERY_IMAGES.length;
    }
    if (category === "Saved") {
      return state.savedIds.size;
    }
    return GALLERY_IMAGES.filter((item) => item.category === category).length;
  }

  function matchesSearch(item, normalizedQuery) {
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      item.title,
      item.category,
      item.description,
      item.location,
      item.year,
      ...item.tags
    ]
      .join(" ")
      .toLowerCase();

    // Strip leading "#" so searching "#gold" behaves identically to "gold"
    return normalizedQuery
      .split(/\s+/)
      .map((term) => term.replace(/^#+/, ""))
      .filter(Boolean)
      .every((term) => searchable.includes(term));
  }

  function applyImageFallback(imgElement, mediaWrapper = null) {
    if (imgElement.dataset.fallbackApplied === "true") {
      return;
    }
    imgElement.dataset.fallbackApplied = "true";
    imgElement.src = FALLBACK_IMAGE_SRC;
    if (mediaWrapper) {
      mediaWrapper.classList.add("is-loaded", "is-broken");
    }
  }

  function showToast(message) {
    if (state.toastTimer) {
      window.clearTimeout(state.toastTimer);
    }
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    window.requestAnimationFrame(() => {
      dom.toast.classList.add("is-visible");
    });

    state.toastTimer = window.setTimeout(() => {
      dom.toast.classList.remove("is-visible");
      window.setTimeout(() => {
        if (!dom.toast.classList.contains("is-visible")) {
          dom.toast.hidden = true;
        }
      }, 220);
    }, 2200);
  }

  /**
   * Computes visually and thematically related frames scored by shared tags
   * and matching category — inspired by Pinterest's "More like this".
   */
  function getSimilarFrames(currentPhoto, limit = 4) {
    const currentTags = new Set(currentPhoto.tags);
    return GALLERY_IMAGES.filter((item) => item.id !== currentPhoto.id)
      .map((candidate) => {
        const sharedTags = candidate.tags.reduce(
          (acc, tag) => acc + (currentTags.has(tag) ? 1 : 0),
          0
        );
        const categoryBonus = candidate.category === currentPhoto.category ? 2 : 0;
        return { item: candidate, score: sharedTags * 2 + categoryBonus };
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((entry) => entry.item);
  }

  /* 5. Saved / Bookmark Actions
     -------------------------------------------------------------------------- */
  function syncSavedCountersUI() {
    const savedCount = state.savedIds.size;
    dom.headerSavedCount.textContent = String(savedCount);
    dom.headerSavedBtn.classList.toggle("is-active", state.activeCategory === "Saved");

    const savedChipCount = dom.categoryFilters.querySelector('[data-category="Saved"] .chip-count');
    if (savedChipCount) {
      savedChipCount.textContent = String(savedCount);
    }
  }

  function syncCardSaveButton(button, isSaved, photoTitle) {
    button.classList.toggle("is-saved", isSaved);
    button.setAttribute("aria-pressed", String(isSaved));
    button.setAttribute(
      "aria-label",
      isSaved ? `Remove ${photoTitle} from saved` : `Save ${photoTitle}`
    );
    const labelSpan = button.querySelector("span");
    if (labelSpan) {
      labelSpan.textContent = isSaved ? "Saved" : "Save";
    }
  }

  function syncLightboxSaveButton(photo) {
    const isSaved = state.savedIds.has(photo.id);
    dom.lightboxSave.setAttribute("aria-pressed", String(isSaved));
    dom.lightboxSaveLabel.textContent = isSaved ? "Saved" : "Save";
    dom.lightboxSave.setAttribute(
      "aria-label",
      isSaved ? `Remove ${photo.title} from saved (S)` : `Save ${photo.title} to collection (S)`
    );
  }

  function toggleSavePhoto(photoId) {
    const photo = GALLERY_IMAGES.find((item) => item.id === photoId);
    if (!photo) {
      return;
    }

    const willSave = !state.savedIds.has(photoId);
    if (willSave) {
      state.savedIds.add(photoId);
      showToast(`Saved "${photo.title}" to your collection`);
    } else {
      state.savedIds.delete(photoId);
      showToast(`Removed "${photo.title}" from Saved`);
    }

    persistSavedIds(state.savedIds);
    syncSavedCountersUI();

    // Update visible card button directly without rebuilding the whole grid
    const cardBtn = dom.galleryGrid.querySelector(`[data-save-id="${photoId}"]`);
    if (cardBtn) {
      syncCardSaveButton(cardBtn, willSave, photo.title);
    }

    // Update lightbox button if this photo is currently open
    const activeLightboxPhoto = state.lightboxPool[state.lightboxIndex];
    if (activeLightboxPhoto && activeLightboxPhoto.id === photoId) {
      syncLightboxSaveButton(photo);
    }

    // If user is currently viewing the Saved board and unsaved an item, refresh list
    if (!willSave && state.activeCategory === "Saved") {
      updateGallery();
    }
  }

  /* 6. Rendering Functions (strictly safe DOM APIs, zero untrusted innerHTML)
     -------------------------------------------------------------------------- */
  function renderCategoryChips() {
    const fragment = document.createDocumentFragment();

    GALLERY_CATEGORIES.forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-chip";
      button.dataset.category = category;
      button.setAttribute("aria-pressed", String(state.activeCategory === category));

      if (category === "Saved") {
        button.appendChild(createBookmarkIcon(14, "chip-bookmark"));
      }

      const label = document.createElement("span");
      label.textContent = category;

      const count = document.createElement("span");
      count.className = "chip-count";
      count.textContent = String(getCategoryCount(category));

      button.append(label, count);
      fragment.appendChild(button);
    });

    dom.categoryFilters.replaceChildren(fragment);
  }

  function renderMoodTags() {
    const fragment = document.createDocumentFragment();

    DISCOVERY_TAGS.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mood-tag";
      btn.dataset.moodTag = tag;
      btn.textContent = `#${tag}`;
      fragment.appendChild(btn);
    });

    dom.moodTags.replaceChildren(fragment);
  }

  function updateActiveChipUI() {
    const buttons = dom.categoryFilters.querySelectorAll("[data-category]");
    buttons.forEach((button) => {
      const isActive = button.dataset.category === state.activeCategory;
      button.setAttribute("aria-pressed", String(isActive));
    });
    dom.headerSavedBtn.classList.toggle("is-active", state.activeCategory === "Saved");
  }

  function updateActiveMoodTagUI() {
    const cleanQuery = state.searchQuery.trim().toLowerCase().replace(/^#+/, "");
    const buttons = dom.moodTags.querySelectorAll("[data-mood-tag]");
    buttons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.moodTag === cleanQuery);
    });
  }

  function createGalleryItemElement(photo, index) {
    const itemWrapper = document.createElement("div");
    itemWrapper.className = "gallery-item";
    itemWrapper.setAttribute("role", "listitem");
    itemWrapper.style.setProperty("--index", String(Math.min(index, 14)));

    const shell = document.createElement("div");
    shell.className = "gallery-card-shell";

    const cardButton = document.createElement("button");
    cardButton.type = "button";
    cardButton.className = "gallery-card";
    cardButton.dataset.photoId = photo.id;
    cardButton.setAttribute(
      "aria-label",
      `Open ${photo.title} (${photo.category}, ${photo.location}) in fullscreen preview`
    );

    const media = document.createElement("div");
    media.className = `card-media ratio-${photo.ratio}`;

    const img = document.createElement("img");
    img.className = "card-image";
    img.src = photo.src;
    img.alt = photo.alt;
    img.width = photo.width;
    img.height = photo.height;
    img.loading = index < 4 ? "eager" : "lazy";
    img.decoding = "async";

    img.addEventListener("load", () => {
      media.classList.add("is-loaded");
    });

    img.addEventListener("error", () => {
      applyImageFallback(img, media);
    });

    if (img.complete && img.naturalWidth > 0) {
      media.classList.add("is-loaded");
    }

    const badge = document.createElement("span");
    badge.className = "card-badge";
    badge.textContent = photo.category;

    const overlay = document.createElement("div");
    overlay.className = "card-overlay";

    const info = document.createElement("div");
    info.className = "card-info";

    const title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = photo.title;

    const meta = document.createElement("p");
    meta.className = "card-meta";
    meta.textContent = `${photo.location} \u00B7 ${photo.year}`;

    const expand = document.createElement("span");
    expand.className = "card-expand";
    expand.setAttribute("aria-hidden", "true");
    expand.appendChild(createExpandIcon());

    info.append(title, meta);
    overlay.append(info, expand);
    media.append(img, badge, overlay);
    cardButton.appendChild(media);

    // Floating Save / Pin button (sibling to card button for valid HTML!)
    const isSaved = state.savedIds.has(photo.id);
    const saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "card-save-btn";
    saveBtn.dataset.saveId = photo.id;
    saveBtn.appendChild(createBookmarkIcon(14));
    const saveLabel = document.createElement("span");
    saveLabel.textContent = isSaved ? "Saved" : "Save";
    saveBtn.appendChild(saveLabel);
    syncCardSaveButton(saveBtn, isSaved, photo.title);

    shell.append(cardButton, saveBtn);
    itemWrapper.appendChild(shell);

    return itemWrapper;
  }

  function renderStatusSummary(totalCount, visibleCount, trimmedQuery) {
    const isFiltered = state.activeCategory !== "All" || trimmedQuery.length > 0;
    dom.resetFilters.hidden = !isFiltered;

    const fragment = document.createDocumentFragment();
    const noun = totalCount === 1 ? "photograph" : "photographs";

    const prefix = document.createTextNode("Showing ");
    const strongCount = document.createElement("strong");
    strongCount.textContent = `${visibleCount} of ${totalCount}`;
    fragment.append(prefix, strongCount, document.createTextNode(` ${noun}`));

    if (state.activeCategory !== "All") {
      fragment.append(document.createTextNode(" in "));
      const strongCat = document.createElement("strong");
      strongCat.textContent = state.activeCategory;
      fragment.append(strongCat);
    }

    if (trimmedQuery) {
      fragment.append(document.createTextNode(' matching "'));
      const strongQuery = document.createElement("strong");
      strongQuery.textContent = trimmedQuery;
      fragment.append(strongQuery, document.createTextNode('"'));
    }

    dom.resultsStatus.replaceChildren(fragment);

    if (state.activeCategory === "Saved" && state.savedIds.size === 0) {
      dom.emptyTitle.textContent = "Your Saved collection is empty";
      dom.emptyText.textContent =
        "Tap the Save button on any frame to pin it here — stored privately in your browser with no account required.";
      dom.emptyReset.textContent = "Explore all frames";
    } else if (trimmedQuery && state.activeCategory !== "All") {
      dom.emptyTitle.textContent = "No frames match your search";
      dom.emptyText.textContent = `No ${state.activeCategory.toLowerCase()} frames matched "${trimmedQuery}". Try another keyword or explore all categories.`;
      dom.emptyReset.textContent = "Clear search & filters";
    } else if (trimmedQuery) {
      dom.emptyTitle.textContent = "No frames match your search";
      dom.emptyText.textContent = `No frames matched "${trimmedQuery}". Try mood tags like #night, #mist, #gold, #minimal, or #geometry.`;
      dom.emptyReset.textContent = "Clear search & filters";
    } else {
      dom.emptyTitle.textContent = "No frames available";
      dom.emptyText.textContent = "Try switching back to All categories.";
      dom.emptyReset.textContent = "Clear search & filters";
    }
  }

  function updateGallery() {
    const trimmedQuery = state.searchQuery.trim();
    const normalizedQuery = trimmedQuery.toLowerCase();

    state.filteredImages = GALLERY_IMAGES.filter((item) => {
      let categoryOk = true;
      if (state.activeCategory === "Saved") {
        categoryOk = state.savedIds.has(item.id);
      } else if (state.activeCategory !== "All") {
        categoryOk = item.category === state.activeCategory;
      }
      return categoryOk && matchesSearch(item, normalizedQuery);
    });

    const hasInput = state.searchQuery.length > 0;
    dom.searchClear.hidden = !hasInput;
    dom.searchForm.classList.toggle("has-value", hasInput);

    updateActiveMoodTagUI();
    renderStatusSummary(GALLERY_IMAGES.length, state.filteredImages.length, trimmedQuery);

    dom.galleryGrid.classList.add("is-updating");

    if (state.filteredImages.length === 0) {
      dom.galleryGrid.replaceChildren();
      dom.galleryGrid.hidden = true;
      dom.emptyState.hidden = false;
      dom.galleryGrid.classList.remove("is-updating");
      return;
    }

    const fragment = document.createDocumentFragment();
    state.filteredImages.forEach((photo, index) => {
      fragment.appendChild(createGalleryItemElement(photo, index));
    });

    dom.emptyState.hidden = true;
    dom.galleryGrid.hidden = false;
    dom.galleryGrid.replaceChildren(fragment);

    window.requestAnimationFrame(() => {
      dom.galleryGrid.classList.remove("is-updating");
    });
  }

  function applyTagFilter(tag) {
    state.activeCategory = "All";
    state.searchQuery = tag;
    dom.searchInput.value = tag;
    updateActiveChipUI();
    updateGallery();
    showToast(`Filtered by #${tag}`);
  }

  function resetAllFilters() {
    state.activeCategory = "All";
    state.searchQuery = "";
    dom.searchInput.value = "";
    updateActiveChipUI();
    updateGallery();
    dom.searchInput.focus();
  }

  /* 7. Lightbox Controller (Navigation, Download, Tags & Similar Frames)
     -------------------------------------------------------------------------- */
  function isLightboxOpen() {
    return dom.lightbox.classList.contains("is-open");
  }

  function preloadAdjacentImages(currentIndex) {
    const pool = state.lightboxPool;
    const total = pool.length;
    if (total <= 1) {
      return;
    }
    [(currentIndex + 1) % total, (currentIndex - 1 + total) % total].forEach((idx) => {
      const preload = new Image();
      preload.src = pool[idx].src;
    });
  }

  function renderLightboxTags(photo) {
    const fragment = document.createDocumentFragment();
    photo.tags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lightbox-tag-pill";
      btn.dataset.lightboxTag = tag;
      btn.textContent = `#${tag}`;
      fragment.appendChild(btn);
    });
    dom.lightboxTags.replaceChildren(fragment);
  }

  function renderSimilarFrames(photo) {
    const related = getSimilarFrames(photo, 4);
    if (related.length === 0) {
      dom.lightboxRelatedSection.hidden = true;
      return;
    }

    const fragment = document.createDocumentFragment();
    related.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "related-card";
      btn.dataset.relatedId = item.id;
      btn.setAttribute("aria-label", `View similar frame: ${item.title}`);

      const thumb = document.createElement("img");
      thumb.className = "related-thumb";
      thumb.src = item.src;
      thumb.alt = "";
      thumb.loading = "lazy";
      thumb.decoding = "async";

      const info = document.createElement("span");
      info.className = "related-info";

      const title = document.createElement("span");
      title.className = "related-title";
      title.textContent = item.title;

      const cat = document.createElement("span");
      cat.className = "related-cat";
      cat.textContent = item.category;

      info.append(title, cat);
      btn.append(thumb, info);
      fragment.appendChild(btn);
    });

    dom.lightboxRelated.replaceChildren(fragment);
    dom.lightboxRelatedSection.hidden = false;
  }

  function renderLightboxItem(index, animate = false) {
    const pool = state.lightboxPool;
    const total = pool.length;
    if (total === 0) {
      return;
    }

    const safeIndex = ((index % total) + total) % total;
    state.lightboxIndex = safeIndex;
    const photo = pool[safeIndex];

    const applyContent = () => {
      dom.lightboxImage.dataset.fallbackApplied = "false";
      dom.lightboxImage.src = photo.src;
      dom.lightboxImage.alt = photo.alt;
      dom.lightboxCategory.textContent = photo.category;
      dom.lightboxCounter.textContent = formatCounter(safeIndex, total);
      dom.lightboxTitle.textContent = photo.title;
      dom.lightboxLocation.textContent = `${photo.location} \u00B7 ${photo.year}`;
      dom.lightboxDimensions.textContent = `${photo.width} \u00D7 ${photo.height}`;
      dom.lightboxDescription.textContent = photo.description;

      dom.lightboxDownload.href = photo.src;
      dom.lightboxDownload.setAttribute("download", `${photo.id}.jpg`);

      syncLightboxSaveButton(photo);
      renderLightboxTags(photo);
      renderSimilarFrames(photo);

      const disableNav = total <= 1;
      dom.lightboxPrev.disabled = disableNav;
      dom.lightboxNext.disabled = disableNav;

      preloadAdjacentImages(safeIndex);
    };

    if (animate) {
      dom.lightboxImage.classList.add("is-switching");
      window.setTimeout(() => {
        applyContent();
        window.requestAnimationFrame(() => {
          dom.lightboxImage.classList.remove("is-switching");
        });
      }, 125);
    } else {
      applyContent();
    }
  }

  function openLightboxById(photoId, triggerElement) {
    state.lightboxPool = [...state.filteredImages];
    let index = state.lightboxPool.findIndex((item) => item.id === photoId);

    if (index === -1) {
      state.lightboxPool = [...GALLERY_IMAGES];
      index = state.lightboxPool.findIndex((item) => item.id === photoId);
    }
    if (index === -1) {
      return;
    }

    state.lastFocusedElement = triggerElement || document.activeElement;
    renderLightboxItem(index, false);

    dom.lightbox.classList.add("is-open");
    dom.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    window.requestAnimationFrame(() => {
      dom.lightboxClose.focus();
    });
  }

  function jumpToRelatedPhoto(photoId) {
    let idx = state.lightboxPool.findIndex((item) => item.id === photoId);
    if (idx === -1) {
      state.lightboxPool = [...GALLERY_IMAGES];
      idx = state.lightboxPool.findIndex((item) => item.id === photoId);
    }
    if (idx !== -1) {
      renderLightboxItem(idx, true);
    }
  }

  function closeLightbox() {
    if (!isLightboxOpen()) {
      return;
    }

    dom.lightbox.classList.remove("is-open");
    dom.lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    state.lightboxIndex = -1;

    if (
      state.lastFocusedElement &&
      typeof state.lastFocusedElement.focus === "function" &&
      document.contains(state.lastFocusedElement)
    ) {
      state.lastFocusedElement.focus();
    }
    state.lastFocusedElement = null;
  }

  function stepLightbox(delta) {
    if (!isLightboxOpen() || state.lightboxPool.length <= 1) {
      return;
    }
    renderLightboxItem(state.lightboxIndex + delta, true);
  }

  function trapFocusInLightbox(event) {
    if (event.key !== "Tab" || !isLightboxOpen()) {
      return;
    }
    const focusable = Array.from(
      dom.lightbox.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    );
    if (focusable.length === 0) {
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* 8. Event Binding (Event Delegation for Performance & Cleanliness)
     -------------------------------------------------------------------------- */
  function bindEvents() {
    dom.searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    dom.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      updateGallery();
    });

    dom.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      updateGallery();
      dom.searchInput.focus();
    });

    // Header Saved shortcut toggles Saved board
    dom.headerSavedBtn.addEventListener("click", () => {
      state.activeCategory = state.activeCategory === "Saved" ? "All" : "Saved";
      updateActiveChipUI();
      updateGallery();
      dom.categoryFilters.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Category filter chips (event delegation)
    dom.categoryFilters.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-category]");
      if (!chip) {
        return;
      }
      const nextCategory = chip.dataset.category;
      if (nextCategory === state.activeCategory) {
        return;
      }
      state.activeCategory = nextCategory;
      updateActiveChipUI();
      updateGallery();
    });

    // Quick-discovery mood tags (event delegation)
    dom.moodTags.addEventListener("click", (event) => {
      const tagBtn = event.target.closest("[data-mood-tag]");
      if (!tagBtn) {
        return;
      }
      const tag = tagBtn.dataset.moodTag;
      const currentClean = state.searchQuery.trim().toLowerCase().replace(/^#+/, "");
      if (currentClean === tag) {
        state.searchQuery = "";
        dom.searchInput.value = "";
        updateGallery();
      } else {
        applyTagFilter(tag);
      }
    });

    // Gallery grid: delegate both Save/Pin button and Open Lightbox click
    dom.galleryGrid.addEventListener("click", (event) => {
      const saveBtn = event.target.closest("[data-save-id]");
      if (saveBtn) {
        event.stopPropagation();
        toggleSavePhoto(saveBtn.dataset.saveId);
        return;
      }

      const card = event.target.closest("[data-photo-id]");
      if (card) {
        openLightboxById(card.dataset.photoId, card);
      }
    });

    // Reset filter buttons
    dom.resetFilters.addEventListener("click", resetAllFilters);
    dom.emptyReset.addEventListener("click", resetAllFilters);

    // Lightbox click delegation
    dom.lightbox.addEventListener("click", (event) => {
      if (event.target.closest("[data-lightbox-close]")) {
        closeLightbox();
        return;
      }

      const tagPill = event.target.closest("[data-lightbox-tag]");
      if (tagPill) {
        const tag = tagPill.dataset.lightboxTag;
        closeLightbox();
        applyTagFilter(tag);
        return;
      }

      const relatedBtn = event.target.closest("[data-related-id]");
      if (relatedBtn) {
        jumpToRelatedPhoto(relatedBtn.dataset.relatedId);
      }
    });

    dom.lightboxSave.addEventListener("click", () => {
      const current = state.lightboxPool[state.lightboxIndex];
      if (current) {
        toggleSavePhoto(current.id);
      }
    });

    dom.lightboxDownload.addEventListener("click", () => {
      const current = state.lightboxPool[state.lightboxIndex];
      if (current) {
        showToast(`Downloading "${current.title}"`);
      }
    });

    dom.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    dom.lightboxNext.addEventListener("click", () => stepLightbox(1));

    dom.lightboxImage.addEventListener("error", () => {
      if (dom.lightboxImage.getAttribute("src")) {
        applyImageFallback(dom.lightboxImage);
      }
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (event) => {
      if (isLightboxOpen()) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeLightbox();
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepLightbox(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          stepLightbox(1);
        } else if (event.key.toLowerCase() === "s") {
          event.preventDefault();
          const current = state.lightboxPool[state.lightboxIndex];
          if (current) {
            toggleSavePhoto(current.id);
          }
        } else {
          trapFocusInLightbox(event);
        }
        return;
      }

      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";

      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        dom.searchInput.focus();
      }

      if (event.key === "Escape" && document.activeElement === dom.searchInput && state.searchQuery) {
        event.preventDefault();
        state.searchQuery = "";
        dom.searchInput.value = "";
        updateGallery();
      }
    });
  }

  /* 9. Initialization
     -------------------------------------------------------------------------- */
  function init() {
    if (dom.headerCount) {
      dom.headerCount.textContent = `${GALLERY_IMAGES.length} Works`;
    }
    if (dom.footerYear) {
      dom.footerYear.textContent = String(new Date().getFullYear());
    }

    renderCategoryChips();
    renderMoodTags();
    syncSavedCountersUI();
    updateGallery();
    bindEvents();
  }

  init();
})();
