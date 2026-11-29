(() => {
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
  };
})();
