# Session 6 - Noise in gene expression: instructor run sheet

**The one sentence to land:** Every bulk assay reports the mean of a per-cell distribution you never see — and the mean can sit where almost no cell is.

**Materials:** Session page `/sessions/s06` on the projector with the stochastic-expression widget loaded; `/stats/s06-variance-decomposition` in a second tab. Board: the nested-design tree (mice → extractions → wells), the equations $\eta^2_{tot} = \eta^2_{int} + \eta^2_{ext}$ and $\langle m \rangle = bf/\gamma$, $F = 1+b$, and blank YFP-vs-CFP axes with the diagonal drawn.

**Prep (15 min, day before):**
- Re-run the checkpoint arithmetic until you can board it unaided.
- Re-read Elowitz Fig. 1 — you will draw the scatter before showing it.
- Widget check on the projector: set low $f$ / high $b$; confirm the mean line reads from the back row; find the slider positions that raise $f$ at fixed mean.
- Card for the reveal: drift / switching / selection.
- Have `/notebooks/s06.ipynb` open for the close.

## Run sheet

### 0:00–0:20 — Checkpoint: variance decomposition (the on-ramp)

Open: "Your qPCR triplicates agree beautifully and your mice disagree wildly. Which noise does another plate of triplicates fix?"

- Draw the tree: 4 mice, 2 extractions each, 3 wells each. Ask where they would add replicates; most say wells. Hold that answer.
- Board the components: $\sigma_{animal} = 0.9$ Ct, $\sigma_{extraction} = 0.3$, $\sigma_{well} = 0.2$. Square and sum: $0.81 + 0.09 + 0.04 = 0.94$. Animals own 86%; wells own 4%.
- Price both options. Triple wells to $w = 9$ — 48 extra reactions — SE moves 0.464 → 0.463. Nothing. Double mice to $m = 8$: SE 0.46 → 0.33, a 29% cut.
- One number: ICC $= 0.81/0.94 = 0.86$ — two assays of one animal are nearly redundant. Put replicates where the variance is.
- The on-ramp reveal: "Shrink the mouse to a single cell. Two identical reporters in one cell are two wells in one mouse." Shared variance = extrinsic; disagreement = intrinsic. Same decomposition, one level down.

Transition: "That experiment exists — Elowitz 2002 — and it starts with two cells that disagree tenfold."

### 0:20–0:45 — Concept: two noises, bursts, the mean nobody lives at

Open: two identical cells, same culture, same minute, smFISH — one holds 40 transcripts, its neighbour 3. Nothing is wrong with either cell.

- Two sources. Intrinsic: a promoter is one or two molecules per cell; at that copy number two identical genes in the same cell fire at different moments. Extrinsic: polymerase count, ribosomes, cell size, cell-cycle position — pushing every gene in a cell up or down together.
- Predict before drawing the scatter: CFP and YFP under identical promoters, same chromosome. "If all noise were extrinsic, where do the dots land?" Get "on the diagonal" said aloud. Spread along the diagonal is extrinsic; perpendicular is intrinsic. Common wrong answer — "identical promoters, so the colours are always equal" — is the claim that intrinsic noise is zero.
- Bookkeeping: $\eta^2_{tot} = \eta^2_{int} + \eta^2_{ext}$, each $\eta$ = SD/mean, so $\eta = 0.3$ means ±30% scatter — the checkpoint's variance addition, nothing new.
- Bursts in units: $b = 5$ mRNA per burst, $f = 2$/hour, 30-min half-life ($\gamma \approx 1.4$/hr) → mean ≈ 7 transcripts. $F = \sigma^2/\langle m \rangle = 1 + b$; a Poisson drip gives $F = 1$ exactly, so $F = 8$ says transcripts arrive ~7 at a time — no time-lapse needed.
- Widget, predict before every move. Preset at low $f$ / high $b$: ask where the mean line will sit before revealing — it lands where almost no cell is. Then raise $f$ at fixed mean, asking first: "same mean — does the histogram change?" The common wrong answer is no; the histogram tightens onto the mean, and that wrongness is the session. Close: bulk qPCR reports an identical two-fold change whether you double $f$ (every cell a little higher) or double $b$ (same jackpots, twice as large).

Transition: "Three fields hit this wall independently. Same math each time."

### 0:45–1:10 — Biologies: persisters anchor; smFISH and penetrance sketches

Open: "Kill curve on a log axis. Predict its shape before I draw it."

