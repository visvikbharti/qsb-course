# Session 7 - Kinetic proofreading and specificity: instructor run sheet

**The one sentence to land:** Equilibrium binding caps how well any machine tells right from wrong; everything beyond the cap is bought with free energy — the bill is paid in ATP, GTP, and delay.

**Materials:** Session page `/sessions/s07`, proofreading-cascade widget and notebook `/notebooks/s07.ipynb` open. Board: the equilibrium cap and η(m) = f^-(m+1) stay up all session; a fidelity ladder (10^-1 → 10^-9) at the right edge.

**Prep (15 min, day before):**
- Re-read Hopfield 1974 for the argument you will be asked: why the intermediate must not be reachable by reversing the discard.
- Widget on the projector: f = 100, step m 0 → 4; check the equilibrium-limit line and the error / wasted-hydrolyses / passes readouts from the back row.
- Redo the power example until 8, 28, and ~30% come out without notes.
- Load the find-the-error paragraph, details collapsed; you present it cold.

## Run sheet

### 0:00-0:20 — Stats checkpoint: Power and design

Open: "You ran the knockdown at n = 3 per group, got p = 0.21, and wrote 'no effect.' What did you show?"

- Power is P(significant | effect real). Four dials — Δ/σ, α, 1−β, n — fix three deliberately, solve the fourth. Δ = the smallest change that would alter your conclusions, not the hoped-for one.
- Board the example: n = 2(z₁₋α/₂ + z₁₋β)²σ²/Δ², with 1.96 and 0.84. A 30% change at CV 20%: σ/Δ = 0.67, n = 2 × 7.85 × 0.44 ≈ 7; t-correction makes it 8 per group.
- One dial: 15% → σ/Δ = 1.33 → n ≈ 28; halving the effect quadruples the animals (n ∝ 1/Δ²).
- Backwards: n = 3 gives power near 30%; p = 0.21 was expected either way.
- Post hoc trap: observed power is a transform of p (p = 0.05 maps to ~50%, always). Refuse it; report the confidence interval, or the effect the design could detect at 80% power, using pre-specified σ.

Common wrong answer: "so the effect probably isn't there." Use it: an experiment missing most real effects has shown nothing, not absence.

Transition: "Hold power's grammar. The ribosome's error rate is P(incorporate | wrong tRNA), and wrong tRNAs are the abundant ones."

### 0:20-0:45 — Concept (PROTECTED — do not shave)

Hook: "Isoleucyl-tRNA synthetase must tell isoleucine from valine — one methylene. Its synthetic site rejects valine only 200-fold, yet it mischarges once in 3000. What does better than binding energy allows?"

- Board the cap: [EW]/[ER] = ([W]/[R])e^(−ΔΔG/kBT) ≡ ([W]/[R])/f. f: how many times better the site holds right than wrong. At 37 °C, kBT = 0.62 kcal/mol; ΔΔG = 3 kcal/mol — one wrong base pair — gives f ≈ 130.
- The gap: while every step is reversible, nothing beats 1/f; induced fit only moves where the ΔΔG is spent. Yet translation errs near 10^-4 on f ~ 10² pairing, and replication's 10^-9 would need 13 kcal/mol from one base pair.
- Hopfield's escape: an irreversible, energy-consuming step — GTP hydrolysis — into a second intermediate the substrate can still fall off, route back shut. Same question twice, answers independent. Board: η(m) = f^-(m+1); m = 0 recovers the cap; f = 100, one step, 1 in 10,000.
- Widget, predict-before-move. At f = 100, m = 0, ask: "One step drops error 100-fold — what happens to energy and delay?" Step m 0 → 4: each step divides error by 100, multiplies energy and delay by 100. No machine sits at m = 4; a step or two, where discrimination is cheap, then stop.
- Break it at the board — the widget holds every step irreversible; the notebook runs the break. Ask: "Let the discard step re-equilibrate — where does the error go?" The two tests collapse into one, η back to 1/f — the energy's job is forbidding the way back. Ninio 1975: the same scheme as a delay; the faster-leaving wrong substrate is gone before commitment.
- The price: a discard step cannot tell what it holds, so correct substrates go too. Near the bound, f^(m+1) discrimination costs ~f^m wasted hydrolyses and f^m attempts per correct product.

Common wrong answer: "The GTP is just for the conformational change." No — relax the intermediate back and η returns to 1/f.

Transition: "Same equation, four times, in machines you already own."

### 0:45-1:10 — Four biologies

**Ribosome, 0:45-0:55 — anchor, with widget.** Ask: "Where are the two tests in tRNA selection?" Ternary complex aa-tRNA·EF-Tu·GTP. Initial selection: codon recognition, then GTPase activation, accelerated orders of magnitude by correct pairing — near-cognates leave before hydrolysis. Accommodation into the peptidyl transferase centre is the proofreading test — independent because hydrolysis sits between. Rodnina & Wintermeyer put most discrimination in forward rates: induced fit doing Hopfield's off-rate work. Two stages, ~10² each: missense near 10^-4, one GTP per rejected ternary complex. Widget at m = 1: ask where the real ribosome sits against the equilibrium-limit line, then show it. Common wrong answer: "the ribosome backs up" — no, the discard is the tRNA leaving after GTP is burned.

