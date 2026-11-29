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
  let lockedScrollY = null;

  const focusWithoutScroll = (element) => {
    if (!element) return;
    try {
      element.focus({ preventScroll: true });
    } catch (e) {
      element.focus();
    }
  };

  const lockScroll = () => {
    lockedScrollY = window.scrollY || root.scrollTop || 0;
    document.body.style.position = "fixed";
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.classList.add("nav-open");
  };

  const unlockScroll = () => {
    if (lockedScrollY === null) return;
    const y = lockedScrollY;
    document.body.classList.remove("nav-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    lockedScrollY = null;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    root.style.scrollBehavior = previousBehavior;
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
    unlockScroll();
    nav.removeAttribute("aria-modal");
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
    nav.setAttribute("aria-modal", "true");
    lockScroll();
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
