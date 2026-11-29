(() => {
  const root = document.documentElement;
  const core = window.OASIC || {};
  const trapFocus = typeof core.trapFocus === "function" ? core.trapFocus : () => {};
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const toggleLabel = toggle ? toggle.querySelector(".menu-toggle-label") : null;
  const nav = document.getElementById("mainNav");
  const overlay = document.getElementById("navOverlay");
  const closeButton = document.getElementById("navClose");
  const lockScroll =
    typeof core.lockScroll === "function" ? core.lockScroll : () => {};
  const unlockScroll =
    typeof core.unlockScroll === "function" ? core.unlockScroll : () => {};
  const setBackgroundInert =
    typeof core.setBackgroundInert === "function"
      ? core.setBackgroundInert
      : () => {};

  const focusWithoutScroll = (element) => {
    if (!element) return;
    try {
      element.focus({ preventScroll: true });
    } catch (e) {
      element.focus();
    }
  };

  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = (restoreFocus) => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    if (overlay) overlay.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    if (toggleLabel) toggleLabel.textContent = "MENU";
    nav.removeAttribute("role");
    nav.removeAttribute("aria-modal");
    setBackgroundInert(nav, false);
    document.body.classList.remove("nav-open");
    unlockScroll("nav");
    if (restoreFocus) focusWithoutScroll(toggle);
  };

  const openMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.add("is-open");
    toggle.classList.add("is-open");
    if (overlay) overlay.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    if (toggleLabel) toggleLabel.textContent = "CLOSE";
    nav.setAttribute("role", "dialog");
    nav.setAttribute("aria-modal", "true");
    document.body.classList.add("nav-open");
    setBackgroundInert(nav, true);
    if (overlay) {
      if ("inert" in overlay) overlay.inert = false;
      overlay.removeAttribute("aria-hidden");
    }
    lockScroll("nav");
    const first = closeButton || nav.querySelector("a");
    focusWithoutScroll(first);
  };

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) closeMenu(false);
      else openMenu();
    });

    nav.querySelectorAll("a").forEach(link =>
      link.addEventListener("click", () => closeMenu(false)),
    );

    if (overlay) overlay.addEventListener("click", () => closeMenu(true));

    if (closeButton)
      closeButton.addEventListener("click", () => closeMenu(true));

    document.addEventListener("keydown", (event) => {
      if (!nav.classList.contains("is-open")) return;
      if (event.key === "Escape") closeMenu(true);
      if (event.key === "Tab") trapFocus(nav, event);
    });

    document.addEventListener("click", (event) => {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu(false);
    });

    const desktop = () => {
      try {
        return window.matchMedia("(min-width: 769px)").matches;
      } catch (e) {
        return false;
      }
    };
    window.addEventListener(
      "resize",
      () => {
        if (desktop()) closeMenu(false);
      },
      { passive: true },
    );

    root.classList.add("has-nav");
  }

  const page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll(".main-nav a[data-page]").forEach((link) => {
      link.classList.toggle(
        "is-active",
        link.getAttribute("data-page") === page,
      );
    });
  }
})();
