# Session 1 - What a model is for: instructor run sheet

**The one sentence to land:** A model is a compression with its discards written down — and an order-of-magnitude estimate plus a units check is the first test every quantitative claim must pass.

**Materials:** `/sessions/1` on the projector; checkpoint "Effect size versus sample size" from `/stats`; `/notebooks/s01.ipynb` in a background tab. No widget this session — the board does the work: left third for the $t \approx V/(4\pi D a)$ build; box "1 molecule per *E. coli* ≈ 2 nM" and leave it up.

**Prep (15 min, day before):**
- Rehearse the find-the-error arithmetic cold: M·s → M⁻¹s⁻¹; $t = 1/(k_{\mathrm{on}}c)$ at $2\times10^{-8}$ M gives 2.5 s; 20 mM reproduces their 2.5 µs.
- Re-derive the checkpoint numbers: $t = 2.20$, $p = 0.092$; $t = 1.70$, $p = 0.091$; $t = 4.41$, $p = 0.0002$.
- Projector check: `/sessions/1` renders; details block closed until the reveal.
- Pick your own project number for the assignment brief.
- Script the AI-policy and verification-statement wording.

## Run sheet

### 0:00–0:20 — Checkpoint: effect size versus sample size

**0:00–0:05, admin (only session with any).** AI policy, verbatim from the page: any AI tools for arithmetic, plotting, prose; assumptions and checks must be yours — the only parts discussed. Verification statement, three sentences on everything: what you checked, how, what would have shown you wrong. Board corner: "checked / how / what would falsify". Move on.

**0:05–0:20.** Open: "Two blots. One knockdown drops the band to 0.55, another to 0.94. One has p = 0.09. Which?"
- Both. Blot 1: 45% reduction, $n = 3$, $s = 0.25$, $t = 2.20$, $p = 0.092$. Blot 2: 6% reduction, $n = 100$, same SD, $t = 1.70$, $p = 0.091$. Same p to two decimals.
- Board: $t = (\bar{x}_1-\bar{x}_2)/(s\sqrt{2/n})$. Biology lives in the numerator; $\sqrt{n}$ scales everything.
- Rerun Blot 1 at $n = 12$: $t = 4.41$, $p = 0.0002$. Almost three orders of magnitude in p, zero change in the cell.
- Common wrong answer: "p = 0.091 at n = 100 is almost significant, so nearly real." Use it: p cannot tell 45% from 6%. The CI can — Blot 1 at $n = 3$: $[-12\%, +102\%]$; at $n = 12$: $[24\%, 66\%]$.
- Habit: effect with 95% CI in real units in the legend, where the asterisks used to go.

**Transition:** "Significant and large are unrelated questions. Today's test is cheaper: does the number even make sense?"

### 0:20–0:45 — Concept: what a model is for

Open: "What did AlphaFold tell us about folding pathways?" (Nothing — and that was fine.)
- A model is a compression: keep the two or three features that carry the behaviour, write down what you discarded. The discard list *is* the model, not an apology.
- Three columns on the board: **Prediction** (right output for untried inputs; black box allowed — AlphaFold), **Explanation** (why — a fit for the wrong reason is worse than useless), **Design** (change the system and know in advance; harshest — must hold outside its fitted regime).
- The commonest modelling error: built for one purpose, quietly used for another — a fitted curve treated as mechanism, a cartoon trusted to extrapolate. Ask their fields for examples.
- Two habits before any model: order-of-magnitude estimation, and dimensional analysis — which needs no knowledge of the system. Plant that line; it pays off at 1:20.
- Name BioNumbers (bionumbers.hms.harvard.edu): measured quantities with sources and stable IDs. Cite the ID.
- Common wrong answer: "more detail is better." Detail you cannot constrain is noise you fit to.

**Transition:** "The same move three times: write the target as a product of numbers you know, carry the units, round hard."

### 0:45–1:10 — Three biologies

**TF search — together at the board, ~12 min.** Predict first: "One repressor, one 20 bp site, a 1 µm³ cell. How long to find it?" Most say milliseconds — write the guesses up.
- Build $t \approx V/(4\pi Da)$ (Smoluchowski capture). $D \approx 3$ µm² s⁻¹ for a TF (GFP does 7.7, BNID 100193; nonspecific DNA sticking slows it), $a = 1$ nm, $V = 1$ µm³ (BNID 100004). Carry the units: ≈ 30 s.
- Half a minute for one copy; ten copies, seconds. Box: 1 molecule per *E. coli* ≈ 2 nM.
- Reveal: the ceiling is $4\pi Da \approx 2\times10^{7}$ M⁻¹s⁻¹; lac repressor measures near $10^{10}$ — hundreds of times faster than 3D diffusion permits. The discrepancy is a discovery: sliding on nonspecific DNA. A model doing explanation.

