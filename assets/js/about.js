/* ==========================================================================
   about.js: the About page (about.html). Loaded after site.js.

   Reads update/about.json: the bio, the quick facts, the quotes, education,
   skills and interests.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  function drawBio(site, about) {
    fill("about-bio",
      list(about.bio).map(function (paragraph) { return "<p>" + rich(paragraph) + "</p>"; }).join("") +
      '<div class="btn-row">' +
        Site.buttons.cv(site, "Download CV", "btn-primary") +
        '<a class="btn btn-secondary" href="contact.html">Get in touch</a>' +
      "</div>");

    fill("about-facts", list(about.facts).map(function (fact) {
      return '<div class="fact"><dt>' + esc(fact.label) + "</dt><dd>" + esc(fact.value) + "</dd></div>";
    }).join(""));
  }

  function drawQuotes(about) {
    const quotes = list(about.quotes);
    fill("about-quotes", quotes.map(function (quote) {
      return '<blockquote class="vision-item" data-reveal>' +
        '<span class="vision-mark" aria-hidden="true">\u201C</span>' +
        '<p class="vision-text">' + esc(quote) + "</p></blockquote>";
    }).join(""));
    show("quotes-section", quotes.length > 0);
  }

  function drawEducation(about) {
    const items = list(about.education);
    fill("education", items.map(function (item) {
      return '<div class="tl-item" data-reveal>' +
        '<div class="tl-when">' + esc(item.years) + "</div>" +
        '<div class="tl-body"><h3>' + esc(item.title) + "</h3>" +
        (item.place ? '<p class="tl-org">' + esc(item.place) + "</p>" : "") +
        (item.note ? '<p class="tl-note rich">' + rich(item.note) + "</p>" : "") +
        "</div></div>";
    }).join(""));
    show("education-section", items.length > 0);
  }

  function drawSkills(about) {
    const groups = list(about.skills);
    fill("skills", groups.map(function (group) {
      return '<div class="skill-group lift" data-reveal><h3>' + esc(group.title) + '</h3><ul class="ticks">' +
        list(group.items).map(function (item) { return "<li>" + rich(item) + "</li>"; }).join("") +
        "</ul></div>";
    }).join(""));

    const research = list(about.researchInterests);
    const longTerm = list(about.longTermInterests);
    fill("interests",
      (research.length ? "<div data-reveal><h3>Research interests</h3>" + Site.tags(research, "tags-lg") + "</div>" : "") +
      (longTerm.length ? "<div data-reveal><h3>Longer-term interests</h3>" + Site.tags(longTerm, "tags-lg") + "</div>" : ""));
    show("skills-section", groups.length + research.length + longTerm.length > 0);
  }

  Site.page(["about"], function (data) {
    Site.pageHead(data.about);
    drawBio(data.site, data.about);
    drawQuotes(data.about);
    drawEducation(data.about);
    drawSkills(data.about);
  });
})();
