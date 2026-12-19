# Manashi Bhattarai: personal website

A personal site for GitHub Pages, written in plain HTML, CSS and JavaScript.
There is nothing to install and nothing to build. The pages are empty shells,
and everything a visitor reads comes from the `update/` folder.

The menu has six pages. Echo Collective has a page that opens from its cards.
One more file, `detail.html`, shows any item that has been given a page of
its own, such as a paper, a placement or a moot court.

## Updating the site

Edit the files in `update/`. Nothing else needs to be touched when a role, a
paper, an award or a line of text changes.

| I want to | Edit |
| --- | --- |
| Change the name, title, email, LinkedIn link or CV file | `update/site.json` |
| Change the Home page | `update/home.json` |
| Change the bio, education or skills | `update/about.json` |
| Add a paper, or attach its PDF | `update/research.json` |
| Add a placement, moot court or competition | `update/experience.json` |
| Add a programme, role, award or community project | `update/leadership.json` |
| Update the Echo Collective page | `update/echo-collective.json` |
| Give an item a page of its own, or edit one | `update/pages/` |
| Change the Contact page | `update/contact.json` |
| Replace the portrait or the CV | `update/profile.jpg`, `update/Manashi-Bhattarai-CV.pdf` |

[`update/README.md`](update/README.md) explains each file. The
[`prompts/`](prompts/) folder holds ready-made prompts for a language model
such as Claude or ChatGPT, which can turn a new CV or paper into the right
entries for you.

## Preview on your computer

The pages read their content files over a web address, so opening
`index.html` with a double-click shows an empty page. Start a small local
server from this folder instead:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Stop the server with Ctrl+C.

If a content file has a typo, a banner at the top of the page names the file
and the line. Visitors to the live site never see that banner. If a change
does not show up, hard-refresh the page (Cmd+Shift+R on a Mac, Ctrl+Shift+R
on Windows).

## Publishing a change

```
git add .
git commit -m "Say what changed"
git push
```

GitHub Pages republishes the site by itself. A change can take up to ten
minutes to appear.

## What is in the folder

```
.
├── index.html             Home
├── about.html             About
├── research.html          Research
├── experience.html        Experience
├── leadership.html        Leadership
├── echo-collective.html   Echo Collective (opens from its cards, not from the menu)
├── detail.html            One item's own page, opened as detail.html?id=NAME
├── contact.html           Contact
├── 404.html               Page shown for a wrong address
├── update/                ALL CONTENT. The only folder edited day to day.
│   ├── README.md          How to update each thing
│   ├── *.json             One file per page, plus site.json for what pages share
│   ├── profile.jpg        Portrait
│   ├── Manashi-Bhattarai-CV.pdf
│   ├── echo-collective/   Slide pictures
│   ├── papers/            PDFs of papers offered for download
│   └── pages/             One folder per item that has its own page:
│       ├── _template/     the folder to copy for a new page
│       └── NAME/          page.json, with its photos and files beside it
├── prompts/               Prompts for a language model
├── assets/
│   ├── css/main.css       Every style, with the colours and fonts at the top
│   ├── js/site.js         Header, footer, menu and shared helpers
│   ├── js/motion.js       Page transitions
│   ├── js/<page>.js       One short script per page
│   ├── js/detail.js       Fills detail.html for whichever item was asked for
│   ├── fonts/             Fraunces and DM Sans, with their licence
│   └── img/               Tab icon, link-preview picture, woven band
├── .nojekyll              Tells GitHub Pages to serve the files as they are
├── .gitattributes         Tells GitHub the content files may hold notes
├── .gitignore             Files that stay on your computer
└── .vscode/settings.json  Tells VS Code the same
```

## How it works

Each page loads `assets/js/site.js`, which draws the header and footer and
reads the content files, then one short script that fills in that page. The
content files are JSON with two allowances: notes (`//` and `/* */`) and a
comma after the last item of a list.

The menu is listed once, in `NAV_ITEMS` near the top of `assets/js/site.js`.
Echo Collective is left out of the menu on purpose. It opens from the feature
on the Home page and from the card on the Leadership page.

### Items with a page of their own

Five entries open a page with more detail: the two papers, the Bhaktapur
District Court placement, the Nuremberg Moot Court and the Women@Dior &
UNESCO programme. None of them has an HTML file. They share `detail.html`,
which opens as `detail.html?id=NAME` and is filled from two places.

The first is the entry itself, in `update/research.json`,
`update/experience.json` or `update/leadership.json`. The entry carries the
line `"page": "NAME"`. Its title, dates and summary become the heading of
the page, so they are typed once and the main page and the item's page
cannot drift apart.

The second is `update/pages/NAME/page.json`, which holds what the main page
has no room for: a cover picture, facts, sections of text, photos, downloads
and links. Pictures and PDFs sit in the same folder.

A new page therefore takes one line and one folder.
[`update/README.md`](update/README.md) walks through it.

The site marks an entry that has a page, so that a visitor can tell it from
one that does not. A card gets a round arrow in its corner and a link at its
foot. The whole card becomes the link and lifts under the pointer. A row in
a list gets an underlined title with a small arrow. An entry without a page
has none of these and stays still. All of it follows from the `"page"` line,
and nothing is styled by hand.

If an entry names a page whose folder is missing or still empty, the page
shows its heading and a panel that says it is under construction. An address
that matches nothing says the page is not here.

Echo Collective keeps a page with its own layout. `OWN_PAGES`, near the top
of `assets/js/site.js`, lists pages like that, and an entry with
`"page": "echo-collective"` opens it.

### Look and movement

Colours, fonts, spacing and corner sizes are named once at the top of
`assets/css/main.css` (section 2, "Tokens"). To try a different blue,
change `--indigo` there and every page follows.

Animations are in section 18 of the same file: the slide between pages, the
reveal as you scroll, the hover reactions and the small wiggles. Visitors
whose device is set to reduce motion get the site without them.

The layout adapts to the width of the screen. Below 940 pixels the menu
becomes a Menu button, and columns fold into one.

## Things to change once

- Link previews (the card shown when the address is shared on LinkedIn or
  WhatsApp) need the full address of the preview picture. Every page has a
  line with `https://USERNAME.github.io/assets/img/og.jpg`. Replace
  `USERNAME` with the real one, or with the custom domain if the site gets
  one.
- `assets/img/og.jpg` is that preview picture. It has the portrait, the name
  and the tagline drawn into it, so it needs redrawing if any of those
  change. It is 1200 by 630 pixels.

## Adding a page

A page for one item (a paper, a role, a competition, an award) needs no new
HTML. Copy `update/pages/_template`, rename the copy, and add
`"page": "that-name"` to the item's entry. "An item's own page" in
`update/README.md` has the steps.

To add a new kind of section to those pages, write a function for it in
`SECTIONS` in `assets/js/detail.js` and style it in section 16 of
`assets/css/main.css`.

A new main page with its own layout takes four steps:

1. Copy `contact.html` and rename it. Change the title, the description and
   the contents of `<main>`.
2. Add a content file in `update/` and list it in `PATHS` in
   `assets/js/site.js`.
3. Copy `assets/js/contact.js`, point it at the new content file and load it
   at the bottom of the new page.
4. To put the page in the menu, add it to `NAV_ITEMS` in `assets/js/site.js`
   and to `ORDER` in `assets/js/motion.js`, which decides the direction of
   the slide.

## Credits

Fraunces and DM Sans are used under the SIL Open Font License. The licence
text is in `assets/fonts/LICENSE.txt`. The woven band is an original pattern
drawn for this site.
