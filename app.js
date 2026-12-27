(function () {
  const filters = document.querySelectorAll(".filter");
  const cards = document.querySelectorAll(".card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  let lastFocus = null;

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

  function imageFromTrigger(trigger) {
    if (trigger.tagName === "IMG") {
      return trigger;
    }
    return trigger.querySelector("img");
  }

  function openLightbox(trigger) {
    const img = imageFromTrigger(trigger);
    const src = trigger.getAttribute("data-full") || (img && img.currentSrc) || (img && img.src);
    if (!src) {
      return;
    }

    lastFocus = document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = (img && img.alt) || "Screenshot";
    lightboxCaption.textContent = lightboxImage.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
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

  document.querySelectorAll("[data-zoom]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      openLightbox(trigger);
    });
  });

  lightbox.querySelectorAll("[data-close-lightbox]").forEach(function (el) {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () {
      img.classList.add("is-broken");
      const media = img.closest(".card-media, .device-screen, .thumb");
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
})();