- Persisters, ~12 min, the anchor. Ampicillin on sensitive *E. coli*: fast drop, then a plateau at roughly 1 in $10^4$–$10^6$. Ask what the plateau is. Common wrong answer: resistant mutants — refute with the session's control: regrow survivors, treat again, same biphasic curve. They were dormant before the drug arrived, and the drug kills only growing cells; microfluidic time-lapse caught single cells pausing before treatment and resuming after.
- The summary failure: "99.99% killed" or an average death rate describes a population that does not exist. Rule, verbatim: a survival curve that bends on a log axis means a hidden mixture.
- smFISH sketch, ~7 min: one transcript, one spot; count spots per cell. Long-tailed histograms, $F$ well above 1 for most genes; a negative-binomial fit — the widget's steady state — returns $b$ and $f$ gene by gene. scRNA-seq runs the same logic genome-wide, but capture is inefficient: subtract technical counting noise before calling anything biology. The repeated finding: most regulation, enhancers included, moves burst frequency, not size.
- Penetrance sketch, ~6 min — **FIRST TO DROP if running late** (the assignment reprises the threshold idea). Isogenic strain, one environment, 40% penetrant. *C. elegans* gut: embryos whose master-regulator count cleared the threshold made a gut; identical siblings below it made none. Penetrance is the area of a distribution on the wrong side of a threshold.

Transition: "Now a figure from a paper. Tell me what's wrong — nothing about it is fake."

### 1:10–1:25 — Find the error (run cold)

Present straight-faced: westerns at 0, 24, 48, 72 h of drug — epithelial marker falls smoothly, mesenchymal rises; bulk qPCR agrees; legend: "cells switch from an epithelial to a mesenchymal state." Task: at least two single-cell scenarios producing exactly these curves with no cell switching state, plus the measurement that would license the claim.

- Pairs hunt ~8 min. The common wrong answer is attacking the data — loading controls, antibody specificity. Redirect: "The blots are flawless. The inference is the problem."
- Reveal, per the details block: three biologies fit. Graded drift — every cell shifts partially, no discrete states. Genuine switching — a subpopulation converts completely and grows. Selection — no cell changes; epithelial-high cells die or arrest and the lysate shifts. All three give identical bulk data.
- What licenses the claim: per-cell, both markers, over time. Flow or IF separates drift (one cloud sliding) from switching (bimodal, mass moving between modes, markers anticorrelated within cells); ruling out selection needs death and proliferation controls — or time-lapse, where the strongest evidence is one cell caught crossing.
- Takeaway, verbatim: "A claim about states of cells requires a measurement whose unit is the cell."

Transition: "That audit is exactly what you run on your own project this week."

### 1:25–1:30 — Assignment brief

Board checklist: (1) one conclusion in your project resting on a population-average measurement; (2) two sketched per-cell distributions with the same mean — one where it holds, one where it fails (shifted unimodal peak vs rare responding subpopulation); (3) the distribution-level measurement and what it shows in each. Deliverable: one paragraph plus the two histograms. Reading: Elowitz 2002 — predict the scatter under purely extrinsic noise before opening Figure 1. Notebook: simulate bursts, recover $F$ from counts, run the decomposition, build the persister curve that fools a single-exponential fit.

## Questions you will get

**"Why do variances add and not standard deviations?"** Independent offsets add in variance, not SD — that is why every checkpoint number is squared before summing (0.9 becomes 0.81).

**"Can't I gate out cell cycle and kill extrinsic noise?"** Cell cycle is one extrinsic source among several — polymerase count, ribosomes, cell size. Gating removes only what you gated on; the two-reporter experiment measures the whole extrinsic share.

**"I work on proteins — does this apply to westerns?"** The argument is about averaging, not mRNA: pooled lysate reports the mean of a per-cell distribution whatever the molecule. And Elowitz read protein: CFP and YFP fluorescence.

**"Is $F = 1 + b$ always true?"** It is the two-state model's steady state and assumes bursts are instantaneous relative to mRNA lifetime; slow promoter switching breaks the negative-binomial limit.

## Connections

- Reuses session 2's pseudoreplication logic: wells from one mouse re-measure that mouse's offset.
- $\langle m \rangle = bf/\gamma$ is session 2's production-over-degradation steady state ($\beta/\alpha$) with production resolved into bursts.
- Session 4's bistability widget warns that noise makes states hop between basins; this session is where that noise gets its physics.
- Sets up session 8: run the smFISH fitting logic genome-wide — one fit per gene from scRNA-seq — and you walk into the multiple-testing problem session 8 formalises.
