(() => {
  const root = document.documentElement;
  const loader = document.getElementById("loader");

  if (root.classList.contains("no-loader") || !loader) {
    if (loader) loader.hidden = true;
    root.classList.remove("is-loading");
    root.classList.add("is-ready");
    return;
  }

  const num = document.getElementById("loaderNum");
  const bar = document.getElementById("loaderBar");
  const core = window.OASIC || {};
  const reduced = typeof core.reduced === "function" ? core.reduced() : false;
  const finish =
    typeof core.finishLoader === "function"
      ? core.finishLoader
      : () => {
          root.classList.remove("is-loading");
          root.classList.add("is-ready");
        };

  const safety = window.setTimeout(finish, 1800);
  let timer = null;

  if (reduced || typeof window.requestAnimationFrame !== "function") {
    finish();
    return;
  }

  let n = 0;
  const tick = () => {
    if (root.classList.contains("is-ready")) return;
    n = Math.min(100, n + Math.ceil(Math.random() * 9));
    if (num) num.textContent = String(n);
    if (bar) bar.style.width = n + "%";
    if (n >= 100) {
      timer = window.setTimeout(finish, 180);
      return;
    }
    timer = window.setTimeout(tick, 55 + Math.random() * 60);
  };
  tick();
})();
