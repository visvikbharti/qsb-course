# Quantitative Systems Biology for Experimentalists
### Course design plan and website build spec

Author: Vishal Bharti, CSIR-IGIB
Status: draft plan, not yet built
Purpose: syllabus source of truth, and the build spec for the companion site

Settled parameters: 12 sessions. Informal, ungraded. Public site. Prep-status tracking only, no student accounts.

---

## 1. Design brief

**Audience.** PhD students at IGIB from mixed molecular and cell biology subfields. Protein biochemistry and structure, RNA biology, molecular genetics. Assume all are strong experimentalists. Assume math confidence is uneven: most had calculus 4 to 8 years ago and have not used it since. Assume Python exposure ranges from none to daily.

**What the course is.** Training in formulating quantitative models and interrogating quantitative claims. The skill being taught is judgment: what to model, what the parameters mean, whether an output is nonsense.

**What the course is not.** It is not a coding course, not a math methods course, and not a course about any one lab's system. No analytical differential equation solving. No writing solvers from scratch. No session where one subfield has an advantage.

**Shape.** 12 sessions, 90 minutes each, weekly. Modular so it compresses to 8 by dropping modules 3 or 4. One capstone session at the end.

---

## 2. Three structural commitments

These are the design decisions that make the course work. Every session must satisfy all three.

### 2.1 Same math, three biologies

Each session teaches one concept, then shows the identical formalism operating in three different subfields. The rotation is deliberate: nobody should ever feel this is a course about someone else's system.

This is the load-bearing pedagogical device. Session 7 is the clearest case. The same equations govern how the ribosome selects the correct tRNA, how DNA polymerase achieves its error rate, how aminoacyl-tRNA synthetases reject near-cognate amino acids, and how a T cell distinguishes self from non-self. When students see one framework explain all four, the abstraction stops feeling like an imposition and starts feeling like a shortcut.

### 2.2 Statistics spine

Statistics is not a module at the end. Every session opens with a 15 to 20 minute statistics checkpoint, escalating across the term. This is roughly a quarter of total contact time and it is the highest return part of the course.

The checkpoints are listed per session below. They are designed to be independently useful, so a student who attends only for the first 20 minutes still leaves better off. Given the course is informal and attendance voluntary, this matters more than it would in a graded course.

Hook these to StickForStats where it fits. A student who has just watched a p-value collapse when pseudoreplication is corrected is the ideal user of a tool that catches it automatically.

### 2.3 Verification track

Every session includes one exercise of a specific type: **an analysis that is wrong, presented as if it were right.** Students find the error.

Sources: real published figures with known problems, deliberately broken notebooks, and AI-generated analyses that are fluent and incorrect. The last category is the point. This is the skill the field is short on and it is the direct answer to "why learn this if the AI writes the code."

---

## 3. AI policy

State this in session 1 and put it on the site.

**AI use is expected, not banned.** Students should use coding assistants for implementation, plotting, and data wrangling. Prohibiting it would train the wrong skill.

**Every submission carries a verification statement.** Three sentences answering: what did you check, how did you check it, and what would have told you the answer was wrong. A submission without this is incomplete regardless of correctness.

**Feedback targets formulation and verification, never implementation.** Nobody gets credit for clean code. Credit goes to stating assumptions, choosing the right model, identifying where it breaks, and catching errors.

Make the reasoning explicit to the students: implementation is now cheap, so the value has moved entirely to specification and to checking. That is what the course attends to because that is what is scarce.

---

## Sources and lineage

Modules 1 and 2 follow the structure of Uri Alon, *An Introduction to Systems Biology: Design Principles of Biological Circuits*, 2nd edition, Chapman & Hall/CRC, 2019. This is the primary text. Alon's lecture series is freely available: the [Systems Biology 2018 playlist](https://www.youtube.com/playlist?list=PLLbr-B8cNbo6v4kc68JowzUeAYdh6gdQH) on the Alon Lab channel, which his own Weizmann course page links lecture by lecture.

