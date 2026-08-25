# Session 10 - What learned models give you, and what they do not: instructor run sheet

**The one sentence to land:** The split must be at least as coarse as the claim — a score is about one dataset, one split, one metric, one set of baselines, and nothing more.

**Materials:** `/sessions/s10` projected, `/stats/s10-leakage` in a second tab, `/notebooks/s10.ipynb` for the close. No widget this session — board and reveal. Pre-board: TRAINED TO DO / CLAIMED TO DO columns; the claim-triple "beats *that baseline* under *this split* on *this metric*"; the split table (new proteins → sequence cluster, new patients → donor, new experiments → batch, the future → date).

**Prep (day before):** re-run the arithmetic unaided — 0.92 model vs 0.90 BLAST top-hit; 40%-identity clustering, 1,700 of 2,000; clean split 0.62 vs 0.51. Get the two Ahlmann-Eltze, Huber & Anders lines quotable. Card the three breaks; check the details block projects collapsed; rehearse the benchmark deadpan.

## Run sheet

### 0:00–0:14 — Checkpoint I: six leaks, and the 92% that was 62%

Open: "Kapoor and Narayanan found the same short list of errors invalidating results across 17 fields. Every one is one bug: the model has already seen the test data, in some laundered form."

- Six channels, a line each: exact duplicates; homologs and paralogs; donor and cell-line overlap; batch signatures as labels; temporal leakage; preprocessing before splitting.
- Land the last with the coin-flip demo: 40 samples, 20,000 genes, coin-flip labels; select the 100 most label-correlated genes using all 40, then cross-validate — above 90% on pure noise.
- Worked example, predict before each reveal: 10,000 train / 2,000 test enzymes, random split, accuracy 0.92. "Publishable?" Hold the yeses. BLAST test against training, copy the top hit's label: 0.90 — a slow BLAST. Cluster all 12,000 at 40% identity: 1,700 of the 2,000 test proteins have a >40%-identity relative in training. Re-split by cluster: model 0.62, BLAST 0.51; the 11-point gap is the finding, and the honest abstract says 0.62.
- Common wrong answer — "0.92 is fine, the test set was held out": held out at random is not unseen. Point at the split table; hold out at the level "new" names.

Transition: "Now you break one."

### 0:14–0:30 — Checkpoint II, active: break the benchmark (run cold)

Project the block quote straight-faced: single-cell foundation model fine-tuned on Perturb-seq — 1,000 CRISPRi knockdowns, one cell line, three library batches; 80/20 random split by target gene; correlation between predicted and observed mean expression change over held-out genes; $r = 0.74$ vs $r = 0.41$ untrained; conclusion: the model "predicts cellular responses to unseen genetic perturbations."

- Task verbatim: design the split — or missing comparison — that breaks this, and name the leakage each exposes; at least three exist. Pairs, ~8 min, details block closed.
- Circulate. Common wrong answer: "0.41 to 0.74 proves it learned something." Grant it; the question is what, and an untrained model is the wrong comparator.
- Reveal, a break a minute. **1, missing baseline:** predict-the-training-mean typically lands near the model's score in this kind of data; demand it, plus the delta metric — correlation after subtracting the training mean. **2, family and complex:** SMC1 in training, SMC3 in test, called "unseen" — hold out whole families and complexes; if $r$ collapses the model matched near-duplicates, the enzyme leak one biology over. **3, batch then cell line:** three batches put fingerprints in every profile — leave one batch out; better, test in a second cell line. Biology transfers with modest loss; a model predicting the dataset does not transfer.
- Takeaway verbatim: the split must be at least as coarse as the claim. Split-by-family and split-by-batch are the two tools they reuse for the rest of their careers.

Transition: "You did that without knowing what a foundation model is. Define one and watch how little changes."

### 0:30–0:55 — Concept: trained-to-do versus claimed-to-do

Open: "Within a year someone shows you a foundation-model prediction about your system. Two questions settle it; neither needs any machine learning."

