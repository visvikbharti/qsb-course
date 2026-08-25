# Session 12 - Capstone presentations: instructor run sheet

**The one sentence to land:** Before you believe an analysis — yours, a paper's, or an AI's — know what would have told you it was wrong.

**Materials:** `/sessions/12` on the projector; `/capstone` in a second tab (tracks, five pages, reproducible notebook, verification statement). No widget today — `widgets: []`. A countdown timer visible to all. Board, before anyone arrives: **"What would have told you this was wrong?"** verbatim, plus the running order with slot times.

**Prep (15 min, day before):**
- Re-read the s12 page and the checkpoint; run the fork arithmetic cold: 2 × 2 × 3 × 2 = 24; ~20% of null datasets, not 5%; independent bound 1 − 0.95²⁴ ≈ 0.71; p = 0.03 vs p = 0.44.
- Check the sign-up (closed week 6). Decision rule: **≤ ~6 presenters**, run as below; **more than ~6**, the session was already split across two dates or switched to 5-minute lightning talks (5 + 2 min slots). Never improvise that call today.
- Skim every student's verification statement — one per talk is your discussion seed.
- Test the timer on the projector; pick your one-minute-warning signal (stand, or raised hand).

## Run sheet

Five presenters: checkpoint 15 / chair's brief 5 / talks 65 / close 5 = 90. Six: discussion drops to ~1.5 min per talk, the checkpoint to 11 by cutting the computational floor — the **first to drop**.

### 0:00–0:15 — Checkpoint: reproducibility and preregistration (tight)

Open: "Nobody in this room plans to cheat — and that is not the threat."

- The threat is the honest analyst: small reasonable choices, each nudged by having seen the data — Gelman and Loken's garden of forking paths. You run one analysis; *which* one was decided after looking.
- Board, predict first: 10 treated vs 10 control mice, tumor growth. The room counts the choices before you write: day 14 or 21 (2); include or exclude the two dead control mice (2); raw, log, or fold-change (3); t-test or Mann–Whitney (2). **2 × 2 × 3 × 2 = 24 pipelines**, all publishable.
- Predict again: "No drug effect — how often does at least one of the 24 dip under p < 0.05?" Common wrong answer: 1 − 0.95²⁴ ≈ 0.71 — good session-4 instinct, wrong because all 24 reanalyse the same 20 mice. Simulated: **roughly 20%**. Board all three: 5%, 20%, 0.71.
- One null dataset, two paths: log volume, day 21, deaths excluded → **p = 0.03**; raw volume, day 14 → **p = 0.44**. Choosing log because it "looked cleaner" felt nothing like p-hacking. That is the point.
- The fix is a timestamp: hypothesis, one primary outcome, exact test, exclusion rules, committed before looking — a commit is enough. Everything else stays legal, labelled **exploratory**; the label is the entire cost.
- Computational floor — **FIRST TO DROP; one sentence if late**: read-only raw data, pinned environment (`numpy==1.26.4`, not "numpy"), fixed seeds, one command to every figure.
- Bridge: every verification statement all term was a micro-preregistration. The capstone made it official.

Transition: "Every talk today should be able to say which choices were made in advance. Let's find out."

### 0:15–0:20 — Chair's brief: the rules of the room

Open by pointing at the board question. Then, fast:

- Ten minutes each: the question, the assumptions, what the model or reanalysis showed, where it breaks. One-minute warning at 9:00 with your signal; hard stop at 10:00, mid-sentence if needed — hard stops are a kindness to the last speaker.
- The mandatory question comes to every talk, no exceptions. A ready answer means the work is done; "nothing" is admissible **said out loud** — it is then the finding.
- The room's job is verification, not applause: one question per talk from each of you, aimed at an assumption or a failure mode, never a preference — "nice slides" is not a question.
- Judged only on assumptions stated, failure modes identified, quality of checking — never polish, code, or impressiveness. A preregistered null beats a forked positive.

Transition: call the first name; start the timer as they walk up.

### 0:20–1:25 — Talks: five 13-minute slots (10 + 3), hard-timed

- Warning at 9:00; stop at 10:00 — do it on talk one and the day runs on time.
- Ask **"What would have told you this was wrong?"** first, every talk. On the **first talk**, model the good answer: restate the speaker's reply in its strongest concrete form — a units check that would have failed, a null model that would have matched, a data split that would have collapsed the accuracy. If speaker one says "nothing," name it as the finding and thank them for saying it out loud.
- Common wrong moves: treating "nothing" as failure — correct live; and preference questions — recast "different colour scheme?" into "why linear degradation?" without shaming the asker.
- Quiet room: have the speaker read their verification statement — what did you check, how, what would have told you it was wrong — then ask the room which check they would add. Generic follow-ups: which discarded feature would change the conclusion; which parameter is the result most fragile to; what does the model predict outside its fitted regime.
- Find-the-error, live — nothing planted; the audience does the finding. If energy sags, re-cue the listening checklist: do the units close; is n animals or wells; is a correlation carrying a causal claim; does the mean hide the distribution; was the model used where it was fitted, or beyond.

Transition, after the last hard stop: "Eleven sessions handed you an analysis that was wrong. Today nobody planted anything — and you still found things."

### 1:25–1:30 — Close the course

- No notebook. No assignment.
- The arc: eleven sessions ago they estimated a number on paper; today they presented quantitative work on their own systems to a room trained to find the error in exactly this kind of work. Nothing in this course was ever about the code.
- What they can now do: state assumptions, name failure modes, check — their own analysis, a paper's, an AI's — before believing it.
- The site stays up: every session, checkpoint, and widget, there to reread the day the real dataset lands.
- Last words, verbatim, pointing at the board: "Before you believe an analysis — yours, a paper's, or an AI's — know what would have told you it was wrong." Then stop. No coda.

## Questions you will get

**"If exploratory analysis is still allowed, what does preregistration buy?"** The label — it separates the one claim that tests this hypothesis from the slices that generate the next one, and the label is the entire cost. Subtler: with the primary analysis fixed, you stop scanning for a result and start looking at the data.

**"Why 20% and not 71% for 24 pipelines?"** 1 − 0.95²⁴ ≈ 0.71 assumes independent tests, but every pipeline reanalyses the same 20 mice, so the p-values are correlated. Simulation on null data gives roughly 20% — still four times what you thought you were paying.

**"My capstone wasn't preregistered — is it sunk?"** No — say which choices were made in advance and which after looking, and label the latter exploratory. The standing instruction is for the next experiment: one committed paragraph before the data exists.

**"What if nothing would have told me it was wrong?"** Then that is the finding, worth saying out loud — it tells the room exactly how much to trust the result. What fails is meeting the question for the first time when the room asks it.

## Connections

- **Reuses every session's verification exercise (s1–s11):** the planted errors become live audience work; the listening checklist reprises s2 and s6.
- **Completes the statistics thread from s4 and s8:** multiple testing was many tests run; forking paths are many tests possible when only one runs — 0.71 vs 20% is s8's correlated-tests point again.
- **Makes the verification statement official:** every assignment's habit was a preregistered falsification criterion; the capstone deliverables formalise it.
- **Sets up nothing on the syllabus — deliberately:** it sets up the next experiment, with the site as standing reference: analysis plan committed before the data exists, run first, reported whatever it says.