**Polymerase, 0:55-1:00 — sketch. FIRST TO DROP: if behind, compress to the board ladder (2 min); never touch the TCR.** Ladder: pairing alone 10^-1–10^-2; geometry and induced fit → insertion 10^-5–10^-6; the 3'-to-5' exonuclease — a separate site 30–40 Å away, frayed mismatched terminus partitions in, excised as monophosphate, irreversibly — ×10–100 → 10^-7–10^-8; mismatch repair, reading strand marks rather than re-testing the same ΔΔG, → 10^-9–10^-10. Payment: discarded dNTPs, correct ones included; fork pauses.

**aaRS, 1:00-1:05 — sketch; the wording is the content.** The two sieves are not the same operation. Coarse sieve = the synthetic site: equilibrium steric initial selection, NOT proofreading — it rejects valine only ~200-fold because valine is smaller and a pocket cannot exclude too-small. Second sieve = the editing site, a separate domain admitting anything valine-sized or smaller and hydrolysing it: the proofreading step, run twice in several synthetases — pre-transfer on the misactivated adenylate, post-transfer on the mischarged tRNA — each discard an ATP already spent. Hook closed: 1 in 3000 from a difference allowing 1 in 200.

**TCR, 1:05-1:10 — closer. Do not drop; the cross-domain payoff.** A handful of agonist pMHC among 10^5 self peptides, dwell times a few-fold apart. McKeithan 1995 is the Hopfield cascade in different hardware: ATP-consuming ITAM phosphorylations by Lck; on dissociation phosphatases strip them within a second — full reset is the discard. N steps raise a dwell-time ratio to ~its Nth power: threefold off-rate becomes thousandfold firing, priced in seconds before commitment. Live tradeoff: each step risks losing a real agonist at ten molecules — specific, fast, and sensitive cannot all be maximised. Land it: "A 1974 translation paper just solved an immunology problem."

Transition: "One more story, from an AI-drafted discussion section. Would you sign off?"

### 1:10-1:25 — Find the error (run cold)

Show the paragraph straight-faced — 99% specificity, acceptance 0.999, "therefore error near 1 in 100." Then: "The measurements may be perfect. Pairs, eight minutes: find the error, recompute." If stalled at ~5 min: "What exactly is '99% specific' the probability OF?"

Reveal (1:18):
1. The 99% is P(reject | wrong); the claim needs P(wrong | inserted). Flipping a conditional takes a base rate — missing.
2. Supply it: near-cognates outnumber the cognate ~10:1 at the A site. 10 × 0.01/0.999 ≈ 0.1 — one in ten wrong, not one in a hundred. An order of magnitude, always this direction: the wrong substrates are abundant.
3. Forwards: η = 10^-4 against a tenfold base rate needs 10^5; at f ≈ 10², one test 10², two 10^4, three 10^6. The ribosome runs two, each a shade better than 10², landing at 10^-3–10^-4.

Takeaway, verbatim: "The base rate is half the reason the cascade exists." Wrong answer: an arithmetic slip in 0.99 × 0.999 — the arithmetic is fine; the conditional points the wrong way — the checkpoint's grammar again. Flag sessions 9 and 10.

### 1:25-1:30 — Assignment brief

Three steps, one page, their own system: the discrimination (two things, physical difference — one methylene, one hydrogen bond, a threefold dwell time); the error rate from the literature with citation, or bounded by the phenotype at ten times it; the payment — hydrolysed nucleotides, discarded intermediates, delay, correct substrate thrown out. No payment found means the accuracy sits within the equilibrium cap (check with a ΔΔG estimate) or the proofreading step is unfound. Reading: Hopfield 1974, four pages, for the path-not-reverse argument. The notebook prices the cascade and redoes the base-rate arithmetic.

## Questions you will get

**"Why not evolve tighter binding instead of burning GTP?"** Tighter binding to both changes nothing; only ΔΔG sets f, and one wrong base pair supplies ~3 kcal/mol. The machine cannot change the question, only pay to ask it again.

**"Why is the exonuclease proofreading but mismatch repair isn't?"** The exonuclease re-poses the same base-pairing ΔΔG after an irreversible excision — a second independent test. Mismatch repair reads strand marks: a separate system stacking on top.

**"The T cell has no GTPase — how is it the same mechanism?"** Any irreversible, energy-consuming step works: ATP-spending ITAM phosphorylation, phosphatase stripping on dissociation as the discard. Different hardware, identical equations.

**"Do I need the full kinetics for η(m) = f^-(m+1)?"** No — each independent test multiplies the wrong-to-right ratio by 1/f; m proofreading steps plus initial binding is m + 1 tests. Irreversibility buys "independent."

## Connections

- Reuses today's checkpoint: power's grammar is the conditional-versus-reverse distinction the find-the-error turns on; the flip is Bayes' rule, taught later.
- Continues session 6's module: single molecules make probabilistic decisions; here the cell pays energy to sharpen them.
- Sets up session 9 (the find-the-error structure returns) and session 10 (a 99%-specific classifier at 1-in-10^4 prevalence returns a nearly all-false list).
