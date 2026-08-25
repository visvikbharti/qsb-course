# Session 11 - Mechanistic and learned models together: instructor run sheet

**The one sentence to land:** A mechanistic component that cannot be broken was never load-bearing.

**Materials:** `/sessions/11`, details collapsed; `/stats#s11` in a second tab; `/widgets#expression-kinetics` (session 2) in a third — the session embeds none, so that is your only slider. Board: $\mathrm{AIC}=2k-2\ln L$; $\hat{y}=f_{\mathrm{mech}}(x;\theta)+g(x;\phi)$; the three entry points; and the sessions 2–9 checklist — **2** response time vs degradation rate · **3–4** no feedback, no committed fate · **8** ascertainment bias · **9** observation vs intervention.

**Prep (15 min, day before):**
- Check the one-page paper summaries went out **a week ahead**; the pair carries the session.
- Re-read the find-the-error details block until the three signs come without the page.
- Widget check: expression-kinetics, $t_{1/2}$ marker legible from the back. $\alpha\approx0.12\ \mathrm{h^{-1}}$ gives 6 h; the slider bottoms at 0.1, so 41 h is off its range.
- Diary note: rotate all three biologies and both papers next term; this literature dates fastest.

## Run sheet

### 0:00–0:20 — Checkpoint: model selection and cross-validation

Open: "You added a parameter and the fit improved. When did that last tell you anything?"

- Draw the two curves — training error falling forever, held-out error turning up. Numbers: 50 samples labelled by coin flip, 5,000 noise features, true accuracy 50%. Select the 100 best-correlated genes on all 50, then 5-fold cross-validate: 3% error. Reselect inside each fold: 50%. A 47-point swing from one line of code.
- Ask first: "whose error is that 3%?" The common wrong answer, "selection isn't fitting", is the lesson: every step that looked at the data is part of the model.
- Small models pay per parameter. Session 2's decay course: 2 parameters, $\ln L=-23.5$, AIC 51.0; 4 parameters, $\ln L=-22.3$, AIC 52.6; up 1.6, and under about 2 is a near-tie.

Transition: "Identical splits, identical metric, a dumb baseline in the table. Everything today breaks one."

### 0:20–0:45 — Concept: mechanism as a prior, and what it costs

Open: "Four timepoints and three rate constants on your side, three hundred thousand cells down the corridor. Does your half do work?"

- A mechanistic term deletes most of a function space before training. That is all a prior is. It buys data efficiency — five well-placed timepoints pin a two-parameter production–degradation model that takes hundreds of samples to learn cold. Extrapolation: a dose you never gave, a knockout you never made, which almost no benchmark tests. Interpretable failure: a fitted half-life of 40 h against a measured 6 h names its break.
- Ask: "does more data fix a wrong prior?" The common wrong answer is yes, eventually. Variance falls as $1/n$; a mis-specified term is wrong at every $n$.
- Three entry points, hardest to fake first: hard structure (the forward pass *is* the mechanism), constrained parameters (rates and energies with units), a soft penalty $\lambda$ — small enough and mechanism is a citation.
- Point at the hybrid: the $\theta$ are physical, a rate in $\mathrm{h^{-1}}$; the $\phi$ mean nothing. Board the three tests — ablate at matched capacity over five seeds, check fitted constants against measured, score on held-out perturbations against the dumbest baseline.

Transition: "Three fields, three ablations. The vocabulary is on the board."

### 0:45–1:10 — Three biologies as guided critique

Frame it: not paper presentations — nobody read these cold. Narrate each setup in two minutes; the room runs the checklist. Open: "Which line bites, and what ablation settles it?"

