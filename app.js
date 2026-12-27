(function () {
  const OWNER = "unowncollectables";
  const CACHE_KEY = "unown-showcase-github-v1";
  const CACHE_MS = 30 * 60 * 1000;
  const REPOS = [
    "Pokemon-HeartGold-SoulSilver-New3ds",
    "3ds-platinum",
    "Pokemon-Black2-White2-New3ds",
    "Pokemon-Pinball-New3ds",
    "Serious-Sam-New3ds",
    "patch-builder",
    "New3DS-FBI"
  ];

  const FALLBACK = {
    "Pokemon-HeartGold-SoulSilver-New3ds": { stars: 74, pushed: "2026-12-25T15:51:12Z" },
    "3ds-platinum": { stars: 8, pushed: "2026-12-22T00:26:01Z" },
    "Pokemon-Black2-White2-New3ds": { stars: 9, pushed: "2026-12-27T02:33:18Z" },
    "Pokemon-Pinball-New3ds": { stars: 0, pushed: "2026-12-16T02:22:34Z" },
    "Serious-Sam-New3ds": { stars: 0, pushed: "2026-12-25T21:55:53Z" },
    "patch-builder": { stars: 9, pushed: "2026-12-22T00:59:44Z" },
    "New3DS-FBI": { stars: 2, pushed: "2026-12-14T01:11:18Z" }
  };

  const HERO = [
    {
      id: "hgss",
      label: "SoulSilver",
      accent: "#d7dde6",
      src: "https://raw.githubusercontent.com/unowncollectables/Pokemon-HeartGold-SoulSilver-New3ds/main/assets/screens/field-mahogany.png",
      alt: "Mahogany Town in Wide View with snow falling and the Johto map on the touch screen",
      caption: "SoulSilver · Mahogany Town in Wide View"
    },
    {
      id: "platinum",
      label: "Platinum",
      accent: "#9eb6d4",
      src: "https://raw.githubusercontent.com/unowncollectables/3ds-platinum/main/assets/screens/sunyshore-wide.png",
      alt: "Sunyshore City in Wide View with Tropius following and ambient rain",
      caption: "Platinum · Sunyshore City in Wide View"
    },
    {
      id: "b2w2",
      label: "Black 2",
      accent: "#7aa2ff",
      src: "https://raw.githubusercontent.com/unowncollectables/Pokemon-Black2-White2-New3ds/main/assets/screens/field-follower.png",
      alt: "A Unova town in Wide View with a following Pokémon and the C-Gear on the touch screen",
      caption: "Black 2 · Wide View with a following Pokémon"
    },
    {
      id: "sam",
      label: "Serious Sam",
      accent: "#e0a15a",
      src: "https://raw.githubusercontent.com/unowncollectables/Serious-Sam-New3ds/main/assets/screens/sam-tfe-temple.png",
      alt: "The approach to Hatshepsut's temple in Serious Sam: The First Encounter",
      caption: "Serious Sam · The First Encounter, Build 57"
    },
    {
      id: "builder",
      label: "Patch Builder",
      accent: "#e07a6a",
      src: "https://raw.githubusercontent.com/unowncollectables/patch-builder/main/assets/builder-main.png",
      alt: "Pokémon 3DS Builder v1.6.3 Build page with no game files chosen",
      caption: "Pokémon 3DS Builder · v1.6.3 Build page"
    }
  ];

  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCount = document.getElementById("lightbox-count");
  const pixelToggle = document.getElementById("lightbox-pixel");
  const heroImage = document.getElementById("hero-image");
  const heroCaption = document.getElementById("hero-caption");
  const heroShot = document.getElementById("hero-shot");
  const depthSlider = document.getElementById("depth-slider");
  const depthValue = document.getElementById("depth-value");
  const n3ds = document.getElementById("n3ds");

  let lastFocus = null;
  let gallery = [];
  let galleryIndex = 0;
  let pixelated = false;
  let heroIndex = 0;

  function applyFilter(name) {
    filters.forEach(function (button) {
      const active = button.dataset.filter === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });

    cards.forEach(function (card) {
      const show = name === "all" || card.dataset.category === name;
      card.classList.toggle("is-hidden", !show);
    });
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter);
    });
  });

  function shotsFrom(root) {
    return Array.prototype.map.call(root.querySelectorAll("[data-gallery-item]"), function (el) {
      const img = el.querySelector("img");
      return {
        src: el.getAttribute("data-full") || (img && img.currentSrc) || (img && img.src),
        alt: (img && img.alt) || el.getAttribute("aria-label") || "Screenshot",
        caption: el.getAttribute("data-caption") || (img && img.alt) || "Screenshot",
        native: el.getAttribute("data-native") === "true"
      };
    }).filter(function (item) {
      return Boolean(item.src);
    });
  }

  function setCardShot(card, index) {
    const items = card.querySelectorAll("[data-gallery-item]");
    const main = card.querySelector("[data-card-main]");
    const mainImg = main && main.querySelector("img");
    const item = items[index];
    if (!item || !main || !mainImg) {
      return;
    }
    const img = item.querySelector("img");
    const src = item.getAttribute("data-full") || (img && img.src);
    main.setAttribute("data-full", src);
    main.setAttribute("data-index", String(index));
    mainImg.src = src;
    mainImg.alt = (img && img.alt) || mainImg.alt;
    items.forEach(function (thumb, i) {
      thumb.classList.toggle("is-active", i === index);
    });
  }

  document.querySelectorAll(".card").forEach(function (card) {
    const items = card.querySelectorAll("[data-gallery-item]");
    items.forEach(function (item, index) {
      item.addEventListener("click", function (event) {
        event.preventDefault();
        setCardShot(card, index);
      });
    });
    const main = card.querySelector("[data-card-main]");
    if (main) {
      main.addEventListener("click", function () {
        const shots = shotsFrom(card);
        const index = Number(main.getAttribute("data-index") || "0");
        openLightbox(shots, index);
      });
    }
  });

  function renderLightbox() {
    const item = gallery[galleryIndex];
    if (!item) {
      return;
    }
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightboxCount.textContent = (galleryIndex + 1) + " / " + gallery.length;
    const allowPixel = item.native !== false && !/\.gif($|\?)/i.test(item.src) && !/\.svg($|\?)/i.test(item.src);
    pixelToggle.hidden = !allowPixel;
    lightboxImage.classList.toggle("is-pixelated", pixelated && allowPixel);
    pixelToggle.classList.toggle("is-active", pixelated && allowPixel);
    pixelToggle.setAttribute("aria-pressed", pixelated && allowPixel ? "true" : "false");
  }

  function openLightbox(shots, index) {
    if (!shots.length) {
      return;
    }
    lastFocus = document.activeElement;
    gallery = shots;
    galleryIndex = Math.max(0, Math.min(index || 0, shots.length - 1));
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightbox();
    lightbox.querySelector(".lightbox-close").focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) {
      return;
    }
    lightbox.hidden = true;
    lightboxImage.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus && typeof lastFocus.focus === "function") {
      lastFocus.focus();
    }
  }

  function stepLightbox(delta) {
    if (lightbox.hidden || !gallery.length) {
      return;
    }
    galleryIndex = (galleryIndex + delta + gallery.length) % gallery.length;
    renderLightbox();
  }

  if (heroShot) {
    heroShot.addEventListener("click", function () {
      openLightbox(HERO.map(function (item) {
        return {
          src: item.src,
          alt: item.alt,
          caption: item.caption,
          native: item.id !== "builder"
        };
      }), heroIndex);
    });
  }

  document.querySelectorAll("[data-hero]").forEach(function (button) {
    button.addEventListener("click", function () {
      const index = Number(button.getAttribute("data-hero"));
      setHero(index);
    });
  });

  function setHero(index) {
    const item = HERO[index];
    if (!item || !heroImage) {
      return;
    }
    heroIndex = index;
    heroImage.src = item.src;
    heroImage.alt = item.alt;
    heroCaption.textContent = item.caption;
    document.documentElement.style.setProperty("--hero-accent", item.accent);
    document.querySelectorAll("[data-hero]").forEach(function (button) {
      const active = Number(button.getAttribute("data-hero")) === index;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function setDepth(value) {
    const depth = Number(value) / 100;
    document.documentElement.style.setProperty("--depth", String(depth));
    if (depthValue) {
      depthValue.textContent = String(value);
    }
    if (n3ds) {
      n3ds.setAttribute("data-depth", String(value));
    }
  }

  if (depthSlider) {
    setDepth(depthSlider.value);
    depthSlider.addEventListener("input", function () {
      setDepth(depthSlider.value);
    });
  }

  lightbox.querySelectorAll("[data-close-lightbox]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.getElementById("lightbox-prev").addEventListener("click", function () {
    stepLightbox(-1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    stepLightbox(1);
  });
  pixelToggle.addEventListener("click", function () {
    pixelated = !pixelated;
    renderLightbox();
  });

  document.addEventListener("keydown", function (event) {
    if (lightbox.hidden) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      stepLightbox(-1);
    } else if (event.key === "ArrowRight") {
      stepLightbox(1);
    }
  });

  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("is-broken");
      const media = img.closest(".card-media, .n3ds-top, .thumb");
      if (!media || media.querySelector(".fallback-panel")) {
        return;
      }
      if (media.classList.contains("thumb")) {
        media.hidden = true;
        return;
      }
      const fallback = document.createElement("div");
      fallback.className = "fallback-panel";
      fallback.innerHTML = "<p>Screenshot unavailable. Open the GitHub repository for the latest captures.</p>";
      media.appendChild(fallback);
    });
  });

  function relativeDate(iso) {
    const then = new Date(iso).getTime();
    if (!then) {
      return "recently";
    }
    const days = Math.max(0, Math.round((Date.now() - then) / 86400000));
    if (days === 0) {
      return "today";
    }
    if (days === 1) {
      return "yesterday";
    }
    if (days < 30) {
      return days + " days ago";
    }
    const months = Math.round(days / 30);
    return months === 1 ? "1 month ago" : months + " months ago";
  }

  function applyRepoMeta(repo, data) {
    document.querySelectorAll('[data-repo="' + repo + '"]').forEach(function (card) {
      const stars = card.querySelector("[data-stars]");
      const pushed = card.querySelector("[data-pushed]");
      if (stars) {
        stars.textContent = data.stars + (data.stars === 1 ? " star" : " stars");
      }
      if (pushed) {
        pushed.textContent = "Updated " + relativeDate(data.pushed);
      }
    });
  }

  function applyRelease(tag) {
    document.querySelectorAll("[data-builder-release]").forEach(function (el) {
      el.textContent = tag;
    });
    document.querySelectorAll("[data-builder-download]").forEach(function (el) {
      el.setAttribute("href", "https://github.com/unowncollectables/patch-builder/releases/latest");
    });
  }

  function readCache() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) {
        return null;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.at > CACHE_MS) {
        return null;
      }
      return parsed;
    } catch (err) {
      return null;
    }
  }

  function writeCache(payload) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(payload));
    } catch (err) {
      /* sessionStorage can be unavailable */
    }
  }

  function paintFallback() {
    REPOS.forEach(function (repo) {
      applyRepoMeta(repo, FALLBACK[repo]);
    });
    applyRelease("v1.6.3");
  }

  async function fetchJson(url) {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) {
      throw new Error("GitHub " + response.status);
    }
    return response.json();
  }

  async function enhanceFromGitHub() {
    paintFallback();
    const cached = readCache();
    if (cached) {
      Object.keys(cached.repos || {}).forEach(function (repo) {
        applyRepoMeta(repo, cached.repos[repo]);
      });
      if (cached.release) {
        applyRelease(cached.release);
      }
      return;
    }

    const repos = {};
    try {
      await Promise.all(REPOS.map(async function (repo) {
        const data = await fetchJson("https://api.github.com/repos/" + OWNER + "/" + repo);
        repos[repo] = {
          stars: data.stargazers_count,
          pushed: data.pushed_at
        };
        applyRepoMeta(repo, repos[repo]);
      }));
      const release = await fetchJson("https://api.github.com/repos/" + OWNER + "/patch-builder/releases/latest");
      const tag = release.tag_name || "v1.6.3";
      applyRelease(tag);
      writeCache({ at: Date.now(), repos: repos, release: tag });
    } catch (err) {
      paintFallback();
    }
  }

  setHero(0);
  enhanceFromGitHub();
})();
