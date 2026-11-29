(() => {
  const root = document.documentElement;
  const core = window.OASIC || {};
  const reduced = typeof core.reduced === "function" ? core.reduced() : false;
  let started = false;

  const start = () => {
    if (started) return;
    started = true;

    const reveals = document.querySelectorAll(".reveal");

    if (typeof window.IntersectionObserver !== "function") {
      reveals.forEach(el => el.classList.add("is-visible"));
      if (typeof core.revealDone === "function") core.revealDone();
    } else {
      const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      }, { threshold: [0, 0.12], rootMargin: "0px 0px -6% 0px" });
      reveals.forEach(el => io.observe(el));
      if (typeof core.markRevealsActive === "function") core.markRevealsActive();
    }
    if (!reveals.length && typeof core.markRevealsActive === "function") core.markRevealsActive();

    const counters = document.querySelectorAll("[data-count]");
    const runCounter = el => {
      const target = parseInt(el.getAttribute("data-count"), 10);
      if (isNaN(target)) return;
      if (reduced || typeof window.requestAnimationFrame !== "function") {
        el.textContent = String(target);
        return;
      }
      const duration = 1400;
      const startAt = window.performance ? performance.now() : Date.now();
      const tick = now => {
        const progress = Math.min((now - startAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(target * eased));
        if (progress < 1) window.requestAnimationFrame(tick);
      };
      window.requestAnimationFrame(tick);
    };

    if (counters.length) {
      if (typeof window.IntersectionObserver !== "function" || reduced) {
        counters.forEach(runCounter);
      } else {
        const cio = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            cio.unobserve(entry.target);
            runCounter(entry.target);
          });
        }, { threshold: [0, 0.35] });
        counters.forEach(el => cio.observe(el));
      }
    }

    const typer = document.getElementById("typingText");
    if (typer && !reduced) {
      const words = ["Branding.", "Web Design.", "Mobile Apps.", "Illustration.", "Development."];
      let wi = 0;
      let ci = 0;
      let deleting = false;
      let timer = null;
      const step = () => {
        const word = words[wi];
        typer.textContent = word.slice(0, ci);
        let delay = deleting ? 45 : 85;
        if (!deleting && ci === word.length) {
          delay = 1400;
          deleting = true;
        } else if (deleting && ci === 0) {
          deleting = false;
          wi = (wi + 1) % words.length;
          delay = 300;
        } else {
          ci += deleting ? -1 : 1;
        }
        timer = window.setTimeout(step, delay);
      };
      step();
      window.addEventListener("pagehide", () => window.clearTimeout(timer), { once: true });
    }
  };

  if (root.classList.contains("is-loading")) {
    document.addEventListener("oasic:loaderdone", start, { once: true });
    window.setTimeout(start, 4000);
  } else {
    start();
  }
})();
