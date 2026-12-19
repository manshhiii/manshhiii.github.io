/* ==========================================================================
   detail.js: an item's own page (detail.html). Loaded after site.js.

   The page opens as detail.html?id=NAME. Two things fill it:

     1. The item's entry in update/research.json, update/experience.json or
        update/leadership.json: the entry that carries "page": "NAME". Its
        title, dates and summary become the heading, so nothing the main
        page says is typed twice.
     2. update/pages/NAME/page.json: the cover picture, extra facts, the
        sections, downloads and links. Pictures and PDFs sit in the same
        folder and are named by file name only.

   If the entry is there but the folder is not, the page shows the heading
   and an "under construction" panel. If neither is there, it says the page
   does not exist.

   The kinds of section a page.json can hold are listed in SECTIONS below and
   explained in update/pages/_template/page.json.
   ========================================================================== */

(function () {
  "use strict";

  const Site = window.Site;
  if (!Site) return;
  const esc = Site.esc, attr = Site.attr, rich = Site.rich, list = Site.list, fill = Site.fill, show = Site.show;

  // The name in the address: lower-case letters, digits and hyphens only.
  const asked = new URLSearchParams(window.location.search).get("id") || "";
  const id = /^[a-z0-9][a-z0-9-]*$/.test(asked) ? asked : "";
  const folder = Site.pageFolder + id + "/";
  if (id) Site.optionalFile("detail", folder + "page.json");


  /* 1. Finding the entry ================================================== */

  function join(parts, glue) {
    return parts.filter(Boolean).join(glue || ", ");
  }

  // How each kind of entry fills the heading of its page.
  function fromPaper(paper) {
    return {
      label: join([paper.kind, paper.year]), title: paper.title, lead: paper.teaser, tags: paper.tags,
      facts: paper.details, abstract: paper.abstract, pdf: paper.pdf, link: paper.link, isPaper: true
    };
  }
  function fromRole(role) {
    return { label: role.dates, title: role.title, sub: role.place, lead: role.summary, tags: role.tags };
  }
  function fromMoot(moot) {
    return { label: join([moot.label, moot.year]), title: moot.title, sub: moot.place, lead: moot.text };
  }
  function fromHonour(item) {
    return { label: item.year, title: item.title, sub: item.result, lead: item.detail };
  }
  function fromDated(item) {
    return { label: item.years, title: item.title, sub: item.role || item.place, lead: item.text };
  }
  function fromCommunity(item) {
    return { label: join([item.year, item.topic], " \u00B7 "), title: item.title, sub: item.role, lead: item.text };
  }
  function fromIdea(idea) {
    return { label: idea.label, title: idea.title, sub: idea.meaning, lead: idea.text, tags: idea.crafts };
  }

  // Every list an item can sit in, and the tab it belongs under.
  const SOURCES = [
    { file: "research",   key: "papers",     tab: "research.html",   read: fromPaper },
    { file: "experience", key: "roles",      tab: "experience.html", read: fromRole },
    { file: "experience", key: "moot",       tab: "experience.html", read: fromMoot },
    { file: "experience", key: "honours",    tab: "experience.html", read: fromHonour },
    { file: "leadership", key: "programmes", tab: "leadership.html", read: fromDated },
    { file: "leadership", key: "roles",      tab: "leadership.html", read: fromDated },
    { file: "leadership", key: "community",  tab: "leadership.html", read: fromCommunity },
    { file: "leadership", key: "campus",     tab: "leadership.html", read: fromDated },
    { file: "leadership", key: "awards",     tab: "leadership.html", read: fromDated },
    { file: "leadership", key: "idea",       tab: "leadership.html", read: fromIdea }
  ];

  /** The entry whose "page" is this page's name, read into heading fields. */
  function findEntry(data) {
    if (!id) return null;
    for (let s = 0; s < SOURCES.length; s += 1) {
      const source = SOURCES[s];
      const entries = list((data[source.file] || {})[source.key]);
      for (let e = 0; e < entries.length; e += 1) {
        if (entries[e] && entries[e].page === id) {
          const found = source.read(entries[e]);
          found.tab = source.tab;
          return found;
        }
      }
    }
    return null;
  }

  function tabLabel(href) {
    const match = Site.nav.filter(function (item) { return item.href === href; })[0];
    return match ? match.label : "Home";
  }

  /** A file named in page.json sits in the page's own folder. */
  function fileAddress(name) {
    if (!name) return "";
    return /^(https?:|\/|update\/|assets\/)/.test(name) ? name : folder + name;
  }


  /* 2. The heading ======================================================== */

  let pictures = [];   // every picture on the page, for the enlarged view

  function picture(item) {
    pictures.push({ file: fileAddress(item.file), caption: item.caption || "", alt: item.alt || item.caption || "" });
    return pictures.length - 1;
  }

  function factRows(facts) {
    return list(facts).filter(function (row) { return row && row.value; }).map(function (row) {
      return '<div class="meta-row"><dt>' + esc(row.label) + "</dt><dd>" + rich(row.value) + "</dd></div>";
    }).join("");
  }

  function drawHeading(item, page) {
    const cover = page.cover && page.cover.file ? page.cover : null;
    const facts = list(item.facts).concat(list(page.facts)).filter(function (row) { return row && row.value; });

    const buttons =
      (item.pdf ? '<a class="btn btn-primary" href="' + attr(item.pdf) + '" target="_blank" rel="noopener">Download the PDF</a>' : "") +
      (item.link ? '<a class="btn btn-secondary" href="' + attr(item.link) + '" target="_blank" rel="noopener">Read it online ' + Site.arrow + "</a>" : "");

    fill("detail-intro",
      (item.label ? '<p class="pill-label">' + esc(item.label) + "</p>" : "") +
      "<h1>" + esc(item.title || "") + "</h1>" +
      (item.sub ? '<p class="detail-sub">' + esc(item.sub) + "</p>" : "") +
      (item.lead ? '<p class="detail-lead rich">' + rich(item.lead) + "</p>" : "") +
      Site.tags(item.tags) +
      (buttons ? '<div class="btn-row">' + buttons + "</div>" : ""));

    // Beside the heading: the cover picture if there is one, otherwise the facts.
    let side = "";
    if (cover) {
      const index = picture(cover);
      side = '<figure class="detail-cover">' +
        '<span class="detail-cover-block" aria-hidden="true"></span><span class="detail-cover-sun" aria-hidden="true"></span>' +
        '<button class="photo-frame" type="button" data-zoom="' + index + '" aria-label="Enlarge the picture">' +
          '<img src="' + attr(fileAddress(cover.file)) + '" alt="' + attr(cover.alt || cover.caption || "") + '" />' +
        "</button>" +
        (cover.caption ? "<figcaption>" + esc(cover.caption) + "</figcaption>" : "") +
        "</figure>";
    } else if (facts.length) {
      side = '<aside class="echo-facts" aria-label="Facts"><dl>' + factRows(facts) + '</dl><div class="weave" aria-hidden="true"></div></aside>';
    }
    fill("detail-side", side);
    document.getElementById("detail-hero-grid").classList.toggle("is-single", !side);

    // With a cover picture, the facts move to a band under the heading.
    fill("detail-facts", cover && facts.length ? '<dl class="fact-band">' + factRows(facts) + "</dl>" : "");
    show("detail-facts-section", Boolean(cover && facts.length));
  }


  /* 3. The sections ======================================================= */

  function paragraphs(text) {
    return list(text).map(function (paragraph) { return "<p>" + rich(paragraph) + "</p>"; }).join("");
  }

  // One function per kind of section. Each gets the section from page.json
  // and returns the HTML that goes beside its title.
  const SECTIONS = {
    text: function (section) {
      const html = paragraphs(section.text);
      return html ? '<div class="prose">' + html + "</div>" : "";
    },
    list: function (section) {
      const html = list(section.items).map(function (item) { return "<li>" + rich(item) + "</li>"; }).join("");
      return html ? '<ul class="diamond-list">' + html + "</ul>" : "";
    },
    numbered: function (section) {
      const html = list(section.items).map(function (item) { return "<li>" + rich(item) + "</li>"; }).join("");
      return html ? '<ol class="rq-list">' + html + "</ol>" : "";
    },
    cards: function (section) {
      const html = list(section.items).map(function (item) {
        return '<div class="reco"><p class="reco-who">' + esc(item.title) + '</p><p class="reco-what">' + rich(item.text) + "</p></div>";
      }).join("");
      return html ? '<div class="reco-grid">' + html + "</div>" : "";
    },
    facts: function (section) {
      const html = factRows(section.items);
      return html ? '<dl class="detail-facts">' + html + "</dl>" : "";
    },
    tags: function (section) {
      return Site.tags(section.items, "tags-lg");
    },
    quote: function (section) {
      if (!section.text) return "";
      return '<blockquote class="detail-quote"><p>' + esc(section.text) + "</p>" +
        (section.by ? "<cite>" + esc(section.by) + "</cite>" : "") + "</blockquote>";
    },
    photos: function (section) {
      const shown = list(section.items).filter(function (item) { return item && item.file; });
      if (!shown.length) return "";
      return '<div class="photo-wall">' + shown.map(function (item) {
        const index = picture(item);
        return '<figure class="photo">' +
          '<button type="button" data-zoom="' + index + '" aria-label="Enlarge the picture">' +
            '<img src="' + attr(fileAddress(item.file)) + '" alt="' + attr(item.alt || item.caption || "") + '" loading="lazy" />' +
          "</button>" +
          (item.caption ? "<figcaption>" + esc(item.caption) + "</figcaption>" : "") +
          "</figure>";
      }).join("") + "</div>" +
      (section.note ? '<p class="photo-note">' + esc(section.note) + "</p>" : "");
    },
    echo: function (section, data) {
      return Site.projectCard(data.echo);
    }
  };

  function downloads(items) {
    return '<ul class="download-list">' + items.map(function (item) {
      const ready = Boolean(item.file);
      return '<li class="download' + (ready ? "" : " is-empty") + '">' +
        '<span class="download-icon" aria-hidden="true">PDF</span>' +
        '<div class="download-text"><h3>' + esc(item.title || "Document") + "</h3>" +
        (item.note ? "<p>" + esc(item.note) + "</p>" : "") + "</div>" +
        (ready
          ? '<a class="btn btn-primary btn-small" href="' + attr(fileAddress(item.file)) + '" target="_blank" rel="noopener">Download</a>'
          : '<span class="download-soon">Available soon</span>') +
        "</li>";
    }).join("") + "</ul>";
  }

  function links(items) {
    return '<ul class="link-list">' + items.map(function (item) {
      return '<li><a class="text-link" href="' + attr(item.url) + '" target="_blank" rel="noopener">' + esc(item.label || item.url) + Site.arrow + "</a></li>";
    }).join("") + "</ul>";
  }

  function sectionHTML(title, html, options) {
    if (!html) return "";
    const wide = options && options.wide;
    return '<section class="detail-section' + (wide ? " is-wide" : "") + '" data-reveal><div class="wrap detail-row">' +
      '<div class="detail-row-head">' + (title ? "<h2>" + esc(title) + "</h2>" : "") +
      (options && options.intro ? '<p class="detail-row-intro">' + rich(options.intro) + "</p>" : "") + "</div>" +
      '<div class="detail-content rich">' + html + "</div></div></section>";
  }

  function drawSections(item, page, data) {
    let html = "";

    // A paper's abstract is typed once, in research.json, and opens the page.
    if (item.abstract) html += sectionHTML("Abstract", '<div class="prose is-large"><p>' + rich(item.abstract) + "</p></div>");

    list(page.sections).forEach(function (section) {
      const draw = SECTIONS[section.type || "text"];
      if (!draw) return;
      html += sectionHTML(section.title, draw(section, data), { wide: section.type === "photos", intro: section.intro });
    });

    // Downloads: a paper's own PDF first, then anything listed in page.json.
    // A download with no file yet is shown as a spot that says "Available soon".
    const files = (item.isPaper ? [{ title: "Full text", note: item.pdf ? "PDF" : "", file: item.pdf }] : []).concat(list(page.downloads));
    if (files.length) html += sectionHTML("Downloads", downloads(files));

    const more = list(page.links).filter(function (link) { return link && link.url; });
    if (more.length) html += sectionHTML(page.linksTitle || "Elsewhere", links(more));

    fill("detail-sections", html);
    shapePhotos();
  }

  /** Photos in a row share one height. Each photo is told its own shape
      (width divided by height) once it has loaded, and the stylesheet does
      the rest. */
  function shapePhotos() {
    document.querySelectorAll(".photo img").forEach(function (img) {
      function shape() {
        if (img.naturalWidth && img.naturalHeight) {
          img.closest(".photo").style.setProperty("--shape", (img.naturalWidth / img.naturalHeight).toFixed(4));
        }
      }
      if (img.complete) shape();
      else img.addEventListener("load", shape, { once: true });
    });
  }


  /* 4. Drawing the page =================================================== */

  Site.page(id ? ["research", "experience", "leadership", "echo", "detail"] : [], function (data) {
    const entry = findEntry(data);
    const page = data.detail || null;        // null: there is no page.json
    pictures = [];

    // A page counts as written once its page.json holds a section, a cover
    // picture, a download or a link. Until then it says "under construction".
    const hasBody = Boolean(page) && (
      list(page.sections).length > 0 || Boolean(page.cover && page.cover.file) ||
      list(page.downloads).length > 0 || list(page.links).some(function (link) { return link && link.url; }));

    // A page needs a title, from its entry or from page.json.
    const exists = Boolean(entry || (page && page.title));
    show("detail-hero", exists);
    show("detail-sections", exists && hasBody);
    show("detail-construction", exists && !hasBody);
    show("detail-missing", !exists);
    show("detail-next", exists && hasBody);   // the construction panel has its own way back
    if (!exists) {
      show("detail-facts-section", false);
      return;
    }

    // page.json may replace any part of the heading. What it leaves out
    // comes from the entry.
    const written = page || {};
    const item = entry || {};
    ["label", "title", "sub", "lead"].forEach(function (key) { if (written[key]) item[key] = written[key]; });
    const tab = written.tab || item.tab || "index.html";

    Site.markTab(tab);
    const back = tabLabel(tab);
    fill("detail-back-label", esc(back));
    ["detail-back", "detail-next-link", "construction-back"].forEach(function (name) {
      const link = document.getElementById(name);
      if (link) link.href = tab;
    });
    fill("detail-next-label", esc(back));
    fill("construction-back-label", esc(back));

    drawHeading(item, written);
    if (hasBody) drawSections(item, written, data);
    else fill("detail-sections", "");
    Site.lightbox.set(pictures);

    if (item.title) document.title = item.title + " \u00B7 " + (data.site.name || "");
  });
})();
