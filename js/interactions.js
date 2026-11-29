(() => {
  const core = window.OASIC || {};
  const reduced = typeof core.reduced === "function" ? core.reduced() : false;
  const behavior =
    typeof core.scrollBehavior === "function"
      ? core.scrollBehavior()
      : reduced
        ? "auto"
        : "smooth";

  const refreshOpenPanels = () => {
    document.querySelectorAll(".faq-item.is-open .faq-a").forEach((panel) => {
      panel.style.maxHeight = panel.scrollHeight + "px";
    });
  };

  document.querySelectorAll(".faq-item").forEach((item, index) => {
    const btn = item.querySelector(".faq-q");
    const panel = item.querySelector(".faq-a");
    if (!btn || !panel) return;

    if (!btn.id) btn.id = "faq-question-" + (index + 1);
    if (!panel.id) panel.id = "faq-answer-" + (index + 1);
    btn.setAttribute("aria-controls", panel.id);
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-labelledby", btn.id);
    panel.setAttribute("aria-hidden", "true");

    btn.addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      panel.style.maxHeight = open ? panel.scrollHeight + "px" : "0px";
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  window.addEventListener("resize", refreshOpenPanels, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshOpenPanels).catch(() => {});
  }

  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const syncIcon = () => {
    if (!themeBtn) return;
    const dark = root.getAttribute("data-theme") === "dark";
    themeBtn.innerHTML = dark
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
    themeBtn.setAttribute(
      "aria-label",
      dark ? "Switch to light mode" : "Switch to dark mode",
    );
  };
  syncIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const dark = root.getAttribute("data-theme") === "dark";
      const next = dark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      if (typeof core.set === "function")
        core.set("localStorage", "oasic-theme", next);
      syncIcon();
    });
  }

  const topBtn = document.getElementById("scrollTop");
  if (topBtn) {
    const update = () =>
      topBtn.classList.toggle("is-visible", window.scrollY > 500);
    update();
    window.addEventListener("scroll", update, { passive: true });
    topBtn.addEventListener("click", () => {
      try {
        window.scrollTo({ top: 0, behavior: behavior });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    });
  }
})();
