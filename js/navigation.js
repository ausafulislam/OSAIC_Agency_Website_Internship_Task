(() => {
  const root = document.documentElement;
  const core = window.OASIC || {};
  const trapFocus = typeof core.trapFocus === "function" ? core.trapFocus : () => {};
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const toggleLabel = toggle ? toggle.querySelector(".menu-toggle-label") : null;
  const toggleIcon = toggle ? toggle.querySelector(".menu-toggle-icon") : null;
  const nav = document.getElementById("mainNav");
  const overlay = document.getElementById("navOverlay");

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
    if (toggleIcon) {
      toggleIcon.classList.remove("icon--close");
      toggleIcon.classList.add("icon--menu");
      toggleIcon.setAttribute("src", "assets/icons/menu.svg");
    }
    document.body.classList.remove("nav-open");
    nav.removeAttribute("aria-modal");
    if (restoreFocus) toggle.focus();
  };

  const openMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.add("is-open");
    toggle.classList.add("is-open");
    if (overlay) overlay.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    if (toggleLabel) toggleLabel.textContent = "CLOSE";
    if (toggleIcon) {
      toggleIcon.classList.remove("icon--menu");
      toggleIcon.classList.add("icon--close");
      toggleIcon.setAttribute("src", "assets/icons/close.svg");
    }
    nav.setAttribute("aria-modal", "true");
    document.body.classList.add("nav-open");
    const first = nav.querySelector("a");
    if (first) first.focus();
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
