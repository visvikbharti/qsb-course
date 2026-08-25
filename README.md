# Quantitative Systems Biology for Experimentalists

Course site for a 12-session course at CSIR-IGIB: training in formulating
quantitative models and interrogating quantitative claims, for PhD
experimentalists from protein biochemistry, RNA biology, and molecular
genetics.

**Live site:** https://visvikbharti.github.io/qsb-course/

## Quickstart

```bash
npm install
npm run dev        # local preview at localhost:4321
npm run check      # validate content + run widget tests + build
```

## How this repo is organised

```
src/content/sessions/   s01.mdx … s12.mdx — one file per session (the content)
src/content/stats/      one file per statistics checkpoint (the spine)
src/content/resources/  setup, refreshers, diagnostic, reading list
src/components/widgets/ one directory per interactive widget + shared kit
src/lib/dynamics/       RK4 integrator, seeded RNG, shared models
public/notebooks/       starter notebooks (linked to Colab from session pages)
scripts/
  validate-content.js   frontmatter schema + link checker (runs in CI)
  tests/                every widget's model pinned to an analytical result
```

## Content model

Adding or editing a session is a content edit, not a code edit. Frontmatter is
the contract — see `src/content/config.ts` (schema) and `CONTENT_GUIDE.md`
(format, voice, notebook spec). `npm run validate` enforces it: session
numbers unique, widget slugs must exist in the registry, notebook paths must
exist, internal links must resolve.

The `status` field (`draft | ready | delivered`) is the entire prep-tracking
system. It renders as a coloured dot (plus text for screen readers) on the
sessions index; `draft` sessions publish as stub pages, not full notes.

## Widgets

Eight interactive teaching tools, React islands over SVG, no chart libraries.
Every widget's mathematics lives in a plain-ESM `model.js` imported by both
the browser component and a `node --test` suite that pins it against a known
analytical result (or scipy-derived reference constants). A widget that
teaches the wrong dynamics is worse than no widget — the tests are the
enforcement. Conventions: `WIDGET_GUIDE.md`.

## Deploy

Pushes to `main` deploy via GitHub Actions (`.github/workflows/deploy.yml`):
validate → test → build → Pages. The workflow sets `BASE_PATH` to the repo
name for project-site URLs; all internal links go through `src/lib/url.ts`.

## Licensing and attribution

- Optional prework links point to **MIT OpenCourseWare 8.591J Systems
  Biology (Fall 2014, Prof. Jeff Gore)**, used under its Creative Commons
  **BY-NC-SA 4.0** license. Any problem-set material on this site adapted from
  8.591J is marked as such where it appears and is shared under the same
  license terms, with attribution to MIT OpenCourseWare.
- Required prework points to Uri Alon, *An Introduction to Systems Biology*,
  2nd ed. (Chapman & Hall/CRC, 2019). The site links to the book and to
  Alon's freely available lecture series; book figures belong to the
  publisher and are never reproduced here.
- All other problem sets and exercises on this site are original.

## Provenance

Built from [`docs/systems-biology-course-plan-v2.md`](docs/systems-biology-course-plan-v2.md). All citations verified
against Crossref/PubMed before publication. Session content incorporates
corrections from a five-lens review of the plan (notably: p53 pulses taught
under delayed negative feedback in session 3, not as a feed-forward loop).
