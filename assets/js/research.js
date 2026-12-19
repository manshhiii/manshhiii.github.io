/* ==========================================================================
   research.js: the Research page (research.html). Loaded after site.js.

   Reads update/research.json and shows each paper's summary in file order:
   its facts in a side panel, then the abstract. A paper with a "page" line
   gets a button that opens its own page (detail.html), where the research
   questions, findings and recommendations are. A download button appears
   only when the paper's "pdf" field names a file.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, attr = Site.attr, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  /** The cards under the page heading that jump to each paper. */
  function drawContents(papers) {
    fill("paper-toc", papers.map(function (paper) {
      return '<a class="lift" href="#' + attr(paper.id) + '">' +
        '<span class="toc-kind">' + esc([paper.kind, paper.year].filter(Boolean).join(", ")) + "</span>" +
        '<span class="toc-title">' + esc(paper.title) + "</span></a>";
    }).join(""));
    show("paper-toc", papers.length > 1);
  }

  function block(title, html) {
    return html ? '<h3 class="pc-h">' + esc(title) + "</h3>" + html : "";
  }

  /** One paper: its summary, and the way through to its own page. The
      research questions, findings and recommendations are on that page. */
  function drawPaper(paper, index) {
    const details = list(paper.details).map(function (row) {
      return '<div class="meta-row"><dt>' + esc(row.label) + "</dt><dd>" + rich(row.value) + "</dd></div>";
    }).join("");

    const own = Site.pageHref(paper);
    const actions =
      (own ? '<a class="btn btn-primary" href="' + attr(own) + '">' + esc(paper.pageLabel || "Read the full study") + " " + Site.arrow + "</a>" : "") +
      (paper.pdf ? '<a class="btn btn-secondary" href="' + attr(paper.pdf) + '" target="_blank" rel="noopener">Download the PDF</a>' : "") +
      (paper.link ? '<a class="btn btn-secondary" href="' + attr(paper.link) + '" target="_blank" rel="noopener">Read it online ' + Site.arrow + "</a>" : "");

    return '<article class="paper" id="' + attr(paper.id) + '"><div class="wrap">' +
      '<header class="paper-head" data-reveal>' +
        '<span class="sec-num">' + Site.dia(index) + "</span>" +
        '<p class="eyebrow">' + esc([paper.kind, paper.year].filter(Boolean).join(", ")) + "</p>" +
        "<h2>" + esc(paper.title) + "</h2>" +
        Site.tags(paper.tags) +
      "</header>" +
      '<div class="paper-layout">' +
        '<aside data-reveal>' +
          (details ? '<dl class="paper-meta">' + details + "</dl>" : "") +
        "</aside>" +
        '<div class="rich" data-reveal>' +
          block("Abstract", paper.abstract ? '<p class="abstract">' + rich(paper.abstract) + "</p>" : "") +
          (actions ? '<div class="btn-row paper-actions">' + actions + "</div>" : "") +
        "</div>" +
      "</div></div></article>";
  }

  Site.page(["research"], function (data) {
    const research = data.research;
    const papers = list(research.papers);

    Site.pageHead(research);
    drawContents(papers);
    fill("papers", papers.map(drawPaper).join(""));

    fill("research-quote",
      '<p><span class="quote-mark" aria-hidden="true">\u201C</span>' + esc(research.quote || "") + "</p>" +
      "<cite>" + esc(data.site.name || "") + "</cite>");
    show("quote-section", Boolean(research.quote));
  });
})();
