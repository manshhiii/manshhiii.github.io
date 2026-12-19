/* ==========================================================================
   home.js: the Home page (index.html). Loaded after site.js.

   Reads update/home.json for the top of the page, the highlights, the quote,
   the areas of focus and the box at the bottom. The Echo Collective feature
   comes from update/echo-collective.json and the research cards from
   update/research.json, so neither is typed twice.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, attr = Site.attr, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  /** Name, tagline, intro and buttons, and the small card on the portrait. */
  function drawHero(site, home) {
    fill("hero-text",
      (home.eyebrow ? '<p class="pill-label">' + esc(home.eyebrow) + "</p>" : "") +
      '<h1 class="hero-name">' + esc(site.name || "") + "</h1>" +
      (home.tagline ? '<p class="hero-tagline">' + esc(home.tagline) + "</p>" : "") +
      (home.intro ? '<p class="hero-bio rich">' + rich(home.intro) + "</p>" : "") +
      '<div class="btn-row">' +
        '<a class="btn btn-primary" href="research.html">Read the research ' + Site.arrow + "</a>" +
        Site.buttons.cv(site, "Download CV", "btn-secondary") +
      "</div>");

    const badge = home.badge || {};
    fill("hero-badge",
      '<span class="badge-label">' + esc(badge.label || "") + "</span>" +
      '<span class="badge-text">' + esc(badge.text || "") + "</span>");
    show("hero-badge", Boolean(badge.text));
  }

  function drawHighlights(home) {
    const items = list(home.highlights);
    fill("highlights", items.map(function (item) {
      // A highlight with a "page" line links to that item's own page.
      const open = Site.opener(item);
      return '<li class="highlight' + open.cls + '" data-reveal>' +
        '<span class="hl-year">' + esc(item.year) + "</span>" +
        '<span class="hl-title">' + open.title(esc(item.title) + (open.href ? " " + Site.arrow : "")) + "</span>" +
        '<span class="hl-detail">' + esc(item.detail) + "</span></li>";
    }).join(""));
    show("highlights-section", items.length > 0);
  }

  /** The dark band. The title is the link and it stretches over the whole
      band, so a click anywhere opens the project page. */
  function drawEcho(echo) {
    const slides = list(echo.slides).slice(0, 3);
    const cards = slides.map(function (slide, index) {
      return '<span class="echo-card echo-card-' + (index + 1) + '"><img src="' + attr(slide.file) + '" alt="" loading="lazy" width="1600" height="900" /></span>';
    }).reverse().join("");   // the first slide is drawn last, so it sits on top

    fill("echo-feature",
      '<div class="wrap echo-feature-grid">' +
        '<div data-reveal>' +
          (echo.label ? '<p class="eyebrow">' + esc(echo.label) + "</p>" : "") +
          '<h2><a href="echo-collective.html">' + esc(echo.title || "") + "</a></h2>" +
          (echo.tagline ? '<p class="echo-tagline">' + esc(echo.tagline) + "</p>" : "") +
          (echo.short ? '<p class="echo-short">' + rich(echo.short) + "</p>" : "") +
          '<span class="btn btn-light" aria-hidden="true">See the project ' + Site.arrow + "</span>" +
        "</div>" +
        '<div class="echo-stack" aria-hidden="true" data-reveal>' +
          '<span class="echo-rings"><i></i><i></i><i></i></span>' + cards +
        "</div>" +
      "</div>" +
      '<div class="weave" aria-hidden="true"></div>');
    show("echo-feature", Boolean(echo.title));
  }

  function drawQuote(site, home) {
    fill("home-quote",
      '<p><span class="quote-mark" aria-hidden="true">\u201C</span>' + esc(home.quote || "") + "</p>" +
      "<cite>" + esc(site.name || "") + "</cite>");
    show("quote-section", Boolean(home.quote));
  }

  function drawFocus(home) {
    const items = list(home.focus);
    fill("focus", items.map(function (item, index) {
      return '<li class="focus-card lift" data-reveal>' +
        '<span class="focus-index">' + Site.dia(index) + "</span>" +
        "<h3>" + esc(item.title) + "</h3>" +
        '<p class="focus-line">' + rich(item.line) + "</p>" +
        (item.proof ? '<p class="focus-proof">' + rich(item.proof) + "</p>" : "") +
        "</li>";
    }).join(""));
    show("focus-section", items.length > 0);
  }

  /** The first two papers from research.json. A card opens the paper's own
      page if it has one, and its summary on the Research page if not. */
  function drawPapers(research) {
    const papers = list(research.papers).slice(0, 2);
    fill("home-papers", papers.map(function (paper) {
      const own = Site.pageHref(paper);
      return '<article class="paper-card lift opens" data-reveal>' +
        '<span class="open-badge" aria-hidden="true">' + Site.arrow + "</span>" +
        '<p class="paper-type">' + esc([paper.kind, paper.year].filter(Boolean).join(", ")) + "</p>" +
        '<h3><a href="' + attr(own || "research.html#" + paper.id) + '">' + esc(paper.title) + "</a></h3>" +
        (paper.teaser ? '<p class="paper-teaser">' + rich(paper.teaser) + "</p>" : "") +
        Site.tags(paper.tags) +
        '<span class="text-link" aria-hidden="true">' + (own ? "Read the full study " : "Read the summary ") + Site.arrow + "</span>" +
        "</article>";
    }).join(""));
    show("papers-section", papers.length > 0);
  }

  function drawContactBox(site, home) {
    const box = home.contact || {};
    fill("home-cta",
      "<div>" +
        (box.eyebrow ? '<p class="eyebrow">' + esc(box.eyebrow) + "</p>" : "") +
        "<h2>" + esc(box.title || "") + "</h2>" +
      "</div>" +
      '<div class="btn-row">' +
        '<a class="btn btn-primary" href="contact.html">Contact ' + Site.arrow + "</a>" +
        Site.buttons.linkedin(site, "LinkedIn", "btn-ghost-light") +
      "</div>" +
      '<div class="weave" aria-hidden="true"></div>');
    show("cta-section", Boolean(box.title));
  }

  Site.page(["home", "echo", "research"], function (data) {
    drawHero(data.site, data.home);
    drawHighlights(data.home);
    drawEcho(data.echo);
    drawQuote(data.site, data.home);
    drawFocus(data.home);
    drawPapers(data.research);
    drawContactBox(data.site, data.home);
  });
})();
