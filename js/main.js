(() => {
  const loader = document.getElementById("loader");
  if (!loader) return;

  const core = window.OASIC || {};
  const get =
    core.get ||
    ((store, key) => {
      try {
        return window[store] ? window[store].getItem(key) : null;
      } catch (e) {
        return null;
      }
    });
  const set =
    core.set ||
    ((store, key, value) => {
      try {
        if (window[store]) window[store].setItem(key, value);
      } catch (e) {}
    });
  const num = document.getElementById("loaderNum");
  const bar = document.getElementById("loaderBar");
  const safety = window.setTimeout(() => loader.classList.add("is-done"), 1800);

  const finish = () => {
    window.clearTimeout(safety);
    loader.classList.add("is-done");
    loader.setAttribute("aria-hidden", "true");
    set("sessionStorage", "oasic-loaded", "1");
  };

  const reduced = typeof core.reduced === "function" ? core.reduced() : false;
  const seen = get("sessionStorage", "oasic-loaded") === "1";

  if (seen || reduced || typeof window.requestAnimationFrame !== "function") {
    finish();
    return;
  }

  let n = 0;
  const tick = () => {
    n = Math.min(100, n + Math.ceil(Math.random() * 9));
    if (num) num.textContent = String(n);
    if (bar) bar.style.width = n + "%";
    if (n >= 100) {
      window.setTimeout(finish, 180);
      return;
    }
    window.setTimeout(tick, 55 + Math.random() * 60);
  };
  tick();
})();
