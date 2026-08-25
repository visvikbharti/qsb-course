# Session 3 - Negative feedback: instructor run sheet

**The one sentence to land:** A product that suppresses its own production reaches steady state faster and holds cells closer together — and when the correction arrives an hour late, the same wiring pulses: p53.

**Materials:** `/sessions/3` on the projector, autoregulation-comparison widget loaded ("match steady states" ON, α = 1, K = 20 — the defaults); `/stats#s3` in a second tab. Board: session 2's rate-balance plot, room to bend its production line, a corner for p53–Mdm2.

**Prep (15 min, day before):**
- Drill the Gelman–Stern arithmetic cold: 25 ± 10 vs 10 ± 10, difference 15, SE √(10² + 10²) ≈ 14.1, z = 1.06, p = 0.29, CI [−13, 43].
- Re-read Rosenfeld, Elowitz & Alon's design section — the matched-steady-state construction.
- Projector check: both sliders, the match toggle, and that the "comparison meaningless" banner and speed-up readout read from the back row.
- Rehearse the find-the-error claim straight-faced; keep the details block collapsed.

## Run sheet

**0:00–0:20 — Checkpoint: what a p-value licenses you to say.**
Open: "p = 0.012. Write the one sentence that number licenses." Collect three answers.
- The licensed sentence: "if the null were true, data at least this extreme would occur about 1.2% of the time." Null to data, never the reverse.
- Three forbidden sentences, fast: "1.2% chance the null is true" (needs a prior); "replicates 98.8% of the time" (p = 0.05 at 50% power replicates about half the time); "the effect is large" (n = 200 per group can make p = 0.012 decorate a negligible difference).
- The Gelman–Stern trap — your highest-value five minutes, verbatim from the stats page. Wild type: stress raises the reporter 25 ± 10 units, z = 2.5, p = 0.012, star. Kinase mutant: 10 ± 10, z = 1.0, p = 0.32, ns. Show of hands: is "induction requires the kinase" justified? Most say yes — that vote is the lesson.
- Board: the difference is 15 units, SE ≈ 14.1, z = 1.06, p = 0.29 — one standard error apart. The CI, [−13, 43], spans "kinase does nothing" to "kinase carries the whole response."
- The fix is one line: an interaction term in one model. Rule: compare estimates, never significance labels.
Transition: "That was inference discipline. Now dynamics."

**0:20–0:45 — Concept: negative autoregulation.**
Opening question: "Session 2 — you turn on a gene. How long to the new steady state?" One product half-life; a day for a stable protein. A heat-shocked cell does not have a day.
- Redraw session 2's rate-balance picture: flat production at β, removal line αX, intersection β/α, response time ln 2/α. The only speed knob is raising α — the synthesise-and-destroy tax.
- Bend the production line: β/(1 + (X/K)ⁿ). K is the repression threshold in molecules, written into the operator by binding affinity; n is the shutoff sharpness; β is now the *unrepressed* rate. Early, X ≪ K and the promoter runs wide open at a β stronger than the simple design would dare; near K it brakes.
- Widget, predict-before-move: "both curves aim at the same plateau — which reaches half of it first?" Common wrong answer: "feedback is a brake, so slower." Use it — the brake only engages near K; early it is a stronger engine. Reveal the speed-up readout; Rosenfeld, Elowitz & Alon measured about a fifth of the time to half steady state.
- Predict again, then flip the match toggle OFF: the widget declares the comparison meaningless — the trap in the required reading.
- Second benefit, kept separate: variance. A cell overshooting K represses harder; one undershooting opens up. Becskei and Serrano, 2000: the distribution visibly narrows. Speed is the trajectory; variance is the spread once there.
- Controller language: promoter = sensor, K = setpoint encoded in DNA, production = actuator.
Transition: "Everything for the next 25 minutes is this diagram with different hardware."

