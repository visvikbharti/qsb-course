---
number: 7
title: "Power and design"
summary: "Decide n before the experiment; a null result without power is silence, not evidence."
minutes: 20
---

You ran the knockdown at $n = 3$ per group, got $p = 0.21$, and wrote "no effect." Whether you can claim that depends on a number you never computed: the probability your experiment would have detected the effect if it were real. That number is power, and at $n = 3$ with ordinary biological variance it is usually well below 50%. An experiment that misses most real effects has not shown absence. It has shown nothing.

## Four dials, one equation

Power is a conditional probability: $P(\mathrm{significant} \mid \mathrm{effect\ real})$, evaluated at a specific $n$, variance, and $\alpha$. Four quantities lock together — the effect size in units of the noise, $\Delta/\sigma$; the threshold $\alpha$; the power $1-\beta$; and $n$. Fix any three and the fourth is determined. So fix them deliberately: $\alpha = 0.05$ and power $= 0.8$ by convention, $\Delta$ as the smallest change that would alter your conclusions — not the change you hope for — and $\sigma$ from a pilot. Solve for $n$. For comparing two group means:

$$
n = \frac{2\,(z_{1-\alpha/2} + z_{1-\beta})^2\,\sigma^2}{\Delta^2}
$$

per group, where $\Delta$ is the smallest difference in means worth detecting (in assay units — fold change, Ct, cells per field), $\sigma$ is the within-group standard deviation in the same units, and the $z$'s are normal quantiles: 1.96 for two-sided $\alpha = 0.05$, 0.84 for 80% power.

## The worked example

You want to detect a 30% change in a protein level, and your pilot puts the CV — standard deviation over mean — at 20%. So $\Delta = 0.30\mu$ and $\sigma = 0.20\mu$; the mean $\mu$ cancels and $\sigma/\Delta = 0.67$. Then $n = 2 \times (1.96 + 0.84)^2 \times 0.67^2 = 2 \times 7.85 \times 0.44 \approx 7$. The normal quantiles flatter small samples slightly; the t-distribution correction makes it 8 per group. Now turn one dial. To detect a 15% change instead: $\sigma/\Delta = 1.33$, and $n \approx 28$ per group. Halving the effect quadruples the animals, because $n$ scales as $1/\Delta^2$. And your original $n = 3$? Run the calculation backwards — with the t-correction, which matters most at exactly these tiny samples — and power comes out near 30%. You were more likely to miss a real 30% change than to catch it, and $p = 0.21$ was the expected outcome either way.

## The post hoc trap

An underpowered null cannot be rescued after the fact. Your software will offer "observed power" — power recomputed from the effect you happened to measure. Refuse it. Observed power is a deterministic transform of the p-value: $p = 0.05$ maps to observed power near 50%, every time, and a large $p$ always yields low observed power. It contains no information the p-value did not, and it dresses circular reasoning as diligence. The honest moves after a null: report the confidence interval — if it spans both zero and twice the effect you cared about, say that — or report the effect your design had 80% power to detect, using the pre-specified $\sigma$, not the observed one.

## Conditionals cut both ways

Notice power's grammar: probability of detection *given* the effect is real. Today's session runs on the same grammar. The ribosome's error rate is $P(\mathrm{incorporate} \mid \mathrm{wrong\ tRNA})$ — a false-positive rate for a molecular test — and the cell's realised error frequency depends on that conditional *and* on how often wrong candidates arrive — near-cognate tRNAs vastly outnumber the cognate one. Diagnostics share the structure: specificity is $P(\mathrm{negative} \mid \mathrm{healthy})$, but the number you want is $P(\mathrm{healthy} \mid \mathrm{negative})$, and flipping a conditional requires the base rate. The machinery for the flip is Bayes' rule; a later checkpoint teaches it. For now, hold the distinction: a conditional and its reverse are different numbers.

**In your next experiment**, before you order animals or plate cells, write down three numbers: the smallest effect that would change your conclusions, the CV from your pilot or your last run, and the $n$ the equation returns. If that $n$ is infeasible, change the design — pair the measurements, cut the variance, pick a sharper readout — never the honesty of the calculation. Power is set at design time, and no analysis performed afterwards can add it.
