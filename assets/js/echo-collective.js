/* ==========================================================================
   echo-collective.js: the Echo Collective page (echo-collective.html).
   Loaded after site.js.

   Reads update/echo-collective.json. The page is not in the menu: it opens
   from the feature on the Home page and from the Women@Dior & UNESCO card on
   the Leadership page. Selecting a slide opens it large, in the viewer that
   site.js provides.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, attr = Site.attr, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  function drawIntro(echo) {
    fill("echo-intro",
      (echo.label ? '<p class="pill-label">' + esc(echo.label) + "</p>" : "") +
      "<h1>" + esc(echo.title || "") + "</h1>" +
      (echo.tagline ? '<p class="echo-tagline">' + esc(echo.tagline) + "</p>" : "") +
      '<div class="prose rich">' + list(echo.summary).map(function (paragraph) { return "<p>" + rich(paragraph) + "</p>"; }).join("") + "</div>" +
      (echo.myRole ? '<p class="echo-role">' + rich(echo.myRole) + "</p>" : ""));

    const facts = list(echo.facts);
    fill("echo-facts",
      "<dl>" + facts.map(function (row) {
        return '<div class="meta-row"><dt>' + esc(row.label) + "</dt><dd>" + rich(row.value) + "</dd></div>";
      }).join("") + "</dl>" +
      '<div class="weave" aria-hidden="true"></div>');
    show("echo-facts", facts.length > 0);
  }

  function drawSlides(echo) {
    const slides = list(echo.slides);
    fill("gallery", slides.map(function (slide, index) {
      return '<button class="gallery-item" type="button" data-zoom="' + index + '" data-reveal>' +
        '<span class="gallery-img"><img src="' + attr(slide.file) + '" alt="' + attr(slide.alt || slide.caption || "") + '" loading="' + (index < 2 ? "eager" : "lazy") + '" width="1600" height="900" /></span>' +
        '<span class="gallery-bar">' +
          '<span class="gallery-cap"><span class="gallery-num" aria-hidden="true">' + (index + 1) + "</span>" + esc(slide.caption || "Slide " + (index + 1)) + "</span>" +
          '<span class="gallery-zoom">Enlarge</span>' +
        "</span></button>";
    }).join(""));
    fill("gallery-note", esc(echo.slidesNote || ""));
    show("slides-section", slides.length > 0);
    Site.lightbox.set(slides);
  }

  function drawProblem(echo) {
    const problem = echo.problem || {};
    const findings = list(problem.findings);
    fill("problem",
      "<div data-reveal>" +
        '<p class="eyebrow">The problem</p>' +
        "<h2>" + esc(problem.title || "") + "</h2>" +
        (problem.text ? '<p class="problem-text rich">' + rich(problem.text) + "</p>" : "") +
      "</div>" +
      '<div class="stat-grid stagger">' +
        findings.map(function (item) {
          return '<div class="stat" data-reveal><p class="stat-figure">' + esc(item.figure) + '</p><p class="stat-text">' + esc(item.text) + "</p></div>";
        }).join("") +
        (problem.note ? '<p class="stat-note">' + esc(problem.note) + "</p>" : "") +
      "</div>");
    show("problem-section", Boolean(problem.title));
  }

  function drawSteps(echo) {
    const steps = list(echo.steps);
    fill("steps", steps.map(function (step) {
      return '<li class="step lift" data-reveal><span class="step-n" aria-hidden="true"></span>' +
        "<h3>" + esc(step.title) + "</h3><p>" + rich(step.text) + "</p></li>";
    }).join(""));
    show("steps-section", steps.length > 0);

    const principles = list(echo.principles);
    fill("principles", principles.map(function (item) {
      return '<li class="principle lift" data-reveal><h3>' + esc(item.title) + "</h3><p>" + rich(item.text) + "</p></li>";
    }).join(""));
    show("principles-section", principles.length > 0);
  }

  function drawPlan(echo) {
    const plan = list(echo.plan);
    fill("plan", plan.map(function (item) {
      return '<li class="plan-step" data-reveal><h3>' + esc(item.title) + "</h3><p>" + rich(item.text) + "</p></li>";
    }).join(""));
    show("plan-section", plan.length > 0);

    const changes = list(echo.changes);
    const measures = list(echo.measures);
    fill("changes",
      "<div data-reveal>" +
        '<h2>What we hope changes</h2><ul class="change-list">' +
        changes.map(function (item) { return "<li><h3>" + esc(item.title) + "</h3><p>" + rich(item.text) + "</p></li>"; }).join("") +
        "</ul></div>" +
      (measures.length
        ? '<div class="measure-box" data-reveal><h3>How we will measure it</h3><ul class="diamond-list gold">' +
          measures.map(function (item) { return "<li>" + rich(item) + "</li>"; }).join("") + "</ul></div>"
        : ""));
    show("changes-section", changes.length > 0);

    fill("connection", "<p>" + rich(echo.connection || "") + "</p>");
    show("connection-section", Boolean(echo.connection));
  }

  Site.page(["echo"], function (data) {
    const echo = data.echo;
    drawIntro(echo);
    drawSlides(echo);
    drawProblem(echo);
    drawSteps(echo);
    drawPlan(echo);
  });
})();
