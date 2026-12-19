# How to update the site

Everything you edit is in this folder. When a role, a paper, an award or a
line of text changes, nothing else in the repository needs to be touched.

| I want to | Edit |
| --- | --- |
| Change the name, the title under it, the email, LinkedIn or the CV link | `site.json` |
| Change the tagline, intro, highlights, quote or areas of focus on Home | `home.json` |
| Change the bio, quick facts, quotes, education, skills or interests | `about.json` |
| Add a paper, or attach a PDF to one | `research.json` and `papers/` |
| Add a placement, a moot court or a competition | `experience.json` |
| Add a programme, a role, a community project or an award | `leadership.json` |
| Update the Echo Collective page or its slides | `echo-collective.json` and `echo-collective/` |
| Give a paper, placement, programme or award a page of its own | one `"page"` line and a folder in `pages/` |
| Add photos, a PDF or more text to one of those pages | `pages/` and the folder named after it |
| Change the Contact page | `contact.json` |
| Replace the portrait | `profile.jpg` |
| Replace the CV | `Manashi-Bhattarai-CV.pdf` |

Some things appear on more than one page and are typed only once. The email,
LinkedIn and CV buttons on every page come from `site.json`. The research
cards on Home come from `research.json`. The Echo Collective feature on Home
and the card on Leadership come from `echo-collective.json`. The heading of
an item's own page comes from the item's entry.

## Check a change before publishing

From the main folder (the one that holds `index.html`):

```
python3 -m http.server 8000
```

Then open http://localhost:8000. If a file in this folder has a typo, a
banner at the top of the page names the file and the line. Visitors to the
live site never see that banner. If a change does not show up, hard-refresh
the page (Cmd+Shift+R on a Mac, Ctrl+Shift+R on Windows).

When it looks right, publish it:

```
git add .
git commit -m "Say what changed"
git push
```

## How the files are written

Each `.json` file opens with a boxed note that says what the file holds.
Divider lines mark its parts, and most lists have a template to copy: paste
it where you want the new entry and change the text. Lists run newest first.

A few rules cause most mistakes:

- Put double quotes around every name and every piece of text.
- Put a comma between items. A comma after the last item does no harm.
- To use a double quote inside text, write `\"`.
- Lines that begin with `//` are notes, and so is anything between `/*` and
  `*/`. The site ignores them, so add your own wherever they help.

In most longer text you can write a link as `[the words](https://example.com)`,
bold as `**words**` and italic as `*words*`.

Write a range of years with a short dash and no spaces, as in `2024–2026`.
In a sentence, "2024 to 2026" reads better.

To hide something, empty it. An empty `"pdf"` shows no download button, an
empty `"linkedin"` removes every LinkedIn button, and an empty list removes
its section.

## What every page shares: `site.json`

The name, the initials in the round mark, the line under the name (`role`),
the location, and the three links.

When your title changes, change `role` here. The same words also appear in
`footerLine` here, in `eyebrow` and `intro` in `home.json`, and in the first
paragraph of the bio in `about.json`. Two pages outside this folder carry
them too, in the title and description lines at the top of `index.html` and
`about.html`, which search engines read. Search the whole project for the old
title and replace each one.

The pages do not print the email address. It sits behind the "Email me"
buttons. Anyone who opens this file can still read it, because the file is
public. To remove the buttons and the address, set `"email"` to `""`.

## Home: `home.json`

`highlights` are the four items in the band under the introduction. Four fit
on one row, so replace one when something new deserves the space.

`focus` holds the "Areas of focus" cards. The `proof` line names the work
behind each card.

## About: `about.json`

`bio` is one paragraph per line, and the first is set larger. `facts` are the
four small boxes by the portrait. `quotes` holds two quotes, and a third
would start a new row.

## Research: `research.json`

One block per paper. The template at the top of the file lists every field.
The first two papers also appear on Home.

The Research page shows each paper's summary: its facts and its abstract. A
paper with a `"page"` line also gets a "Read the full study" button, which
opens the paper's own page. The research questions, findings and
recommendations are on that page, in `pages/` (see "An item's own page"
below).

To offer a paper for download, save the PDF in `papers/` and type its path in
`"pdf"`, for example `"update/papers/dissertation.pdf"`. A download button
then appears on the Research page and on the paper's own page. For a paper
published elsewhere, put its address in `"link"`.

Give each paper a short `id` made of lower-case words and hyphens. It becomes
part of the paper's address on the page, so do not change it later.

## Experience: `experience.json`

`roles` are placements and jobs. `moot` is the large Nuremberg block. `honours`
is the list of moots and competitions under it. `areasOfLaw` are the tags at
the bottom.

Describe court cases by type only, for example "a land tenancy case". Never
name a party.

Any role, the `moot` block or any line of `honours` can carry a `"page"`
line and open a page of its own.

## Leadership: `leadership.json`

`programmes` are the large cards at the top, and the first one is the blue
card. `roles`, `community`, `campus` and `awards` each have a template.
`idea` is the box at the bottom. Empty its title and the box disappears.

A programme that carries the line `"project": "echo-collective"` shows the
Echo Collective card inside it.

Any entry in this file can carry a `"page"` line and open a page of its own.

## Echo Collective: `echo-collective.json`

