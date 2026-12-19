/* ==========================================================================
   experience.js: the Experience page (experience.html). Loaded after site.js.

   Reads update/experience.json: legal placements, the Nuremberg Moot Court
   block, the list of moots and competitions, and the areas of law.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  function drawRoles(experience) {
    const roles = list(experience.roles);
    fill("roles", roles.map(function (role) {
      const points = list(role.points).map(function (point) { return "<li>" + rich(point) + "</li>"; }).join("");
      const open = Site.opener(role, "More about this placement");
      return '<article class="role lift' + open.cls + '" data-reveal>' + open.badge +
        (role.dates ? '<p class="role-when"><span>' + esc(role.dates) + "</span></p>" : "") +
        '<div class="role-body">' +
          "<h3>" + open.title(esc(role.title)) + "</h3>" +
          (role.place ? '<p class="role-org">' + esc(role.place) + "</p>" : "") +
          (role.summary ? '<p class="role-summary rich">' + rich(role.summary) + "</p>" : "") +
          (points ? '<ul class="role-points diamond-list gold rich">' + points + "</ul>" : "") +
          Site.tags(role.tags) +
          open.more +
        "</div></article>";
    }).join(""));
    show("roles-section", roles.length > 0);
  }

  function drawMoots(experience) {
    const moot = experience.moot || {};
    const openMoot = Site.opener(moot, "The full story");
    const block = fill("feature-moot",
      "<div>" +
        '<p class="fm-year">' + esc(moot.year || "") + "</p>" +
        (moot.place ? '<p class="fm-place">' + esc(moot.place) + "</p>" : "") +
      "</div>" +
      "<div>" +
        (moot.label ? '<p class="eyebrow">' + esc(moot.label) + "</p>" : "") +
        "<h3>" + openMoot.title(esc(moot.title || "")) + "</h3>" +
        '<p class="rich">' + rich(moot.text || "") + "</p>" +
        (openMoot.href ? '<span class="btn btn-light btn-small fm-more" aria-hidden="true">' + esc(moot.pageLabel || "The full story") + " " + Site.arrow + "</span>" : "") +
      "</div>");
    if (block) block.classList.toggle("opens", Boolean(openMoot.href));
    show("feature-moot", Boolean(moot.title));

    const honours = list(experience.honours);
    fill("honours", honours.map(function (item) {
      const open = Site.opener(item);
      return '<li class="honour' + open.cls + '" data-reveal>' +
        '<span class="h-year">' + esc(item.year) + "</span>" +
        '<div class="h-body"><h3>' + open.title(esc(item.title) + (open.href ? " " + Site.arrow : "")) + "</h3>" +
        (item.detail ? '<p class="rich">' + rich(item.detail) + "</p>" : "") + "</div>" +
        (item.result ? '<span class="h-result">' + esc(item.result) + "</span>" : "") +
        "</li>";
    }).join(""));
    show("moots-section", Boolean(moot.title) || honours.length > 0);
  }

  Site.page(["experience"], function (data) {
    const experience = data.experience;
    Site.pageHead(experience);
    drawRoles(experience);
    drawMoots(experience);

    const areas = list(experience.areasOfLaw);
    fill("areas", Site.tags(areas, "tags-lg center"));
    show("areas-section", areas.length > 0);
  });
})();
