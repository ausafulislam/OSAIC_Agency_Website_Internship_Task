(() => {
  const core = window.OASIC || {};
  const trapFocus = core.trapFocus || (() => {});
  const behavior =
    typeof core.scrollBehavior === "function"
      ? core.scrollBehavior()
      : "smooth";

  const buttons = Array.prototype.slice.call(
    document.querySelectorAll(".filter-btn"),
  );
  const cards = Array.prototype.slice.call(
    document.querySelectorAll(".p-card"),
  );
  const empty = document.getElementById("portfolioEmpty");

  buttons.forEach((btn) => {
    btn.setAttribute(
      "aria-pressed",
      btn.classList.contains("is-active") ? "true" : "false",
    );
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-filter");
      buttons.forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      cards.forEach((card) => {
        const show =
          cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  });

  const modal = document.getElementById("projectModal");
  const modalTitle = document.getElementById("projectModalTitle");
  const modalCategory = document.getElementById("projectModalCategory");
  const modalDescription = document.getElementById("projectModalDescription");
  const modalImage = document.getElementById("projectModalImage");
  const closeBtn = document.getElementById("projectModalClose");
  let lastFocus = null;
  let previousOverflow = "";
  let hiddenStates = [];

  const setHash = (id) => {
    try {
      const url = location.pathname.split("/").pop() || "portfolio.html";
      window.history.replaceState(null, "", id ? url + "#project-" + id : url);
    } catch (e) {}
  };

  const openProject = (card) => {
    if (!modal || !card) return;
    const id = card.getAttribute("data-project");
    const title = card.getAttribute("data-title") || "Project";
    const category = card.getAttribute("data-category") || "Project";
    const description = card.getAttribute("data-description") || "";
    const image = card.getAttribute("data-image") || "";

    lastFocus = document.activeElement;
    if (modalTitle) modalTitle.textContent = title;
    if (modalCategory) modalCategory.textContent = category;
    if (modalDescription) modalDescription.textContent = description;
    if (modalImage && image) {
      modalImage.src = image;
      modalImage.alt = title + " project image";
    }

    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    hiddenStates = Array.prototype.filter
      .call(
        document.body.children,
        (node) => node !== modal && node.tagName !== "SCRIPT",
      )
      .map((node) => {
        const previous = node.getAttribute("aria-hidden");
        node.setAttribute("aria-hidden", "true");
        if ("inert" in node) node.inert = true;
        return [node, previous];
      });
    if (closeBtn) closeBtn.focus();
    if (id) setHash(id);
  };

  const closeProject = () => {
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousOverflow;
    hiddenStates.forEach((item) => {
      const node = item[0];
      const previous = item[1];
      if (previous === null) node.removeAttribute("aria-hidden");
      else node.setAttribute("aria-hidden", previous);
      if ("inert" in node) node.inert = false;
    });
    hiddenStates = [];
    setHash("");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  };

  const findCard = (id) => {
    for (let i = 0; i < cards.length; i += 1) {
      if (cards[i].getAttribute("data-project") === id) return cards[i];
    }
    return null;
  };

  document.querySelectorAll("[data-project-open]").forEach((trigger) => {
    trigger.addEventListener("click", () =>
      openProject(findCard(trigger.getAttribute("data-project-open"))),
    );
  });

  if (modal) {
    if (closeBtn) closeBtn.addEventListener("click", closeProject);
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProject();
    });
    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeProject();
      if (event.key === "Tab") trapFocus(modal, event);
    });
  }

  const openFromHash = () => {
    const hash = window.location.hash;
    if (hash.indexOf("#project-") !== 0) return;
    const card = findCard(hash.slice("#project-".length));
    if (card) {
      card.classList.remove("is-hidden");
      openProject(card);
      const section = document.getElementById("projects");
      if (section && typeof section.scrollIntoView === "function") {
        try {
          section.scrollIntoView({ behavior: behavior, block: "start" });
        } catch (e) {
          section.scrollIntoView();
        }
      }
    }
  };

  window.addEventListener("hashchange", openFromHash);
  if (document.readyState === "complete") openFromHash();
  else window.addEventListener("load", openFromHash, { once: true });
})();
