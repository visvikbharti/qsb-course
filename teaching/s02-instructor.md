# Session 2 - Rates, steady state, and response time: instructor run sheet

**The one sentence to land:** Production sets where you end up; degradation alone sets how fast you get there—the clock is always ln 2/α.

**Materials:** projector on `/sessions/2` (expression-kinetics widget) and `/stats#s2` (pseudoreplication widget; linked from the session page, not embedded); `/widgets` carries both as backup. Board: the rate-balance picture big, top-left, left up all session; $dX/dt = \beta - \alpha X$; $X_{ss} = \beta/\alpha$; $t_{1/2} = \ln 2/\alpha$; the line "n = ___ (unit: ___)".

**Prep (15 min, day before):**
- Re-read session page and checkpoint until the six mouse means and both p-values come without notes.
- Run both widgets on the projector; check the t½ marker reads from the back row; rehearse the β-then-α moves and the drawing.
- Work notebook exercise 4; have the find-the-error figure ready, details block collapsed.
- Skim Alon ch. 1 (2nd ed.) for the slow t½ derivation.

## Run sheet

### 0:00–0:20—Stats checkpoint: pseudoreplication

The term's hook—run it slowly. Open cold: "You treat three mice with a drug, image 200 cells from each, and report n = 600 per group. What is your n?" Take answers first.

- The rule: n is the number of units independently subjected to the biology—the mouse, not the cell; the flask, not the well.
- Why: cells from one mouse share that mouse's offset—200 cells measure it 200 times. Pretending n = 600 divides apparent uncertainty by √200 ≈ 14.
- Widget, predict-before-toggle: the true group difference is zero. Ask what happens to p when cells-as-n becomes animals-as-n—toggle. Click *new dataset* repeatedly: cells-as-n keeps discovering nonexistent effects, far above the honest 5%.
- Before the σ slider: "What must be true of your animals for the two analyses to agree?" Drag σ to 0—they converge. Your animals have never had σ = 0.
- Board: drug 1.42, 1.18, 1.25 (mean 1.28); vehicle 1.10, 1.28, 1.02 (mean 1.13); difference 0.15. Cells as n: t ≈ 5.0, df = 1198, p ≈ 5 × 10⁻⁷. Animals as n: t ≈ 1.4, df = 4, p ≈ 0.23. Six orders of magnitude, same numbers. Point at the vehicle spread, 1.02–1.28.
- Common wrong answer: "so the 200 cells were wasted." No—they nail each mouse's mean and say nothing about mice you did not run. Repairs: average per unit, or a mixed model, animal as random effect.

Transition: "From the statistics of counting to the dynamics of waiting—also ruled by a number nobody reports."

### 0:20–0:45—The concept

Open: "You add a drug at t = 0. Why is your timepoint 24 hours?" Let "convention" hang.

- Write $dX/dt = \beta - \alpha X$; immediately in words: β = molecules made per cell per hour; α = fraction of the pool lost per hour, degradation plus dilution. Removal is αX—a fixed fraction of whatever is there.
- Steady state: $X_{ss} = \beta/\alpha$—a running balance, not a stop: the sink with tap and drain both open.
- The load-bearing drawing: rates vs X. Production horizontal at β; removal through the origin, slope α; one crossing at β/α—removal wins to its right, production to its left. It returns in sessions 3 and 4—leave it up.
- Widget, predict before every move. "Plateau and marked half-time—which moves when I raise β?" Most say both. Push β: plateau climbs, t½ stays. Predict again; push α: plateau drops and response speeds up—one knob, both effects.
- The result: $t_{1/2} = \ln 2/\alpha$; β is not in it. Faster response means degrading harder and paying extra β to hold level—cells buy speed with waste. Same clock down as up.
- Name the wrong intuition: "stronger promoter, faster response." Double transcription: the plateau doubles but arrives no sooner.

Transition: "One equation, three labs' experiments."

### 0:45–1:10—Three biologies

Split 9/9/7 minutes.

