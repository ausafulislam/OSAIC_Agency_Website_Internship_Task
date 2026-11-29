(() => {
  if (window.NodeList && !window.NodeList.prototype.forEach) {
    window.NodeList.prototype.forEach = Array.prototype.forEach;
  }

  const root = document.documentElement;
  root.classList.add("js");

  const reduced = () => {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  };

  const get = (store, key) => {
    try {
      return window[store] ? window[store].getItem(key) : null;
    } catch (e) {
      return null;
    }
  };

  const set = (store, key, value) => {
    try {
      if (window[store]) window[store].setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  };

  const scrollBehavior = () => (reduced() ? "auto" : "smooth");

  const focusable = (container) => {
    if (!container) return [];
    const selector =
      'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
    const nodes = container.querySelectorAll(selector);
    return Array.prototype.filter.call(
      nodes,
      (node) => node.offsetParent !== null || node === document.activeElement,
    );
  };

  const trapFocus = (container, event) => {
    const items = focusable(container);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const revealAll = () => {
    document
      .querySelectorAll(".reveal:not(.is-visible)")
      .forEach((el) => el.classList.add("is-visible"));
  };

  let revealsActive = false;
  const revealFallback = window.setTimeout(() => {
    if (!revealsActive) revealAll();
  }, 2500);

  const markRevealsActive = () => {
    revealsActive = true;
    window.clearTimeout(revealFallback);
  };

  const revealDone = () => {
    markRevealsActive();
    revealAll();
  };

  const dispatchLoaded = () => {
    if (typeof window.CustomEvent === "function") {
      document.dispatchEvent(new CustomEvent("oasic:loaderdone"));
      return;
    }
    const event = document.createEvent("CustomEvent");
    event.initCustomEvent("oasic:loaderdone", false, false, null);
    document.dispatchEvent(event);
  };

  const finishLoader = () => {
    if (root.classList.contains("is-ready")) return;
    const loader = document.getElementById("loader");
    if (loader) {
      loader.classList.add("is-done");
      loader.setAttribute("aria-hidden", "true");
    }
    root.classList.remove("is-loading");
    root.classList.add("is-ready");
    dispatchLoaded();
  };

  window.setTimeout(() => {
    if (root.classList.contains("is-loading")) finishLoader();
  }, 3000);

  const scrollOwners = [];
  let savedScroll = null;

  const lockScroll = (owner) => {
    if (!owner || scrollOwners.indexOf(owner) !== -1) return;
    const first = scrollOwners.length === 0;
    scrollOwners.push(owner);
    if (!first) return;

    savedScroll = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
      y: window.scrollY || root.scrollTop || 0,
      behavior: root.style.scrollBehavior,
    };
    document.body.style.position = "fixed";
    document.body.style.top = "-" + savedScroll.y + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";
    document.body.classList.add("scroll-locked");
  };

  const unlockScroll = (owner) => {
    const index = scrollOwners.indexOf(owner);
    if (index === -1) return;
    scrollOwners.splice(index, 1);
    if (scrollOwners.length || !savedScroll) return;

    const saved = savedScroll;
    savedScroll = null;
    document.body.classList.remove("scroll-locked");
    document.body.style.position = saved.position;
    document.body.style.top = saved.top;
    document.body.style.left = saved.left;
    document.body.style.right = saved.right;
    document.body.style.width = saved.width;
    document.body.style.overflow = saved.overflow;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, saved.y);
    root.style.scrollBehavior = saved.behavior;
  };

  const inertStates = [];

  const setBackgroundInert = (container, enabled) => {
    if (!container) return;
    let entry = null;
    for (let i = 0; i < inertStates.length; i += 1) {
      if (inertStates[i].container === container) {
        entry = inertStates[i];
        break;
      }
    }

    if (!enabled) {
      if (!entry) return;
      entry.nodes.forEach((item) => {
        const node = item[0];
        if (item[1] === null) node.removeAttribute("aria-hidden");
        else node.setAttribute("aria-hidden", item[1]);
        if ("inert" in node) node.inert = item[2];
      });
      const at = inertStates.indexOf(entry);
      if (at !== -1) inertStates.splice(at, 1);
      return;
    }

    if (entry) return;
    const nodes = Array.prototype.filter.call(
      document.body.children,
      (node) =>
        node !== container &&
        node.tagName !== "SCRIPT" &&
        !node.contains(container),
    );
    entry = {
      container: container,
      nodes: nodes.map((node) => {
        const ariaHidden = node.getAttribute("aria-hidden");
        const inert = "inert" in node ? node.inert : null;
        node.setAttribute("aria-hidden", "true");
        if ("inert" in node) node.inert = true;
        return [node, ariaHidden, inert];
      }),
    };
    inertStates.push(entry);
  };

  const media = (query) => {
    let mql = null;
    try {
      mql = window.matchMedia(query);
    } catch (e) {}
    return {
      get matches() {
        return !!mql && mql.matches;
      },
      addChangeListener(handler) {
        if (!mql || typeof handler !== "function") return () => {};
        if (typeof mql.addEventListener === "function") {
          mql.addEventListener("change", handler);
          return () => mql.removeEventListener("change", handler);
        }
        if (typeof mql.addListener === "function") {
          mql.addListener(handler);
          return () => mql.removeListener(handler);
        }
        return () => {};
      },
    };
  };

  const syncThemeColor = () => {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      root.getAttribute("data-theme") === "dark" ? "#0a0a0a" : "#ffffff",
    );
  };

  const applyTheme = (theme, persist) => {
    const value = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", value);
    syncThemeColor();
    return persist ? set("localStorage", "oasic-theme", value) : true;
  };

  syncThemeColor();

  const year = new Date().getFullYear();
  const yearNode = document.getElementById("year");
  if (yearNode) yearNode.textContent = String(year);
  document.querySelectorAll(".footer-giant").forEach((el) => {
    el.textContent = "OASIC–" + year;
  });

  window.OASIC = {
    reduced: reduced,
    get: get,
    set: set,
    scrollBehavior: scrollBehavior,
    trapFocus: trapFocus,
    markRevealsActive: markRevealsActive,
    revealDone: revealDone,
    finishLoader: finishLoader,
    lockScroll: lockScroll,
    unlockScroll: unlockScroll,
    setBackgroundInert: setBackgroundInert,
    media: media,
    applyTheme: applyTheme,
    syncThemeColor: syncThemeColor,
  };
})();
