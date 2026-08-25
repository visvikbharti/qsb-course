# Session 8 - Networks, and what topology does not tell you: instructor run sheet

**The one sentence to land:** Every topology claim is a statistical claim — the scale-free fight shows the conclusion flips with the definition and the fitting procedure, while heavy tails survive every party's analysis.

**Materials:** `/sessions/8` on the projector (multiple-testing widget embedded); the s08 checkpoint in a second tab; refresher-logs bookmarked at its log-log section. Board: left half, the permutation worked example; right half, covered, the find-the-error figure — log-log scatter, straight line, the page's caption verbatim.

**Prep (15 min, day before):**
- Re-read the s08 page and checkpoint; run the arithmetic cold: 0.85/0.14 → z ≈ 6; correlation 0.25 → SD ≈ 0.51; 27 of 1,000 shuffles → p ≈ 0.028.
- Projector, widget: drag *Tests m* 10 → 2000, *π₁* to 0, cycle corrections, *new draw*. Re-read its "what breaks this" note — *assumes independent tests* — your bridge from session 4.
- Print or draw the find-the-error figure; have the notebook open at the log-normal cell as reveal backup.

## Run sheet

### 0:00–0:20 — Checkpoint: multiple testing in the omics regime

Open by naming the escalation: "Session 4 gave you Bonferroni and BH — one line of code each. Both assume honest p-values, uniform under the null. You know the corrections; now the null model is the question."

- Twenty thousand genes on the same samples are not independent tests: genes travel in co-regulated modules, samples share batches.
- Widget, predict first: "Correction off, true-effect fraction *π₁* to 0, *Tests m* to 2000 — how many false discoveries?" (2000 × 0.05 = 100; the counts panel confirms.) Drag, confirm. Then subvert with its own fine print: it assumes independent tests, and your genes violate that. The slider was session 4; today is what it can't show.
- Board: 8 treated vs 8 control RNA-seq, 50-gene OXPHOS set, mean t-score 0.85. Independence fantasy: SD = 1/√50 = 0.14, z ≈ 6, p ≈ 10⁻⁹. But the genes are in the set *because* they co-regulate: at pairwise correlation 0.25, SD = √((1 + 49 × 0.25)/50) ≈ 0.51 — nearly four times larger.
- Permutation: shuffle the 16 sample labels 1,000 times; 27 reach 0.85 → p = 28/1001 ≈ 0.028. Seven orders of magnitude humbler, and you never modeled the correlation — every shuffle carried it. Common wrong answer: "shuffle the gene labels." That destroys exactly the structure you must keep. What you shuffle is the analysis.
- Footnotes: permute within batch only — treatment confounded with batch means no valid permutation exists, the honest verdict; 1,000 shuffles floor p at 1/1001; a mid-range hump in the raw p-value histogram is a broken null no correction repairs.

Transition: "Every network claim you read this year is one of these tests in disguise."

### 0:20–0:45 — Concept: four terms, then the scale-free dispute

Open: "A network is nodes and edges; four more terms cover everything this course needs."

- Board list: degree k and P(k), broad in nearly every biological network; hubs — the high tail, no agreed threshold; modules, scored against degree-matched randomization; motifs, session 5's definition unchanged. Past degree, every term is a comparison against chance — the null sits inside the definition.
- The scale: thirty modules × a few thousand annotation terms — a hundred thousand tests; at α = 0.05, five thousand "discoveries" on noise. Point at the widget still on screen.
- Case study: P(k) ∝ k^(−γ), γ claimed between 2 and 3 — double the degree, the count falls 2^γ = four- to eight-fold, never hitting a wall. Barabási & Oltvai 2004 made this the organizing principle, with a mechanism (preferential attachment) and consequences riding on it: robust to random loss, fragile at hubs, hubs essential.
- Broido & Clauset 2019: strict definition, maximum-likelihood fits of nearly a thousand networks — strongly scale-free in about 4%, a log-normal usually fitting as well or better.
- Teach it as an unresolved definitional fight. Common wrong answer, the headline: "scale-free is dead." Counter: Holme, same year — both camps right about different questions; Voitalov 2019's statisticians' definition (regularly varying) brings many networks back scale-free. Nobody's arithmetic is wrong; "scale-free" is a family of hypotheses and real data sit in the gaps.
- Two durable lessons, on the board: state which definition your claim needs; and heavy tails do *not* flip — "heavy-tailed" is safe anywhere on the map, γ = 2.2 signs up for the full statistical apparatus.

