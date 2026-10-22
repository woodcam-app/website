// Clips play only while on screen (and never for a reader who asked for less motion),
// the theme switch is remembered, the guide's contents can be filtered, and the "notify
// me" form signs a reader up without leaving the page.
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

  // Notify me. The dialog opens from the header and the footer; the forms post to the
  // mailing-list service in hugo.toml ([params.notify]). The post is sent "no-cors" so any
  // service takes it whatever its CORS headers: its answer cannot be read, so a post that
  // leaves the browser counts as done, and only a failed connection is reported.
  const dialog = document.querySelector(".notify-dialog");
  document.querySelectorAll("[data-notify-open]").forEach((b) => b.addEventListener("click", () => {
    if (!dialog) return;
    dialog.showModal();
    dialog.querySelector("input[type=email]")?.focus();
  }));
  dialog?.querySelector("[data-notify-close]")?.addEventListener("click", () => dialog.close());
  // A click on the backdrop lands on the dialog itself, outside its box.
  dialog?.addEventListener("click", (e) => {
    const r = dialog.getBoundingClientRect();
    if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialog.close();
  });

  document.querySelectorAll("[data-notify-form]").forEach((form) => {
    const status = form.querySelector(".notify-status");
    const email = form.querySelector("input[type=email]");
    const say = (state, text) => { form.dataset.state = state; status.textContent = text; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!email.checkValidity() || !/\.[^.@\s]+$/.test(email.value)) return say("error", form.dataset.invalid);
      say("sending", "");
      const action = form.getAttribute("action");
      // A bot fills the hidden field; it is thanked and nothing is sent. Without a service
      // set (hugo server only) the form is shown working, and nothing is sent either.
      if (form.querySelector(".hp").value || !action) {
        if (!action) console.info("notify: params.notify.endpoint is not set; nothing sent");
        return say("done", form.dataset.done);
      }
      try {
        await fetch(action, { method: "POST", mode: "no-cors", body: new FormData(form) });
        say("done", form.dataset.done);
      } catch (err) {
        say("error", form.dataset.error);
      }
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
