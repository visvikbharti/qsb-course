---
title: "Reading list"
order: 6
summary: "Every paper in the course, verified, with DOIs — one required and at most one optional per session."
---

Every reading in the course, in one place. One required paper per session, at most one optional, nothing else. Each citation below is verified and each DOI link resolves — if a link breaks, tell us, do not go hunting for a different version. Read the required paper before the session it belongs to; the optional one is for when the session leaves you wanting more. Session 12 is capstone presentations and has no reading.

## Session 1 — What a model is for

**Required.** Phillips & Milo (2009). A feeling for the numbers in biology. *PNAS*. [doi.org/10.1073/pnas.0907732106](https://doi.org/10.1073/pnas.0907732106)
Read it for the habit the whole course is built on: putting an order-of-magnitude number on a biological quantity before you touch a model.

## Session 2 — Rates, steady state, and response time

**Required.** Alon (2019). *An Introduction to Systems Biology: Design Principles of Biological Circuits*, 2nd ed., chapter 1. Chapman & Hall/CRC. [routledge.com](https://www.routledge.com/An-Introduction-to-Systems-Biology-Design-Principles-of-Biological-Circuits/Alon/p/book/9781439837177)
Read it for the production–removal equation and why response time is set by the removal rate, not the production rate. Chapter 1 in the 2nd edition covers transcription-network basics and response time (it was chapter 2 in the 1st edition).

## Session 3 — Negative feedback

**Required.** Rosenfeld, Elowitz & Alon (2002). Negative autoregulation speeds the response times of transcription networks. *Journal of Molecular Biology*. [doi.org/10.1016/S0022-2836(02)00994-4](https://doi.org/10.1016/S0022-2836(02)00994-4)
Read it for how a one-equation prediction — autorepression speeds response — was tested against a synthetic circuit, measurement by measurement.

## Session 4 — Positive feedback, bistability, memory

**Required.** Gardner, Cantor & Collins (2000). Construction of a genetic toggle switch in Escherichia coli. *Nature*. [doi.org/10.1038/35002131](https://doi.org/10.1038/35002131)
Read it for the construction: two mutually repressing genes are enough to build a heritable switch, and the paper shows exactly which parameter regime works.

**Optional.** Ozbudak, Thattai, Lim, Shraiman & van Oudenaarden (2004). Multistability in the lactose utilization network of Escherichia coli. *Nature*. [doi.org/10.1038/nature02298](https://doi.org/10.1038/nature02298)
Read it to see the same bistability, with hysteresis measured cell by cell, in a network that evolution built rather than one engineered on a plasmid.

## Session 5 — Network motifs and the feed-forward loop

**Required.** Mangan & Alon (2003). Structure and function of the feed-forward loop network motif. *PNAS*. [doi.org/10.1073/pnas.2133841100](https://doi.org/10.1073/pnas.2133841100)
Read it for the catalogue: all eight feed-forward loop types, and why the coherent loop acts as a sign-sensitive delay that filters brief input pulses.

**Optional.** Goentoro, Shoval, Kirschner & Alon (2009). The Incoherent Feedforward Loop Can Provide Fold-Change Detection in Gene Regulation. *Molecular Cell*. [doi.org/10.1016/j.molcel.2009.11.018](https://doi.org/10.1016/j.molcel.2009.11.018)
Read it for the surprise the incoherent loop hides: a circuit that responds to fold changes in its input, not absolute levels.

## Session 6 — Noise in gene expression

**Required.** Elowitz, Levine, Siggia & Swain (2002). Stochastic Gene Expression in a Single Cell. *Science*. [doi.org/10.1126/science.1070919](https://doi.org/10.1126/science.1070919)
Read it for the two-reporter design — one experiment that splits noise into intrinsic and extrinsic parts, and a template for clean decompositions generally.

**Optional.** Raj & van Oudenaarden (2008). Nature, Nurture, or Chance: Stochastic Gene Expression and Its Consequences. *Cell*. [doi.org/10.1016/j.cell.2008.09.050](https://doi.org/10.1016/j.cell.2008.09.050)
Read it for the consequences: where noise comes from mechanistically and where cells exploit it rather than suppress it.

## Session 7 — Kinetic proofreading and specificity

**Required.** Hopfield (1974). Kinetic Proofreading: A New Mechanism for Reducing Errors in Biosynthetic Processes Requiring High Specificity. *PNAS*. [doi.org/10.1073/pnas.71.10.4135](https://doi.org/10.1073/pnas.71.10.4135)
Read it for the argument that equilibrium binding caps accuracy, and that spending energy on an irreversible step buys discrimination beyond that cap.

**Optional.** Rodnina & Wintermeyer (2001). Fidelity of Aminoacyl-tRNA Selection on the Ribosome: Kinetic and Structural Mechanisms. *Annual Review of Biochemistry*. [doi.org/10.1146/annurev.biochem.70.1.415](https://doi.org/10.1146/annurev.biochem.70.1.415)
Read it to see the ribosome actually implement Hopfield's scheme, rate constant by rate constant.

## Session 8 — Networks, and what topology does not tell you

Read these two as a pair — claim, then counterclaim.

**Required.** Barabási & Oltvai (2004). Network biology: understanding the cell's functional organization. *Nature Reviews Genetics*. [doi.org/10.1038/nrg1272](https://doi.org/10.1038/nrg1272)
Read it for the claim that made network biology a field: cellular networks are scale-free, hubs are essential, topology explains robustness.

**Required.** Broido & Clauset (2019). Scale-free networks are rare. *Nature Communications*. [doi.org/10.1038/s41467-019-08746-5](https://doi.org/10.1038/s41467-019-08746-5)
Read it for the statistical test the claim should have faced in 2004 — and for what happens when a famous eyeballed pattern meets a likelihood ratio.

## Session 9 — Perturbation and causality

**Required.** Sachs, Perez, Pe'er, Lauffenburger & Nolan (2005). Causal Protein-Signaling Networks Derived from Multiparameter Single-Cell Data. *Science*. [doi.org/10.1126/science.1105809](https://doi.org/10.1126/science.1105809)
Read it for why perturbation data, not observation alone, let the authors recover causal edges in a signaling network — and check them against known biology.

## Session 10 — What learned models give you, and what they do not

**Required.** Bunne et al. (2024). How to build the virtual cell with artificial intelligence: Priorities and opportunities. *Cell*. [doi.org/10.1016/j.cell.2024.11.015](https://doi.org/10.1016/j.cell.2024.11.015)
Read it for the field's own statement of the ambition — what an AI virtual cell is supposed to do — so you can judge later papers against it.

**Optional.** Kapoor & Narayanan (2023). Leakage and the reproducibility crisis in machine-learning-based science. *Patterns*. [doi.org/10.1016/j.patter.2023.100804](https://doi.org/10.1016/j.patter.2023.100804)
Read it for the taxonomy of data leakage — the single most common way an impressive ML-for-biology result turns out to be an artifact.

## Session 11 — Mechanistic and learned models together

Read these two as a pair; the second is this term's rotating pick.

**Required.** Tejada-Lapuerta, Bertin, Bauer, Aliee, Bengio & Theis (2025). Causal machine learning for single-cell genomics. *Nature Genetics*. [doi.org/10.1038/s41588-025-02124-2](https://doi.org/10.1038/s41588-025-02124-2)
Read it for the case that prediction is not the goal — learned models earn their place in biology when they support causal, interventional questions.

**Required.** Ahlmann-Eltze, Huber & Anders (2025). Deep-learning-based gene perturbation effect prediction does not yet outperform simple linear baselines. *Nature Methods*. [doi.org/10.1038/s41592-025-02772-6](https://doi.org/10.1038/s41592-025-02772-6)
Read it for the baseline discipline: before you believe a deep model, check whether a linear one does the same job — here, it does.

## Session 12 — Capstone presentations

No reading. Your capstone is the reading.
