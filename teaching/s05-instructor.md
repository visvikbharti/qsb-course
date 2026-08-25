# Session 5 - Network motifs and the feed-forward loop: instructor run sheet

**The one sentence to land:** Three signed arrows let you predict a gene's dynamics before the time course — but the pattern only earns the name "motif" by beating a degree-preserving null.

**Materials:** `/sessions/5` and `/stats#s5` open; ffl-simulator loaded on the projector. Board: the three-bar numbers, X→Y→Z with blank signs, the arabinose wiring.

**Prep (15 min, day before):**
- Re-read the Mangan & Alon function table and the find-the-error details block; you deliver that reveal from memory.
- Run the widget on the projector: coherent step (ON delay, instant OFF), then pulse train until short pulses vanish. Registry's failure mode: a weak indirect arm makes the incoherent loop look like simple regulation; a flat demo is a parameter point, not a bug.
- Card with the checkpoint numbers: 0.46; 0.10/1.00 at 60/40; 2.00 ± 0.40, n=16, CI ±0.21; genotype 2 at 2.35, p = 0.019.
- Broken paragraph ready, details block collapsed.

## Run sheet

**0:00–0:20 — Checkpoint: distributions versus means.**
Open cold: "Flow, 10,000 cells, untreated mean 1.00, treated 0.46. Legend says 54% knockdown. What's your next experiment?" Answers will assume graded inhibition: raise the dose. The histogram: 60% of cells near 0.10, 40% near 1.00; board: 0.6 × 0.10 + 0.4 × 1.00 = 0.46 — a mean where essentially no cell is. Bimodal says find what separates responders. SEM ~0.004: the wrong number wears an authoritative bar, and one well is one biological replicate (checkpoint 2). The three bars: n = 16 mice, mean 2.00, s = 0.40. Ask which bar matches "induction varies between animals" before writing SD ± 0.40, SEM 0.10, 95% CI = 2.13 × 0.10 = ± 0.21 — widths 0.80, 0.20, 0.43. Overlap fallacy: genotype 2 mean 2.35, CI [2.14, 2.56] — the CIs overlap from 2.14 to 2.21. Vote; the common wrong answer: "overlap, so not significant." Compute live: difference 0.35, SE 0.14, t = 2.47, df = 30, p = 0.019. Reverse: SEM bars barely not touching means ~0.20 apart, t = 1.41, p ≈ 0.17. Legends state the bar and n in words. Transition: "Hold 'the mean where no cell lives' — it owns session 6. Now, circuits."

**0:20–0:45 — Concept: the FFL, then five minutes on "motif".**
Draw X→Y→Z plus X→Z. "Each arrow activates or represses — eight combinations. Which two would you bet nature uses?" Coherent vs incoherent: does the indirect path's net sign match the direct arm? Coherent type-1 (all activating) and incoherent type-1 (Y represses Z) dominate. Widget, coherent, AND logic — predict before touching: "X steps ON, when does Z rise? X steps OFF, when does Z fall?" Run: ON delayed by ln 2/α_Y, Y's response time (session 2 verbatim); OFF instant. With a 7-minute Y half-life, a 2-minute flicker of X never reaches Z — persistence detector. Pulse train: ask which pulses get through, then shorten until the output disappears. Flip to incoherent, predict the step response first: a pulse — fast direct arm, delayed repression, initial rise faster than simple regulation to the same level. One sentence parks fold-change detection for signalling. Then the five minutes you must not skip: a motif is not a frequent pattern but one exceeding a computed null expectation. Degree-preserving randomization: swap two arrows' targets, repeat thousands of times; every gene keeps its in- and out-degree. A thousand shuffled networks give the histogram of chance; a motif is a real count far in its tail — z-score or empirical p. Degrees matter: a 200-target hub makes triangles by arithmetic alone. The common wrong answer — "42 occurrences, that's a lot" — gets the board reply: compared to what? Transition: "Run this on E. coli and the FFL falls out. Here's one you know."

