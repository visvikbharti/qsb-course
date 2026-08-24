# Content conventions

## Session files: `src/content/sessions/sNN.mdx`

Frontmatter must satisfy `src/content/config.ts` (checked by
`npm run validate`). Every field in the exemplar below is required unless the
schema marks it optional. `date` is omitted until the term is scheduled.
`status` starts as `ready` for freshly authored sessions (it means the
material is complete; `delivered` is set after teaching; `draft` means
incomplete).

The BODY is the session notes a student reads before or after class. It is
NOT a transcript. Structure, using `##` headings exactly:

```
Opening paragraph: why an experimentalist should care, concretely. 2-4 sentences.

## The concept                      (the 25-minute core)
## The same math, three biologies   (subsections with ### per field)
## Find the error                   (the verification exercise: what students get,
                                     the setup, and a <details> block with
                                     <summary>After you have tried</summary>
                                     holding the resolution)
## Before next session              (assignment restated with any scaffolding,
                                     plus the reading with one sentence on what
                                     to read it for)
```

The stats checkpoint does NOT get a body section — it lives in the stats
collection and the page sidebar links to it.

## Voice

Match the course plan: direct, concrete, second person, no hedging, no
"in this section we will". Short sentences. Every abstraction lands on a
number or an experiment within two sentences. The reader is a strong
experimentalist who is slightly math-wary: never say "simply", never apologise
for equations, and never use an equation where a sentence does the work.
When an equation appears, immediately state what each symbol means in
biological units.

## Math

KaTeX via remark-math: inline `$\alpha$`, display `$$ ... $$`. Use `\mathrm{}`
for units. Keep display math to the few equations that carry the session;
everything else is prose or a widget.

## Widgets

Embed with:
```
import Widget from '../../components/widgets/<slug>/Widget.astro';

<Widget />
```
at the pedagogically right moment (usually inside The concept), and list the
slug in the `widgets:` frontmatter array. Only slugs in
`src/components/widgets/registry.ts` exist.

## Readings

Frontmatter `readings:` entries must use the VERIFIED citation data provided
in your brief (authors, year, journal, doi, url) — never from memory. Format:
`authors` like "Rosenfeld, Elowitz & Alon" (ampersand before last), `url`
pointing at the DOI link.

## Stats checkpoint files: `src/content/stats/sNN-<slug>.md`

(Use the `.mdx` extension instead when the checkpoint embeds a widget — same
import pattern as sessions.)

Frontmatter: `number` (session), `title`, `summary` (one sentence, what you
can do afterwards), `minutes` (15-20, or 30 for session 10). Body: the
checkpoint as standalone teaching material, 400-700 words, same voice. It must
be independently useful — a person who reads only this page leaves better off.
Include one concrete worked example with numbers from a biology context, and
end with a **"In your next experiment"** paragraph: the habit to adopt.

## Notebooks: `public/notebooks/sNN.ipynb`

Valid Jupyter JSON (nbformat 4.5): a title markdown cell, a setup code cell
(imports numpy/scipy/matplotlib only), then 3-5 short exercise cells
alternating markdown instruction / starter code with `# TODO` markers, ending
with a markdown cell restating the verification-statement requirement. Keep
every code cell runnable top to bottom (`outputs: [], execution_count: null`).
