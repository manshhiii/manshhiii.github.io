# Write an item's own page

Use this to give one entry a page of its own: a placement, a moot court, a
programme, a community project or an award that deserves more room than its
card. For a paper, use `add-research-paper.md`.

Give the model:

1. this file
2. `house-style.md`
3. the file that holds the entry (`experience.json` or `leadership.json`)
   and which entry you mean
4. `update/pages/_template/page.json`
5. your material: notes, a report, a certificate, the organisers' own
   description, and a list of the photos you plan to use with a line on
   what each one shows

Before you attach a report, take out any pages that name the parties to a
case or carry an ID number.

## The prompt

You are writing the page for one entry on a personal website. The page opens
when a visitor selects the entry's card. Follow the rules in
`house-style.md` and the layout of the template `page.json`.

The heading of the page (its label, title and summary) is taken from the
entry, so do not write it again. Write a `page.json` that adds what the card
has no room for.

1. Choose a folder name for the page: two to four lower-case words joined by
   hyphens.
2. `facts`: three to five short pairs of label and value, such as the dates,
   the organiser, the place and her role. Use only what the material states.
3. `sections`: two to five, each of one `type` from the template. Prefer
   short sections with plain titles, such as "The competition", "What I
   did" or "What I drafted". Use `text` for a paragraph or two, `list` for
   separate points, `cards` for parallel parts, `facts` for label and value
   rows, and `tags` for a set of short names.
4. If she listed photos, add one `photos` section. Write a `caption` for each
   that says where and when, and an `alt` line that describes what the
   picture shows. Do not name anyone else in a photo, and do not guess who
   they are. Suggest which photo would suit the `cover`.
5. `downloads`: list a file only if she asked for one. Leave `file` empty
   for a file that is not ready, and the page shows the spot as "Available
   soon".
6. `links`: the organisers' own page, if the material gives its address.

Describe a court case by its type only. State a result, a ranking or a
number only if the material gives it.

Reply with the folder name, the line to add to the entry
(`"page": "folder-name"`), the `page.json` as one JSON block, then
"Questions" and "Left out".
