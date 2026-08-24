---
number: 8
title: "Multiple testing in the omics regime"
summary: "At genome scale the null model, not the correction, is the hard part."
minutes: 20
---

Session 4 gave you the corrections. Bonferroni and BH take a list of p-values and control an error rate — one line of code each. Both assume the p-values themselves are honest: that under the null they are uniform. At genome scale that assumption, not the correction, is where analyses die. Twenty thousand genes measured on the same samples are not twenty thousand independent tests: genes travel in co-regulated modules, samples share batches, and the textbook null — independent, well-behaved measurements — describes none of it. The omics question is not "how do I correct?" It is "what would my statistic look like if nothing were happening?"

## Build the null from your own data

The workhorse answer is permutation. Shuffle the labels that are supposed to carry the signal, recompute your statistic, repeat a thousand times, and ask where the observed value sits in that shuffled distribution. The shuffled data keeps everything real about your experiment — the gene–gene correlations, the outliers, the ugly distributions — and destroys only the association you are testing.

Worked example, GSEA-flavoured. You have RNA-seq on 8 treated and 8 control samples and ask whether a 50-gene oxidative-phosphorylation set shifts with treatment. Statistic: the mean per-gene $t$-score of the set. Observed: $0.85$. If the 50 genes were independent, the mean of 50 $t$-scores has standard deviation about $1/\sqrt{50} = 0.14$, so $z = 0.85/0.14 \approx 6$ and $p \approx 10^{-9}$. But these genes are in the same set *because* they are co-regulated; at an average pairwise correlation of $0.25$, the real standard deviation is $\sqrt{(1 + 49 \times 0.25)/50} \approx 0.51$ — nearly four times larger. Now permute: shuffle the 16 treated/control labels 1,000 times, recompute the mean $t$-score each time. Say 27 shuffles reach $0.85$ or beyond: $p = (27+1)/(1000+1) \approx 0.028$. Real, but seven orders of magnitude humbler than the independence fantasy — and you never had to model the correlation, because every shuffled dataset carried it intact. (Shuffling *gene* labels instead would destroy exactly that structure and rebuild the fantasy. What you shuffle is the analysis.)

One mechanical limit: 1,000 permutations cannot give you a p-value below $1/1001$. Feeding a genome-wide FDR pipeline takes more.

## The graph version

This session counts feed-forward loops in a regulatory network and calls them enriched. Compared to what? Not a uniformly random graph — hubs alone generate certain subgraphs by the thousand. The null that asks the right question is degree-preserving randomization: pick two edges $A\!\to\!B$ and $C\!\to\!D$, swap them to $A\!\to\!D$ and $C\!\to\!B$, repeat until the wiring is scrambled but every node keeps its degree. Count motifs in each randomized network; compare. Same logic as label shuffling: keep everything the claim is not about, destroy only what it is.

## Permute within batch

Permutation assumes labels are exchangeable under the null. Batches break that. If treated samples ran Monday and controls Tuesday, cross-batch shuffles pour the batch effect into your null — or the "signal" simply is Monday. Shuffle labels only among samples from the same batch. And if treatment and batch coincide exactly, no valid permutation exists — which is the honest verdict on that design.

## The first plot

Before correcting anything, histogram all the raw p-values. Healthy: flat, with a spike near zero — uniform nulls plus real effects. A hump in the middle with thin ends means a miscalibrated null, usually unmodeled correlation or batch structure; no correction repairs it. A spike at 1 alongside the spike at 0 usually means a one-sided test on two-sided biology, or discrete tests on low counts. BH trusts the flat part. If it is not flat, your reported FDR is fiction.

**In your next experiment**, plot the p-value histogram before you run any correction, and treat a non-flat floor as a stop sign: fix the null, not the threshold. When your statistic is anything richer than one textbook comparison — a set score, a motif count — build the null by shuffling exactly what your design permits: labels within batch, edges preserving degree.