**mRNA copies — pairs, ~10 min.** Project: "10–20 pg total RNA per mammalian cell; 3–5% mRNA; average transcript ~2,000 nt at ~330 Da. How many mRNAs total, and per gene across ~10,000 expressed genes?" The hurdle while circulating: transcript mass ($7\times10^5$ Da $= 1.1\times10^{-18}$ g).
- Debrief: ~0.5 pg gives ≈ $4\times10^{5}$ molecules; measurement says ~$2\times10^{5}$ (BNID 109916) — same decade, the win condition.
- Common wrong answer: thousands per gene. Mean 20–40; savagely skewed, so the median gene sits at 10–20.
- Cash out: scRNA-seq at ~10% capture reports 0–3 counts — zeros are sampling, not silencing. An estimate doing design.

**ATP per protein — 3-min closer. FIRST TO DROP if late** (fully worked on the page — assign as reading). "ATP equivalents per peptide bond?" Four: charging two, EF-Tu and EF-G one GTP each. 400 residues → ~1,600 ATP; with amino-acid biosynthesis, ~$10^4$. Scale: ~$3\times10^{6}$ proteins per *E. coli* → a few $10^9$ ATP per division — hence up to one-third ribosome by dry mass, and "just overexpress it" is a physiological intervention.

**Transition:** "Three fields, one method. Now a published-style result. It's fine. Probably."

### 1:10–1:25 — Find the error (run it cold)

**1:10–1:12.** Project the two preprint sentences straight-faced: $k_{\mathrm{on}} = 2\times10^{7}$ M·s, 20 nM repressor, reoccupation in 2.5 µs, no leaky expression. "State the problem in one sentence, with units. Don't open the details block."

**1:12–1:20, pairs hunt.** The usual wrong turn: pairs interrogate the biology — is 20 nM right for a nucleus? Redirect: "What units must a bimolecular rate constant carry?"

**1:20–1:25, reveal** (open the details block now):
- Rate law: $k_{\mathrm{on}}[A][B]$ must come out in M s⁻¹, so $k_{\mathrm{on}}$ carries M⁻¹s⁻¹. "M·s" cannot be a bimolecular rate constant — broken before any biology enters.
- Fix the units, redo: $t = 1/(k_{\mathrm{on}}c)$ at 20 nM gives 2.5 **s** — off by $10^6$, the signature of a prefix slip (20 mM reproduces their number exactly).
- The conclusion inverts: polymerase initiates within about a second, transcripts escape — leaky expression is expected, as the lac operon shows.
- Takeaway, verbatim: the units check took thirty seconds and needed no expertise — that is why it comes first, every time.

### 1:25–1:30 — Assignment brief

As written on the page: one number central to your own project, estimated from first principles, every assumption stated; then the measured value — BioNumbers first, primary literature second — and one page on the discrepancy. Aloud: a tenfold gap with a diagnosed cause beats agreement you cannot explain. Verification statement attached — point at the board corner. Name your own example number. Reading: Phillips & Milo 2009, for the method — mark every number you could not have supplied; that is the BioNumbers homework.

## Questions you will get

**"Why is the target radius 1 nm when the site is 20 bp?"** $a$ enters linearly: a factor of a few moves the answer by a factor of a few, and the gap to explain is a factor of hundreds — no defensible $a$ rescues 3D diffusion.

**"My estimate is a factor of 3 off — did I fail?"** No; within a decade is the win condition. The assignment grades the diagnosis of the gap, not its size.

**"My gene reads zero in scRNA-seq — is it really off?"** Median 10–20 molecules at ~10% capture means expected counts of 0–3: zeros are sampling, not silencing. If the zero matters, smFISH can count the transcripts.

**"Should I stop reporting p-values?"** No — report the raw effect with its 95% CI in real units alongside; p answers "plausibly nonzero," nothing else. A CI spanning irrelevant and huge means replicates, not adjectives.

**"Can I use ChatGPT for the assignment?"** Yes — arithmetic, plotting, prose. Assumptions and checks must be yours; the verification statement shows it.

## Connections

- The checkpoint's two questions — how big, how sure — recur in every stats slot; Session 2's pseudoreplication demo attacks the same $n$: what counts as a replicate.
- The boxed 2 nM conversion and the units discipline are load-bearing in Session 2's expression-kinetics widget and every ODE after it.
- The mRNA estimate — a median gene at 10–20 copies — sets up Session 6 (stochastic expression), where the mean sits where almost no cell is.
- The ATP accounting returns in Session 7 (kinetic proofreading): each added step buys discrimination at an energy bill you can now price.
