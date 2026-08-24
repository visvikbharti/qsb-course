---
number: 9
title: "Confounding and regression to the mean"
summary: "Adjustment is not control, and extreme values come back on their own."
minutes: 20
---

Two traps manufacture effects out of nothing. Both will appear in today's verification exercise, wearing lab coats.

## Trap 1: adjustment is not control

You compare a knockout to wild-type and see your stress pathway up 1.5-fold. But the KO clones were expanded and sequenced in March, the wild-type in January. Genotype and batch are confounded: batch differences flow straight into the genotype comparison.

The statistical fix is adjustment — fit batch as a covariate, subtract its estimated effect. It can work, but only if two things hold. You *measured* the confounder: batch is on the sample sheet, but passage number, incubator shelf, and media lot are not, and you cannot adjust for a variable you never recorded. And your *model of it is right*: if you fit batch as an additive shift on the log scale but it actually inflates variance or hits high expressors harder, the adjustment removes the wrong thing and leaves a residue that looks like biology. Adjustment repairs the confounders you named and modeled correctly. Nothing else.

Experimental control needs neither. Split each genotype across both batches — or randomize sample positions, processing order, and sequencing lanes — and every confounder, measured or not, named or not, is broken as a systematic explanation. It can still add noise; it can no longer masquerade as genotype. That is the asymmetry to memorize: randomization protects you from the confounders you never thought of. Adjustment cannot, by construction.

One warning before you adjust for everything in sight: adjusting can *create* bias. Suppose two genes independently contribute to a fluorescent readout and you FACS-select the brightest cells. Among selected cells the genes are negatively correlated — high total signal with low gene A forces high gene B — though they are independent in the population. Total signal here is a collider: a variable downstream of both. Conditioning on it, whether by gating, filtering on library size, or "controlling for expression level" in a regression, induces correlation that does not exist. Adjust for common causes upstream of both variables, never for shared consequences.

## Trap 2: extremes come back on their own

Regression to the mean is not a species of confounding. No third variable, no biased instrument — just selection plus noise.

Numbers. You screen 1,000 genes with a reporter: mean $100$ units, SD $20$, test–retest correlation $r = 0.7$. You take the top 10 hits. The top 1% of a screen this size averages about $2.7$ SD above the mean, so your hits average $\approx 154$ units. Retest them, changing nothing. The expected retest score is the mean plus $r$ times the original excess: $100 + 0.7 \times 54 \approx 138$. Thirty percent of the "effect" — the fraction $1 - r$ — evaporates with zero biology involved — the hits were partly genes with real signal and partly ordinary genes that got a lucky measurement, and luck does not replicate.

Now imagine you had treated those hits with a compound between screen and retest. The built-in slide from 154 toward 138 would be credited to the compound. Every "rescue toward normal" claim — pick the sickest animals, the most extreme expressors, the worst-performing clones, intervene, watch them normalize — has this problem. The fix is structural, not statistical: replicate the *selection* independently (the retest is the real screen; the first pass only nominates), and pair any rescue claim with a regression control — selected the same way, left untreated. The rescue is whatever beats that arm.

**In your next experiment**, randomize sample-to-batch assignment at the moment confounding could enter — before extraction, before the sequencer — instead of planning to adjust afterward; and the day you select extremes for follow-up, book the untreated retest of those same samples in the same breath. If the effect survives its own regression control, it is yours.
