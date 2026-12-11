/* Orbital B2 header mark: site glue around the approved orbital-b2.js (unchanged).
   - mounts the mark in the empty .orbital-b2 wrapper in the header brand link
   - break-out on hover (mouseenter) of the brand link
   - break-out on click only when already on the home page "/", where the click does not reload the page;
     on other pages the brand link navigates home as usual
   - keyboard: the link keeps its normal behaviour; nothing here changes focus or link semantics */
import { mountOrbital } from "/orbital-b2.js";

const host = document.querySelector(".brand .orbital-b2");
if (host) {
  const logo = mountOrbital(host);
  const brand = host.closest("a.brand") || host;
  const isHome = () => location.pathname === "/" || location.pathname === "/index.html";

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
}
