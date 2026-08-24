---
number: 1
title: "Effect size versus sample size"
summary: "Why \"significant\" and \"large\" are unrelated questions."
minutes: 20
---

A p-value answers exactly one question: if the true effect were zero, how surprising would data this extreme be? It says nothing about how big the effect is. It cannot, because effect size and sample size are multiplied together inside the statistic, and the p-value has no way to un-multiply them.

Look at the two-sample t statistic: $t = (\bar{x}_1 - \bar{x}_2) / (s\sqrt{2/n})$. Here $\bar{x}_1 - \bar{x}_2$ is the difference between group means in your actual units — normalized band intensity, colony count, fold change. $s$ is the replicate-to-replicate standard deviation in the same units, and $n$ is the number of biological replicates per group. The biology lives entirely in the numerator. But $\sqrt{n}$ scales the whole thing: quadruple your replicates and $t$ doubles, with zero change in the underlying effect.

## Two blots, one p-value

You knock down a kinase and quantify its substrate's phosphorylation by western blot, normalized to loading control, control mean set to 1.00.

**Blot 1.** Knockdown drops the band to 0.55 — a 45% reduction, which for most signaling questions is a big deal. You ran $n = 3$ biological replicates per group, with replicate SD $s = 0.25$ (ordinary for quantified blots). Then $t = 0.45/(0.25\sqrt{2/3}) = 2.20$, and $p = 0.092$. Not significant at 0.05.

**Blot 2.** A different perturbation drops the band to 0.94 — a 6% reduction, biologically negligible for almost any downstream claim. But it was measured on an automated capillary system with $n = 100$ per group and the same SD. Then $t = 1.70$ and $p = 0.091$.

Same p to two decimal places. One effect is large, one is close to nothing. The p-value cannot tell them apart.

Now rerun Blot 1 with $n = 12$ instead of 3: same 45% reduction, same SD. Now $t = 4.41$ and $p = 0.0002$. The biology did not move; the p-value moved by almost three orders of magnitude. A p-value is a statement about your n at least as much as about your effect.

## Raw or standardized?

Cohen's $d$ is the standardized version: difference divided by SD. Blot 1 has $d = 0.45/0.25 = 1.8$, enormous. Blot 2 has $d = 0.24$, small. Standardized effects are the right currency for power calculations and for comparing across assays. But they hide units, and they change when your noise changes — run a cleaner gel and $d$ grows with no change in the cell. So report the raw effect, in its units, with uncertainty. For Blot 1 at $n = 3$: a 45% reduction, 95% CI $[-12\%, +102\%]$. That interval is embarrassing, and that is the point — it says your experiment cannot yet distinguish "the band was wiped out entirely" from "nothing happened, or it even went up a little." The $p = 0.09$ was telling you the same thing, just less honestly. At $n = 12$ the same 45% effect carries a CI of $[24\%, 66\%]$: now you know something, and a reader knows how much.

"Significant" answers "is it plausibly nonzero?" "Large" answers "does it matter biologically?" These are unrelated questions, and only you can answer the second one, because only you know what size of effect your biology cares about.

**In your next experiment**, write down two numbers before you compute anything: the smallest effect you would actually care about, and the effect you observed with its 95% CI in real units. Put "45% reduction, CI $[24\%, 66\%]$, $n = 12$ per group" in the figure legend where the asterisks used to go. If the interval spans both "irrelevant" and "huge," the experiment is not done — add replicates, not adjectives. Every checkpoint this term sharpens the same two questions: how big, and how sure.