- **Molecular genetics, ~10 min, the anchor.** Predict a held-out CRISPR perturbation from single-cell transcriptomes of thousands of others. Ahlmann-Eltze, Huber and Anders found additive linear models and a mean-shift baseline matched or beat the deep models. Ask which checklist line explains that — you want session 9 from a student: intervention is a causal question; observational covariation gives no route to one. Mechanism enters as a curated TF–target graph, ascertainment bias included. Ablation: degree-preserving randomised graph, wrong edges, retrain, score held-out perturbations. No movement, no biology used.
- **Protein biochemistry, ~8 min.** $\Delta\Delta G$ of folding for a point mutation. At 25 °C, $RT\approx0.59\ \mathrm{kcal\,mol^{-1}}$ and the folded-to-unfolded ratio shifts by $e^{\Delta\Delta G/RT}$: a 1 kcal/mol error is five-fold — obvious at the bench. A physical energy term plus a learned residual buys antisymmetry, $\Delta\Delta G(\mathrm{A}\to\mathrm{B})=-\Delta\Delta G(\mathrm{B}\to\mathrm{A})$. Ask first: "databases are dominated by destabilising mutations — what comes back for the reverse?" Wrong answer: it flips sign. It stays negative. Split by structural homology cluster, never by mutation.
- **RNA biology, ~7 min — FIRST TO DROP if running late** (its point returns in the assignment). Sequence-only predictors learn *where* splice sites are; kinetics decides *when* they are used. Pol II at roughly 2 kb/min: a 20 kb intron takes about 10 minutes to emerge, splicing commitment on the same order, and a two-fold elongation change can flip inclusion. So it returns the wild-type answer for a slow-Pol II mutant — name the failure before anyone runs it.

Transition: "Now a table that claims mechanism. Nothing in it is fabricated."

### 1:10–1:25 — Find the error (run cold)

Present straight-faced. A "mechanism-informed" network predicts drug response over a time course; its mechanism is a production–degradation ODE with learned rates as a soft penalty, $\lambda=10^{-4}$; the abstract credits it with the accuracy. Board it, random split of cells: hybrid 0.81, no mechanistic term 0.80, linear baseline 0.79, ODE alone 0.42; learned median half-life 41 h against measured 6 h; every test drug and timepoint also in training. Task: what does the mechanism contribute, and which experiment never ran?

- Pairs hunt ~8 min. The common wrong answer attacks the ODE as too crude; redirect: "grant them the model — the ablation is already in the table".
- Reveal, three signs. **Negative ablation:** dropping mechanism costs 0.01 in $R^2$, no seed spread reported though it usually exceeds 0.01 — and the abstract avoided 0.81 against 0.79. **Unphysical parameters:** 41 h against 6 h is a 6.8-fold error in the quantity setting response time, and $\lambda=10^{-4}$ puts the penalty under a percent of the loss. **A split blind to priors:** everything is in training, so all four interpolate. The ODE's solo 0.42 is no defence: individually informative, wholly redundant.
- Widget, predict first: "6 h against 41 h — how different are the curves?" Show 6 h at $\alpha\approx0.12$, slide to the 0.1 floor: $t_{1/2}\approx6.9$ h, so 41 h does not fit on the instrument. Production sets the plateau; degradation sets plateau *and* speed.
- The experiment they needed: mechanistic parameters frozen at randomised values, matched capacity, five seeds, scored on a split holding out whole drugs and the final timepoint. Close verbatim: "A mechanistic component that cannot be broken was never load-bearing."

Transition: "Now run that audit on your own system."

### 1:25–1:30 — Assignment brief

Board four items: the observable in units; what you hard-code, why you trust it, which entry point; what you learn, from how many independent samples; the ablation — what you randomise, which split, what result would make you drop the mechanistic part. That last clause is the assignment. One page, a diagram, verification statement. Reading: Tejada-Lapuerta et al. onto session 9, then Ahlmann-Eltze, Huber & Anders.

## Questions you will get

**"If mechanism only adds 0.01, why keep it?"** That 0.01 came from a split where a prior does nothing: every drug and timepoint already in training. Test extrapolation; nothing there beat 0.79 by much.

**"Twelve timepoints, three parameters, no folds. What then?"** Penalised likelihood: each parameter must cover its fee. Session 2's decay course: 51.0 against 52.6, a near-tie — no reason to believe the second exponential.

**"Isn't a soft penalty still mechanism?"** Only if $\lambda$ constrains something. At $\lambda=10^{-4}$ the penalty is under a percent of the loss, and the half-life drifted to 41 h against 6 h.

**"My mechanism is only approximately right — still worth it?"** Approximate structure still buys bias, and no sample size removes it. Say where you believe it holds, score outside that range, and let the ablation decide.

## Connections

- Sessions 2–9 are the toolkit this session spends — the four board-checklist lines above.
- Session 10 continues here: benchmark leakage becomes leakage inside your own analysis; its predictors losing to simple baselines are the genetics case.
- Sets up session 12: the assignment's ablation-and-split paragraph is the capstone talk's "where it breaks".
