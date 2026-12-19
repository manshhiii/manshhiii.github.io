/* ==========================================================================
   contact.js: the Contact page (contact.html). Loaded after site.js.

   Reads update/contact.json for the words. The email address, the LinkedIn
   link and the CV file come from update/site.json. A row whose link is empty
   is left out.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  function row(label, html) {
    return html ? '<div class="cl-row"><dt>' + esc(label) + "</dt><dd>" + html + "</dd></div>" : "";
  }

  Site.page(["contact"], function (data) {
    const site = data.site;
    const contact = data.contact;
    Site.pageHead(contact);

    const openTo = list(contact.openTo);
    fill("contact-text",
      (contact.intro ? '<p class="contact-intro rich">' + rich(contact.intro) + "</p>" : "") +
      (openTo.length
        ? '<h2>What I am open to</h2><ul class="open-list diamond-list">' +
          openTo.map(function (item) { return "<li>" + rich(item) + "</li>"; }).join("") + "</ul>"
        : ""));

    fill("contact-card",
      '<dl class="contact-rows">' +
        row("Email", Site.buttons.email(site, "Email me", "btn-primary btn-small", contact.emailSubject)) +
        row("LinkedIn", Site.buttons.linkedin(site, "Open LinkedIn", "btn-secondary btn-small")) +
        row("Based in", site.location ? esc(site.location) : "") +
      "</dl>" +
      (site.cv
        ? '<div class="cv-card"><div><p class="cv-title">Curriculum vitae</p><p class="cv-sub">PDF</p></div>' +
          Site.buttons.cv(site, "Download CV", "btn-light btn-small") + "</div>"
        : ""));
  });
})();