- Embedding: a sequence or profile mapped to a few hundred numbers — a learned coordinate system where objects the *training task* treats as interchangeable land close. The features are real; they are the task's, not yours.
- TRAINED column: fill in blanks at scale. Protein LM — hundreds of millions of sequences, masked residues guessed from the rest. Single-cell FM — masked genes across tens of millions of profiles. The entire list.
- CLAIMED column, taken from the room: structure, function, unseen perturbations, cross-tissue and cross-species transfer. Everything absent from column one is a hypothesis; the only test is a benchmark.
- Quote Ahlmann-Eltze, Huber & Anders (Nature Methods, 2025 — next session's required reading) twice: deep models did not outperform simple linear baselines on unseen perturbations, and predicting the mean response of training perturbations is itself a strong baseline.
- Predict before explaining: "How does predicting the same thing every time score well?" Then: most perturbations trigger overlapping generic programmes — stress, growth arrest, the assay's fingerprint — and a correlation-across-genes metric is dominated by that shared component. The notebook's mean baseline posts $r \approx 0.9$ knowing nothing: dataset structure presented as biology. Board the countermeasures: report the mean baseline; score each perturbation's difference from the average response.

Transition: "Same recipe, three biologies. The ingredients explain all three."

### 0:55–1:25 — Biologies: proteins anchor, single-cell second, RNA is the drop

Open: "Structure prediction is where learned models earned experimentalists' trust. Why there?"

- **Proteins, ~12 min, the anchor.** Two ingredients at full strength. Signal: evolution ran the fold-or-die assay for billions of years, sequencing banked hundreds of millions of survivors, on the order of $2\times10^{5}$ solved structures anchor them. Metric: predicted atom positions against a solved structure, scored blind at CASP on targets unpublished when the models trained — a calendar-enforced split, leakage-immune by construction. Per-residue confidence flags disorder instead of bluffing. Lesson verbatim: not that networks understand proteins — this task had more labels than any other in biology and an evaluation nobody could game.
- **Single-cell, ~11 min.** Scale is there, tens of millions of cells; inspect the signal: masked values from sparse noisy counting, where the strongest axes of variation are batch, protocol, and cell-type abundance. Claimed transfer is perturbation prediction, where deep models have not yet beaten linear baselines. The case is open — current models on current benchmarks, and the benchmarks are part of the problem: random splits by target gene, correlation metrics the mean saturates, mean baselines unreported. What would settle it is what settled proteins. Rule: a perturbation score with no mean baseline beside it is unread.
- **RNA, ~7 min — FIRST TO DROP if running late.** Read the recipe off the gap. Data: RNA-only entries about 1% of the PDB — some two thousand structures against proteins' two hundred thousand. Evolutionary signal: fewer families, shallower alignments, covariation thin where needed. Physics: ions, ligands, context, conformational heterogeneity — the single "native structure" label is, for part of the transcriptome, the wrong ontology. Same architectures, same objective, missing ingredients, missing accuracy. If dropped: "the RNA section reads the recipe backwards; read it tonight," and give the minutes to the pairs hunt.

Transition: "This week you run minute 14 on your own field."

### 1:25–1:30 — Assignment brief

Board: one published benchmark near your work — anything with a split and a leaderboard number; half a page: its split, the split that breaks it, the leakage exposed; nothing runs, the design is the deliverable; plus the three-sentence verification statement. Required: Bunne et al., Cell 2024, read with the two questions open. Optional: Kapoor & Narayanan. Notebook: mean baseline at $r \approx 0.9$, delta metric, paralog leakage, leave-one-batch-out.

## Questions you will get

**"Is an embedding just PCA?"** Same species — a coordinate system — but PCA preserves variance while an embedding wins the training task, so it encodes only the similarity that task rewarded, not necessarily biology you care about.

**"If it worked for structure, why not for perturbations or RNA?"** The recipe, not the network: proteins had on the order of $2\times10^{5}$ solved structures, deep evolutionary signal, a calendar-enforced blind metric; RNA has some two thousand structures and often no single native structure to use as a label; perturbation benchmarks use a metric the training mean saturates.

**"Isn't 0.74 against 0.41 proof it learned something?"** It learned something; the question is what — an untrained model is the wrong comparator. Predict-the-training-mean posts a high correlation knowing nothing about individual perturbations; until it sits beside the 0.74, the headline may be dataset structure.

**"Do I need to learn ML to review these papers?"** No. Trained to do what, and what split produced the score — plus the mandatory baselines: predict-the-mean, a linear model, nearest-neighbour — are evaluation design, not machine learning, and they regularly demolish the claim.

## Connections

- Session 2's pseudoreplication is the skeleton of leakage: two proteins at 90% identity are one data point evolved twice, as wells from one mouse re-measure one mouse. Split-by-family is split-by-animal for sequences.
- Session 6's variance decomposition is the leak detector: if batch explains more variance than biology, assume the model found batch. Break 3 is that decomposition turned into a split.
- The coin-flip demo is session 8's selection machinery inside ML evaluation: preprocessing outside the split is multiple testing in a lab coat.
- Sets up session 11, which assigns the Ahlmann-Eltze, Huber & Anders comparison and asks what mechanistic structure can add to learned models.
