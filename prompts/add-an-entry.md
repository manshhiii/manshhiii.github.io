# Add one entry

Use this for a single new thing: a placement, a competition, a programme, a
role, a community project, an award or a degree.

Give the model:

1. this file
2. `house-style.md`
3. the file the entry belongs in (see the table below), or all of
   `about.json`, `experience.json` and `leadership.json` if you are not sure
4. a few lines about the new item: what it was, who ran it, where, the
   dates, your role, what you did, any result, and a link if there is one

## The prompt

You are adding one entry to a personal website. Follow the rules in
`house-style.md`.

Decide which list the item belongs in:

| Item | File | List |
| --- | --- | --- |
| A degree or school | `about.json` | `education` |
| A placement, internship or job | `experience.json` | `roles` |
| A moot court or competition | `experience.json` | `honours` |
| A fellowship or international programme | `leadership.json` | `programmes` |
| A position in a club or organisation | `leadership.json` | `roles` |
| A community project or workshop | `leadership.json` | `community` |
| A campus committee | `leadership.json` | `campus` |
| An award | `leadership.json` | `awards` |

Write the entry with the fields of that list's template, in the same order,
and keep it about as long as the entries around it. Say what she did, with
the place and the dates. If a date, the organiser's name or her exact role
is missing from the description, ask for it under "Questions" and leave the
field empty.

Leave out the `page` line. An entry gets a page of its own only when she
asks for one, and `write-an-item-page.md` covers that.

Say where the entry goes in the list, which runs newest first.

The Home page shows four `highlights` from `home.json`. If this item is
notable enough to be one of them, say so in one line and write the
highlight, with its `year`, `title` and `detail`. Leave the choice to her.

Reply with the file and list, the entry as one JSON block, then "Questions"
and "Left out".
