/* Orbital B2 marks: site glue around the approved orbital-b2.js (unchanged).
   - mounts EVERY .orbital-b2 element on the page (header brand link, footer, any other placement)
   - header brand link only: break-out on hover (mouseenter); on click only when already on the home page "/",
     where the click does not reload the page; on other pages the brand link navigates home as usual
   - other placements (e.g. the footer) keep the module's own behaviour (break-out on click, automatic break-outs)
   - keyboard: links keep their normal behaviour; nothing here changes focus or link semantics */
import { mountOrbital } from "/orbital-b2.js";

const isHome = () => location.pathname === "/" || location.pathname === "/index.html";

document.querySelectorAll(".orbital-b2").forEach((host) => {
  const logo = mountOrbital(host);
  const brand = host.closest("a.brand");
  if (!brand) return;

  brand.addEventListener("mouseenter", () => { logo.trigger(); });

  // The module's own click listener on the host runs in the bubble phase. On subpages, stop the event at the
  // host during capture so that listener does not fire; the click still performs the link's default navigation.
  host.addEventListener("click", (e) => { if (!isHome()) e.stopPropagation(); }, true);

  brand.addEventListener("click", (e) => {
    if (!isHome()) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    logo.trigger();
  });
});
