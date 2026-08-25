# Session 4 - Positive feedback, bistability, memory: instructor run sheet

**The one sentence to land:** Positive feedback gives a cell two self-maintaining states separated by an unstable ridge — and that bistability belongs to circuit plus condition, not the circuit alone.

**Materials:** `/sessions/4` on the projector (phase-plane widget); the s04 stats checkpoint via `/stats` in a second tab (multiple-testing widget). Board: rate-balance axes large on the left; the broken find-the-error portrait, covered, on the right.

**Prep (15 min, day before):**
- Re-read the s04 page; re-do the six-p-value BH calculation until you can run it cold.
- Projector check, both widgets: drag *Tests m* 10 → 2000, cycle none / Bonferroni / BH; on the phase plane, drag a start across the separatrix, drop n to 1 — basins merge. Gotcha: the phase-plane synthesis slider labelled α is a production rate, not your board's removal α.
- Draw or print the find-the-error figure (spec at 1:10 below).

## Run sheet

### 0:00–0:20 — Stats checkpoint: multiple comparisons

Open: "Your RNA-seq run tests 20,000 genes; the drug touches none. How many hits below p = 0.05?" The wrong answer you want: "none." α is a false-positive *rate*: every true null crosses 5% of the time — 20,000 × 0.05 = 1,000 hits, all noise.

- Fisher, 1925: p < 0.05 was a judgement call for *one planned comparison*. The threshold survived; the "one comparison" part did not.
- Widget, predict first: "Correction off — *Tests m* from 10 to 2000. What happens to false discoveries?" Drag: the count tracks (m − m₁)α. Bonferroni: the ringed false positives vanish, misses climb. BH: most true effects return, a few percent of the list wrong. *New draw* twice: luck vs structure.
- Board, by hand: six cytokine p-values, sorted: 0.001, 0.008, 0.020, 0.041, 0.28, 0.61. Uncorrected: four pass. Bonferroni: 0.05/6 = 0.0083, two pass. BH rank thresholds 0.0083, 0.0167, 0.025, 0.033, 0.042, 0.05 — largest passing rank 3, three pass. Gene four: p = 0.041 is "significant" alone and survives nothing.
- The trap: "which correction is right?" Three answers, three questions. FWER for the confirmatory few (at m = 20,000, each test runs at 2.5 × 10⁻⁶); FDR for the screen you'll validate anyway. Habit: write m down before the data; name the promise.

Transition: "That was bookkeeping. Now: how does a cell remember for generations using proteins that turn over in minutes?"

### 0:20–0:45 — Concept: 1D rate-balance first, then the phase plane

Board strictly before widget. Open: "Induce *lac*, wash out — ON for generations. Session 2: response times come from degradation and dilution, minutes to hours. What holds the state?"

- Redraw session 2's plot: flat production, removal αx, one crossing, one destination.
- Self-activation makes production S-shaped. Write dx/dt = β xⁿ/(Kⁿ+xⁿ) − αx and name every symbol in units (x nM; β nM/min; K half-activation; α per minute; n ≥ 2 — dimers or better).
- Three crossings, read with arrows only: whichever curve is on top wins. Highest — arrows in, stable. Lowest — x = 0 exactly (no protein, no production); a leaky promoter nudges it up, changes nothing. Middle — arrows away: a ridge; a few molecules either way decide ON or OFF.
- Hysteresis: slide an input up — OFF crossing and ridge meet and annihilate; the cell jumps ON. Slide down — ON survives, with strong feedback to zero. Between thresholds, history decides.
- Common wrong answer: "the middle crossing is stable — production equals removal there." Balance means *steady*; arrows decide *stable*. Bank it — it returns at 1:10.
- Now the widget — the Gardner–Cantor–Collins two-repressor toggle; same arrow-reading, on nullclines. Predict every move: start near the separatrix — "where does it end up?" — release; nudge it across — destination flips. Payoff: "I'm taking n to 1. Vote: how many steady states remain?" Drop it live; the basins merge. Give the α-label caveat here, once.

Transition: "Bistability is a parameter regime, not a property the equations own. Now watch a cell make that argument with a pipette."

