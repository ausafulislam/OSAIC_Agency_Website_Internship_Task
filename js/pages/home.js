(() => {
  const core = window.OASIC || {};
  const reduced = typeof core.reduced === "function" ? core.reduced() : false;
  const behavior =
    typeof core.scrollBehavior === "function"
      ? core.scrollBehavior()
      : reduced
        ? "auto"
        : "smooth";
  const trapFocus = core.trapFocus || (() => {});
  const safeMatch = (query) => {
    try {
      return window.matchMedia(query).matches;
    } catch (e) {
      return false;
    }
  };

  const frame = document.getElementById("videoFrame");
  const modal = document.getElementById("videoModal");
  const closeBtn = document.getElementById("videoClose");
  const modalMedia = document.getElementById("videoModalMedia");
  const placeholder = document.getElementById("videoModalPlaceholder");
  const video = document.getElementById("showreelVideo");
  let lastFocus = null;
  const lockScroll =
    typeof core.lockScroll === "function" ? core.lockScroll : () => {};
  const unlockScroll =
    typeof core.unlockScroll === "function" ? core.unlockScroll : () => {};
  const setBackgroundInert =
    typeof core.setBackgroundInert === "function"
      ? core.setBackgroundInert
      : () => {};

  const openModal = () => {
    if (!modal || modal.classList.contains("is-open")) return;
    lastFocus = document.activeElement;
    lockScroll("videoModal");
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    const src = frame && frame.getAttribute("data-video-src");
    if (src && modalMedia && placeholder && video) {
      if (video.getAttribute("src") !== src) video.setAttribute("src", src);
      try {
        video.currentTime = 0;
      } catch (e) {}
      modalMedia.hidden = false;
      placeholder.hidden = true;
      try {
        const playing = video.play();
        if (playing && typeof playing.catch === "function") playing.catch(() => {});
      } catch (e) {}
    } else {
      if (modalMedia) modalMedia.hidden = true;
      if (placeholder) placeholder.hidden = false;
    }
    setBackgroundInert(modal, true);
    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (video) {
      try {
        video.pause();
      } catch (e) {}
    }
    setBackgroundInert(modal, false);
    unlockScroll("videoModal");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  if (frame && modal) {
    frame.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeModal();
      if (event.key === "Tab") trapFocus(modal, event);
    });
  }

  const rows = Array.prototype.slice.call(
    document.querySelectorAll(".service-row"),
  );
  const fallbackMedia = (query) => ({
    get matches() {
      return safeMatch(query);
    },
    addChangeListener: () => () => {},
  });
  const hoverQuery =
    typeof core.media === "function"
      ? core.media("(hover: hover) and (pointer: fine)")
      : fallbackMedia("(hover: hover) and (pointer: fine)");
  const compactQuery =
    typeof core.media === "function"
      ? core.media("(max-width: 768px), (hover: none)")
      : fallbackMedia("(max-width: 768px), (hover: none)");
  const float = document.getElementById("serviceFloat");
  const floatImg = document.getElementById("serviceFloatImg");
  const mobileImg = document.getElementById("serviceMobileImg");
  const mobilePreview = document.getElementById("serviceMobilePreview");
  const mobilePreviewLabel = document.getElementById("servicePreviewLabel");
  const list = document.getElementById("servicesList");

  const activate = (row) => {
    rows.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-pressed", "false");
    });
    row.classList.add("is-active");
    row.setAttribute("aria-pressed", "true");
    const src = row.getAttribute("data-image");
    const nameNode = row.querySelector(".service-name");
    const name = nameNode ? nameNode.textContent.trim() : "Service";
    if (src && src !== "undefined") {
      if (floatImg && floatImg.getAttribute("src") !== src) floatImg.src = src;
      if (mobileImg && mobileImg.getAttribute("src") !== src)
        mobileImg.src = src;
    }
    if (mobilePreviewLabel) mobilePreviewLabel.textContent = name + " preview";
    if (mobilePreview) {
      mobilePreview.classList.toggle("is-visible", compactQuery.matches);
    }
  };

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let raf = null;

  const renderFloat = () => {
    cx += (tx - cx) * 0.16;
    cy += (ty - cy) * 0.16;
    if (float) {
      const width = float.offsetWidth;
      const height = float.offsetHeight;
      let x = cx + 28;
      let y = cy - height / 2;
      x = Math.min(x, window.innerWidth - width - 16);
      y = Math.max(16, Math.min(y, window.innerHeight - height - 16));
      float.style.transform =
        "translate(" + Math.max(16, x) + "px, " + y + "px)";
    }
    if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5)
      raf = window.requestAnimationFrame(renderFloat);
    else raf = null;
  };

  const kick = () => {
    if (!raf && typeof window.requestAnimationFrame === "function")
      raf = window.requestAnimationFrame(renderFloat);
  };

  const showFloatNearRow = (row) => {
    if (!float || !hoverQuery.matches) return;
    const rect = row.getBoundingClientRect();
    tx = Math.min(rect.right - 20, window.innerWidth - 24);
    ty = rect.top + rect.height / 2;
    cx = tx;
    cy = ty;
    float.classList.add("is-visible");
    kick();
  };

  rows.forEach((row) => {
    row.setAttribute(
      "aria-pressed",
      row.classList.contains("is-active") ? "true" : "false",
    );
    row.addEventListener("click", () => activate(row));
    row.addEventListener("focus", () => {
      activate(row);
      showFloatNearRow(row);
    });
    row.addEventListener("mouseenter", (event) => {
      if (!hoverQuery.matches) return;
      activate(row);
      tx = event.clientX;
      ty = event.clientY;
      cx = tx;
      cy = ty;
      if (float) float.classList.add("is-visible");
      kick();
    });
    row.addEventListener("mousemove", (event) => {
      if (!hoverQuery.matches) return;
      tx = event.clientX;
      ty = event.clientY;
      kick();
    });
  });

  const syncPreviewMode = () => {
    if (!hoverQuery.matches) {
      if (float) float.classList.remove("is-visible");
      if (raf && typeof window.cancelAnimationFrame === "function") {
        window.cancelAnimationFrame(raf);
        raf = null;
      }
    }
    if (compactQuery.matches) {
      const active = list && list.querySelector(".service-row.is-active");
      if (active) activate(active);
      else if (mobilePreview) mobilePreview.classList.add("is-visible");
    } else if (mobilePreview) {
      mobilePreview.classList.remove("is-visible");
    }
  };

  hoverQuery.addChangeListener(syncPreviewMode);
  compactQuery.addChangeListener(syncPreviewMode);

  if (list && float) {
    list.addEventListener("mouseleave", () =>
      float.classList.remove("is-visible"),
    );
  }
  syncPreviewMode();

  const testimonials = [
    {
      name: "Martin Rosser",
      role: "CEO, Penlar",
      text: "“We are very happy to work with such an amazing team! Our working experience is great. They have a deep understanding of our brand vision and values, and are able to present them in creative and impressive designs.”",
    },
    {
      name: "Sarah Mitchell",
      role: "Founder, Kontaco",
      text: "“OASIC transformed our brand completely. The new identity feels premium, modern and perfectly aligned with our vision. Every detail was considered with incredible care.”",
    },
    {
      name: "James Carter",
      role: "Partner, Roolland",
      text: "“Professional, creative and reliable. The website they delivered exceeded our expectations and has significantly improved our client engagement.”",
    },
  ];

  const tName = document.getElementById("tName");
  const tRole = document.getElementById("tRole");
  const tText = document.getElementById("tText");
  const tCount = document.getElementById("tCount");
  const tPrev = document.getElementById("tPrev");
  const tNext = document.getElementById("tNext");
  let tIndex = 0;
  let tTimer = null;

  const pad = (value) => (value < 10 ? "0" + value : String(value));

  const paintTestimonial = (index) => {
    const item = testimonials[index];
    if (!item) return;
    tIndex = (index + testimonials.length) % testimonials.length;
    if (tName) tName.textContent = item.name;
    if (tRole) tRole.textContent = item.role;
    if (tText) tText.textContent = item.text;
    if (tCount)
      tCount.textContent = pad(tIndex + 1) + " / " + pad(testimonials.length);
  };

  const showT = (index) => {
    if (!tText || !testimonials.length) return;
    window.clearTimeout(tTimer);
    const next = (index + testimonials.length) % testimonials.length;
    if (reduced) {
      paintTestimonial(next);
      return;
    }
    tText.classList.add("is-fading");
    tTimer = window.setTimeout(() => {
      paintTestimonial(next);
      tText.classList.remove("is-fading");
    }, 180);
  };

  if (tPrev) tPrev.addEventListener("click", () => showT(tIndex - 1));
  if (tNext) tNext.addEventListener("click", () => showT(tIndex + 1));

  const track = document.getElementById("showcaseTrack");
  if (track) {
    let down = false;
    let startX = 0;
    let startScroll = 0;

    track.addEventListener("pointerdown", (event) => {
      down = true;
      startX = event.clientX;
      startScroll = track.scrollLeft;
      try {
        track.setPointerCapture(event.pointerId);
      } catch (e) {}
    });

    track.addEventListener("pointermove", (event) => {
      if (!down) return;
      event.preventDefault();
      track.scrollLeft = startScroll - (event.clientX - startX);
    });

    [
      "pointerup",
      "pointercancel",
      "pointerleave",
      "lostpointercapture",
    ].forEach((type) => {
      track.addEventListener(type, () => {
        down = false;
      });
    });

    track.addEventListener("keydown", (event) => {
      const step = Math.max(160, Math.round(track.clientWidth * 0.65));
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? step : -step;
        try {
          track.scrollBy({ left: delta, behavior: behavior });
        } catch (e) {
          track.scrollLeft += delta;
        }
      }
    });
  }
})();
