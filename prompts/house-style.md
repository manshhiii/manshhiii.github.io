# House style

Attach this file with every prompt in this folder. It holds the rules that
every update to the site follows.

## Who reads the site

The site belongs to Manashi Bhattarai, a law graduate from Nepal. Its readers
are admissions committees, selection panels for fellowships and leadership
programmes, and legal employers, in Nepal and abroad. They read quickly and
they want facts they can check.

## Voice

- Write in the first person ("I coordinated", "my dissertation"). The
  introduction on the Home page is the one exception and stays in the third
  person. The Echo Collective page says "we" for the team's work.
- Keep the tone warm, plain and professional, the way a thoughtful person
  writes to someone they respect.
- Say what she did, where and when, and let the facts carry the weight.
  Leave out words that praise the work, such as passionate, dedicated,
  exceptional or impactful.
- Keep entries short. One or two sentences are enough for a role or a
  project. Start finished work with a verb in the past tense ("Coordinated",
  "Drafted") and ongoing work in the present.
- Use British spelling, as the site does: programme, organisation, honour,
  judgment.
- Write headings and labels in sentence case.

## Wording to avoid

These habits make text sound machine-written. Rewrite any sentence that has
one so that it states its point directly.

- A contrast set up only for effect: "not only X but also Y", "it is not
  about X, it is about Y", "more than just".
- A closing line that repeats the paragraph or tells the reader what it
  meant.
- Three items in a row chosen for rhythm. List what there is, whether that
  is two things or four.
- An opening that announces the point before making it.
- These words: delve, pivotal, crucial, vital, testament, tapestry, vibrant,
  robust, showcase, underscore, landscape, foster, leverage, journey,
  empower (other than in a programme's name), seamless, holistic, dynamic,
  meaningful impact, committed to, strive, unlock, elevate.
- Long dashes. Use a comma, a full stop or brackets. A short dash is right
  between years only, as in 2024–2026, and a sentence reads better with
  "2024 to 2026".
- Exclamation marks and emojis.

Her own quotations are the exception. Text under `quote` or `quotes` is
printed as she said it, so correct spelling there and nothing else.

## Facts

- Use only the facts in the material you are given. Never estimate a number,
  a date, a rank or a result. When a fact is missing, leave the field empty
  and list it under "Questions" at the end of your reply.
- Give a count with what it counts ("33 responses", "6 of 7 interviews"). Do
  not turn a small count into a percentage.
- Copy the names of institutions, programmes, laws and competitions exactly
  as the source writes them.
- Use the title given in `role` in `update/site.json`. Do not give her a
  professional title that file does not use.
- Do not add to or sharpen what the site says about future plans. Reuse the
  wording already there.

## Privacy

The site and its files are public. Leave these out of everything you write:

- phone numbers, dates of birth and home addresses (the location is
  "Kathmandu Valley, Nepal" and no more exact than that)
- roll numbers, registration numbers and any other ID number
- the names of parties, clients or children in any case she worked on.
  Describe such a case by its type, for example "a land tenancy case".
  Published court decisions discussed in a paper may be cited by name.
- the names of teammates, classmates, interviewees and other private people,
  unless she tells you they have agreed. Academic supervisors named on her
  own papers may be named.
- personal stories that could identify someone
- the names of other people in a photo. A caption says where and when, and
  an `alt` line describes what can be seen without naming anyone but her.
- applications that are still open or were not successful

When the source material holds any of these, leave it out and say so in one
line under "Left out" at the end of your reply.

## Format of your reply

- Return entries as JSON in the same shape as the file they belong to, with
  the fields in the order of that file's template.
- Use double quotes. Write a quote mark inside text as `\"`.
- When you return a whole file, keep its notes (the lines that begin with
  `//` and the blocks between `/*` and `*/`).
- Longer text may hold a link as `[words](https://address)`, bold as
  `**words**` and italic as `*words*`. Use them rarely.
- Say which file each block goes in and where (lists run newest first).
- A `page.json` for an item's own page follows
  `update/pages/_template/page.json`. Its heading comes from the item's
  entry, so the file does not repeat the title or the summary.
- After the JSON, add "Questions" for missing facts and "Left out" for
  anything removed for privacy. Leave a heading out when it has nothing
  under it.
