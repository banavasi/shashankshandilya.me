/* Projects: category bus filter. Without JS every category shows. */
(() => {
  const bus = document.querySelector(".bus"); if (!bus) return;
  bus.hidden = false;
  bus.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    bus.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".lsec").forEach(s => s.hidden = b.dataset.cat !== "all" && s.id !== b.dataset.cat);
    document.querySelector(".count").textContent = b.dataset.n + " shown";
  });
})();