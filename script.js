/* ==========================================================================
   ObsidianFrame — CodeAlpha Image Gallery Logic
   Vanilla JavaScript (ES6+) | Zero Frameworks | Safe DOM APIs
   ========================================================================== */

(() => {
  "use strict";

  /* 1. Data Layer (kept cleanly separated from rendering logic)
     -------------------------------------------------------------------------- */
  const GALLERY_CATEGORIES = ["All", "Nature", "Architecture", "Technology", "Travel"];

  /**
   * Inline SVG fallback displayed when an image fails to load.
   * Keeps the layout intact with zero external requests or broken icons.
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
   * Ordered intentionally across categories and aspect ratios so the "All"
   * masonry grid stays visually balanced across every column.
   * Each entry matches a verified local photograph inside assets/images/.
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
      tags: ["mountains", "mist", "fog", "dawn", "alpine", "landscape", "peaks"]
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
      tags: ["skyscraper", "glass", "city", "twilight", "urban", "modern", "sunset"]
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
      tags: ["chip", "silicon", "microprocessor", "circuit", "gold", "hardware", "macro"]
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
      tags: ["kyoto", "japan", "lantern", "rain", "street", "night", "alley"]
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
      tags: ["stairs", "spiral", "brass", "symmetry", "minimal", "interior", "geometry"]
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
      tags: ["waterfall", "moss", "forest", "water", "cliffs", "canyon", "green"]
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
      tags: ["server", "datacenter", "corridor", "led", "cloud", "computing", "infrastructure"]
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
      tags: ["road", "iceland", "journey", "mountains", "highway", "volcanic", "adventure"]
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
      tags: ["morocco", "arch", "riad", "terracotta", "courtyard", "tiles", "heritage"]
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
      tags: ["concrete", "brutalist", "atrium", "sunlight", "shadow", "minimal", "interior"]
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
      tags: ["coast", "italy", "amalfi", "sea", "village", "dusk", "mediterranean"]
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
      tags: ["desk", "workspace", "setup", "keyboard", "lamp", "developer", "minimal"]
    }
  ];

  /* 2. Application State
     -------------------------------------------------------------------------- */
  const state = {
    activeCategory: "All",
    searchQuery: "",
    filteredImages: [],
    lightboxIndex: -1,
    lastFocusedElement: null
  };

  /* 3. Cached DOM References
     -------------------------------------------------------------------------- */
  const dom = {
    headerCount: document.getElementById("header-count"),
    searchForm: document.getElementById("search-form"),
    searchBar: document.getElementById("search-form"),
    searchInput: document.getElementById("search-input"),
    searchClear: document.getElementById("search-clear"),
    categoryFilters: document.getElementById("category-filters"),
    resultsStatus: document.getElementById("results-status"),
    resetFilters: document.getElementById("reset-filters"),
    galleryGrid: document.getElementById("gallery-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyText: document.getElementById("empty-text"),
    emptyReset: document.getElementById("empty-reset"),
    footerYear: document.getElementById("footer-year"),
    lightbox: document.getElementById("lightbox"),
    lightboxImage: document.getElementById("lightbox-image"),
    lightboxCategory: document.getElementById("lightbox-category"),
    lightboxCounter: document.getElementById("lightbox-counter"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxLocation: document.getElementById("lightbox-location"),
    lightboxDescription: document.getElementById("lightbox-description"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next")
  };

  /* 4. Helper Utilities
     -------------------------------------------------------------------------- */
  const SVG_NS = "http://www.w3.org/2000/svg";

  function createExpandIcon() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "16");
    svg.setAttribute("height", "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7");
    svg.appendChild(path);
    return svg;
  }

  function formatCounter(index, total) {
    const pad = (value) => String(value).padStart(2, "0");
    return `${pad(index + 1)} / ${pad(total)}`;
  }

  function getCategoryCount(category) {
    if (category === "All") {
      return GALLERY_IMAGES.length;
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

    return normalizedQuery
      .split(/\s+/)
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

  /* 5. Rendering Functions (strictly safe DOM APIs, no untrusted innerHTML)
     -------------------------------------------------------------------------- */
  function renderCategoryChips() {
    const fragment = document.createDocumentFragment();

    GALLERY_CATEGORIES.forEach((category) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "filter-chip";
      button.dataset.category = category;
      button.setAttribute("aria-pressed", String(state.activeCategory === category));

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

  function updateActiveChipUI() {
    const buttons = dom.categoryFilters.querySelectorAll("[data-category]");
    buttons.forEach((button) => {
      const isActive = button.dataset.category === state.activeCategory;
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function createGalleryItemElement(photo, index) {
    const itemWrapper = document.createElement("div");
    itemWrapper.className = "gallery-item";
    itemWrapper.setAttribute("role", "listitem");
    // Cap stagger delay so lower items never wait too long to appear
    itemWrapper.style.setProperty("--index", String(Math.min(index, 12)));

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

    // Handle cached images that may finish loading before listener fires
    if (img.complete) {
      if (img.naturalWidth > 0) {
        media.classList.add("is-loaded");
      }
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
    itemWrapper.appendChild(cardButton);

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

    if (dom.emptyText) {
      if (trimmedQuery && state.activeCategory !== "All") {
        dom.emptyText.textContent = `No ${state.activeCategory.toLowerCase()} frames matched "${trimmedQuery}". Try another term or browse all categories.`;
      } else if (trimmedQuery) {
        dom.emptyText.textContent = `No frames matched "${trimmedQuery}". Check spelling or try words like mist, glass, Kyoto, or macro.`;
      } else {
        dom.emptyText.textContent = "No photographs are currently available for this selection.";
      }
    }
  }

  function updateGallery() {
    const trimmedQuery = state.searchQuery.trim();
    const normalizedQuery = trimmedQuery.toLowerCase();

    state.filteredImages = GALLERY_IMAGES.filter((item) => {
      const categoryOk =
        state.activeCategory === "All" || item.category === state.activeCategory;
      return categoryOk && matchesSearch(item, normalizedQuery);
    });

    // Update search clear button & shortcut badge visibility
    const hasInput = state.searchQuery.length > 0;
    dom.searchClear.hidden = !hasInput;
    dom.searchBar.classList.toggle("has-value", hasInput);

    // Update live archive summary
    renderStatusSummary(GALLERY_IMAGES.length, state.filteredImages.length, trimmedQuery);

    // Smooth visual transition while updating gallery grid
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

  function resetAllFilters() {
    state.activeCategory = "All";
    state.searchQuery = "";
    dom.searchInput.value = "";
    updateActiveChipUI();
    updateGallery();
    dom.searchInput.focus();
  }

  /* 6. Lightbox Controller
     -------------------------------------------------------------------------- */
  function isLightboxOpen() {
    return dom.lightbox.classList.contains("is-open");
  }

  function preloadAdjacentImages(currentIndex) {
    const total = state.filteredImages.length;
    if (total <= 1) {
      return;
    }
    const indices = [
      (currentIndex + 1) % total,
      (currentIndex - 1 + total) % total
    ];
    indices.forEach((idx) => {
      const preload = new Image();
      preload.src = state.filteredImages[idx].src;
    });
  }

  function renderLightboxItem(index, animate = false) {
    const total = state.filteredImages.length;
    if (total === 0) {
      return;
    }

    const safeIndex = ((index % total) + total) % total;
    state.lightboxIndex = safeIndex;
    const photo = state.filteredImages[safeIndex];

    const applyContent = () => {
      dom.lightboxImage.dataset.fallbackApplied = "false";
      dom.lightboxImage.src = photo.src;
      dom.lightboxImage.alt = photo.alt;
      dom.lightboxCategory.textContent = photo.category;
      dom.lightboxCounter.textContent = formatCounter(safeIndex, total);
      dom.lightboxTitle.textContent = photo.title;
      dom.lightboxLocation.textContent = `${photo.location} \u00B7 ${photo.year}`;
      dom.lightboxDescription.textContent = photo.description;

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
      }, 130);
    } else {
      applyContent();
    }
  }

  function openLightboxById(photoId, triggerElement) {
    const index = state.filteredImages.findIndex((item) => item.id === photoId);
    if (index === -1) {
      return;
    }

    state.lastFocusedElement = triggerElement || document.activeElement;
    renderLightboxItem(index, false);

    dom.lightbox.classList.add("is-open");
    dom.lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");

    // Move focus inside the dialog for keyboard accessibility
    window.requestAnimationFrame(() => {
      dom.lightboxClose.focus();
    });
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
    if (!isLightboxOpen() || state.filteredImages.length <= 1) {
      return;
    }
    renderLightboxItem(state.lightboxIndex + delta, true);
  }

  function trapFocusInLightbox(event) {
    if (event.key !== "Tab" || !isLightboxOpen()) {
      return;
    }
    const focusable = Array.from(
      dom.lightbox.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])')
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

  /* 7. Event Binding (Event Delegation for Performance & Cleanliness)
     -------------------------------------------------------------------------- */
  function bindEvents() {
    // Prevent native form submit page reload
    dom.searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
    });

    // Live search filtering
    dom.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      updateGallery();
    });

    // Clear search button
    dom.searchClear.addEventListener("click", () => {
      state.searchQuery = "";
      dom.searchInput.value = "";
      updateGallery();
      dom.searchInput.focus();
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

    // Gallery cards (event delegation)
    dom.galleryGrid.addEventListener("click", (event) => {
      const card = event.target.closest("[data-photo-id]");
      if (!card) {
        return;
      }
      openLightboxById(card.dataset.photoId, card);
    });

    // Reset filter buttons
    dom.resetFilters.addEventListener("click", resetAllFilters);
    dom.emptyReset.addEventListener("click", resetAllFilters);

    // Lightbox controls & backdrop dismissal
    dom.lightbox.addEventListener("click", (event) => {
      if (event.target.closest("[data-lightbox-close]")) {
        closeLightbox();
      }
    });

    dom.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    dom.lightboxNext.addEventListener("click", () => stepLightbox(1));

    // Lightbox broken-image fallback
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
        } else {
          trapFocusInLightbox(event);
        }
        return;
      }

      const activeTag = document.activeElement?.tagName;
      const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA";

      // Quick-focus search with "/"
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        dom.searchInput.focus();
      }

      // Pressing Escape inside a populated search field clears it cleanly
      if (event.key === "Escape" && document.activeElement === dom.searchInput && state.searchQuery) {
        event.preventDefault();
        state.searchQuery = "";
        dom.searchInput.value = "";
        updateGallery();
      }
    });
  }

  /* 8. Initialization
     -------------------------------------------------------------------------- */
  function init() {
    if (dom.headerCount) {
      dom.headerCount.textContent = `${GALLERY_IMAGES.length} Works`;
    }
    if (dom.footerYear) {
      dom.footerYear.textContent = String(new Date().getFullYear());
    }

    renderCategoryChips();
    updateGallery();
    bindEvents();
  }

  init();
})();
