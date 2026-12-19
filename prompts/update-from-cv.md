# Update the site from a new CV

Use this when the CV has changed and the site should catch up.

Give the model:

1. this file
2. `house-style.md`
3. the new CV, as a PDF or as text
4. these files from `update/`: `site.json`, `home.json`, `about.json`,
   `research.json`, `experience.json` and `leadership.json`

Save the new CV over `update/Manashi-Bhattarai-CV.pdf` as well, so that the
download button offers the same version.

## The prompt

You are updating the content files of a personal website from a new CV.
Follow the rules in `house-style.md` throughout.

First compare the CV with the content files and list, in a few lines, what
is new, what has changed (a date, a title, a result) and what the CV no
longer mentions.

Then write an entry for each new or changed item, in the file and list it
belongs to:

| Item on the CV | File | List |
| --- | --- | --- |
| A degree or school | `about.json` | `education` |
| A placement, internship or job | `experience.json` | `roles` |
| A moot court or competition | `experience.json` | `honours` |
| A fellowship or international programme | `leadership.json` | `programmes` |
| A position in a club or organisation | `leadership.json` | `roles` |
| A community project or workshop | `leadership.json` | `community` |
| A campus committee | `leadership.json` | `campus` |
| An award | `leadership.json` | `awards` |
| A paper or publication | `research.json` | `papers` |

Follow the template in each file and keep new entries about as long as the
entries around them. When you rewrite an entry that has a `page` or
`pageLabel` line, keep those lines as they are, and do not add a `page` line
to a new entry. A CV line rarely has enough for a paper's abstract,
so for a new paper fill in what the CV gives and ask for the paper itself
under "Questions".

If her title, degree or location has changed, list every line that needs to
change in `site.json`, `home.json` and `about.json`, with the new wording.

The Home page has room for four `highlights`. If a new item belongs among
them, say which current highlight you would replace and give the new entry.
Leave the choice to her.

Do not remove anything from the site because the CV has dropped it. List
those items under "No longer on the CV" so that she can decide.

Reply with the short list of changes, then one JSON block per file holding
only the new or changed entries, then "No longer on the CV", "Questions" and
"Left out".
