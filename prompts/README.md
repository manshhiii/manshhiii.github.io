# Prompts

Ready-made instructions for a language model such as Claude or ChatGPT. Each
one turns new material (a CV, a paper, a few lines about a new role) into
entries that fit the files in `update/`.

| I want to | Use |
| --- | --- |
| Bring the site in line with a new CV | `update-from-cv.md` |
| Add a paper to the Research page, with its own page | `add-research-paper.md` |
| Add one role, programme, competition, award or degree | `add-an-entry.md` |
| Give an entry a page of its own, with photos and files | `write-an-item-page.md` |
| Update the Echo Collective page as the project moves on | `update-echo-collective.md` |
| Check text I wrote myself before it goes live | `check-the-wording.md` |

## How to use one

1. Open a new chat with the model.
2. Attach the prompt file, `house-style.md`, and the files the prompt lists
   under "Give the model". Pasting their text works as well.
3. Paste what comes back into the file it names in `update/`, where that
   file's notes say new entries go. A `page.json` goes into a new folder in
   `update/pages/`, named as the reply says.
4. Preview the site on your computer (see the main `README.md`) and read the
   new text on the page before you publish.

`house-style.md` goes with every prompt. It holds the rules for voice, facts
and privacy in one place, so a change to the rules is made once.

Read what comes back before you paste it. A model can misread a date or fill
a gap with a guess, and the prompts ask it to list its questions for that
reason. Before you attach a document, take out anything private that the
task does not need, such as ID numbers or other people's details.