The secondary source is [MIT 8.591J Systems Biology, Fall 2014, Prof. Jeff Gore](https://ocw.mit.edu/courses/8-591j-systems-biology-fall-2014/). It teaches from primary literature throughout, which is why it is used here: its lectures model exactly the read-the-paper-then-do-the-math habit this course trains. It is a partial match only — its later lectures cover evolutionary and ecological systems biology, which this course does not teach.

What this course adds that neither source has: the statistics spine, the verification track, the cross-domain rotation, and sessions 9 to 11.

Per-session prework mapping, derived from the verified tables of contents (Alon required, MIT optional; chapter numbers are 2nd-edition):

| Session | Alon 2nd ed. (required) | MIT 8.591J (optional depth) |
|---|---|---|
| 1 | no prework | no prework |
| 2 | Ch. 1, Transcription Networks: Basic Concepts | Lec. 2, Input Function, Michaelis-Menten Kinetics, and Cooperativity |
| 3 | Ch. 2, Autoregulation: A Network Motif | Lec. 3, Autoregulation, Feedback and Bistability |
| 4 | Ch. 5, Positive Feedback, Bistability and Memory | Lec. 4, Synthetic Biology and Stability Analysis in the Toggle Switch |
| 5 | Ch. 3, The Feedforward Loop Network Motif | Lec. 7, Feed-forward Loop Network Motif |
| 6 | App. D, Noise in Gene Expression | Lec. 8, Introduction to Stochastic Gene Expression |
| 7 | Ch. 7, Kinetic Proofreading and Conformational Proofreading | no prework |
| 8 | App. C, Graph Properties of Transcription Networks | Lec. 6, Graph Properties of Transcription Networks |
| 9–12 | no prework | no prework |

Verified against live sources 25 Aug 2026 (publisher Contents pages for the book; the OCW video index for MIT). OCW does not display lecture durations on its index, so the schema's optional `minutes` field is left unset rather than estimated.

---

## 4. Session-by-session plan

Each session has the same structure. Build the site pages against this schema.

```
Stats checkpoint            15-20 min
Concept                     25 min
Same math, three biologies  25 min
Verification exercise       15 min
Assignment brief            5 min
```

Readings below are one primary paper plus one optional. **Verify every citation before circulating.** These are listed from memory and some years, journals, or author lists may be off.

---

### Module 0: Framing

#### Session 1. What a model is for

**Stats checkpoint:** effect size versus sample size. Why "significant" and "large" are unrelated questions.

**Concept.** Models as compressions with stated assumptions. The three distinct purposes: prediction, explanation, design. A model that predicts well and explains nothing is fine, if that is what you wanted. Order-of-magnitude estimation and dimensional analysis. Introduce BioNumbers as a working habit.

**Three biologies.** Estimate, on paper, in this order:
- how long a transcription factor takes to find its site by three-dimensional diffusion in a bacterial cell
- how many copies of a given mRNA sit in one mammalian cell
- how much ATP it costs to synthesise one average protein molecule

Same style of calculation, three fields, and the answers surprise people.

**Verification exercise.** A stated result with impossible units. Find it.

**Reading.** Phillips & Milo, "A feeling for the numbers in biology," PNAS 2009.

**Assignment.** Estimate one number central to your own project from first principles, then look up the measured value. One page on the discrepancy.

---

### Module 1: Dynamics

#### Session 2. Rates, steady state, and response time

**Stats checkpoint:** pseudoreplication. Technical replicates reported as n. This is the single most common error in the building and worth a full 20 minutes.

**Concept.** Production and degradation. Steady state as a balance, not a destination. The central result: response time is set by the degradation rate, not the production rate. Half-life and time to steady state.

**Three biologies.**
- Protein turnover: why a stable protein responds slowly to any change in transcription, and what that means for interpreting a 24 hour timepoint
- mRNA decay: why knockdown kinetics depend on target transcript half-life, not on knockdown efficiency
- Signalling adaptation: why the timescale of a response and the amplitude of a response are set by different parameters

**Verification exercise.** A time course fitted with more parameters than the data can support.

**Reading.** Alon, *An Introduction to Systems Biology*, 2nd ed., chapter 2.

---

#### Session 3. Negative feedback

**Stats checkpoint:** what a p-value licenses you to say, and what it does not.

**Concept.** Negative autoregulation. Two independent benefits: faster approach to steady state, and reduced cell-to-cell variation. Feedback as a controller.

**Three biologies.**
- Heat shock response and HSF1 as a proteostasis controller
- The unfolded protein response as a multi-branch feedback system
- miRNA-mediated buffering of target transcript levels

**Verification exercise.** A claimed feedback loop supported only by correlation.

**Reading.** Rosenfeld, Elowitz & Alon, JMB 2002, on negative autoregulation and response time.

---

#### Session 4. Positive feedback, bistability, memory

**Stats checkpoint:** multiple comparisons and false discovery rate. Where the 0.05 threshold came from and why it does not survive contact with omics.

**Concept.** Positive feedback, bistability, hysteresis. Reading phase planes and nullclines without solving anything analytically. Bistability as the mechanism of cellular memory and commitment.

**Three biologies.**
- Lac operon bistability and hysteresis, the cleanest experimental demonstration in the literature
- Amyloid nucleation and the concentration threshold for aggregation
- Cell fate commitment during differentiation

**Verification exercise.** A phase portrait with a mislabelled stable point.

**Reading.** Gardner, Cantor & Collins, Nature 2000, the genetic toggle switch. Optional: Ozbudak et al., Nature 2004, on bistability in the lac system.

---

#### Session 5. Network motifs and the feed-forward loop

**Stats checkpoint:** distributions versus means. Why reporting a mean can hide the entire result.

**Concept.** Motifs as recurring circuit patterns. Coherent versus incoherent feed-forward loops. Three functions falling out of structure: sign-sensitive delay, pulse generation, fold-change detection.

**Three biologies.**
- p53 pulsatile dynamics after DNA damage
- miRNA-containing feed-forward loops, which are common in the RNA regulation literature
- Any signalling pathway showing adaptation to a sustained input

**Verification exercise.** Motif enrichment reported without an appropriate null model.

**Reading.** Mangan & Alon, PNAS 2003, on feed-forward loop structure and function. Optional: Goentoro et al., Mol Cell 2009, on fold-change detection.

---

### Module 2: Stochasticity and single cells

#### Session 6. Noise in gene expression

**Stats checkpoint:** variance decomposition. Where the variance in your assay actually comes from.

**Concept.** Intrinsic versus extrinsic noise. Transcriptional bursting, burst size and burst frequency. Fano factor. The consequence that matters: population mean and per-cell distribution are different objects, and the biologically interesting question is usually about the distribution.

**Three biologies.**
- Single-molecule FISH and single-cell RNA sequencing measurements of bursting
- Protein expression variability and incomplete penetrance, where identical genotypes give different phenotypes
- Bacterial persisters: a population survival curve that hides a rare subpopulation entirely, and why the mean is the wrong summary

**Verification exercise.** A bulk measurement used to support a single-cell claim.

**Reading.** Elowitz et al., Science 2002, on intrinsic and extrinsic noise. Optional: Raj & van Oudenaarden, Cell 2008.

---

#### Session 7. Kinetic proofreading and specificity

**Stats checkpoint:** power and design. Deciding n before the experiment, not after.

**Concept.** How molecular systems achieve accuracy beyond what equilibrium binding differences allow, and what they pay for it: energy and delay. Hopfield and Ninio. Multi-step discrimination and the error rate that falls out of it.

This is the strongest session in the course. Build the term around it.

**Four biologies.**
- Ribosomal tRNA selection and the accuracy of translation
- DNA polymerase fidelity and the contribution of the exonuclease step
- Aminoacyl-tRNA synthetase double-sieve editing, where the same principle appears twice in one enzyme
- T cell receptor discrimination of self from non-self, where the same equations explain a phenomenon in an entirely different field

**Verification exercise.** A specificity score treated as if it were a probability.

**Reading.** Hopfield, PNAS 1974. Optional: a Rodnina and Wintermeyer review on ribosome fidelity.

---

### Module 3: Networks and inference

#### Session 8. Networks, and what topology does not tell you

**Stats checkpoint:** multiple testing in the omics regime.

**Concept.** Working graph vocabulary: degree distribution, hubs, modularity, motif enrichment. Then the critical half of the session: which network topology claims survive statistical scrutiny. Scale-free claims are the case study.

Teach only the graph theory that gets used. Skip spectral methods entirely.

**Three biologies.**
- Protein-protein interaction networks and their known ascertainment biases
- Transcriptional regulatory networks
- RNA-protein interaction maps

**Verification exercise.** A power-law fit by eye on a log-log plot.

**Reading.** Barabási & Oltvai, Nat Rev Genet 2004, paired against Broido & Clauset, Nat Commun 2019, "Scale-free networks are rare." Reading these two together is the lesson.

---

#### Session 9. Perturbation and causality

**Stats checkpoint:** confounding, and why statistical adjustment is not the same as experimental control.

**Concept.** Why observational co-expression does not give you a network. Intervention as the thing that breaks the tie. Confounders, colliders, Simpson's paradox in biological data. What a perturbation experiment can and cannot establish.

**Three biologies.**
- Targeted protein degradation systems, where the perturbation is fast and the readout is a direct consequence
- Transcript knockdown by antisense or interference, and why the kinetics from session 2 determine what you can conclude
- Chemical genetics, where selectivity is the whole problem

**Verification exercise.** A regulatory network inferred from co-expression alone, presented as causal.

**Reading.** Sachs et al., Science 2005, on causal signalling networks derived from single-cell data under intervention. This paper is the cleanest teaching example of intervention beating correlation.

---

### Module 4: Machine learning where it earns its place

#### Session 10. What learned models give you, and what they do not

**Stats checkpoint:** benchmark design and data leakage. Train and test splits that quietly leak. This checkpoint runs long, take 30 minutes.

**Concept.** Representation learning and embeddings, in plain terms. What a foundation model is doing and what it is not. Then the honest evaluation: current perturbation-prediction models often fail to beat simple baselines, and a model can appear to predict biology when it is actually predicting the structure of the dataset.

**Three biologies.**
- Protein language models and structure prediction
- Single-cell foundation models and perturbation response prediction
- RNA structure prediction, where the accuracy gap against protein structure is itself instructive

**Verification exercise.** Given a published benchmark, design the data split that would break it. This is the best single exercise in the course.

**Reading.** Bunne et al., Cell 2024, "How to build the virtual cell with artificial intelligence." Optional: Kapoor & Narayanan, Patterns 2023, on leakage and reproducibility in machine-learning-based science.

---

#### Session 11. Mechanistic and learned models together

**Stats checkpoint:** model selection, overfitting, cross-validation done correctly.

**Concept.** Using mechanistic structure as a prior on learned models. Where hybrid approaches are heading. Why the vocabulary from sessions 2 through 9 is exactly what lets you critique a model from session 10.

**Three biologies.** Pick current preprints in each of the three subfields represented in the room. Rotate these every time the course runs, since this is the fastest-moving session and will date within a year.

**Verification exercise.** A hybrid model whose mechanistic component does no actual work.

**Reading.** One current review plus one critical response. Select fresh each term.

---

### Module 5: Synthesis

#### Session 12. Capstone presentations

**Stats checkpoint:** reproducibility. Preregistering an analysis plan, and what changes when you do.

Each student presents for 10 minutes. One question must be asked of every presentation: what would have told you this was wrong?

---

## 5. Capstone

Each student picks one track, using data or literature from their own project. Informal, so the incentive is peer visibility rather than marks. Presenting is the deliverable that matters.

**Track A: Build.** Construct a minimal model of one process in your own system. State every assumption. Show what it predicts and identify the regime where it fails.

**Track B: Break.** Take a published quantitative claim in your field and stress-test it statistically. Reanalyse if the data are available.

**Track C: Benchmark.** Take a published machine learning model relevant to your work and design an evaluation that would expose its weakness.

Written deliverable: five pages plus a reproducible notebook plus a verification statement. Discussed on assumptions stated, failure modes identified, and quality of the verification. Not on code, not on how impressive the result is.

---

## 6. Prerequisites and Session 0

Circulate two weeks before session 1.

**Self-paced setup.** Python environment, numpy, scipy, matplotlib, pandas, a notebook runner. Provide a single tested environment file so nobody loses a week to installation.

**Diagnostic.** Ten questions, ungraded, self-scored. Purpose is calibration for you, not gatekeeping. Cover: reading a semi-log plot, interpreting a rate constant, what a standard error is, exponential versus linear intuition.

**Refresher notes.** Two short pages: what a derivative means physically, and what a distribution is. Written for someone who has not used either in five years and is slightly embarrassed about it. Say so in the notes. It lowers the barrier to reading them.

---

## 7. Website specification

### 7.1 Purpose

Three jobs, in priority order:

1. Deliver session material: notes, readings, notebooks, problem sets
2. Host interactive widgets that teach dynamics better than static figures can
3. Show prep status, so you can see at a glance which sessions are ready

Public site. No authentication, no student accounts, no submission handling. Tracking is a status field in content frontmatter, nothing more.

### 7.2 Page inventory

```
/                       Course overview, schedule table, current session highlighted
/about                  Who it is for, prerequisites, AI policy
/sessions               Index of all 12, with prep status visible
/sessions/[n]           Per-session page (schema below)
/stats                  The statistics spine collected in one place, standalone
/widgets                All interactive tools, browsable independently
/capstone               Tracks, deliverables, what gets discussed
/resources              Environment setup, refresher notes, reading list
```

**Per-session page schema.** Drive this from markdown frontmatter so adding a session is a content edit, not a code edit.

```yaml
---
number: 7
title: "Kinetic proofreading and specificity"
module: "Stochasticity and single cells"
status: draft | ready | delivered
date: 2026-10-15
stats_checkpoint: "Power and design"
concept_summary: "..."
biologies:
  - field: "Translation"
    example: "Ribosomal tRNA selection"
  - field: "Replication"
    example: "DNA polymerase fidelity"
  - field: "Immunology"
    example: "T cell receptor discrimination"
readings:
  - title: "Kinetic proofreading"
    authors: "Hopfield"
    year: 1974
    url: "..."
    required: true
widgets: [proofreading-cascade]
notebook: "/notebooks/s07.ipynb"
problem_set: "/problems/s07.pdf"
solutions_release: 2026-10-22
prework:
  - source: "Alon 2nd ed."
    locator: "Chapter N"
    required: true
  - source: "MIT 8.591J"
    locator: "Lecture title"
    url: "..."
    minutes: 50
    required: false
---
```

Render `prework` at the top of each session page under "Before this session",
above the concept summary. Alon material is required prework; MIT material is
optional depth. The session-by-session mapping lives in "Sources and lineage"
above; sessions with no suitable source carry no prework block.

The `status` field is the entire tracking system. Surface it as a coloured dot on the sessions index and nowhere else.

### 7.3 Interactive widgets

Ranked by teaching value. Build the top four first, they carry most of the pedagogical weight.

1. **Pseudoreplication demo.** Same dataset, two analyses. Toggle between treating cells as n and treating animals as n. Watch the p-value collapse. Highest value widget on the whole site, and it belongs on the front page.
2. **Stochastic expression.** Sliders for burst size and burst frequency. Show the population histogram with the mean overlaid as a single line, so the gap between them is visually undeniable.
3. **Bistability phase plane.** Nullclines drawn live, draggable initial conditions, basins of attraction shaded. Trajectory animates on release.
4. **Kinetic proofreading cascade.** Number of proofreading steps against error rate and energy cost. Show the tradeoff curve.
5. **Simple expression kinetics.** Production and degradation sliders, live curve, response time marked. Deliberately simple, it is the first widget students touch.
6. **Negative autoregulation comparison.** Two curves reaching the same steady state at different speeds. One toggle.
7. **Feed-forward loop simulator.** Coherent versus incoherent, with a togglable input pulse train.
8. **Multiple testing simulator.** Draw n null tests, watch false positives accumulate, apply correction.

Widget requirements: each runs entirely client-side, carries a one-sentence caption stating what to notice, and carries a "what breaks this" note.

### 7.4 Stack

- **Astro** with MDX. A content-heavy site with isolated interactive islands is exactly its use case.
- **KaTeX** for mathematics.
- Widgets as **React or Svelte islands**, canvas or SVG. Integrate the differential equations numerically in the browser with a small hand-rolled RK4. No heavy dependency needed.
- **Tailwind** for styling.
- Deploy to **GitHub Pages** via Actions. You already run this workflow for visvikbharti.github.io.
- Notebooks in-repo, linked out to Colab and Binder so nobody is blocked by a local environment.

### 7.5 Design direction

One instruction that matters more than the rest: do not let this land on the current AI-generated default look. Specifically avoid cream background with high-contrast serif and terracotta accent, and avoid near-black with a single acid accent. Both read as templated.

Anchor the visual identity in the subject's own materials. Two directions worth exploring, pick one and commit:

- **Phase space.** Built on the visual language of nullclines, trajectories, and vector fields. Grid systems derived from plotting conventions. Restrained and technical, and specific to this course in a way a generic education template cannot be.
- **Time course.** Built on the horizontal axis. Session progression, reading sequence, and page structure all read left to right as elapsed time.

Signature element candidate: the front page hero is a live phase portrait, not a static image. A visitor can drag a point and watch it fall into an attractor before reading a word. That states the thesis of the course without prose.

Quality floor, unannounced: responsive down to mobile, visible keyboard focus, reduced motion respected, widgets degrade to static figures without JavaScript.

### 7.6 Repo structure

```
/
  astro.config.mjs
  src/
    content/
      sessions/       s01.mdx ... s12.mdx
      stats/          one file per checkpoint
      resources/
    components/
      widgets/        one directory per widget
      layout/
    pages/
    styles/
  public/
    notebooks/
    problems/
  scripts/
    validate-content.js    checks frontmatter schema, flags broken links
```

### 7.7 Build phases

**Phase 1: skeleton.** Astro scaffold, content collections, session page template, three sessions written in full (1, 2, 7). Deploy. Confirm the whole workflow before writing more content.

**Phase 2: widgets.** Widgets 1 through 4, each built independently, each verified against a known analytical result before it ships.

**Phase 3: content fill.** Remaining nine sessions. Statistics spine as a standalone section.

**Phase 4: polish.** Widgets 5 through 8. Accessibility pass. Print stylesheet for problem sets.

Ship phase 1 before session 1 runs. Everything after can land during the term.

---

## 8. Open decision

**Math floor.** How much calculus can be assumed? This plan assumes almost none and teaches by phase portrait and simulation throughout. If the cohort turns out stronger, sessions 4 and 7 can go considerably deeper and the course improves. If weaker, nothing breaks. Decide after the session 0 diagnostic comes back rather than before.

Everything else is settled: 12 sessions, informal, public, prep-status tracking only.

---

## 9. Handoff notes

- Treat section 7 as the build spec and sections 4 to 6 as the content source. Section 7 stands alone if you want to hand only the technical specification to a coding assistant and write the biology content yourself.
- Content schema first. Do not hand-write session pages before the collection schema and the validation script exist.
- Verify all citations in section 4 against a real database before they go on a public site under your name. They were written from memory.
- Each widget needs a test against a known analytical solution. A widget that teaches the wrong dynamics is worse than no widget, and this course is partly about that exact point.

**Licensing.**

- MIT OCW material is CC BY-NC-SA. Linking is fine, and adapting problem sets is permitted with attribution under a matching license. State the attribution requirement in the repo README.
- Alon's book figures belong to the publisher. Link to the book. Never reproduce figures or scanned pages on the public site.
- Every problem set on the site must be original or visibly adapted with the source named.