- **Protein.** t½ = 30 h; a compound genuinely halves transcription within an hour. The 24-h western: 1 − 2^(−24/30) ≈ 43% of the gap closed, still ~79% of start—inside blot noise. "The drug does not regulate this gene" is the wrong conclusion from the right data. Rule: mRNA first; protein a half-life or two later.
- **RNA.** One 80% reagent, target A (t½ 30 min) vs B (10 h). Both settle at 20%—efficiency sets the destination only. β-cutting (steric block, transcriptional inhibitor): endogenous clocks—A near floor by 2 h; B at 60% at 10 h, ~35% at 24 h. A cleaving siRNA adds removal, α × 5: both clocks shorten fivefold, but B still takes twenty times longer. An 8-h qPCR calls one a success, one a failure. Look up the half-life before blaming the reagent; a protein readout stacks a second ln 2/α.
- **Genetics.** Knockout: β = 0, decay X₀e^(−αt) on the protein's own α—at t½ = 30 h a fifth remains after three days, and a phenotype needing <10% cannot appear before ~100 h; compensation had 100 h too. A degron multiplies α—"acute" names the knob. Induction mirror: a stable protein rises as X ≈ βt, so a 6-h course measures β and nothing else.

**First to drop if late: the genetics example**—compress to "knockout decays on the protein's own α; degron multiplies α"; the assignment rehearses it anyway. Never drop find-the-error.

Transition: "Now a figure from a colleague's AI assistant. Everything about it ran correctly."

### 1:10–1:25—Find the error

Cold and straight-faced. Show: six-point induction course (0, 1, 2, 4, 8, 24 h), five-parameter double exponential threading every point, clean residuals, caption claiming biphasic kinetics (k₁ = 2.1 h⁻¹, k₂ = 0.09 h⁻¹), "two distinct regulatory processes". Say only: "The code ran, convergence is genuine, the residuals are fine. Find the error." Pairs hunt ~8 min; deflect "the residuals?" with "the residuals are fine."

Reveal: (1) Five parameters against six points buys a beautiful fit regardless—the residuals are what you paid for, not evidence. (2) The two-parameter single exponential refits with residuals barely worse; the data cannot tell the models apart, so parsimony reports the simple one. (3) Not identifiable: A₁ and A₂ trade off along a ridge; the never-shown confidence intervals span orders of magnitude—k₁ and k₂ are furniture, not measurements. (4) What would license the claim: timepoints dense where the phases diverge, or an independent measurement pinning one rate. Takeaway, verbatim: "Every parameter you fit is a claim, and the data must have enough points, in the right places, to support each one." Notebook exercise 4 springs the trap again.

### 1:25–1:30—Assignment brief

One page on the molecule most central to their project—the start of the capstone arc. The four steps, off the page: equation plus what β and α lump together; literature half-life converted via α = ln 2/t½, with source and transferability; predicted response time and one timepoint in their design it vindicates or invalidates; the experiment that would measure α directly, and its time cost. Notebook before page. Reading: Alon ch. 1, 2nd ed.—session 3 uses its derivation and framing.

## Questions you will get

- **"My protein isn't degraded—is α zero?"** Not in dividing cells: dilution adds one ln 2 per doubling time, so even a protease-proof protein turns over as fast as its cell divides. Zero α needs a non-dividing cell.
- **"What if the degradation machinery saturates?"** Then removal is no longer a fixed fraction of the pool and both conclusions bend—the model assumes first-order removal and constant production. Rule that out first.
- **"My siRNA was fast—doesn't that contradict β not setting speed?"** No: a cleaving siRNA doesn't cut β—it adds removal, multiplying α, and α owns the clock. The theorem working, not failing.
- **"Three transfections in one 6-well plate—is n three?"** The unit is the culture that independently got the transfection: independent transfections are n = 3; wells split from one mix are technical replicates. Write "n = ___ (unit: ___)" before collecting.

## Connections

- Session 1's discipline reused: β and α get units the moment written; the assignment's α = ln 2/t½ is a session-1-style estimate.
- The rate-balance picture is why you draw big: session 3 bends the production line with negative autoregulation; session 4 curves it to cross removal three times—bistability.
- ln 2/α returns in session 5 as the coherent feed-forward loop's delay; session 6 puts noise on this same production–removal skeleton.
- Stats arc: pseudoreplication manufactures significance from one experiment; multiple testing (sessions 4 and 8) from many.