Transition: "One graph, three measurements — each measurement fingerprints the topology."

### 0:45–1:10 — Three biologies (PPI 10 min, regulation 8, CLIP 7)

- **PPI, ascertainment bias.** A curated edge means somebody did an experiment, and effort is not uniform: p53, tens of thousands of papers, hundreds of partners; an equally sticky unstudied protein, two. Fame manufactures hubs. Check: yeast two-hybrid assays every pair with equal effort — different degree distributions, different hub lists. Expect "but p53 really is important": grant it — the question is whether the hub list survives equal assay.
- **Regulation: two distributions, not one.** Ask: "in-degree or out-degree — which is broader?" Out-degree is savagely broad: in *E. coli*, a handful of global regulators, CRP among them, hold a large share of all edges. In-degree is narrow: a typical gene, a few factors. "The regulatory network is scale-free" averages two incompatible objects. Relax the peak-calling threshold and a hub's out-degree doubles — a tail that tracks an analysis parameter cannot support exact-shape claims. A ChIP edge is binding, not regulation — session 9's subject.
- **CLIP — FIRST TO DROP if late.** Reads scale with transcript abundance: stack a hundred RBP maps and housekeeping transcripts appear as hubs "bound" by dozens of proteins — the expression distribution wearing a network costume. Corrective: session 5's expression-matched background. If dropping, that sentence is the segment.

No transition. Uncover the figure, deadpan.

### 1:10–1:25 — Find the error (run cold)

Straight-faced: "A new interactome, log-log axes, a straight line: R² = 0.98, γ = 2.1 — therefore scale-free, consistent with preferential attachment. What is specifically wrong with the fit — not 'correlation is not causation'. Pairs, eight minutes." Point them at refresher-logs: its straight-looking log-log warning, grown into a full lesson. Stalled pair: "What was the line fitted to — the data, or the log of a histogram?"

Reveal, from the page's details block: least squares through logged bin counts breaks its own assumptions, so the slope is a biased estimate of γ; and R² is no goodness-of-fit test — many heavy-tailed distributions look straight on log-log axes, and the notebook pulls R² > 0.97 from pure log-normal data. A real fit: maximum-likelihood γ, estimated k_min, goodness-of-fit p-value against synthetic draws, then a likelihood ratio against log-normal — where power laws usually lose or tie (Clauset, Shalizi & Newman 2009; Broido & Clauset in one sentence). The caption's second sentence collapses with its first: preferential attachment rode on the exponent. Takeaway: "R² = 0.98 here measures 'decreasing and roughly straight' — almost nothing. What survives: heavy-tailed, a few proteins hold a large share of edges — usually all the biology needed."

### 1:25–1:30 — Assignment brief

Half a page: one network claim from your field and the null model it must survive — how the edges were measured, what bias that carries (ascertainment, threshold choice, expression-dependent coverage), what a randomization must preserve; precise enough that someone else could run it, verification statement attached. Notebook: break the eyeball fit, fit properly, grow a tail from ascertainment alone. Reading: Barabási & Oltvai first, marking which conclusions need the exact power law and which only heavy tails; Broido & Clauset for the method; Holme, fifteen minutes well spent.

## Questions you will get

**"So is the interactome scale-free or not?"** Unresolved — that is the lesson: mostly no under Broido & Clauset's strict definition, often yes under Voitalov's, heavy-tailed under everyone's. State which definition your claim needs.

**"Why not skip BH and just permute?"** They compose: permutation builds one honest p-value; BH controls error across thousands. But 1,000 permutations cannot give p below 1/1001; genome-wide FDR takes many more.

**"How can R² = 0.98 mean nothing?"** It scores how straight the logged histogram looks — never a goodness-of-fit test — and log-normals look respectably straight over the decade or two biological data span.

**"Should I only trust Y2H maps, then?"** The lesson is not that one method is truth, but that degree in a curated map partly measures fame. Ask whether the hub claim survives when every protein is assayed equally.

## Connections

- **Session 4 (reused):** Bonferroni, BH, and the same widget — today's checkpoint attacks the assumption session 4 trusted: honest p-values.
- **Session 5 (reused):** motif enrichment and degree-preserving randomization return verbatim; the expression-matched background is session 5's move applied to CLIP.
- **Refresher-logs (reused):** its warning that eyeballed log-log straightness is a hypothesis, not a result, becomes today's verification exercise.
- **Session 9 (set up):** a ChIP edge is binding, not regulation; whether an edge *does* anything takes a perturbation — session 9's subject.
