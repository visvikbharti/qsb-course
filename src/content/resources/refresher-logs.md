---
title: "Refresher: exponentials, logs, and log plots"
order: 4
summary: "What a straight line means on a semi-log or log-log plot — the plot-reading the course leans on weekly."
---

If you have not taken a logarithm on purpose since an undergraduate chemistry course, and would rather not admit that, this page is for you. It is short, it assumes nothing, and it teaches one skill: reading log-scaled plots the way you read a gel. The course uses that skill every week.

## Linear versus exponential

Linear growth adds a constant **amount** per unit time. Exponential growth adds a constant **percent** per unit time — it multiplies by a fixed factor.

The difference is not speed. A culture gaining a fixed $10^5$ cells per hour goes from $10^6$ to $2\times10^6$ cells in ten hours. A culture doubling every 30 minutes makes 20 doublings in those same ten hours: $2^{20} \approx 10^6$-fold, so $10^6$ cells become $10^{12}$. Same starting point, same ten hours, six orders of magnitude apart. Decay is the same idea with a minus sign: a protein losing 10% of its remaining copies every hour is decaying exponentially, whether it started with a hundred copies or a million.

Written out:

$$N(t) = N_0\, e^{kt}$$

$N_0$ is the count at time zero (cells, molecules, fluorescence units), $k$ is the rate constant in per-hour, and $k$ negative means decay. Because exponential change multiplies by a fixed factor per fixed time, the natural units are not amounts but times: the **doubling time** for growth and the **half-life** for decay, both equal to $\ln 2 / |k| \approx 0.69/|k|$. "Half-life 2 hours" tells you more, faster, than "$k = -0.35\ \mathrm{h^{-1}}$", and they are the same statement.

## Semi-log plots: straight line = exponential

A semi-log plot puts one axis — almost always the y-axis — on a log scale. The reason it matters is one identity: $\log(ab) = \log a + \log b$. Logs turn multiplication into addition. Exponential growth multiplies by the same factor every unit of time, so on a log axis it climbs by the same *distance* every unit of time. That is a straight line, and its slope is the rate.

**Worked example: qPCR.** In the exponential phase of a qPCR run, product roughly doubles each cycle. Plot fluorescence against cycle number with the y-axis on a log scale. Say the signal is $2\times10^2$ units at cycle 18 and $2\times10^5$ at cycle 28: three decades in ten cycles, slope 0.3 decades per cycle, and $10^{0.3} = 2.0$ — a clean doubling, 100% amplification efficiency. If instead you measure 0.27 decades per cycle, $10^{0.27} \approx 1.86$-fold per cycle: 86% efficiency, and time to look hard at your primers. On a linear axis both runs are hockey sticks and you can tell none of this.

**Worked example: half-life from a decay slope.** You block translation with cycloheximide and follow a protein: 800 units at 0 h, 400 at 2 h, 200 at 4 h, 100 at 6 h. On a semi-log plot the four points sit on a straight line. Read the half-life two ways and confirm they agree. By counting: the signal halves every 2 hours, so $t_{1/2} = 2\ \mathrm{h}$. By slope: $\ln(\text{signal})$ falls from 6.68 to 4.61 over 6 h, slope $-0.35\ \mathrm{h^{-1}}$, so $t_{1/2} = 0.69/0.35 = 2.0\ \mathrm{h}$. If the points bend instead of lining up, that is not a nuisance — it is a finding, usually two populations decaying at different rates.

## Log-log plots: straight line = power law

Put *both* axes on log scales and a straight line means something different: a power law, $y = c\,x^{a}$, and the slope is the exponent $a$. Taking logs of both sides shows why: $\log y = \log c + a \log x$ — a line with slope $a$.

**Worked example.** Count how many proteins in an interaction map have $k$ binding partners. Suppose $10^4$ proteins have 1 partner and roughly 1 protein has 100: the curve drops four decades in y across two decades in x. Slope $-2$, so the distribution falls off as $k^{-2}$. Doubling the number of partners quarters the number of proteins, at every scale — that scale-freeness is what the straight line is claiming.

**A warning you will meet again.** Judging straightness by eye on a log-log plot is unreliable. Log axes compress everything; exponentials, log-normals, and plain curved data can all look respectably straight across a decade or two, and most biological datasets do not span much more than that. A straight-looking log-log plot is a hypothesis, not a result. Session 8 makes this a full lesson — the "scale-free network" literature is the cautionary tale, and the verification exercise that week is a power-law fit done by eye, so you can watch yourself get fooled.

## Why fold-changes live on log scale

Between two conditions, what matters biologically is the *ratio* of a gene's expression, not the difference — 200 versus 100 reads is the same event as 2,000 versus 1,000. Ratios are multiplicative, and logs turn multiplication into addition, so log scale is where ratios behave. On a linear fold-change axis, 2-fold up is 2 and 2-fold down is 0.5: all repression is crushed into the interval between 0 and 1. In $\log_2$, they become $+1$ and $-1$ — symmetric, as they should be.

That is the whole story behind the axis label on every volcano plot. **log2FC** is the fold-change ratio in log base 2, chosen because the doubling is the natural unit of expression change: $+1$ means doubled, $-1$ means halved, $+3$ means 8-fold up. Equal distances along that axis mean equal fold-changes everywhere along it. When you read $\pm 1$ cutoff lines on a volcano plot next week, you are reading this page.
