(() => {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");

  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = (restoreFocus) => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
    if (restoreFocus) toggle.focus();
  };

  const openMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.add("is-open");
    toggle.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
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

    nav
      .querySelectorAll("a")
      .forEach((link) =>
        link.addEventListener("click", () => closeMenu(false)),
      );

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        toggle.getAttribute("aria-expanded") === "true"
      ) {
        closeMenu(true);
      }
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
