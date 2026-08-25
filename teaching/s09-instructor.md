# Session 9 - Perturbation and causality: instructor run sheet

**The one sentence to land:** Correlation found the neighbourhoods; only an intervention, read on session 2's clock, found the directions.

**Materials:** `/sessions/9` (details collapsed), `/stats#s9`, session 2's widget at `/widgets#expression-kinetics`. Board: A→B, B→A, C→both under "same $r$"; $P(B\mid A\ \mathrm{high})$ vs $P(B\mid \mathrm{do}(A))$; $100+0.7\times54\approx138$.

**Prep:** screening numbers (154→138) and Simpson table (88 vs 72) unaided; widget — α at 0.1, β 20→4, then α 0.1→0.5; mark the interventional Sachs conditions.

## Run sheet

### 0:00–0:10 — Checkpoint 1: adjustment is not control

Open cold: "KO clones sequenced in March, wild-type in January, stress pathway up 1.5-fold. What now?" The room says "fit batch as a covariate" — take it.

- Adjustment needs the confounder measured *and* modeled right: passage number, incubator shelf and media lot never made the sample sheet, and an additive fit for a variance-inflating batch leaves a residue that looks like biology.
- Verbatim: randomization protects you from the confounders you never thought of; adjustment cannot, by construction.
- Plant the trap: two genes feed one fluorescent readout, gate the brightest, and inside the gate they anticorrelate. Never adjust for a shared consequence.

Transition: "That trap needs a third variable. The next needs nothing at all."

### 0:10–0:20 — Checkpoint 2: regression to the mean

New to everyone; take all ten minutes. Open: "Screen 1,000 genes, take the top 10, retest changing nothing. Commit a number first."

- Mean 100, SD 20, test–retest $r=0.7$; the top 1% sits ≈2.7 SD up, hits average ≈154. Retest is mean plus $r$ times the excess: $100+0.7\times54\approx138$; the fraction $1-r$ = 30% evaporates — part real signal, part luck, and luck does not replicate.
- Not confounding: selection plus noise, no third variable, no biased instrument.
- Kill shot: "Now dose those hits between screen and retest." The 154→138 slide gets credited to the compound — as in every rescue-toward-normal claim.
- Common wrong answer, "stricter threshold": stricter hits sit further out and slide further. The retest is the real screen; rescue claims need an untreated arm selected the same way.

Transition: "Both traps make an effect out of an observation. The exit is to stop observing."

### 0:20–0:45 — Concept: three lies, then do(A)

Open: "Give me a dataset that separates 'A drives B' from 'B drives A'." Let it hang: $r(A,B)=r(B,A)$; more samples never separate them.

- Confounder: *RRM2* in S phase, *BIRC5* in mitosis, 30 cell lines, cycling fraction 15–60%, $r\approx0.85$, neither touching the other. Degrade RRM2: nascent *BIRC5* unmoved at 2 h.
- Collider, predict first: "Two independent reporters, uncorrelated in the population — sort the brightest 10% by *summed* fluorescence. $r$ in the gate?" Most say zero; it is $\approx-0.7$, drawn by the sorter.
- Simpson: batch 1, eight controls at 100, two treated at 120; batch 2, two at 40, eight at 60. Within batch +20; pooled 88 vs 72, so the slide says treatment *lowers* expression.
- The exit: $P(B\mid A\ \mathrm{high})$ versus $P(B\mid \mathrm{do}(A))$ — adjustment handles the confounders you named, intervention the ones you didn't. The arrow buys upstream — *in this context, within this window*, not direct — and silence clears nothing unless the readout could move: at 2 h a 10-hour transcript falls at most 13%.
- Sachs, ~6 min: 11 phosphoproteins and phospholipids per T cell, 700–900 cells in each of nine conditions mixing stimuli with inhibitors. Most of the textbook map recovered, arrows right; Erk→Akt proposed, held under siRNA; Erk→PKA refused, duly absent — point at those two intervention-audited edges. Strip the inhibitors and most arrows lose direction.

Transition: "So you intervene. Three molecules, three ways."

### 0:45–1:10 — Three biologies

