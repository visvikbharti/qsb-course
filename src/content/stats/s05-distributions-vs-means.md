---
number: 5
title: "Distributions versus means"
summary: "A mean can hide the entire result — and error bars are three different claims."
minutes: 20
---

A mean is one number standing in for all of your data. Whether that trade is fair depends on the shape of the distribution, and biology produces wrong-shaped distributions constantly. So two habits: before you trust a mean, ask what it hides; before you trust an error bar, ask which of three different claims it is making.

## The mean where no cell lives

You treat a reporter cell line with a kinase inhibitor and measure per-cell fluorescence by flow cytometry — 10,000 cells, normalized so the untreated mean is 1.00. Treated mean: 0.46. The legend writes "54% knockdown" and moves on.

Now look at the histogram. Sixty percent of cells sit near 0.10: pathway off. Forty percent sit near 1.00: untouched. The mean is $0.6 \times 0.10 + 0.4 \times 1.00 = 0.46$ — a value where essentially no cell is. "54% knockdown" implies graded inhibition, every cell partly dialed down. The data say all-or-none: a switch that flips in some cells and not others. Different mechanism, different next experiment — graded says raise the dose; bimodal says find what separates responders from non-responders. Worse, with 10,000 cells the SEM is about 0.004, so the wrong number arrives wearing a microscopic, authoritative error bar (and those 10,000 cells from one well are one biological replicate — checkpoint 2). The fix costs one panel: plot the points, or the histogram, before any summary statistic.

## Same data, three bars

Unimodal case now. You measure fold-induction of a target gene in $n = 16$ mice: mean $2.00$, standard deviation $s = 0.40$. Three legitimate bars on the same column:

- **SD**: $2.00 \pm 0.40$. Describes the spread of the data — a typical mouse lands in $[1.60, 2.40]$. Does not shrink as $n$ grows.
- **SEM**: $s/\sqrt{n} = 0.40/4 = 0.10$. The uncertainty of the mean itself. Shrinks like $1/\sqrt{n}$.
- **95% CI**: $\pm\, t_{0.025,15} \times \mathrm{SEM} = 2.13 \times 0.10 = \pm 0.21$, so $[1.79, 2.21]$. The range of plausible true means.

Identical data; bar widths 0.80, 0.20, and 0.43. SEM is the narrowest, which is exactly why it decorates so many figures — and it answers a question about your mean, not about mice. If the claim is "induction varies a lot between animals," show SD. If the claim is "the mean induction is about two-fold," show the 95% CI. SEM is almost never the bar that matches a biological claim; it is an intermediate quantity that escaped into figure legends.

## The overlap fallacy runs both directions

Add a second genotype: mean $2.35$, same $n$ and SD, so CI $[2.14, 2.56]$. The two 95% CIs overlap, from 2.14 to 2.21 — so not significant, right? Compute it: difference $0.35$, standard error of the difference $\sqrt{0.10^2 + 0.10^2} = 0.14$, $t = 2.47$, $\mathrm{df} = 30$, $p = 0.019$. Significant, despite overlapping CIs. Confidence intervals can overlap by up to roughly a quarter of their length and the difference still clears $p < 0.05$.

The reverse fails too. SEM bars that just barely fail to touch mean the difference is about $2 \times \mathrm{SEM} = 0.20$, giving $t = 1.41$ and $p \approx 0.17$. Cleanly separated SEM bars, nothing shown. Eyeballing gaps between bars is a rough screen at best, and only if you know which bar you are looking at — which is why every legend must say which bar it is and what $n$ is, in words: "mean ± 95% CI, $n = 16$ mice per group."

**In your next experiment**, plot every point before you compute anything, and keep the points in the figure — overlay the bar on them, never instead of them. Then pick the bar that matches your claim: SD for "how variable is the biology," 95% CI for "how sure am I about the mean," and SEM only if you can say what claim it supports. Write the bar type and the $n$ into the legend of every figure you make, and make "which bar is that?" the first question you ask of every figure you read.
