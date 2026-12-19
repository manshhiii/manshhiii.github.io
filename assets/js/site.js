/* ==========================================================================
   site.js: runs on every page, before the page's own script.

   What it does:
     1. Settings: where each content file lives, and the tabs in the menu.
     2. Local preview: the banner that names a mistake in a content file.
     3. Reading the content files in update/ (JSON that may hold notes).
     4. Text helpers: safe HTML, curly quotes, [links](url), **bold**, *italic*.
     5. The header, the phone menu and the footer.
     6. Small shared pieces: arrows, tags, diamonds, buttons, and the link
        from an entry to its own page.
     7. Site.page(): loads a page's content files and draws the page.
     8. Motion helpers: scroll reveals, and fetching the other pages early.
     9. Enlarged pictures: the viewer that opens when a picture is selected.

   Everything a page script needs is on window.Site.
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Settings ========================================================== */

  // One content file per page, plus site.json for what every page shares.
  const PATHS = {
    site: "update/site.json",
    home: "update/home.json",
    about: "update/about.json",
    research: "update/research.json",
    echo: "update/echo-collective.json",
    experience: "update/experience.json",
    leadership: "update/leadership.json",
    contact: "update/contact.json"
  };

  // The tabs, in the order they appear. "also" lists pages that are not tabs
  // themselves but belong under one: the Echo Collective page opens from its
  // cards and keeps Leadership marked while it is open.
  const NAV_ITEMS = [
    { label: "Home", href: "index.html" },
    { label: "About", href: "about.html" },
    { label: "Research", href: "research.html" },
    { label: "Experience", href: "experience.html" },
    { label: "Leadership", href: "leadership.html", also: ["echo-collective.html"] },
    { label: "Contact", href: "contact.html" }
  ];

  // Pages for single items. An entry in a content file that carries
  // "page": "some-name" opens detail.html?id=some-name, and that page reads
  // update/pages/some-name/page.json. A page with a design of its own is
  // listed in OWN_PAGES instead.
  const DETAIL_PAGE = "detail.html";
  const PAGE_FOLDER = "update/pages/";
  const OWN_PAGES = { "echo-collective": "echo-collective.html" };

  // Files a page can do without. A missing one is not reported as a mistake.
  const OPTIONAL = {};

  const root = document.documentElement;
  const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* 2. Local preview and the error banner ================================ */

  function isLocalPreview() {
    const host = window.location.hostname;
    return host === "" || host === "localhost" || host === "127.0.0.1" || host === "[::1]";
  }

  const reported = {};

  /** On a local preview, shows a banner naming the file and the problem.
      Visitors to the live site never see it. */
  function reportDataError(path, message) {
    if (!isLocalPreview()) return;
    const key = path + "|" + message;
    if (reported[key]) return;
    reported[key] = true;
    const banner = document.createElement("p");
    banner.className = "data-error";
    banner.setAttribute("role", "alert");
    banner.innerHTML = "<strong>Check <code>" + escapeHTML(path) + "</code>.</strong> " + escapeHTML(message);
    document.body.insertBefore(banner, document.body.firstChild);
  }

  /** Turns a JSON.parse error into a sentence with a line number, when the
      browser gives enough to find one. */
  function describeParseError(error, text) {
    const message = String(error && error.message ? error.message : error);
    let line = null;
    const byLine = message.match(/line (\d+)/i);
    const byPosition = message.match(/position (\d+)/i);
    if (byLine) line = Number(byLine[1]);
    else if (byPosition) line = text.slice(0, Number(byPosition[1])).split("\n").length;
    const where = line ? " Look near line " + line + "." : "";
    return "The file has a mistake in it, usually a missing comma or quote mark." + where + " (" + message + ")";
  }


  /* 3. Reading the content files ========================================= */

  /** The content files are JSON with two allowances: notes (after // on a
      line, or between slash-star and star-slash) and a comma after the last
      item of a list. This removes both, and keeps every line on its own line
      number so that an error message still points to the right place. */
  function stripNotes(text) {
    const out = [];
    const n = text.length;
    let i = 0;
    let lastComma = -1;   // where the most recent comma sits in "out", if nothing but space followed it

    while (i < n) {
      const c = text[i];
      const next = text[i + 1];

      if (c === '"') {                                   // a piece of text: copy it whole
        let j = i + 1;
        while (j < n && text[j] !== '"') j += text[j] === "\\" ? 2 : 1;
        out.push(text.slice(i, j + 1));
        i = j + 1;
        lastComma = -1;
      } else if (c === "/" && next === "/") {            // a note to the end of the line
        while (i < n && text[i] !== "\n") { out.push(" "); i += 1; }
      } else if (c === "/" && next === "*") {            // a note between /* and */
        const end = text.indexOf("*/", i + 2);
        const stop = end === -1 ? n : end + 2;
        for (; i < stop; i += 1) out.push(text[i] === "\n" ? "\n" : " ");
      } else {
        if (c === ",") {
          lastComma = out.length;
        } else if (c === "]" || c === "}") {
          if (lastComma !== -1) out[lastComma] = " ";    // drop a comma after the last item
          lastComma = -1;
        } else if (!/\s/.test(c)) {
          lastComma = -1;
        }
        out.push(c);
        i += 1;
      }
    }
    return out.join("");
  }

  function parseContent(text) {
    return JSON.parse(stripNotes(text));
  }

  // A copy of each content file is kept for the length of the visit. With it
  // a page can be drawn at once, before the browser shows it, so the slide
  // between pages never shows a half-empty page. Each page still fetches the
  // files again and redraws if anything changed.
  const COPY_PREFIX = "site-copy:";

  function readCopy(path) {
    try { return window.sessionStorage.getItem(COPY_PREFIX + path); } catch (error) { return null; }
  }

  function saveCopy(path, text) {
    try { window.sessionStorage.setItem(COPY_PREFIX + path, text); } catch (error) { /* storage is off: no harm */ }
  }

  const requests = {};

  /** Fetches a content file as text, once per page view. Gives null if the
      file cannot be loaded. With "quiet", a file that does not exist gives
      an empty text and no warning. */
  function fetchText(path, quiet) {
    if (!requests[path]) {
      // On a local preview, always ask the server, so an edit shows on refresh.
      const options = isLocalPreview() ? { cache: "no-cache" } : undefined;
      requests[path] = fetch(path, options)
        .then(function (response) {
          if (quiet && response.status === 404) return "";
          if (!response.ok) throw new Error("The file could not be loaded (" + response.status + ").");
          return response.text();
        })
        .then(function (text) { saveCopy(path, text); return text; })
        .catch(function (error) {
          const hint = window.location.protocol === "file:"
            ? "Pages opened by double-clicking cannot read the update folder. Start a local server instead: python3 -m http.server 8000"
            : String(error.message || error);
          reportDataError(path, hint);
          return null;
        });
    }
    return requests[path];
  }


  /* 4. Text helpers ====================================================== */

  function escapeHTML(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /** Straight quotes typed in a content file become curly ones on the page,
      and a year range such as 2026–27 stays on one line. */
  function typeset(text) {
    return String(text == null ? "" : text)
      .replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2")
      .replace(/(^|[\s(\[])"/g, "$1\u201C").replace(/"/g, "\u201D")
      .replace(/(^|[\s(\[\u201C])'/g, "$1\u2018").replace(/'/g, "\u2019");
  }

  /** Plain text, made safe for the page. */
  function esc(value) {
    return escapeHTML(typeset(value));
  }

  function safeAddress(address) {
    return /^(https?:|mailto:|#|[\w./-]+$|[\w./-]+[?#])/i.test(address) && !/^javascript:/i.test(address);
  }

  function formatInline(text) {
    return esc(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
  }

  /** Text that may hold [links](address), **bold** and *italic*. */
  function rich(value) {
    const text = String(value == null ? "" : value);
    const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
    let html = "";
    let last = 0;
    let match;
    while ((match = linkPattern.exec(text)) !== null) {
      html += formatInline(text.slice(last, match.index));
      if (safeAddress(match[2])) {
        const outside = /^https?:/i.test(match[2]);
        html += '<a href="' + escapeHTML(match[2]) + '"' + (outside ? ' target="_blank" rel="noopener"' : "") + ">" + formatInline(match[1]) + "</a>";
      } else {
        html += formatInline(match[1]);
      }
      last = match.index + match[0].length;
    }
    return html + formatInline(text.slice(last));
  }

  /** A list, whatever was given: missing becomes empty, one item becomes a list of one. */
  function list(value) {
    if (value == null || value === "") return [];
    return [].concat(value).filter(function (item) { return item != null && item !== ""; });
  }

  /** Puts HTML into the element with this id. Returns the element. */
  function fill(id, html) {
    const node = document.getElementById(id);
    if (node) node.innerHTML = html;
    return node;
  }

  /** Shows or hides the element with this id (usually a whole section). */
  function show(id, visible) {
    const node = document.getElementById(id);
    if (node) node.hidden = !visible;
    return node;
  }

  /** Sets the page heading and the line under it, where the file gives them. */
  function pageHead(content) {
    const title = document.getElementById("page-title");
    const lead = document.getElementById("page-lead");
    if (title && content.title) title.innerHTML = esc(content.title);
    if (lead) {
      lead.innerHTML = rich(content.lead || "");
      lead.hidden = !content.lead;
    }
  }


  /* 5. Header, phone menu and footer ===================================== */

  const ARROW = '<svg class="arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function currentPage() {
    const name = window.location.pathname.split("/").pop() || "index.html";
    return name.indexOf(".") === -1 ? name + ".html" : name;
  }

  function isActive(item, pageName) {
    return item.href === pageName || list(item.also).indexOf(pageName) !== -1;
  }

  let markedTab = "";

  /** Marks a tab as the open one. An item's own page uses it to keep the tab
      it belongs under marked, for example Research while a paper is open. */
  function markTab(href) {
    markedTab = href || "";
    document.querySelectorAll("#site-nav a").forEach(function (link) {
      const on = link.getAttribute("href") === markedTab;
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function mailto(site, subject) {
    if (!site.email) return "";
    return "mailto:" + site.email + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  }

  function drawHeader(site) {
    const header = document.getElementById("site-header");
    if (!header) return;
    const pageName = markedTab || currentPage();

    const links = NAV_ITEMS.map(function (item) {
      const active = isActive(item, pageName);
      return '<a href="' + item.href + '"' + (active ? ' class="is-active" aria-current="page"' : "") + ">" +
        '<span class="nav-pill"></span><span class="nav-label">' + esc(item.label) + "</span></a>";
    }).join("");

    header.innerHTML =
      '<div class="header-bg"></div>' +
      '<div class="wrap header-inner">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand-mark" aria-hidden="true">' + esc(site.initials || "") + "</span>" +
          '<span class="brand-text"><span class="brand-name">' + esc(site.name || "") + "</span>" +
          (site.role ? '<span class="brand-sub">' + esc(site.role) + "</span>" : "") + "</span>" +
        "</a>" +
        '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">' +
          '<span class="menu-word">Menu</span><span class="menu-bars" aria-hidden="true"><i></i><i></i><i></i></span>' +
        "</button>" +
        '<nav class="site-nav" id="site-nav" aria-label="Main">' + links + "</nav>" +
      "</div>";

    const button = header.querySelector(".menu-btn");
    function setOpen(open) {
      header.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
    }
    button.addEventListener("click", function () { setOpen(!header.classList.contains("is-open")); });
    header.querySelector(".site-nav").addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });

    if (!drawHeader.bound) {
      drawHeader.bound = true;
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") header.classList.remove("is-open");
      });
      document.addEventListener("click", function (event) {
        if (!header.contains(event.target)) header.classList.remove("is-open");
      });
      const onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  function drawFooter(site) {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const pages = NAV_ITEMS.map(function (item) {
      return '<a href="' + item.href + '">' + esc(item.label) + "</a>";
    }).join("");

    const contact = [
      site.email ? '<a href="' + escapeHTML(mailto(site)) + '">Email</a>' : "",
      site.linkedin ? '<a href="' + escapeHTML(site.linkedin) + '" target="_blank" rel="noopener me">LinkedIn</a>' : "",
      site.cv ? '<a href="' + escapeHTML(site.cv) + '" target="_blank" rel="noopener">Download CV</a>' : ""
    ].join("");

    footer.innerHTML =
      '<div class="weave" aria-hidden="true"></div>' +
      '<div class="wrap footer-inner">' +
        '<div><p class="footer-name">' + esc(site.name || "") + "</p>" +
        (site.footerLine ? '<p class="footer-line">' + rich(site.footerLine) + "</p>" : "") + "</div>" +
        '<nav class="footer-nav" aria-label="Pages">' + pages + "</nav>" +
        '<div class="footer-contact">' + contact + "</div>" +
      "</div>" +
      '<div class="wrap"><div class="footer-base footer-base-rule">' +
        "<span>© " + new Date().getFullYear() + " " + esc(site.name || "") + "</span>" +
        (site.location ? "<span>" + esc(site.location) + "</span>" : "") +
      "</div></div>";
  }


  /* 6. Small shared pieces =============================================== */

  const DIAMOND_COLOURS = ["dia-terracotta", "", "dia-indigo"];   // terracotta, marigold, indigo

  /** A diamond. Give a number to cycle through the three colours. */
  function dia(index) {
    const colour = DIAMOND_COLOURS[(index || 0) % DIAMOND_COLOURS.length];
    return '<span class="dia ' + colour + '" aria-hidden="true"></span>';
  }

  /** A row of pill tags. */
  function tags(items, extraClass) {
    const all = list(items);
    if (!all.length) return "";
    return '<ul class="tags ' + (extraClass || "") + '">' +
      all.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>";
  }

  /** The address of an entry's own page, or "" when it has none. */
  function pageHref(entry) {
    const id = entry && entry.page;
    if (!id) return "";
    return OWN_PAGES[id] || DETAIL_PAGE + "?id=" + encodeURIComponent(id);
  }

  /** What a card needs when its entry has a page of its own: a class for the
      card, a link around its title that stretches over the whole card, the
      round arrow in the corner and a line of link text. For an entry with no
      page every part is empty, so the card stays plain and does not react
      like a link. This is how a visitor can tell the two apart. */
  function opener(entry, label) {
    const href = pageHref(entry);
    if (!href) return { href: "", cls: "", badge: "", more: "", title: function (html) { return html; } };
    return {
      href: href,
      cls: " opens",
      badge: '<span class="open-badge" aria-hidden="true">' + ARROW + "</span>",
      more: '<span class="text-link more-link" aria-hidden="true">' + esc((entry && entry.pageLabel) || label || "Read more") + " " + ARROW + "</span>",
      title: function (html) { return '<a class="card-link" href="' + escapeHTML(href) + '">' + html + "</a>"; }
    };
  }

  /** The card that opens the Echo Collective page. It is filled from
      update/echo-collective.json, so the project is described in one place. */
  function projectCard(echo) {
    if (!echo || !echo.title) return "";
    const first = list(echo.slides)[0];
    return '<a class="project-card" href="' + OWN_PAGES["echo-collective"] + '">' +
      (first ? '<span class="project-card-img"><img src="' + escapeHTML(first.file) + '" alt="" loading="lazy" width="1600" height="900" /></span>' : "") +
      "<span>" +
        '<span class="eyebrow">Our Dream for Change project</span>' +
        "<h4>" + esc(echo.title) + "</h4>" +
        (echo.tagline ? "<p>" + esc(echo.tagline) + "</p>" : "") +
        '<span class="text-link">Project details ' + ARROW + "</span>" +
      "</span></a>";
  }

  /** The three buttons that depend on site.json. Each gives "" when its link is empty. */
  const buttons = {
    email: function (site, label, className, subject) {
      if (!site.email) return "";
      return '<a class="btn ' + className + '" href="' + escapeHTML(mailto(site, subject)) + '">' + esc(label) + "</a>";
    },
    linkedin: function (site, label, className) {
      if (!site.linkedin) return "";
      return '<a class="btn ' + className + '" href="' + escapeHTML(site.linkedin) + '" target="_blank" rel="noopener me">' + esc(label) + "</a>";
    },
    cv: function (site, label, className) {
      if (!site.cv) return "";
      return '<a class="btn ' + className + '" href="' + escapeHTML(site.cv) + '" target="_blank" rel="noopener">' + esc(label) + "</a>";
    }
  };


  /* 7. Site.page(): load the content and draw the page ==================== */

  /** A page script calls this once:

        Site.page(["about"], function (data) {
          // data.site is update/site.json, data.about is update/about.json
        });

      The function may run twice: first with the copies kept from earlier in
      the visit, then again if a file has changed. So it should fill the page
      from scratch each time, which Site.fill() does. A file that is missing
      or broken arrives as an empty object, and its sections stay empty. */
  function page(names, render) {
    const all = ["site"].concat(names.filter(function (name) { return name !== "site"; }));
    let drawn = null;

    function draw(texts) {
      const data = {};
      all.forEach(function (name, index) {
        const missing = texts[index] == null || (texts[index] === "" && OPTIONAL[name]);
        data[name] = OPTIONAL[name] ? null : {};      // an optional file that is not there arrives as null
        if (missing) return;
        try {
          data[name] = parseContent(texts[index]) || {};
        } catch (error) {
          reportDataError(PATHS[name], describeParseError(error, stripNotes(texts[index])));
        }
      });

      drawHeader(data.site);
      drawFooter(data.site);
      try {
        render(data);
      } catch (error) {
        reportDataError("this page", "Something in the content could not be shown: " + (error && error.message ? error.message : error));
        if (isLocalPreview() && window.console) window.console.error(error);
      }
      drawn = texts.join("\u0000");
      afterDraw();
    }

    const copies = all.map(function (name) { return readCopy(PATHS[name]); });
    if (copies.every(function (text) { return text != null; })) draw(copies);

    Promise.all(all.map(function (name) { return fetchText(PATHS[name], OPTIONAL[name]); })).then(function (fresh) {
      const texts = fresh.map(function (text, index) { return text != null ? text : copies[index]; });
      if (texts.join("\u0000") !== drawn) draw(texts);
    });

    // If the files never arrive, show the page anyway.
    window.setTimeout(function () { root.classList.add("is-ready"); }, 2500);
  }

  function afterDraw() {
    root.classList.add("is-ready");
    setUpReveals();
    fetchAhead();
  }


  /* 8. Motion helpers ==================================================== */

  let revealObserver = null;

  /** Elements marked data-reveal that start below the screen fade up as they
      scroll into view. Elements already on screen are left alone. */
  function setUpReveals() {
    if (!motionOK || !("IntersectionObserver" in window)) return;
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const node = entry.target;
          revealObserver.unobserve(node);
          node.classList.add("is-in");
          // Once it has arrived, hand the element back to its own hover styles.
          window.setTimeout(function () { node.classList.remove("reveal", "is-in"); }, 1500);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }
    const limit = window.innerHeight * 0.96;
    document.querySelectorAll("[data-reveal]").forEach(function (node) {
      if (node.dataset.revealSeen) return;
      node.dataset.revealSeen = "1";
      if (node.getBoundingClientRect().top < limit) return;
      node.classList.add("reveal");
      revealObserver.observe(node);
    });
  }

  let fetchedAhead = false;

  /** Once a page has loaded, fetch the other pages and their content, so the
      next page is complete the moment it opens. Skipped for data saver. */
  function fetchAhead() {
    if (fetchedAhead) return;
    fetchedAhead = true;
    const connection = navigator.connection || {};
    if (connection.saveData) return;

    const go = function () {
      Object.keys(PATHS).forEach(function (name) { fetchText(PATHS[name], OPTIONAL[name]); });
      const here = currentPage();
      const pages = [];
      NAV_ITEMS.forEach(function (item) { pages.push(item.href); list(item.also).forEach(function (href) { pages.push(href); }); });

      // Items on this page that open a page of their own: fetch that page's
      // content too, so it is complete the moment it opens.
      const linked = document.querySelectorAll('a[href^="' + DETAIL_PAGE + '?id="]');
      if (linked.length) pages.push(DETAIL_PAGE);
      linked.forEach(function (link) {
        const id = new URL(link.href).searchParams.get("id");
        if (id) fetchText(PAGE_FOLDER + id + "/page.json", true);
      });

      pages.forEach(function (href) {
        if (href === here) return;
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.href = href;
        document.head.appendChild(link);
      });
    };
    const whenIdle = function () {
      if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 2000 });
      else window.setTimeout(go, 600);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
  }


  /* 9. Enlarged pictures ================================================== */

  /** A page hands over its pictures with Site.lightbox.set(list), where each
      picture has "file", "caption" and "alt", and marks each thumbnail with
      data-zoom="0", data-zoom="1" and so on. Selecting a thumbnail opens the
      picture large. The arrow keys and the two round buttons move between
      pictures, and Escape closes it. */
  const lightbox = (function () {
    let pictures = [];
    let index = 0;
    let box = null;

    const CLOSE = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

    function showAt(position) {
      if (!pictures.length || !box) return;
      index = (position + pictures.length) % pictures.length;
      const picture = pictures[index];
      const image = box.querySelector("img");
      image.src = picture.file;
      image.alt = picture.alt || picture.caption || "";
      const count = pictures.length > 1 ? (index + 1) + " of " + pictures.length : "";
      box.querySelector("#lightbox-text").textContent = [picture.caption, count].filter(Boolean).join(", ");
      box.querySelector("#lightbox-full").href = picture.file;
      box.classList.toggle("is-single", pictures.length < 2);
    }

    function build() {
      if (box) return;
      box = document.createElement("dialog");
      box.className = "lightbox";
      box.id = "lightbox";
      box.setAttribute("aria-label", "Picture, enlarged");
      box.innerHTML =
        '<div class="lightbox-inner">' +
          '<img src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==" alt="" />' +
          '<p class="lightbox-cap"><span id="lightbox-text"></span> <a id="lightbox-full" href="#" target="_blank" rel="noopener">Open full size</a></p>' +
        "</div>" +
        '<button class="lightbox-btn lightbox-prev" type="button" aria-label="Previous picture">' + ARROW + "</button>" +
        '<button class="lightbox-btn lightbox-next" type="button" aria-label="Next picture">' + ARROW + "</button>" +
        '<button class="lightbox-btn lightbox-close" type="button" aria-label="Close">' + CLOSE + "</button>";
      document.body.appendChild(box);

      box.addEventListener("click", function (event) {
        if (event.target.closest(".lightbox-prev")) showAt(index - 1);
        else if (event.target.closest(".lightbox-next")) showAt(index + 1);
        else if (event.target.closest(".lightbox-close") || !event.target.closest("img, .lightbox-cap")) box.close();
      });
      box.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") showAt(index - 1);
        if (event.key === "ArrowRight") showAt(index + 1);
      });
    }

    document.addEventListener("click", function (event) {
      const hit = event.target.closest ? event.target.closest("[data-zoom]") : null;
      if (!hit || !pictures.length) return;
      event.preventDefault();
      build();
      showAt(Number(hit.dataset.zoom) || 0);
      if (typeof box.showModal === "function") box.showModal();
      else window.open(pictures[index].file, "_blank");
    });

    return { set: function (items) { pictures = list(items); } };
  })();


  /* Everything a page script may use. */
  window.Site = {
    paths: PATHS,
    nav: NAV_ITEMS,
    pageFolder: PAGE_FOLDER,
    page: page,
    /** Adds a file a page can do without, for example an item's page.json. */
    optionalFile: function (name, path) { PATHS[name] = path; OPTIONAL[name] = true; },
    markTab: markTab,
    pageHref: pageHref,
    opener: opener,
    projectCard: projectCard,
    lightbox: lightbox,
    parseContent: parseContent,
    isLocalPreview: isLocalPreview,
    esc: esc,
    attr: escapeHTML,
    rich: rich,
    list: list,
    fill: fill,
    show: show,
    pageHead: pageHead,
    arrow: ARROW,
    dia: dia,
    tags: tags,
    buttons: buttons,
    mailto: mailto
  };
})();
