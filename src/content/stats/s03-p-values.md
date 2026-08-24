---
number: 3
title: "What a p-value licenses you to say"
summary: "State exactly what a p-value licenses you to claim, and catch the common claims it never supports."
minutes: 20
---

A p-value of 0.012 licenses exactly one sentence: "if the null hypothesis were true, data at least this extreme would occur about 1.2% of the time." That is the entire purchase. The probability runs from null to data — $P(\text{data this extreme} \mid H_0)$ — and never the reverse direction.

Three sentences it does not buy, all of which appear in print every week:

- **"There is a 1.2% chance the null is true."** That is $P(H_0 \mid \text{data})$, and computing it requires a prior — information the p-value never touches. When the null is plausible up front, as in most screens and most candidate-gene tests, $p = 0.01$ can coexist with the null still being more likely true than false.
- **"This will replicate 98.8% of the time."** Replication probability depends on the true effect and your power, not on p. An experiment that landed at $p = 0.05$ with 50% power replicates at $p < 0.05$ about half the time.
- **"The effect is large, or important."** Checkpoint 1's whole lesson: effect size and $n$ are multiplied together inside the statistic. With $n = 200$ per group, $p = 0.012$ can decorate a biologically negligible difference.

## The Gelman–Stern trap

Gelman and Stern's warning deserves memorizing: **the difference between significant and not significant is not itself significant.**

You test whether salt stress induces a reporter in two genotypes. In wild type, stress raises expression by $25 \pm 10$ units (mean $\pm$ SE): $z = 2.5$, $p = 0.012$. Star. In the kinase mutant, the same stress raises expression by $10 \pm 10$ units: $z = 1.0$, $p = 0.32$. ns. The legend writes itself: "induction requires the kinase."

But that claim is about a difference between genotypes, so test the difference directly. The gap between the two responses is $25 - 10 = 15$ units, with standard error $\sqrt{10^2 + 10^2} \approx 14.1$. That gives $z = 1.06$, $p = 0.29$. The direct test says the two responses are statistically indistinguishable — a 25-unit induction and a 10-unit induction measured with $\pm 10$ noise are one standard error apart. The star-versus-ns pattern and the direct test contradict each other, and the direct test is the one that answers your question.

The trap exists because significance is a hard threshold on a noisy statistic. Two estimates can sit well within noise of each other while falling on opposite sides of $p = 0.05$, and the labels then manufacture a difference the data do not contain.

Multi-panel figures are where this fallacy lives. Panel B: drug works in wild type, star. Panel C: drug "fails" in the knockout, ns. Text: "the effect requires the gene." No panel tests the interaction. Once you see it, you will find it in every issue of every journal you read. The fix is one line in any stats package: fit both genotypes in one model with a genotype-by-treatment interaction term, and report the p-value and confidence interval for that term — here, $15$ units, 95% CI $[-13, 43]$, which honestly spans "kinase does nothing" to "kinase carries the whole response."

## Ask instead

Three questions do the work the asterisk pretends to do. **How big:** the effect in real units — 25 units, 2.1-fold, 45% reduction. **How uncertain:** the 95% CI on that number, in the same units. **Compared to what:** the smallest effect your biology cares about, or the other condition — tested directly, not by comparing labels.

**In your next experiment**, before you write any sentence of the form "X responds but Y does not," compute the difference between the two responses and its own standard error, or fit the interaction term. If that test is not significant, your data license "we could not distinguish the genotypes," and nothing stronger. Compare estimates, never significance labels — the labels are not data.