**0:45–1:10 — Three biologies. p53 is the payoff; HSF1 and the UPR are sketches.**
- HSF1, 6 min: the controlled variable is free folding capacity. Hsp70/Hsp90 hold HSF1 inactive; heat unfolds proteins, titrating chaperones away; freed HSF1 trimerises and drives the chaperone genes; supply exceeds load, chaperones rebind, off. Setpoint = the chaperone–HSF1 binding affinity.
- UPR, 6 min: three ER sensors — IRE1, PERK, ATF6. One wire is a splicing reaction: IRE1 excises a 26-nucleotide intron from *XBP1* mRNA in the cytoplasm, outside the spliceosome; XBP1s drives chaperones and ERAD while PERK attenuates translation. A controller that adds capacity *and* cuts input.
- p53–Mdm2, 11 min. Draw the loop: p53 activates *MDM2* transcription; Mdm2 ubiquitinates p53 for the proteasome. The twist: the return path — transcription, export, translation, maturation — arrives tens of minutes to an hour late. Ask: "sketch the trajectory of a controller whose corrections are always an hour stale." Overshoot, overcorrect, repeat: oscillation. Second prediction: "double the damage — bigger pulses or more?" Common wrong answer: bigger. The data (Lahav 2004; Geva-Zatorsky 2006): more pulses, stereotyped amplitude, period about five and a half hours. Flag session 5: an incoherent feed-forward loop makes a *single* pulse — repeated versus single is how dynamics tells circuits apart.
- 2 min, the non-example: a miRNA repressing its targets is regulation, not feedback — nothing returns to the miRNA. "Buffering by feedback" is a category error they will now catch in seminars.
Transition: "Loops are everywhere now — watch how easy it is to claim one falsely."

**1:10–1:25 — Find the error. Run it cold.**
Straight-faced: across ten stress conditions, kinase A activity and transcript B anti-correlate, r = −0.83, p = 0.003; B's product is an annotated activator of A's gene; model — "a negative feedback loop maintains A homeostasis." Pairs hunt ~8 minutes. Expect "correlation isn't causation"; push: "how many directed arrows does the diagram claim, and how many does the panel establish?" Reveal, per the details block: the correlation establishes neither arm — stress itself could drive A up and B down, or A could repress B with nothing returning; the p-value licenses only "an association this strong is unlikely if none exists," nothing about direction; a loop is two directed claims, each needing its own intervention — clamp A (degron, analogue-sensitive allele), show B moves; clamp B, show A moves. Takeaway: count the directed claims in a circuit diagram and ask which were established by intervention rather than inherited from a correlation. Session 9 builds this out.

**1:25–1:30 — Assignment brief.**
Strongest negative feedback loop in their own system; two coupled rate equations in words; one measurable prediction — speed or variance. Reading: Rosenfeld, Elowitz & Alon 2002 for the matched-steady-state design. Notebook: reproduce the speed-up, test sharpness scaling, measure the variance benefit, add a delay to pulse like p53.

**First to drop if running late:** the UPR sketch (0:51–0:57) — compress to two sentences (three sensors; one branch closed by cytoplasmic splicing) and point to the session page. Never shorten p53 or the pairs' hunt time.

## Questions you will get

**"Why does p53 oscillate when the widget just settles?"** The delay. Autoregulation's correction is nearly instant, so it brakes smoothly; p53's arrives up to an hour late, so it overshoots and overcorrects. The notebook adds that delay and the pulsing appears.

**"Is the speed-up free?"** It costs hardware, not energy: a strong promoter plus an operator. The alternative — raising α — burns ATP and amino acids; matched circuits show autoregulation wins without faster degradation or wasted synthesis.

**"My p was 0.012 — surely the effect is probably real?"** "Probably real" is P(null | data), which requires a prior the p-value never touches. In screens and candidate-gene tests, where the null is plausible up front, p = 0.01 can coexist with the null still more likely true than false.

## Connections

- Reuses session 2: dX/dt = β − αX, steady state β/α, response time ln 2/α, the rate-balance picture — the one new move is bending the production line.
- Reuses checkpoint 1: effect size and n are multiplied together inside the statistic — the third forbidden sentence.
- Sets up session 5: repeated p53 pulses versus the incoherent feed-forward loop's single pulse, and miRNAs finally placed in a closed design.
- Sets up session 9 (the two-intervention standard for loops, seeded in the reveal) and session 6 (cell-to-cell variance returns with the noise histograms).
