# Add a research paper

Use this to add a paper, article, case comment or report to the Research
page, with a page of its own for the detail.

Give the model:

1. this file
2. `house-style.md`
3. the paper, as a PDF or as text
4. `update/research.json`
5. `update/pages/_template/page.json`

To offer the paper for download, save its PDF in `update/papers/` and type
the path in the entry's `pdf` field afterwards.

## The prompt

You are adding a paper to the Research page of a personal website. Read the
paper, then write two things: one entry for the `papers` list in
`research.json`, and a `page.json` for the paper's own page. Follow the
template at the top of `research.json`, the layout of the template
`page.json`, and the rules in `house-style.md`.

### The entry in `research.json`

Fill the fields like this:

- `id`: two to four lower-case words joined by hyphens.
- `kind`: what the paper is, in a word or two, such as "Article",
  "Dissertation", "Case comment" or "Working paper".
- `year`: the year it was published or completed.
- `title`: exactly as it appears on the paper.
- `teaser`: one sentence of up to 30 words that says what the paper asks or
  finds. Begin with the subject, without "This paper".
- `tags`: two or three. Put the method first, then the topic.
- `details`: rows of `label` and `value`. Use the ones that apply: Type,
  Published or Completed (with the journal, volume and date), Supervisor or
  Co-authors, Method, Length.
- `abstract`: 100 to 130 words in plain language, for a reader outside the
  field. Write it fresh from the paper and do not copy the paper's own
  abstract.
- `pdf` and `link`: leave both as `""`.
- `page`: the same words as `id`.

### The paper's own page

Write a `page.json` to be saved as `update/pages/<the id>/page.json`. The
heading, the details and the abstract come from the entry above, so do not
repeat them. Give the file these sections, in this order, and leave out any
that the paper has nothing for:

- "Research questions", of type `numbered`: the questions in the paper's own
  terms, shortened if they run long. Four at most.
- "How the study was done", of type `facts`, for an empirical paper: the
  design, the sample with its size, the places and the dates.
- "Findings in brief", of type `list`: two to four. Give each one or two
  sentences and make it specific. Name the law, the section, the court or
  the place.
- "Recommendations", of type `cards`: one card per audience or area, with
  the recommendation in one sentence. Leave the section out if the paper
  makes none.
- A `facts` or `list` section for the laws or cases the paper discusses, if
  that helps a reader.

Leave `cover`, `downloads` and `links` empty. The page shows a "Full text"
download spot by itself, from the entry's `pdf` field.

Take every figure from the paper and give it with its base. People who were
surveyed or interviewed are never named or described in a way that could
identify them.

The first two papers in the list also appear on the Home page. Say in one
line whether this paper should go first, second or lower, and why.

Reply with the entry as one JSON block, the `page.json` as a second block
with the folder name it belongs in, the line about its position, then
"Questions" and "Left out".