The page opens from the feature on Home and from the card on Leadership. It
is not in the menu.

The slides are pictures in `echo-collective/`. To change one, save the new
picture under the same name. To add one, save it in that folder and add a
block to `slides`. Slides look best at 1600 by 900 pixels. Write an `alt`
line for each, a sentence that describes the slide for someone who cannot
see it.

`myRole` is empty for now. Type one sentence there about your part in the
team and it appears under the summary at the top of the page.

Name team members only if they have agreed to it.

## An item's own page: `pages/`

An entry on Research, Experience or Leadership can open a page with more
detail, photos and files. Five entries have one now.

| Page | Folder in `pages/` | The entry that opens it |
| --- | --- | --- |
| Dissertation | `cyber-harassment` | the first paper in `research.json` |
| Seminar study | `reproductive-rights-at-work` | the second paper in `research.json` |
| Bhaktapur District Court | `bhaktapur-district-court` | the first role in `experience.json` |
| Nuremberg Moot Court | `nuremberg-moot-court` | `moot` in `experience.json` |
| Women@Dior & UNESCO | `women-at-dior-unesco` | the first programme in `leadership.json` |

Echo Collective keeps its own page and its own file, `echo-collective.json`.

### Give an entry a page

1. In `pages/`, copy the `_template` folder and rename the copy. Use
   lower-case letters, digits and hyphens, for example `nsu-moot-court`.
2. Find the entry in `research.json`, `experience.json` or `leadership.json`
   and add the line `"page": "nsu-moot-court"` to it.
3. Open `page.json` in the new folder and fill it in. Save its pictures and
   PDFs in the same folder.

The heading of the page (its label, title and summary) comes from the entry,
so it is not typed again. `page.json` holds what the main page has no room
for.

A highlight on Home can lead to the same page. Add the same `"page"` line to
it in `home.json`.

### How the site shows it

Once an entry has a `"page"` line, the site marks it as something to open. A
card gets a round arrow in its corner and a link at its foot, and the whole
card can be clicked. A row in a list gets an underlined title with a small
arrow. Entries without the line look as they did and do not react like
links, so a visitor can see which ones lead further.

`"pageLabel"` changes the words on the link, for example
`"pageLabel": "Photos and the full story"`.

To take a page away, delete the `"page"` line and the entry goes back to
plain. Delete the folder as well if the page is not coming back.

If the `"page"` line is there but the folder is missing, or its `page.json`
has nothing in it yet, the page shows its heading and a panel that says it
is under construction. That is fine for a day or two, but a plain entry
reads better than a link to an empty page.

### What goes in `page.json`

Every part is optional.

| Part | What it shows |
| --- | --- |
| `cover` | One picture beside the heading, in the arch |
| `facts` | Short pairs of label and value. They sit beside the heading, or in a band under it when there is a cover picture |
| `sections` | The body of the page, in the order you list them |
| `downloads` | Files to offer |
| `links` | Links to other websites, under the heading "Elsewhere" |

A section has a `type` and a `title`. The types are `text` (paragraphs),
`list`, `numbered`, `cards`, `facts`, `tags`, `quote`, `photos` and `echo`
(the Echo Collective card). The foot of `_template/page.json` has an example
of each to copy.

### Photos

Save each photo in the page's folder and name it in a `photos` section or as
the `cover`. About 1600 pixels on the long side is large enough. Give each
one a `caption` and an `alt` line, a sentence that describes the picture for
someone who cannot see it. A visitor can select any photo to see it large
and step through the others.

Ask the people in a photo before you publish it, and leave their names out
of captions unless they have agreed. Blur name cards, badges and screens
that show someone else's name.

### PDFs and other downloads

A paper's own PDF belongs to its entry in `research.json`. Save the file in
`papers/` and type its path in `"pdf"`. The "Full text" spot on the paper's
page then becomes a download button. While `"pdf"` is empty, the spot reads
"Available soon".

For any other file (slides, a poster, a written memorial), save it in the
page's folder and add a line to `downloads` in `page.json`:

```
{ "title": "Written memorial", "note": "PDF, 24 pages", "file": "memorial.pdf" }
```

Leave `"file"` empty and the line shows as a spot that reads "Available
soon", which tells a visitor the file is on its way.

## Portrait and CV

Save the new portrait as `profile.jpg`. A portrait-shaped photo about 1000
pixels wide, with the face in the upper half, fits the arch best.

Save the new CV as `Manashi-Bhattarai-CV.pdf`. If you would rather use
another file name, change `"cv"` in `site.json` to match.

The picture used for link previews, `assets/img/og.jpg`, also shows the
portrait. It is a separate file and does not change by itself.

## Before you publish

Leave these off the site and out of this folder, which is public too:

- a phone number, a date of birth or a home address
- roll numbers, registration numbers or any other ID number
- the names of parties, clients or children in any case
- the names or stories of other people, unless they have agreed
- numbers you cannot point to a source for

Check PDFs as well, the CV included, since they carry their own contact
details. Read each one from the first page to the last before you add it. A
thesis or a report often has a roll number, an exam number or a registration
number on its cover pages and a plagiarism report at the back, so export a
clean copy without them. A report that names the parties to a case cannot go
up until the names are taken out.

Check photos too. Other people in a picture should know it is going on a
public site.
