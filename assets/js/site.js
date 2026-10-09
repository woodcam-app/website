// Clips play only while on screen (and never for a reader who asked for less motion),
// the theme switch is remembered, and the guide's contents can be filtered.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clips = document.querySelectorAll("video[data-autoplay]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target;
        if (e.isIntersecting && !calm) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      }
    }, { threshold: 0.35 });
    clips.forEach((v) => io.observe(v));
  }
  // Clicking a clip pauses or plays it; with reduced motion this is the only way to play.
  clips.forEach((v) => v.addEventListener("click", () => (v.paused ? v.play() : v.pause())));

  const root = document.documentElement;
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  const fold = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const filter = document.querySelector(".docs-filter");
  filter?.addEventListener("input", () => {
    const q = fold(filter.value.trim());
    document.querySelectorAll(".docs-group").forEach((g) => {
      let any = false;
      g.querySelectorAll("li").forEach((li) => {
        const hit = !q || fold(li.textContent).includes(q);
        li.hidden = !hit;
        any ||= hit;
      });
      g.hidden = !any;
    });
  });

  // On a phone the contents fold into a button above the page.
  const side = document.querySelector(".docs-side");
  if (side) {
    const b = document.createElement("button");
    b.className = "docs-toggle";
    b.type = "button";
    b.textContent = document.documentElement.lang.startsWith("fr") ? "Sommaire" : "Contents";
    b.addEventListener("click", () => side.classList.toggle("open"));
    side.prepend(b);
  }
})();
