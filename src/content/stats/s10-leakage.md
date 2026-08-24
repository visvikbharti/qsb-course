---
number: 10
title: "Benchmark design and data leakage"
summary: "Most ML-in-biology failures are evaluation failures: the test set already leaked into training."
minutes: 30
---

A learned model is evaluated by one number: performance on data it has not seen. Every failure mode in this checkpoint is the same failure — the model *has* seen the test data, in some laundered form — and the number is fiction. Kapoor and Narayanan surveyed machine-learning-based science and found the same short list of leakage errors recurring across 17 fields, invalidating results in hundreds of published papers; biology is well represented. This is not an exotic bug. It is the default outcome of splitting data carelessly, and it is why a shocking fraction of "AI predicts X from Y" papers evaporate on re-evaluation.

## Six ways the test set leaks

**Exact duplicates.** Public databases are redundant: the same protein sits under three accessions, the same cell atlas is reposted inside a bigger one. A random split puts one copy in train, one in test, and the model is graded on recall.

**Homologs and paralogs.** Two proteins at 90% sequence identity are the same data point evolved twice. A random split of sequences tests whether the model can find a test protein's near-twin in training — which nearest-neighbour search also does, faster.

**Donor and cell-line overlap.** Cells from patient 7 in train and test means the model can learn patient 7's expression fingerprint and call it disease biology. Same for a cell line appearing on both sides under two passage numbers.

**Batch signatures as labels.** If all tumour samples were sequenced at site A and controls at site B, a classifier hits 99% by reading library-prep chemistry. The label and the batch are confounded; the model learns the easier one. Session 6's variance decomposition tells you when this is happening: if batch explains more variance than biology, assume the model found batch.

**Temporal leakage.** Training on data deposited *after* the test set was defined lets the answers seep in — structures homologous to the test targets enter the corpus, or literature written with knowledge of the outcome enters the training text. Any claim about predicting the future must train strictly on the past.

**Preprocessing before splitting.** Normalizing, scaling, imputing, or selecting features on the full dataset hands test-set statistics to the training pipeline. The classic demonstration: 40 samples, 20,000 genes, labels assigned by coin flip. Select the 100 genes most correlated with the label using all 40 samples, *then* cross-validate a classifier on those 100 — you will score above 90% on pure noise. Every preprocessing step that looks at labels or test rows must live inside the split.

## Worked example: the 92% that was 62%

You train a model to assign enzymes to function classes. 10,000 training sequences, 2,000 test, split at random. Accuracy: $0.92$. Publishable?

Run the mandatory baseline first: BLAST each test protein against the training set and copy the top hit's label. That scores $0.90$. Your model is a slow BLAST. Now measure why: cluster all 12,000 sequences at 40% identity, and you find 1,700 of the 2,000 test proteins have a $>\!40\%$-identity relative in training. The benchmark mostly asks "have you memorized this family?"

Re-split by cluster, so no test protein shares a family with any training protein. The model drops to $0.62$; the BLAST baseline to $0.51$. That 11-point gap on the clean split is your actual finding — the model generalizes somewhat beyond homology. The honest abstract reports $0.62$, not $0.92$. Structure prediction learned this decades ago: CASP exists precisely to enforce splits by family and by time.

## The split is the claim

Choose the split by finishing the sentence "this model works on new ___":

- New **proteins** → split by sequence cluster or gene family, at an identity threshold you report.
- New **patients** → split by donor; every cell from one donor stays on one side.
- New **experiments** → split by batch; whole batches held out.
- The **future** → split by time; train only on data available before a stated cutoff.

Then the claim itself is a triple: this model beats *that baseline* under *this split* on *this metric*. Change any leg and it is a different claim. The baseline is not decoration — a linear model, a nearest-neighbour lookup, and predict-the-mean are mandatory equipment, because they inherit every leak the fancy model exploits. Several re-evaluations of single-cell perturbation-response models found deep architectures failing to beat "predict the mean response of training perturbations" — a baseline that costs one line of numpy. A benchmark score without a strong baseline under the same split is a number without units.

**In your next experiment**, write the split rule and the baselines into the analysis plan before training anything: name what "new" means (gene family, donor, batch, or date), hold it out at that level, keep all preprocessing inside the split, and refuse to report any model score without predict-the-mean, a linear model, and nearest-neighbour beside it under identical conditions. If the fancy model's margin over those three does not survive the honest split, that is the result.