**0:45–1:10 — Three biologies (anchor: arabinose).**
Arabinose, ~12 min. Board: glucose out, cAMP up, CRP activates *araBAD* and *araC*; without arabinose, AraC represses *araBAD*. The room classifies it: I1-FFL. Widget, incoherent, predict first: "Step of cAMP — what does araBAD do?" Pulse. The blunt lesson: a gene that turns on then off does not require a signal that went away — the shutdown can be pure circuit. Sample only at 60 minutes and you call the gene unresponsive; the informative samples sit inside the repressor's response time. miRNA, ~6 min: a factor activates a target and a miRNA repressing it — I1-FFL through RNA, payoff is noise buffering, not a pulse. Osella 2011 in models; Siciliano 2013 in synthetic circuits: lower protein noise at the same mean. The effect lives in the cell-to-cell distribution — today's checkpoint; a bulk Western cannot see it. Signalling, ~7 min: Cohen-Saidon 2009 — absolute nuclear ERK2 varies between cells, fold change is nearly uniform; the ratio-sensing I1-FFL delivers exactly that. Then the chemotaxis contrast, spoken, one paragraph: chemotaxis also responds-then-returns, but by integral negative feedback (Barkai & Leibler 1997), not an FFL. Discriminators: exact-and-robust versus approximate-and-drifting adaptation; and the clamp — feedback's upstream components respond, feed-forward's never notice. The common wrong answer — "it adapts, so it's an I1-FFL" — gets: same behaviour, two circuits; two time courses and one clamp. **First to drop if late: the ERK fold-change beat — two sentences and a pointer to Goentoro. Never drop the arabinose run or the null-model five minutes.** Transition: "You can predict dynamics from a cartoon. Did the cartoon deserve the word motif?"

**1:10–1:25 — Find the error (run cold).**
Project the paragraph straight-faced: 2,400 ChIP-derived edges, 1,860 genes, 212 FFLs, "strongly enriched... a design principle." Pairs hunt ~8 min; sole prompt: "One word is unsupported. Which?" Expect "n too small" and "ChIP false positives" — deflect: the count is arithmetic and the software is fine. Reveal from the details block: the word is **enriched**. 212 is a count; enrichment is a comparison, and this compares against nothing. Fix: the edge-swap ensemble, an FFL count per shuffled network, where 212 falls — z-score or empirical p. Degree preservation is not optional: ChIP networks are hub-heavy, and degree-matched randomizations could hold *more* than 212 — depletion, not enrichment. And even real enrichment is not function; it earns the time course, not "design principle." Takeaway: "A count is not a comparison." Transition: "That null is notebook exercise 4 — and the backbone of session 8."

**1:25–1:30 — Assignment brief.**
One candidate motif from your own system — a factor and miRNA sharing a target, two kinases on one substrate. Three arrows with signs, classify, predict the function, state the test: input step, readout, sampling times relative to the intermediate's response time (session 2), not a round-number grid. One slide or paragraph. Mangan & Alon required — skim equations, own the table; Goentoro optional. Notebook: four exercises, from the coherent delay to building the null.

## Questions you will get

**"What if I don't know whether an arrow activates or represses?"** Signs come from what you know of each regulator at that promoter or substrate. An unknown sign is itself the first experiment — the prediction depends entirely on signs plus logic.

**"Why edge swaps — why not random networks with the same number of edges?"** Hubs make triangles for free: a regulator with 200 targets sits in many three-node patterns by arithmetic alone. A null ignoring degrees calls every hub-heavy network motif-rich; the swap scrambles only who points at whom.

**"Both chemotaxis and the I1-FFL return to baseline — why care which?"** The discriminating experiments differ: integral feedback adapts exactly for any step and survives over-expression; I1-FFL adaptation is approximate and drifts with expression levels. Clamping the output moves upstream components only under feedback.

**"Do I need to solve that dZ/dt equation?"** No. If Z senses the ratio X/Y and Y tracks X, doubling X eventually doubles Y, so only the fold change reaches Z. Notebook exercise 3 checks it numerically; Goentoro gives the conditions.

## Connections

- **Session 2:** ln 2/α is the whole quantitative content of the coherent delay; the assignment's sampling rule is session 2 applied.
- **Session 3:** autoregulation was the one-node circuit-to-function move; the FFL is the three-node sequel.
- **Session 6:** today's "mean where no cell lives" and miRNA buffering both point at distributions; next session expression turns stochastic and the mean stops being the story.
- **Session 8:** today's five-minute null is minimal by design — the full treatment of network nulls lands there; notebook exercise 4 is the bridge.
