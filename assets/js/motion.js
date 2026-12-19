/* ==========================================================================
   motion.js: page transitions: which way to slide.

   Loaded in the <head> of every page, because it has to run before the page
   is first drawn.

   The browser animates the move between two pages by itself (the styles are
   in section 18a of main.css). This file only tells it the direction. When a
   page is left, its name is stored. When the next page opens, the two names
   are compared with the order of the tabs: a page further right slides in
   from the right ("forward"), a page further left from the left ("back").
   Opening an item's own page counts as a step forward, and leaving it as a
   step back. When the direction cannot be told, the two pages cross-fade.

   If a tab is added to the menu, add its page to ORDER below.
   ========================================================================== */

(function () {
  "use strict";

  // The tabs, in menu order.
  const ORDER = ["index", "about", "research", "experience", "leadership", "contact"];

  // Pages that open from a card on one of the tabs: an item's own page
  // (detail.html) and the Echo Collective page.
  const DEEPER = ["detail", "echo-collective"];

  const STORE_KEY = "site-last-page";
  const root = document.documentElement;

  // Lets the styles know scripts are running: the page stays blank until its
  // content has been read, instead of showing empty boxes.
  root.classList.add("js");

  function pageName(address) {
    let name = "";
    try { name = new URL(address, window.location.href).pathname.split("/").pop() || ""; } catch (error) { name = ""; }
    name = name.replace(/\.html$/, "");
    return name === "" ? "index" : name;
  }

  // Leaving a page: remember which one it was.
  window.addEventListener("pageswap", function () {
    try { window.sessionStorage.setItem(STORE_KEY, pageName(window.location.href)); } catch (error) { /* no storage: cross-fade */ }
  });

  // Arriving on a page by a transition: say which way to slide.
  window.addEventListener("pagereveal", function (event) {
    if (!event.viewTransition) return;

    // The slide is the entrance, so the page does not also build itself in.
    root.classList.add("vt-arrived");

    let from = null;
    try { from = window.sessionStorage.getItem(STORE_KEY); } catch (error) { from = null; }
    const to = pageName(window.location.href);
    const fromDeeper = DEEPER.indexOf(from) !== -1;
    const toDeeper = DEEPER.indexOf(to) !== -1;

    if (toDeeper) {                                   // opening an item's page
      event.viewTransition.types.add("forward");
    } else if (fromDeeper) {                          // going back to the tabs
      event.viewTransition.types.add("back");
    } else {
      const before = ORDER.indexOf(from);
      const after = ORDER.indexOf(to);
      if (before === -1 || after === -1 || before === after) return;
      event.viewTransition.types.add(after > before ? "forward" : "back");
    }
  });
})();