- **Degron, the anchor, ~11 min.** Multiplies $\alpha$ on demand: half the pool gone in 15–60 minutes — the acute regime session 2 said a knockout never reaches for a stable protein. Direct-consequence readout in the first hour or two: nascent transcription for a TF, substrate phosphorylation for a kinase. Two confounds ship in the box: tag hypomorphy (tagged untreated vs parental) and degrader off-target (dose untagged parental). Common wrong answer, "the tag is inert" — which comparison showed it?
- **Knockdown, ~8 min — say this is session 2 returning, widget up.** Predict before the slider: "80%-efficient production-blocking oligo, 10-hour transcript — plateau, half-time, or both?" Most say both. Set α to 0.1 (its slowest, t½ 6.9 h; a 10-hour transcript is just off scale), cut β from 20 to 4: plateau falls to 20%, the t½ marker holds. Board the real numbers, since its clock ends at 10 h: 60% of baseline at 10 h, ~35% at 24 h. Predict again; restore β, raise α to 0.5 for a cleaving reagent — same floor, a fifth of the time. A 30-hour protein readout is still above 80% at the 24-hour blot. A downstream change before the target moved is a claim about the reagent; control with a second sequence-independent reagent and a knockdown-immune rescue. Widget caveat: first-order degradation, constant production.
- **Chemical genetics, ~6 min. FIRST TO DROP if behind** — then two sentences: tool compounds inhibit dozens of kinases at working concentration, so the phenotype licenses an edge from the compound, not your kinase. The analog-sensitive allele — gatekeeper shrunk to glycine or alanine, enlarged pocket takes 1NM-PP1 that essentially no wild-type kinase binds — buys specificity back; dose wild-type cells as the control. Never drop find-the-error to save this.

Transition: "Now a figure whose methods say 'validated by perturbation'."

### 1:10–1:25 — Find the error (run cold)

Straight-faced: five genes, 40 RNA-seq samples over a 10-day differentiation course; edges wherever $|r|>0.7$; arrows earlier- to later-peaking in pseudotime — TF1→KIN1, TF1→RBP1, KIN1→TGT1, RBP1⊣TGT2. Methods: "validated by perturbation (dTAG-TF1, RNA-seq at 2 h and 24 h; siKIN1, qPCR of TGT1 at 48 h)." Which arrows does that license? Commit per arrow, pairs, ~8 min.

- Common wrong answers — "raise the threshold to $|r|>0.9$", "40 samples is underpowered" — one redirect: the correlations are real, the arrows are the problem.
- Reveal in four. (1) Time confounds every pair over a differentiation course: $|r|>0.7$ is nearly free, and peak order is not direction — a slow early transcript peaks after a fast late target. As drawn, nothing licensed. (2) TF1→KIN1, TF1→RBP1: the dTAG arm earns these if something moves at 2 h; the 13% ceiling means 2-h silence clears nothing, and a 24-h-only change licenses "downstream, eventually". (3) KIN1→TGT1: weakly upstream — one sequence, no rescue — and 48 h of knockdown may have slowed differentiation, TGT1 lower because the cells are *younger*; stage-marker panel. (4) RBP1⊣TGT2: nothing touched RBP1 — undirected, or delete.
- Score — two conditional, one weak, one unearned. Verbatim: "That is what 'validated by perturbation' usually means once audited."

### 1:25–1:30 — Assignment brief

The one edge you most believe in your own system: modality matched to molecule, earliest interpretable timepoint from the half-lives, direct-consequence readout, two likely confounds with their controls. One page plus the verification statement. Reading: Sachs — design, not algorithm.

## Questions you will get

**"Why not regress out the confounder, as with cycling fraction?"** There it works — $r\approx0.85$ collapses — because it was measured and modeled right. Intervention covers what you never recorded.

**"My degron shows nothing at 2 hours — is the edge dead?"** Only if the readout could have moved: a 10-hour transcript falls at most 13% in 2 hours even with production fully stopped. Kinetics, not a missing edge.

**"Isn't a degron just an expensive knockout?"** A knockout waits out the protein's own half-life; a degron multiplies $\alpha$ — minutes, leaving few intermediates room to act. That is what buys "direct".

**"So Bayesian networks find causality from data?"** Not observational: strip Sachs's inhibitors and most arrows lose direction. The auditable edges are the intervened two — Erk→Akt, held under siRNA, and the refused Erk→PKA.

**"Everything in my time course correlates with everything — useless?"** No: correlation found the neighbourhoods. Draw them undirected; spend perturbation on the one or two you most believe.

## Connections

- Session 2 returns twice: $\ln 2/\alpha$ sets the earliest interpretable timepoint for every knockdown; the degron is its "multiply α" move promoted to design.
- The collider is session 6's selection scenario in new clothes: composition, not biology, makes the pattern — a correlation no cell ever had.
- Session 8: every topology claim is a statistical claim. Here the harder limit — no direction without an intervention — and session 10's learned models inherit all three lies.
