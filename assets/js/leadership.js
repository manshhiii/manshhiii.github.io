/* ==========================================================================
   leadership.js: the Leadership page (leadership.html). Loaded after site.js.

   Reads update/leadership.json: programmes, roles, community programmes,
   campus service, awards and the idea in development. A programme marked
   "project": "echo-collective" also shows the Echo Collective card, which is
   filled from update/echo-collective.json and opens the project page.

   Any entry with a "page" line opens a page of its own: its title becomes a
   link and its card shows the round arrow. Entries without one stay plain.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  function drawProgrammes(leadership, echo) {
    const programmes = list(leadership.programmes);
    fill("programmes", programmes.map(function (item, index) {
      const open = Site.opener(item, "About the programme");
      return '<article class="programme' + (index === 0 ? " programme-lead" : " lift") + open.cls + '" data-reveal>' + open.badge +
        '<p class="prog-years">' + esc(item.years) + "</p>" +
        "<h3>" + open.title(esc(item.title)) + "</h3>" +
        (item.role ? '<p class="prog-role">' + esc(item.role) + "</p>" : "") +
        '<p class="prog-text rich">' + rich(item.text) + "</p>" +
        open.more +
        (item.project === "echo-collective" ? Site.projectCard(echo) : "") +
        "</article>";
    }).join(""));
    show("programmes-section", programmes.length > 0);
  }

  function drawRoles(leadership) {
    const roles = list(leadership.roles);
    fill("roles", roles.map(function (item) {
      const open = Site.opener(item);
      return '<div class="tl-item' + open.cls + '" data-reveal>' +
        '<div class="tl-when">' + esc(item.years) + "</div>" +
        '<div class="tl-body"><h3>' + open.title(esc(item.title) + (open.href ? " " + Site.arrow : "")) + "</h3>" +
        (item.place ? '<p class="tl-org">' + esc(item.place) + "</p>" : "") +
        (item.text ? '<p class="tl-note rich">' + rich(item.text) + "</p>" : "") +
        "</div></div>";
    }).join(""));
    show("roles-section", roles.length > 0);
  }

  function drawCommunity(leadership) {
    const items = list(leadership.community);
    fill("community", items.map(function (item) {
      const open = Site.opener(item);
      return '<li class="comm-card lift' + open.cls + '" data-reveal>' + open.badge +
        '<p class="comm-sub">' + esc([item.year, item.topic].filter(Boolean).join(" \u00B7 ")) + "</p>" +
        "<h3>" + open.title(esc(item.title)) + "</h3>" +
        (item.role ? '<p class="comm-role">' + esc(item.role) + "</p>" : "") +
        '<p class="comm-text rich">' + rich(item.text) + "</p>" + open.more + "</li>";
    }).join(""));
    show("community-section", items.length > 0);
  }

  /** Campus service and awards share one layout: year, title, role, a line. */
  function plainList(items) {
    return list(items).map(function (item) {
      const open = Site.opener(item);
      return '<li class="' + open.cls.trim() + '">' +
        '<span class="pl-when">' + esc(item.years) + "</span>" +
        "<div><h3>" + open.title(esc(item.title) + (open.href ? " " + Site.arrow : "")) + "</h3>" +
        (item.role ? '<p class="pl-role">' + esc(item.role) + "</p>" : "") +
        (item.text ? '<p class="rich">' + rich(item.text) + "</p>" : "") +
        "</div></li>";
    }).join("");
  }

  function drawIdea(leadership) {
    const idea = leadership.idea || {};
    const crafts = list(idea.crafts);
    const open = Site.opener(idea);
    const box = fill("idea",
      "<div>" +
        (idea.label ? '<p class="eyebrow">' + esc(idea.label) + "</p>" : "") +
        "<h2>" + open.title(esc(idea.title || "")) + "</h2>" +
        (idea.meaning ? '<p class="idea-meaning">' + esc(idea.meaning) + "</p>" : "") +
        '<p class="rich">' + rich(idea.text || "") + "</p>" +
        open.more +
      "</div>" +
      (crafts.length ? '<div class="idea-crafts"><h3>Crafts</h3>' + Site.tags(crafts, "tags-lg") + "</div>" : ""));
    if (box) box.classList.toggle("opens", Boolean(open.href));
    show("idea-section", Boolean(idea.title));
  }

  Site.page(["leadership", "echo"], function (data) {
    const leadership = data.leadership;
    Site.pageHead(leadership);
    drawProgrammes(leadership, data.echo);
    drawRoles(leadership);
    drawCommunity(leadership);

    fill("campus", plainList(leadership.campus));
    show("campus-block", list(leadership.campus).length > 0);
    fill("awards", plainList(leadership.awards));
    show("awards-block", list(leadership.awards).length > 0);
    show("campus-section", list(leadership.campus).length + list(leadership.awards).length > 0);

    drawIdea(leadership);
  });
})();