### 0:45–1:10 — Three biologies (lac 12 min, prions 8, fate 5)

- **Lac, the anchor.** Loop: LacY imports inducer → inducer pulls LacI off the operator → more permease. Ozbudak 2004: reporter on the operon, induced with TMG — gratuitous, the cell cannot eat it. In a window of a few to a few tens of micromolar, genetically identical cells sat fully ON or OFF by whether their *ancestors* were induced. The hysteresis loop, measured in single cells.
- **The caveat is the thesis.** Swap TMG for lactose and the cell eats the inducer — the very term the rate-balance plot says the loop cannot spare — and bistability is no longer generic. Same move as dropping n to 1. "Is it bistable?" is incomplete; "under what conditions?" is what the math answers.
- **Prions, sketch.** Sup35: soluble vs self-templating aggregate — positive feedback written in conformation. [PSI+]: two heritable states, no DNA change, switchable both ways (curable). Genuine bistability. The lookalike: amyloid in a tube — threshold, lag, fibrils — runs downhill and stays: one attractor whose position moved, not two with a separatrix. The test: can it hold *either* state under identical conditions and switch both ways? Expect "it has a threshold, so it's bistable" — run the test out loud.
- **Fate commitment, sketch — FIRST TO DROP if late.** GATA1/PU.1 mutual repression is the toggle geometry: attractors are fates, the separatrix the commitment boundary; a signal only pushes the cell across; the circuit holds the fate afterwards. Reprogramming = a push back over the ridge. Out of time: one sentence over the widget.

No transition — straight to the figure, deadpan.

### 1:10–1:25 — Find the error (run cold)

Uncover: "Two nullclines, three intersections, honest arrows. The middle one is labelled stable — cells accumulate there — so the population should show a third, intermediate state. Pairs: check the label against the arrows, nothing else. Eight minutes." Stalled pairs: point at one arrow near the middle intersection — where does a cell there go next?

Reveal (the page's details block): arrows point inward along one diagonal, away along the other — a saddle, exactly the 1D middle crossing; a cell nudged off the incoming direction is carried to an outer state. Takeaway, verbatim: "if the arrows near a point flow away from it in any direction, it is not stable, whatever the caption says." The biology agrees: bistable populations pile up at the outer states and thin out in the middle.

### 1:25–1:30 — Assignment brief

Find one threshold-like or committed transition in your own system; sketch the two states — words are fine — and the experiment separating hysteresis from sharp-but-reversible: sweep up and down (thresholds coincide?), or induce and wash out (state persists?). A steep dose-response that retraces itself is ultrasensitivity; a loop, or persistence after washout, is memory. Bring the sketch. The notebook (`/notebooks/s04.ipynb`) builds today's pictures. Required: Gardner, Cantor & Collins 2000 — phase-plane analysis first, naming what a switch needs (cooperativity, balanced repressor strengths), before any cloning.

## Questions you will get

**"Do I need eigenvalues to tell stable from unstable?"** No — today's whole method is reading arrows, and the find-the-error is solvable with arrows alone; eigenvalues formalise the same answer.

**"My protein doesn't dimerize — no bistability for me?"** The model needs n ≥ 2: production must be steep enough to cross removal three times. The assignment is empirical: loop, or persistence after washout — measure that first.

**"If there's a steady state in the middle, why no intermediate cells?"** Steady is not stable: the middle point is a ridge; a few molecules either way send a cell to ON or OFF.

**"Cells are noisy — doesn't that wreck the picture?"** Noise is how cells hop basins: [PSI+] switches at low frequency; the deterministic phase plane says nothing about how often. Session 6 takes this up.

## Connections

- **Reuses session 2:** the rate-balance plot, "whichever curve is on top wins," and the response-time logic ruling out slow kinetics as memory.
- **Sets up session 6:** the widget's limit — noise hops states between basins at rates the deterministic plane cannot give — opens stochastic expression.
- **Sets up session 8:** today's checkpoint trusted the p-values (independence, correct null); session 8 goes at that weak joint, with the same widget.
